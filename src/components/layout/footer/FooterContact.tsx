"use client";

import Link from "@/components/common/Link";
import LogoIcon from "@components/common/icons/LogoIcon";
import FaceBookIcon from "@components/common/icons/social-icon/FaceBookIcon";
import InstaGramIcon from "@components/common/icons/social-icon/InstaGramIcon";
import TwitterIcon from "@components/common/icons/social-icon/TwitterIcon";
import {CONTACT_CHANNELS} from "@/config/contact";
import {CHANNEL_ICONS} from "@/components/common/contact/ContactChannels";
import {useTranslations} from "next-intl";

const SOCIAL_LINKS = [
    {href: "#", title: "Facebook", Icon: FaceBookIcon},
    {href: "#", title: "Instagram", Icon: InstaGramIcon},
    {href: "#", title: "Twitter", Icon: TwitterIcon},
];

/**
 * 品牌列（engwe 式）：logo + 联系方式纯文本行。
 * 全断点渲染，是全站共享的联系入口；主 CTA 统一放在右下方的联系我们列。
 */
export function FooterBrandColumn({className = ""}: { className?: string }) {
    const t = useTranslations("contact");

    return (
        <div className={className}>
            <Link
                href="/"
                aria-label="Go to homepage"
                title="Go to homepage"
                className="flex w-fit cursor-pointer items-center"
            >
                <LogoIcon/>
                <span className="sr-only">Go to homepage</span>
            </Link>

            <ul className="mt-6 flex flex-col gap-2.5 text-sm">
                {CONTACT_CHANNELS.map((channel) => (
                    <li key={channel.key} className="flex items-center gap-2.5 text-neutral-500">
            <span className="shrink-0 text-neutral-400 [&>svg]:h-4 [&>svg]:w-4">
              {CHANNEL_ICONS[channel.key]}
            </span>
                        <span>
              {t(`${channel.key}Label`)}:{" "}
                            <a
                                href={channel.href}
                                {...(channel.external ? {target: "_blank", rel: "noopener"} : {})}
                                className="font-medium text-neutral-700 hover:text-neutral-900 hover:underline dark:text-neutral-300 dark:hover:text-neutral-100"
                            >
                {channel.value}
              </a>
            </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

/**
 * 联系我们列（内容取自站内 CTA 区块）：标题 + 说明 + 橙色联系按钮 + 社交圆标。
 * 保持 footer 原有视觉语言，仅替换原订阅栏的内容。
 */
export function FooterContactCtaColumn({className = ""}: { className?: string }) {
    const t = useTranslations("contact");

    return (
        <div className={className}>
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                {t("title")}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
                {t("subtitle")}
            </p>

            <Link
                href="/rfq/contact"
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
                className="cta-primary mt-4"
            >
                {t("cta")}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </Link>

            <p className="mt-3 text-xs leading-relaxed text-neutral-400 dark:text-neutral-500">
                {t("ctaNote")}
            </p>

            {/* 社媒图标暂时隐藏（保留结构与数据，恢复时移除 hidden） */}
            <div className="mt-5 hidden gap-2.5">
                {SOCIAL_LINKS.map(({href, title, Icon}) => (
                    <Link
                        key={title}
                        href={href}
                        aria-label={`Visit Bagisto Store on ${title}`}
                        title={title}
                        target="_blank"
                        style={{backgroundColor: "#ff8a4c", color: "#ffffff"}}
                        className="grid h-8 w-8 cursor-pointer place-items-center rounded-full transition-opacity hover:opacity-90 [&>svg]:h-4 [&>svg]:w-4"
                    >
                        <Icon/>
                        <span className="sr-only">{title}</span>
                    </Link>
                ))}
            </div>
        </div>
    );
}
