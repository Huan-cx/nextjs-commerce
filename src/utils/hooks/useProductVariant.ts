import React from "react";
import {I18nDataVO, Spu} from "@/types/api/product/type";
import {getTranslation} from "@/utils/i18n/translation";

// ============ 类型定义 ============

export interface VariantOption {
  id: string;
  label: string;
  value: string;
  adminName: string;  // 原始名称（用于调试）
  isValid: boolean;   // 是否可选
}

export interface VariantAttribute {
  id?: string;
  code: string;       // 属性编码（如 "颜色"，同时作为 URL 参数名）
  label: string;      // 属性显示名称
  options: VariantOption[];
}

export interface VariantResult {
  productid: string;              // 匹配的 SKU ID
  instock: boolean;              // 是否有库存
  possibleOptions: Record<string, number[]>;  // 可用选项 ID 列表
  variantAttributes: VariantAttribute[];     // 带可选状态的属性列表
  selectedAttributes: Record<string, number>; // 当前已选属性
}

// ============ 内部数据结构（与语言无关） ============

/** 选项值：只保存默认名称与翻译，渲染时再按语言取文案 */
interface IndexedOptionValue {
  id: number;
  name: string;
  translations?: I18nDataVO[];
}

/** 选项（属性）：只保存默认名称与翻译，渲染时再按语言取文案 */
interface IndexedOption {
  id: number;
  code: string;
  name: string;
  translations?: I18nDataVO[];
  values: IndexedOptionValue[];
}

/**
 * 变体索引：完全与语言无关。
 * 变体组合以「选项值下标」表示，切换语言不会触发重建。
 */
interface VariantIndex {
  options: IndexedOption[];
  encoded: string;                       // Shopify 风格编码后的组合字符串
  combinations: number[][];              // 解码后的组合（元素为各选项的值下标）
  combinationToSku: Map<string, string>; // "0:1:0" -> SKU ID
}

// ============ 内部缓存 ============

/** 变体索引缓存（key: spuId），与语言无关 */
const indexCache = new Map<string, VariantIndex>();

/** 本地化属性缓存（key: spuId-locale），只缓存展示文案 */
const localizedAttributeCache = new Map<string, VariantAttribute[]>();

/** 变体计算结果缓存（key: spuId-选择-locale） */
const resultCache = new Map<string, VariantResult>();

// ============ 工具函数 ============

/**
 * 从翻译列表中获取指定语言的名称
 */
function getTranslatedName(
    translations: I18nDataVO[] | undefined,
    locale: string,
    defaultValue: string
): string {
  const translation = getTranslation(translations, locale);
  return translation?.name || defaultValue;
}

/**
 * 解析单个选项值片段，支持空格分隔的多个值以及区间
 * 例如 "0 1-3 4" -> [0, 1, 2, 3, 4]
 */
function expandValueToken(token: string): number[] {
  const result: number[] = [];
  for (const part of token.trim().split(/\s+/)) {
    if (!part) continue;
    const range = /^(\d+)-(\d+)$/.exec(part);
    if (range) {
      const start = Number(range[1]);
      const end = Number(range[2]);
      for (let i = start; i <= end; i++) {
        result.push(i);
      }
    } else {
      const value = Number(part);
      if (!Number.isNaN(value)) {
        result.push(value);
      }
    }
  }
  return result;
}

/**
 * 解码 Shopify 风格的变体组合字符串。
 *
 * 语义：
 * - ":" 分隔不同的选项；
 * - 一个条目结束后仅保留顶层选项前缀，后续条目可复用该前缀；
 * - 空条目（连续逗号）表示结束一层前缀；
 * - "-" 表示连续区间，" " 表示多个离散值。
 */
export function decodeVariantCombinations(encoded: string): number[][] {
  const combinations: number[][] = [];
  if (!encoded) return combinations;

  let prefix: number[] = [];

  for (const rawToken of encoded.split(",")) {
    const token = rawToken.trim();

    // 空条目：结束一层前缀
    if (!token) {
      prefix.pop();
      continue;
    }

    const valueLists = token.split(":").map(expandValueToken);
    if (valueLists.some((list) => list.length === 0)) continue;

    // 展开当前条目的笛卡尔积
    let partials: number[][] = [[]];
    for (const list of valueLists) {
      const next: number[][] = [];
      for (const partial of partials) {
        for (const value of list) {
          next.push([...partial, value]);
        }
      }
      partials = next;
    }

    for (const partial of partials) {
      combinations.push([...prefix, ...partial]);
    }

    // 条目结束后仅保留顶层前缀
    prefix = prefix.length > 0 ? [prefix[0]] : [partials[0][0]];
  }

  return combinations;
}

