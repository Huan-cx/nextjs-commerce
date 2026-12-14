"use client";

import {useMemo, useState} from "react";
import clsx from "clsx";
import {
  type ClientLocation,
  FLAGS,
  GRATICULE_LINES,
  HUB_X,
  HUB_Y,
  ISLAND_DOTS,
  LAND_PATHS,
  MAP_HEIGHT,
  MAP_WIDTH,
  PINS,
  type Region,
  ROUTES,
} from "./mapData";
import styles from "./AboutUs.module.css";

export type MapLocation = ClientLocation & { name: string; country: string };

export type MapLabels = {
    all: string;
    pacific: string;
    europe: string;
    africa: string;
    middleEast: string;
    hub: string;
    ariaWorld: string;
    ariaShow: string;
    legendClient: string;
    legendRoute: string;
    legendIllustrative: string;
    footnote: string;
};

type Props = {
    locations: MapLocation[];
    labels: MapLabels;
};

type Filter = "all" | Region;

/** Label side and vertical nudge per market, so clustered European pins fan out. */
const PLACEMENT: Record<number, { side: "left" | "right"; dy: number }> = {
    1: {side: "right", dy: 0},
    2: {side: "left", dy: -2},
    3: {side: "right", dy: 6},
    4: {side: "left", dy: -18},
    5: {side: "right", dy: 26},
    6: {side: "right", dy: -2},
    7: {side: "right", dy: -46},
    8: {side: "right", dy: 0},
    9: {side: "left", dy: -6},
    10: {side: "left", dy: 18},
};

const FILTERS: {
    key: Filter;
    labelKey: keyof Pick<MapLabels, "all" | "pacific" | "europe" | "africa" | "middleEast">;
}[] = [
    {key: "all", labelKey: "all"},
    {key: "pacific", labelKey: "pacific"},
    {key: "europe", labelKey: "europe"},
    {key: "africa", labelKey: "africa"},
    {key: "middle-east", labelKey: "middleEast"},
];

export default function ClientMap({locations, labels}: Props) {
    const [filter, setFilter] = useState<Filter>("all");
    const [activeId, setActiveId] = useState<number | null>(null);

    const byId = useMemo(() => new Map(locations.map((location) => [location.id, location])), [locations]);
    const isDimmed = (region: Region) => filter !== "all" && region !== filter;

    const select = (id: number | null) => setActiveId(id);

    return (
        <>
            <div
                className={clsx(styles.chips, styles.reveal)}
                data-reveal
                data-delay="2"
                role="group"
                aria-label={labels.all}
            >
                {FILTERS.map(({key, labelKey}) => (
                    <button
                        key={key}
                        type="button"
                        className={clsx(styles.chip, filter === key && styles.isActive)}
                        onClick={() => setFilter(key)}
                        aria-pressed={filter === key}
                    >
                        {labels[labelKey]}
                        {key === "all" && <span style={{opacity: 0.5}}> {locations.length}</span>}
                    </button>
                ))}
            </div>

            <div className={clsx(styles.mapFrame, styles.reveal)} data-reveal>
                <div className={styles.mapCanvas}>
                    <svg
                        className={styles.world}
                        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
                        role="img"
                        aria-label={labels.ariaWorld}
                    >
                        {GRATICULE_LINES.map((line, i) => (
                            <line key={`g-${i}`} className={styles.graticule} {...line} />
                        ))}
                        {LAND_PATHS.map((d, i) => (
                            <path key={`l-${i}`} className={styles.land} d={d}/>
                        ))}
                        {ISLAND_DOTS.map((dot, i) => (
                            <circle key={`i-${i}`} cx={dot.x} cy={dot.y} r={dot.r} fill="#c9d7e6"/>
                        ))}
                        {ROUTES.map((route) => (
                            <path
                                key={`r-${route.id}`}
                                className={clsx(styles.route, isDimmed(route.region) && styles.isDim)}
                                d={route.d}
                            />
                        ))}
                        <circle cx={HUB_X} cy={HUB_Y} r="7" fill="none" stroke="#c4d5e6" strokeWidth={1}/>
                        <circle className={styles.hub} cx={HUB_X} cy={HUB_Y} r="3.2"/>
                    </svg>

                    <div className={styles.pinLayer}>
                        {PINS.map((pin) => {
                            const location = byId.get(pin.id);
                            const placement = PLACEMENT[pin.id] ?? {side: "right", dy: 0};
                            const shiftX = placement.side === "right" ? "12px" : "calc(-100% - 12px)";

                            return (
                                <button
                                    key={pin.id}
                                    type="button"
                                    className={clsx(
                                        styles.pinLabel,
                                        activeId === pin.id && styles.isActive,
                                        isDimmed(pin.region) && styles.isDim,
                                    )}
                                    style={{
                                        left: pin.left,
                                        top: pin.top,
                                        transform: `translate(${shiftX}, calc(-50% + ${placement.dy}px))`,
                                    }}
                                    aria-label={labels.ariaShow
                                        .replace("{name}", location?.name ?? "")
                                        .replace("{country}", location?.country ?? "")}
                                    onClick={() => select(pin.id)}
                                    onMouseEnter={() => select(pin.id)}
                                    onMouseLeave={() => select(null)}
                                    onFocus={() => select(pin.id)}
                                    onBlur={() => select(null)}
                                >
                                    <span className={styles.flag} dangerouslySetInnerHTML={{__html: FLAGS[pin.flag]}}/>
                                    <span className={styles.pinText}>
                    <b>{location?.name}</b>
                    <small>{location?.country}</small>
                  </span>
                                </button>
                            );
                        })}
                        <span
                            className={styles.hubTag}
                            style={{left: `${(HUB_X / 10).toFixed(2)}%`, top: `${(HUB_Y / 5).toFixed(2)}%`}}
                        >
              {labels.hub}
            </span>
                    </div>
                </div>
            </div>

            <div className={clsx(styles.mapLegend, styles.reveal)} data-reveal>
        <span>
          <i className={styles.dot}/>
            {labels.legendClient}
        </span>
                <span>
          <i className={styles.ln}/>
                    {labels.legendRoute}
        </span>
                <span>{labels.legendIllustrative}</span>
            </div>

            <p className={styles.mapFoot}>{labels.footnote}</p>
        </>
    );
}
