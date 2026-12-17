import type {ReactElement} from "react";

export type CardIconName =
    | "supplier"
    | "production"
    | "shipment"
    | "furniture"
    | "construction"
    | "led"
    | "casino"
    | "robotics"
    | "understand"
    | "source"
    | "verify"
    | "deliver";

/** 01 合作板块沿用原 48×48 线性图标样式。 */
const SQUARE_ATTRS = {
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "#002D62",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
} as const;

/** 02 采购品类 / 03 流程：直接复刻 oceania-sourcing.com 的 SVG 图标（160×120）。 */
const OCEANIA_ATTRS = {
    viewBox: "0 0 160 120",
    fill: "none",
    stroke: "#002D62",
    strokeWidth: 2.4,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
} as const;

const ICONS: Record<CardIconName, ReactElement> = {
    supplier: (
        <svg {...SQUARE_ATTRS} aria-hidden="true">
            <path d="M4 41h40"/>
            <path d="M6 38V25l8 5v-5l8 5V17h6v21"/>
            <rect x="14" y="30" width="5" height="5" fill="#E7EFF8"/>
            <circle cx="34" cy="30" r="5.5" fill="#FFFFFF"/>
            <path d="M38 34l4 4"/>
            <circle cx="41" cy="11" r="2.3" fill="#FF671F" stroke="none"/>
        </svg>
    ),
    production: (
        <svg {...SQUARE_ATTRS} aria-hidden="true">
            <path d="M24 5l15 5.5V26c0 7.6-6.2 12.8-15 16-8.8-3.2-15-8.4-15-16V10.5z" fill="#E7EFF8"/>
            <path d="M17 23.5l5 5 9.5-10"/>
            <circle cx="38.5" cy="9" r="2.3" fill="#FF671F" stroke="none"/>
        </svg>
    ),
    shipment: (
        <svg {...SQUARE_ATTRS} aria-hidden="true">
            <rect x="4" y="14" width="27" height="16" rx="2" fill="#E7EFF8"/>
            <path d="M13 14v16M22 14v16"/>
            <circle cx="11" cy="35" r="2.6" fill="#FFFFFF"/>
            <circle cx="24" cy="35" r="2.6" fill="#FFFFFF"/>
            <path d="M35 19h5M37 15l4 4-4 4"/>
            <circle cx="42" cy="10" r="2.3" fill="#FF671F" stroke="none"/>
        </svg>
    ),
    furniture: (
        <svg {...OCEANIA_ATTRS}>
            <rect x="111" y="18" width="31" height="84" rx="4" fill="#f2f6fa"/>
            <path d="M111 49h31m-24-20v10m0 19v17"/>
            <path d="M26 65V49a7 7 0 0 1 7-7h49a7 7 0 0 1 7 7v16"/>
            <path d="M18 66a6 6 0 0 1 12 0v13h54V66a6 6 0 0 1 12 0v28H18V66Z" fill="#f2f6fa"/>
            <path d="M24 94v8m66-8v8M30 69h54M57 42v27"/>
            <path d="M38 55h11m16 0h11" stroke="#FF671F"/>
        </svg>
    ),
    construction: (
        <svg {...OCEANIA_ATTRS}>
            <path d="M77 102V32l29-16 29 16v70H77Z" fill="#f2f6fa"/>
            <path d="M89 102V49h34v53m-34-37h34m-34 18h34m-17-34v53M77 32h58"/>
            <path d="M17 83h49v9H17Zm0 10h49v9H17ZM20 63h11v17H20Zm17-17h11v34H37Zm17 9h11v25H54Z" fill="#f2f6fa"/>
            <path d="M17 102h126"/>
            <path d="M87 32h18m5 0h15M17 88h49" stroke="#FF671F"/>
        </svg>
    ),
    led: (
        <svg {...OCEANIA_ATTRS}>
            <rect x="18" y="20" width="124" height="80" rx="1" fill="#f2f6fa"/>
            <path d="M49 20v80m31-80v80m31-80v80M18 46.67h124M18 73.33h124"/>
            <g fill="#FF671F" stroke="none">
                <rect x="25" y="32" width="4" height="4"/>
                <rect x="33" y="32" width="4" height="4"/>
                <rect x="33" y="40" width="4" height="4"/>
                <rect x="41" y="40" width="4" height="4"/>
                <rect x="56" y="51" width="4" height="4"/>
                <rect x="64" y="51" width="4" height="4"/>
                <rect x="64" y="59" width="4" height="4"/>
                <rect x="72" y="59" width="4" height="4"/>
                <rect x="87" y="62" width="4" height="4"/>
                <rect x="95" y="62" width="4" height="4"/>
                <rect x="95" y="70" width="4" height="4"/>
                <rect x="103" y="70" width="4" height="4"/>
                <rect x="118" y="80" width="4" height="4"/>
                <rect x="126" y="80" width="4" height="4"/>
                <rect x="126" y="88" width="4" height="4"/>
            </g>
        </svg>
    ),
    casino: (
        <svg {...OCEANIA_ATTRS}>
            <rect x="24" y="19" width="47" height="83" rx="4" fill="#f2f6fa"/>
            <rect x="31" y="28" width="33" height="39" rx="2"/>
            <path d="M31 91h33m-30-11h17m-20-6h33M91 31h35l12 12v59H91V31Z" fill="#f2f6fa"/>
            <path d="M126 31v12h12M100 60h28m-28 0 9-9m-9 9 9 9M100 89h28m-28 0v-9m28 9v-9M107 76h14"/>
            <circle cx="59" cy="80" r="3" fill="#FF671F" stroke="none"/>
            <path d="M104 48h14" stroke="#FF671F"/>
        </svg>
    ),
    robotics: (
        <svg {...OCEANIA_ATTRS}>
            <path d="M76 22v-9"/>
            <circle cx="76" cy="10" r="4" fill="#FF671F" stroke="none"/>
            <rect x="39" y="23" width="74" height="57" rx="14" fill="#f2f6fa"/>
            <path d="M39 45H25v22h14m74-22h13v22h-13M52 80v21m0 0h18m17-21v21m0 0h14M62 65h28"/>
            <circle cx="60" cy="45" r="4" fill="#002D62" stroke="none"/>
            <circle cx="92" cy="45" r="4" fill="#002D62" stroke="none"/>
            <rect x="112" y="82" width="25" height="24" rx="2" fill="#fff"/>
            <path d="M119 88h11v12h-11Zm-3-6v-5m8 5v-5m8 5v-5m-16 29v5m8-5v5m8-5v5m-20-24h-5m5 8h-5m30-8h5m-5 8h5"/>
            <path d="M119 94h11" stroke="#FF671F"/>
        </svg>
    ),
    understand: (
        <svg {...OCEANIA_ATTRS}>
            <path d="m43 34 18 14m-18 39 18-16m42-12 19-6" stroke="#8ca8c3"/>
            <circle cx="29" cy="24" r="16" fill="#f2f6fa"/>
            <circle cx="29" cy="96" r="14" fill="#f2f6fa"/>
            <circle cx="137" cy="48" r="13" fill="#f2f6fa"/>
            <path d="M60 85V48l17 9V44l18 11V35h12v50H60Z" fill="#f2f6fa"/>
            <path d="M67 69h6m8 0h6m8 0h6M76 85V75h14v10M22 24h14m-7-7v14M23 96l4 4 8-9"/>
            <path d="m131 48 4 4 8-9" stroke="#FF671F"/>
            <path d="M60 91h47" stroke="#FF671F"/>
        </svg>
    ),
    source: (
        <svg {...OCEANIA_ATTRS}>
            <path d="M51 45H28v27m81-27h23v27" stroke="#8ca8c3"/>
            <path d="M55 14h37l15 15v75H55V14Z" fill="#f2f6fa"/>
            <path d="M92 14v15h15M65 41h31M65 55h19M65 69h31M65 83h19"/>
            <rect x="13" y="72" width="30" height="26" rx="4" fill="#fff"/>
            <rect x="117" y="72" width="30" height="26" rx="4" fill="#fff"/>
            <path d="M20 80h16m-16 9h10m94-9h16m-16 9h10"/>
            <path d="m88 84 4 4 8-10" stroke="#FF671F"/>
        </svg>
    ),
    verify: (
        <svg {...OCEANIA_ATTRS}>
            <path d="M68 14 105 27v31c0 26-37 44-37 44S31 84 31 58V27l37-13Z" fill="#f2f6fa"/>
            <path d="m48 52 14 14 25-29"/>
            <circle cx="111" cy="80" r="19" fill="#fff"/>
            <path d="m124 94 16 16"/>
            <path d="m102 80 6 6 12-13" stroke="#FF671F"/>
        </svg>
    ),
    deliver: (
        <svg {...OCEANIA_ATTRS}>
            <path d="M18 53h50v50H18Zm0 23h50M43 53v50" fill="#f2f6fa"/>
            <path d="M28 29h40v24H28Zm20 0v24M81 45h61v58H81Z" fill="#f2f6fa"/>
            <path d="M89 52v44m10-44v44m10-44v44m10-44v44m10-44v44M15 109h130M26 84h9m15 0h9"/>
            <path d="M81 36h61M92 29h38" stroke="#FF671F"/>
        </svg>
    ),
};

type Props = {
    name: CardIconName;
};

export default function CardIcon({name}: Props) {
    return ICONS[name];
}