/**
 * 将变体组合编码为 Shopify 风格的紧凑字符串。
 * 组合中的数字为各选项的值下标，例如 [0,1,0] 表示
 * 第 0 个选项取第 0 个值、第 1 个选项取第 1 个值、第 2 个选项取第 0 个值。
 */
export function encodeVariantCombinations(combinations: number[][]): string {
  const valid = combinations.filter((combo) => combo.length > 0);
  if (valid.length === 0) return "";

  const sorted = [...valid].sort((a, b) => {
    const length = Math.min(a.length, b.length);
    for (let i = 0; i < length; i++) {
      if (a[i] !== b[i]) return a[i] - b[i];
    }
    return a.length - b.length;
  });

  const entries: string[] = [];
  let currentTop: number | null = null;

  for (const combo of sorted) {
    const top = combo[0];
    if (currentTop === null) {
      entries.push(combo.join(":"));
    } else if (top === currentTop) {
      // 复用顶层选项前缀
      entries.push(combo.slice(1).join(":"));
    } else {
      // 结束上一层前缀，再写入完整组合
      entries.push("");
      entries.push(combo.join(":"));
    }
    currentTop = top;
  }

  return entries.join(",");
}

// ============ 核心逻辑 ============

/**
 * 构建与语言无关的变体索引。
 * 只遍历一次 SKU，属性/选项值以出现顺序编号，多语言翻译仅作为数据携带，不参与计算。
 */
function buildVariantIndex(spu: Spu): VariantIndex {
  const skus = spu.skus || [];
  const optionMap = new Map<number, IndexedOption>();
  // propertyId -> (valueId -> 值下标)
  const valuePositionMap = new Map<number, Map<number, number>>();

  for (const sku of skus) {
    for (const prop of sku.properties || []) {
      if (!prop.propertyId || !prop.valueId) continue;

      let option = optionMap.get(prop.propertyId);
      if (!option) {
        option = {
          id: prop.propertyId,
          code: prop.propertyName,
          name: prop.propertyName,
          translations: prop.propertyTranslations,
          values: [],
        };
        optionMap.set(prop.propertyId, option);
        valuePositionMap.set(prop.propertyId, new Map());
      }

      let positions = valuePositionMap.get(prop.propertyId);
      if (!positions) {
        positions = new Map();
        valuePositionMap.set(prop.propertyId, positions);
      }
      if (!positions.has(prop.valueId)) {
        positions.set(prop.valueId, option.values.length);
        option.values.push({
          id: prop.valueId,
          name: prop.valueName || String(prop.valueId),
          translations: prop.valueTranslations,
        });
      }
    }
  }

  const options = Array.from(optionMap.values());
  const optionPositionMap = new Map<number, number>();
  options.forEach((option, index) => optionPositionMap.set(option.id, index));

  const combinations: number[][] = [];
  const combinationToSku = new Map<string, string>();

  for (const sku of skus) {
    if (sku.id === undefined || sku.id === null) continue;
    if (!sku.properties || sku.properties.length === 0) continue;

    const tuple = new Array(options.length).fill(-1);
    for (const prop of sku.properties) {
      const optionPosition = optionPositionMap.get(prop.propertyId);
      if (optionPosition === undefined) continue;
      const valuePosition = valuePositionMap.get(prop.propertyId)?.get(prop.valueId);
      if (valuePosition === undefined) continue;
      tuple[optionPosition] = valuePosition;
    }

    // 只有完整覆盖所有选项的 SKU 才是一个有效变体
    if (tuple.some((position) => position < 0)) continue;

    combinations.push(tuple);
    combinationToSku.set(tuple.join(":"), String(sku.id));
  }

  const encoded = encodeVariantCombinations(combinations);

  return {
    options,
    encoded,
    combinations: decodeVariantCombinations(encoded),
    combinationToSku,
  };
}

/**
 * 获取（并缓存）与语言无关的变体索引
 */
function getVariantIndex(spu: Spu, useCache: boolean): VariantIndex {
  const cacheKey = spu.id === undefined || spu.id === null ? null : String(spu.id);

  if (useCache && cacheKey) {
    const cached = indexCache.get(cacheKey);
    if (cached) return cached;
  }

  const index = buildVariantIndex(spu);

  if (useCache && cacheKey) {
    indexCache.set(cacheKey, index);
  }

  return index;
}

/**
 * 按当前语言生成展示用属性（只做文案映射，不参与变体计算）
 */
