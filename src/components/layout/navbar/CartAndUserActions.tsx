import {Suspense} from "react";
import {useTranslations} from "next-intl";
import Link from "@/components/common/Link";
import Cart from "@/components/cart";
import UserAccount from "@components/customer/credentials";
import ThemeSwitcherWrapper from "@components/theme/theme-switch";
import {IconSkeleton} from "@components/common/skeleton/IconSkeleton";
import LanguageSwitcher from "@components/locals/LanguageSwitcher";

/**
 * 购物车和用户操作组件
 *
 * 【架构说明】
 * SessionProvider 已在 GlobalProviders 最外层统一提供
 * 此处无需嵌套 SessionManager，全应用共享同一份 session 状态
 */
export function CartAndUserActions() {
    const t = useTranslations("navbar");

  return (
      <div className="flex max-w-fit items-center gap-2 md:gap-4">
          {/* 联系我们：导航栏右侧主转化入口（全部内联样式，避免工具类缺失导致不可见） */}
          <Link
              href="/rfq/contact"
              className="nav-cta"
              style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  borderRadius: "999px",
                  padding: "12px 24px",
                  fontSize: "14px",
                  fontWeight: 500,
                  lineHeight: "20px",
                  whiteSpace: "nowrap",
                  backgroundColor: "#2563eb",
                  color: "#ffffff",
              }}
          >
              {t("contactUs")}
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
          </Link>
      <div className="flex">
        <ThemeSwitcherWrapper />
      </div>
      <div className="flex">
        <LanguageSwitcher/>
      </div>
      <div className="hidden lg:block">
        <Cart />
      </div>
      <Suspense fallback={<IconSkeleton />}>
        <div className="hidden lg:block">
          <UserAccount/>
        </div>
      </Suspense>
    </div>
  );
}
