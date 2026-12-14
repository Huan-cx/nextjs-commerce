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

const SOFT = "#EAF2FA";
const ACCENT = "#F5822B";
const NAVY = "#123A5E";
const WHITE = "#FFFFFF";

const ICONS: Record<CardIconName, ReactElement> = {
    supplier: (
        <>
            <path d="M4 41h40"/>
            <path d="M6 38V25l8 5v-5l8 5V17h6v21"/>
            <rect x="14" y="30" width="5" height="5" fill={SOFT}/>
            <circle cx="34" cy="30" r="5.5" fill={WHITE}/>
            <path d="M38 34l4 4"/>
            <circle cx="41" cy="11" r="2.3" fill={ACCENT} stroke="none"/>
        </>
    ),
    production: (
        <>
            <path d="M24 5l15 5.5V26c0 7.6-6.2 12.8-15 16-8.8-3.2-15-8.4-15-16V10.5z" fill={SOFT}/>
            <path d="M17 23.5l5 5 9.5-10"/>
            <circle cx="38.5" cy="9" r="2.3" fill={ACCENT} stroke="none"/>
        </>
    ),
    shipment: (
        <>
            <rect x="4" y="14" width="27" height="16" rx="2" fill={SOFT}/>
            <path d="M13 14v16M22 14v16"/>
            <circle cx="11" cy="35" r="2.6" fill={WHITE}/>
            <circle cx="24" cy="35" r="2.6" fill={WHITE}/>
            <path d="M35 19h5M37 15l4 4-4 4"/>
            <circle cx="42" cy="10" r="2.3" fill={ACCENT} stroke="none"/>
        </>
    ),
    furniture: (
        <>
            <rect x="7" y="23" width="7" height="11" rx="2" fill={SOFT}/>
            <rect x="34" y="23" width="7" height="11" rx="2" fill={SOFT}/>
            <rect x="11" y="16" width="26" height="12" rx="3" fill={SOFT}/>
            <rect x="12" y="24" width="24" height="8" rx="2" fill={WHITE}/>
            <path d="M11 34v5M37 34v5"/>
            <circle cx="42" cy="9" r="2.3" fill={ACCENT} stroke="none"/>
        </>
    ),
    construction: (
        <>
            <path d="M6 40V23L24 10l18 13v17"/>
            <path d="M3 40h42"/>
            <rect x="20" y="28" width="8" height="12" fill={SOFT}/>
            <rect x="11" y="26" width="6" height="6" fill={SOFT}/>
            <rect x="31" y="26" width="6" height="6" fill={SOFT}/>
            <circle cx="40" cy="10" r="2.3" fill={ACCENT} stroke="none"/>
        </>
    ),
    led: (
        <>
            <rect x="5" y="10" width="38" height="25" rx="2.5" fill={SOFT}/>
            <rect x="10" y="15" width="6" height="6" fill={WHITE} stroke="none"/>
            <rect x="19" y="15" width="6" height="6" fill={WHITE} stroke="none"/>
            <rect x="10" y="24" width="15" height="6" fill={WHITE} stroke="none"/>
            <path d="M24 35v7M16 42h16"/>
            <circle cx="38" cy="6" r="2.3" fill={ACCENT} stroke="none"/>
        </>
    ),
    casino: (
        <>
            <rect x="8" y="12" width="24" height="24" rx="5" fill={SOFT}/>
            <circle cx="14.5" cy="18.5" r="1.7" fill={NAVY} stroke="none"/>
            <circle cx="25.5" cy="18.5" r="1.7" fill={NAVY} stroke="none"/>
            <circle cx="20" cy="24" r="1.7" fill={NAVY} stroke="none"/>
            <circle cx="14.5" cy="29.5" r="1.7" fill={NAVY} stroke="none"/>
            <circle cx="25.5" cy="29.5" r="1.7" fill={NAVY} stroke="none"/>
            <path d="M36 14a10 10 0 0 1 0 20"/>
            <circle cx="39" cy="9" r="2.3" fill={ACCENT} stroke="none"/>
        </>
    ),
    robotics: (
        <>
            <rect x="14" y="36" width="20" height="5" rx="2" fill={SOFT}/>
            <path d="M24 36V24"/>
            <circle cx="24" cy="22.5" r="2.6" fill={WHITE}/>
            <path d="M25.5 20.5l9-6"/>
            <circle cx="36" cy="13" r="2.6" fill={WHITE}/>
            <path d="M37 11l4-2M38 14l4 1.5"/>
            <circle cx="11" cy="30" r="2.3" fill={ACCENT} stroke="none"/>
        </>
    ),
    understand: (
        <>
            <path d="M9 7h19l7 7v27H9z" fill={SOFT}/>
            <path d="M28 7v7h7"/>
            <path d="M15 20h14M15 26h14M15 32h7"/>
            <path
                d="M31 29h9a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-4l-4 3v-3h-1a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2z"
                fill={WHITE}
            />
            <circle cx="42" cy="8" r="2.3" fill={ACCENT} stroke="none"/>
        </>
    ),
    source: (
        <>
            <rect x="6" y="9" width="22" height="30" rx="2.5" fill={SOFT}/>
            <path d="M12 16h10M12 22h10M12 28h6"/>
            <circle cx="33" cy="29" r="6.5" fill={WHITE}/>
            <path d="M37.8 33.8L42 38"/>
            <circle cx="39" cy="11" r="2.3" fill={ACCENT} stroke="none"/>
        </>
    ),
    verify: (
        <>
            <rect x="6" y="7" width="27" height="33" rx="2.5" fill={SOFT}/>
            <path d="M12 16l2.4 2.4L19 14"/>
            <path d="M12 25l2.4 2.4L19 23"/>
            <path d="M23 16h5M23 25h5"/>
            <circle cx="36" cy="34" r="6" fill={WHITE}/>
            <path d="M33.5 34l2 2 3.5-4"/>
            <circle cx="40" cy="9" r="2.3" fill={ACCENT} stroke="none"/>
        </>
    ),
    deliver: (
        <>
            <path d="M4 14h20v17H4z" fill={SOFT}/>
            <path d="M24 19h6l5 5v7h-11"/>
            <circle cx="11" cy="33" r="3" fill={WHITE}/>
            <circle cx="28" cy="33" r="3" fill={WHITE}/>
            <path d="M4 38h40"/>
            <circle cx="40" cy="11" r="2.3" fill={ACCENT} stroke="none"/>
        </>
    ),
};

type Props = {
    name: CardIconName;
};

export default function CardIcon({name}: Props) {
    return (
        <svg
            viewBox="0 0 48 48"
            fill="none"
            stroke="#2F6FA8"
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {ICONS[name]}
        </svg>
    );
}
