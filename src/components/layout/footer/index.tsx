"use client";

import {FooterLinkColumn} from "./FooterMenu";
import {FooterBrandColumn, FooterContactCtaColumn} from "./FooterContact";
import {useQuery} from "@tanstack/react-query";
import {getFooterArticleList} from "@utils/api/footer";
import type {FooterColumns} from "@/types/api/promotion/type";
import {useTranslations} from "next-intl";

const { COMPANY_NAME, SITE_NAME } = process.env;

/** engwe 式布局：品牌列 | 链接列 ×N | 订阅列，底部版权条。 */
export default function Footer() {
  const currentYear = new Date().getFullYear();
  const copyrightDate = 2010 + (currentYear > 2010 ? `-${currentYear}` : "");
    const copyrightName = COMPANY_NAME || SITE_NAME || "";
    const tFooter = useTranslations("footer");

    const {data} = useQuery({
    queryKey: ['footer-menu'],
    queryFn: () => getFooterArticleList(),
  });
    const menu = (data ?? {}) as FooterColumns;

  return (
      <footer
          className="border-t border-neutral-200 bg-neutral-50 text-sm text-neutral-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-400">
          <div
              className="mx-auto flex w-full max-w-screen-2xl flex-col gap-10 px-6 py-10 lg:flex-row lg:items-start lg:justify-between lg:gap-10 lg:px-4 lg:py-12">
              {/* 品牌列：logo + 联系方式 + 询价按钮 */}
              <FooterBrandColumn className="lg:w-[280px] lg:shrink-0"/>

              {/* 链接列 ×N（数据驱动） */}
              <FooterLinkColumn title={tFooter("menuColumn1")} items={menu?.column_1}/>
              <FooterLinkColumn title={tFooter("menuColumn2")} items={menu?.column_2}/>
              <FooterLinkColumn title={tFooter("menuColumn3")} items={menu?.column_3}/>

              {/* 联系我们列：CTA + 社交（替代原订阅栏） */}
              <FooterContactCtaColumn className="lg:w-[350px] lg:shrink-0"/>
          </div>

          {/* 版权 */}
          <div className="border-t border-neutral-200 py-5 text-sm dark:border-neutral-700">
              <div className="mx-auto flex w-full max-w-screen-2xl flex-col justify-center gap-1 px-4 md:flex-row">
                  <p className="text-center">
                      &copy; {copyrightDate} {copyrightName}
                      {copyrightName.length && !copyrightName.endsWith(".")
                          ? "."
                          : ""}{" "}
                      All rights reserved.
                  </p>
                  <hr className="mx-4 hidden h-4 w-[1px] border-l border-neutral-400 md:inline-block"/>
                  <p className="text-center">Designed in Bagisto</p>
              </div>
          </div>
      </footer>
  );
}