function getLocalizedAttributes(
    spu: Spu,
    locale: string | undefined,
    useCache: boolean,
    index: VariantIndex
): VariantAttribute[] {
  const cacheKey =
      spu.id === undefined || spu.id === null ? null : `${spu.id}-${locale || "default"}`;

  if (useCache && cacheKey) {
    const cached = localizedAttributeCache.get(cacheKey);
    if (cached) return cached;
  }

  const result = index.options.map((option) => {
    const label = locale
        ? getTranslatedName(option.translations, locale, option.name)
        : option.name;

    const options: VariantOption[] = option.values.map((value) => {
      const displayLabel = locale
          ? getTranslatedName(value.translations, locale, value.name)
          : value.name;
      return {
        id: value.id.toString(),
        label: displayLabel,
        value: displayLabel,
        adminName: value.name,
        isValid: true,
      };
    });

    return {
      id: String(option.id),
      code: option.code,
      label,
      options,
    };
  });

  if (useCache && cacheKey) {
    localizedAttributeCache.set(cacheKey, result);
  }

  return result;
}

/**
 * 从 Spu 对象中提取超级属性（支持多语言翻译）
 * @param spu 商品 SPU
 * @param locale 当前语言（可选，传入则使用翻译后的名称）
 * @param useCache 是否使用缓存
 */
export function extractSuperAttributes(
    spu: Spu,
    locale?: string,
    useCache: boolean = true
): VariantAttribute[] {
  if (!spu.skus || spu.skus.length === 0) {
    return [];
  }
  return getLocalizedAttributes(spu, locale, useCache, getVariantIndex(spu, useCache));
}

/**
 * 获取变体信息
 * @param spu 商品 SPU
 * @param params URL 查询参数 或 已选属性对象
 * @param locale 当前语言（可选，传入则使用翻译后的名称）
 * @param useCache 是否使用缓存
 */
export function getVariantInfo<T extends Spu>(
    spu: T,
    params: string | Record<string, number>,
    locale?: string,
    useCache: boolean = true
): VariantResult {
  const index = getVariantIndex(spu, useCache);
  const localizedAttributes = getLocalizedAttributes(spu, locale, useCache, index);
  const isConfigurable = spu.specType || false;

  // 解析已选属性（code -> valueId）
  const selectedAttributes: Record<string, number> = {};
  if (typeof params === "string") {
    const searchParams = new URLSearchParams(params);
    for (const option of index.options) {
      const raw = searchParams.get(option.code);
      if (!raw) continue;
      const valueId = Number(raw);
      if (!Number.isNaN(valueId)) {
        selectedAttributes[option.code] = valueId;
      }
    }
  } else {
    Object.assign(selectedAttributes, params);
  }

  // 不可配置商品直接返回
  if (!isConfigurable) {
    return {
      productid: "",
      instock: false,
      possibleOptions: {},
      variantAttributes: localizedAttributes,
      selectedAttributes,
    };
  }

  // 已选项的值下标（-1 表示未选）
  const selectedPositions = index.options.map((option) => {
    const valueId = selectedAttributes[option.code];
    if (valueId === undefined) return -1;
    return option.values.findIndex((value) => value.id === valueId);
  });

  // 缓存键包含原始属性值 ID，避免非法/过期参数被归一化为同一个 -1 后命中错误结果
  const selectionKey = index.options
      .map((option) => `${option.code}:${selectedAttributes[option.code] ?? ""}`)
      .join("|");
  const cacheKey =
      spu.id === undefined || spu.id === null
          ? null
          : `${spu.id}-${selectionKey}-${locale || "default"}`;

  if (useCache && cacheKey) {
    const cached = resultCache.get(cacheKey);
    if (cached) return cached;
  }

  // 计算每个选项的可用值下标
  const possibleSets = index.options.map(() => new Set<number>());
  const hasSelection = selectedPositions.some((position) => position >= 0);
  let matchingVariantId = "";
  let hasCompatibleCombination = false;

  for (const combination of index.combinations) {
    let compatible = true;
    for (let i = 0; i < selectedPositions.length; i++) {
      if (
          selectedPositions[i] >= 0 &&
          combination[i] !== selectedPositions[i]
      ) {
        compatible = false;
        break;
      }
    }
    if (!compatible) continue;

    hasCompatibleCombination = true;

    if (hasSelection && !matchingVariantId) {
      matchingVariantId = index.combinationToSku.get(combination.join(":")) || "";
    }

    for (let i = 0; i < selectedPositions.length; i++) {
      if (selectedPositions[i] < 0) {
        possibleSets[i].add(combination[i]);
      }
    }
  }

  // 已选中的值始终保留可用状态
  if (hasCompatibleCombination) {
    for (let i = 0; i < selectedPositions.length; i++) {
      if (selectedPositions[i] >= 0) {
        possibleSets[i].add(selectedPositions[i]);
      }
    }
  }

  // 转换为 valueId 数组
  const possibleOptions: Record<string, number[]> = {};
  index.options.forEach((option, i) => {
    possibleOptions[option.code] = Array.from(possibleSets[i])
        .map((position) => option.values[position]?.id)
        .filter((id): id is number => id !== undefined);
  });

  // 生成带可选状态的属性列表（仅做展示映射）
  const variantAttributes = localizedAttributes.map((attribute, i) => {
    const possible = possibleSets[i];
    const selectedPosition = selectedPositions[i];
    return {
      ...attribute,
      options: attribute.options.map((option, valuePosition) => ({
        ...option,
        isValid: valuePosition === selectedPosition || possible.has(valuePosition),
      })),
    };
  });

  // 库存状态
  let instock = false;
  if (matchingVariantId) {
    const matchedSku = spu.skus?.find((sku) => String(sku.id) === matchingVariantId);
    instock = (matchedSku?.stock ?? 0) > 0;
  }

  const result: VariantResult = {
    productid: matchingVariantId,
    instock,
    possibleOptions,
    variantAttributes,
    selectedAttributes,
  };

  if (useCache && cacheKey) {
    resultCache.set(cacheKey, result);
  }

  return result;
}

