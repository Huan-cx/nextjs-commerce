"use client";

import Link from "@/components/common/Link";
import type {AppArticle} from "@/types/api/promotion/type";
import {useLocale} from "next-intl";

const FooterMenuItem = ({item}: { item: AppArticle }) => {
  const locale = useLocale();

  // 获取当前语言的翻译（精确匹配4位语言代码）
  const translation = item?.translations?.find(
      (t: any) => t.locale === locale
  );

  // 永远优先使用默认slug，否则使用title作为URL
  const slug = item?.slug || item?.title;
  const url = `/${slug}`;

  // 优先使用翻译的标题，否则使用默认的title
  const displayTitle = translation?.title || item?.title;

  return (
      <li>
      <Link
          aria-label={`${displayTitle}`}
          title={`${displayTitle}`}
          className="block py-1.5 text-sm text-neutral-500 underline-offset-4 hover:text-neutral-900 hover:underline dark:text-neutral-400 dark:hover:text-neutral-200"
          href={url}
      >
        {displayTitle}
      </Link>
    </li>
  );
};

/** engwe 式单列导航：加粗深色列头 + 紧凑灰色链接列表。 */
export function FooterLinkColumn({
                                     title,
                                     items,
}: {
    title: string;
    items?: AppArticle[];
}) {
    if (!items || items.length === 0) return null;

  return (
      <nav className="lg:min-w-[150px]">
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
              {title}
          </h3>
          <ul className="mt-3">
              {items.map((item, index) => (
                  <FooterMenuItem key={index} item={item}/>
              ))}
          </ul>
      </nav>
  );
}
