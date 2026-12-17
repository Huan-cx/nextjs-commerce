import type {ReactNode} from "react";
import {CONTACT_CHANNELS, type ContactChannelKey} from "@/config/contact";

type Labels = Record<ContactChannelKey, string>;

const ICON_PROPS = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
} as const;

export const CHANNEL_ICONS: Record<ContactChannelKey, ReactNode> = {
    email: (
        <svg {...ICON_PROPS} className="h-5 w-5">
            <rect x="3" y="5.5" width="18" height="13" rx="2"/>
            <path d="M3.5 7l8.5 6 8.5-6"/>
        </svg>
    ),
    whatsapp: (
        <svg {...ICON_PROPS} className="h-5 w-5">
            <path d="M20.5 11.7a8.4 8.4 0 0 1-12.5 7.4L3.5 20.5l1.4-4.4a8.4 8.4 0 1 1 15.6-4.4z"/>
            <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5"/>
        </svg>
    ),
    phone: (
        <svg {...ICON_PROPS} className="h-5 w-5">
            <path
                d="M6.5 3.5h3l1.8 4.4-2.1 1.5a11.5 11.5 0 0 0 5.4 5.4l1.5-2.1 4.4 1.8v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z"/>
        </svg>
    ),
};

/**
 * 深蓝背景上的联系渠道列表（邮箱 / WhatsApp / 电话）。
 * 无外框：仅图标 + 文字，靠留白与间距区分；hover 时图标转品牌橙、箭头右移。
 * 在 Footer 与关于我们页面共用，保证视觉与数据一致；标签由调用方注入。
 */
export default function ContactChannels({labels}: { labels: Labels }) {
    return (
        <div className="flex w-full max-w-[480px] flex-col">
            {CONTACT_CHANNELS.map((channel) => (
                <a
                    key={channel.key}
                    href={channel.href}
                    {...(channel.external ? {target: "_blank", rel: "noopener"} : {})}
                    className="group flex items-center gap-3 py-3"
                >
          <span
              className="grid h-9 w-9 shrink-0 place-items-center text-white/70 transition-colors duration-200 group-hover:text-[#FF671F]">
            {CHANNEL_ICONS[channel.key]}
          </span>
                    <span className="min-w-0">
            <span className="mb-0.5 block text-[10px] font-medium uppercase tracking-[0.14em] text-white/50">
              {labels[channel.key]}
            </span>
            <span className="block truncate text-sm font-medium text-white underline-offset-4 group-hover:underline">
              {channel.value}
            </span>
          </span>
                    <span
                        className="ml-auto shrink-0 text-white/40 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-white/80">
            <svg {...ICON_PROPS} className="h-4 w-4">
              <path d="M7 17L17 7M8 7h9v9"/>
            </svg>
          </span>
                </a>
            ))}
        </div>
    );
}
