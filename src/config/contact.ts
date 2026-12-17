export type ContactChannelKey = "email" | "whatsapp" | "phone";

export type ContactChannel = {
    key: ContactChannelKey;
    href: string;
    value: string;
    external?: boolean;
};

/**
 * 全站统一的联系渠道（跨境 B2B 客户主要使用 Email 与 WhatsApp）。
 * 展示层标签由调用方按各自 i18n 命名空间传入，避免数据源与文案耦合。
 */
export const CONTACT_CHANNELS: ContactChannel[] = [
    {
        key: "email",
        href: "mailto:support@oceania-sourcing.com",
        value: "support@oceania-sourcing.com",
    },
    {
        key: "whatsapp",
        href: "https://wa.me/68987087317",
        value: "+689 87087317",
        external: true,
    },
    {
        key: "phone",
        href: "tel:+8615920156424",
        value: "+86 159 2015 6424",
    },
];