/**
 * 获取当前选择匹配的 SKU 对象
 */
export function getSelectedSku(
    spu: Spu,
    selectedAttributes: Record<string, number>
): any | null {
  if (!spu.skus) return null;

  for (const sku of spu.skus) {
    if (!sku.properties) continue;

    const isMatch = sku.properties.every((prop) => {
      const selectedValue = selectedAttributes[prop.propertyName];
      return selectedValue === undefined || prop.valueId === selectedValue;
    });

    if (isMatch) {
      return sku;
    }
  }

  return null;
}

/**
 * 清理缓存（商品数据更新时调用）
 */
export function clearVariantCache(spuId?: number | string): void {
  if (spuId) {
    const idStr = String(spuId);

    for (const key of indexCache.keys()) {
      if (key === idStr) {
        indexCache.delete(key);
      }
    }

    for (const key of localizedAttributeCache.keys()) {
      if (key.startsWith(`${idStr}-`)) {
        localizedAttributeCache.delete(key);
      }
    }

    for (const key of resultCache.keys()) {
      if (key.startsWith(`${idStr}-`)) {
        resultCache.delete(key);
      }
    }
  } else {
    indexCache.clear();
    localizedAttributeCache.clear();
    resultCache.clear();
  }
}

/**
 * 获取缓存统计信息（用于调试和监控）
 */
export function getVariantCacheStats(): {
  attributeCacheSize: number;
  resultCacheSize: number;
  skuIndexCacheSize: number;
} {
  return {
    attributeCacheSize: localizedAttributeCache.size,
    resultCacheSize: resultCache.size,
    skuIndexCacheSize: indexCache.size,
  };
}

// ============ React Hook 封装（可选，用于组件中使用） ============

/**
 * React Hook: 使用商品变体选择器
 * @param spu 商品 SPU 对象
 * @param initialSelection 初始选择
 * @param locale 当前语言
 */
export function useProductVariant(
    spu: Spu,
    initialSelection: Record<string, number> = {},
    locale?: string
) {
  const [selected, setSelected] = React.useState<Record<string, number>>(
      initialSelection
  );

  const variantInfo = React.useMemo(
      () => getVariantInfo(spu, selected, locale, true),
      [spu, selected, locale]
  );

  const selectOption = React.useCallback(
      (attributeCode: string, optionValueId: number | null) => {
        setSelected((prev) => {
          if (optionValueId === null) {
            const {[attributeCode]: _, ...rest} = prev;
            return rest;
          }
          return {...prev, [attributeCode]: optionValueId};
        });
      },
      []
  );

  const clearSelection = React.useCallback(() => {
    setSelected({});
  }, []);

  const selectedSku = React.useMemo(
      () => getSelectedSku(spu, selected),
      [spu, selected]
  );

  return {
    ...variantInfo,
    selected,
    selectOption,
    clearSelection,
    selectedSku,
    isAllSelected: variantInfo.productid !== "",
  };
}

const variantUtils = {
  getVariantInfo,
  extractSuperAttributes,
  encodeVariantCombinations,
  decodeVariantCombinations,
  getSelectedSku,
  clearVariantCache,
  getVariantCacheStats,
  useProductVariant,
};

// 导出默认对象（保持向后兼容）
export default variantUtils;
