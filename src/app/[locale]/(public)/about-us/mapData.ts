export const MAP_WIDTH = 1000;
export const MAP_HEIGHT = 500;

export type Region = "pacific" | "europe" | "africa" | "middle-east";
export type FlagKey = "pf" | "cl" | "fr" | "ch" | "be" | "cg" | "ci" | "ae";

export type ClientLocationKey =
    | "tahiti"
    | "nukuHiva"
    | "rapaNui"
    | "france"
    | "corsica"
    | "switzerland"
    | "belgium"
    | "brazzaville"
    | "abidjan"
    | "dubai";

export type ClientLocation = {
    id: number;
    key: ClientLocationKey;
    region: Region;
    lon: number;
    lat: number;
    flag: FlagKey;
};

export const project = ([lon, lat]: [number, number]): [number, number] => [
    ((lon + 180) * MAP_WIDTH) / 360,
    ((90 - lat) * MAP_HEIGHT) / 180,
];

export const toPath = (coords: [number, number][]) =>
    coords
        .map((c, i) => {
            const [x, y] = project(c);
            return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
        })
        .join(" ") + " Z";

/* Stylised coastline polygons — equirectangular projection (design draft geometry). */
const LAND: [number, number][][] = [
    /* North & Central America */
    [
        [-166, 66], [-164, 69], [-158, 70.5], [-152, 70.8], [-146, 70], [-140, 69.8], [-134, 69.5], [-128, 70], [-122, 70],
        [-116, 69], [-110, 68.5], [-104, 68.5], [-98, 69], [-92, 68.5], [-86, 67.5], [-82, 65], [-80, 62], [-78, 58], [-77, 54],
        [-79, 51], [-78, 48], [-72, 47], [-66, 45], [-70, 42], [-74, 40], [-76, 37], [-76, 35], [-81, 31], [-80, 25], [-82, 27],
        [-84, 30], [-88, 30], [-90, 29], [-94, 29], [-97, 26], [-97, 22], [-95, 18], [-92, 16], [-88, 16], [-84, 11], [-80, 9],
        [-78, 8], [-83, 9], [-87, 13], [-92, 15], [-96, 16], [-105, 20], [-110, 24], [-114, 28], [-117, 32], [-121, 35], [-124, 40],
        [-124, 46], [-125, 49], [-130, 54], [-135, 58], [-140, 60], [-146, 61], [-152, 59], [-158, 56], [-162, 58], [-165, 61],
    ],
    /* Greenland */
    [[-45, 83], [-32, 82], [-24, 78], [-20, 72], [-24, 67], [-32, 64], [-40, 60], [-44, 60], [-50, 63], [-54, 68], [-58, 73], [-56, 78], [-50, 81]],
    /* South America */
    [
        [-77, 11], [-71, 12], [-65, 11], [-60, 9], [-55, 6], [-52, 4], [-50, 0], [-44, -2], [-38, -5], [-35, -8], [-37, -12], [-39, -16],
        [-40, -21], [-42, -23], [-48, -25], [-53, -34], [-57, -38], [-62, -40], [-65, -45], [-68, -50], [-70, -55], [-66, -55],
        [-64, -50], [-72, -45], [-74, -40], [-73, -35], [-71, -30], [-70, -23], [-71, -18], [-76, -14], [-79, -8], [-81, -5], [-80, 0], [-78, 5], [-77, 8],
    ],
    /* Africa */
    [
        [-17, 15], [-16, 20], [-17, 25], [-13, 27], [-10, 30], [-9, 33], [-5, 36], [0, 36], [5, 37], [10, 37], [11, 34], [16, 32], [20, 31],
        [25, 32], [30, 31], [32, 31], [34, 28], [37, 22], [39, 18], [43, 12], [48, 12], [51, 11], [51, 5], [47, 2], [42, -1], [40, -5], [40, -10],
        [40, -16], [38, -19], [35, -24], [32, -27], [30, -31], [27, -34], [22, -34], [18, -34], [15, -27], [13, -23], [12, -17], [10, -12],
        [9, -5], [9, 0], [6, 4], [2, 5], [-3, 5], [-8, 4], [-12, 6], [-15, 9],
    ],
    /* Eurasia */
    [
        [-9, 43], [-9, 38], [-6, 36], [-2, 36], [0, 39], [3, 42], [8, 44], [12, 42], [16, 41], [19, 40], [23, 38], [26, 38], [27, 41], [29, 41],
        [32, 36], [36, 36], [35, 33], [35, 30], [34, 28], [32, 31], [35, 28], [38, 22], [43, 13], [48, 13], [51, 17], [56, 24], [58, 22],
        [62, 25], [67, 24], [70, 21], [73, 16], [77, 8], [80, 10], [81, 16], [87, 21], [89, 22], [92, 21], [94, 16], [97, 16], [98, 12],
        [100, 8], [103, 1], [105, 8], [108, 11], [109, 15], [107, 20], [110, 21], [114, 22], [117, 24], [121, 29], [122, 32], [121, 35],
        [122, 39], [125, 40], [128, 35], [129, 38], [128, 42], [131, 43], [135, 45], [140, 46], [143, 44], [140, 42], [139, 38], [137, 36],
        [136, 35], [140, 34], [142, 39], [145, 44], [142, 45], [146, 48], [150, 54], [155, 57], [160, 60], [163, 58], [162, 55], [158, 52],
        [156, 50], [160, 48], [163, 57], [168, 60], [170, 66], [178, 67], [180, 65], [180, 70], [175, 71], [170, 73], [160, 74], [150, 75],
        [140, 73], [130, 73], [120, 74], [110, 76], [100, 77], [90, 77], [80, 75], [70, 73], [65, 71], [60, 70], [55, 69], [50, 69], [45, 68],
        [40, 68], [35, 70], [30, 70], [25, 71], [20, 70], [15, 68], [12, 65], [10, 63], [10, 60], [8, 58], [5, 58], [6, 53], [4, 52], [3, 51],
        [0, 49], [-2, 48], [-4, 48], [-1, 46], [-2, 44],
    ],
    /* British Isles */
    [[-5, 58], [-3, 58], [0, 54], [1, 52], [0, 51], [-2, 51], [-5, 50], [-6, 52], [-5, 54], [-3, 55]],
    [[-10, 54], [-6, 55], [-6, 52], [-10, 52]],
    /* Iceland */
    [[-24, 65], [-14, 66], [-14, 64], [-22, 63]],
    /* Japan */
    [[130, 33], [135, 34], [140, 36], [142, 40], [145, 44], [144, 45], [141, 42], [139, 38], [136, 36], [133, 34]],
    /* Australia + Tasmania + New Zealand */
    [
        [114, -22], [114, -26], [115, -34], [118, -35], [123, -34], [129, -32], [134, -33], [138, -35], [141, -38], [146, -39], [150, -37],
        [153, -31], [153, -27], [151, -24], [146, -19], [142, -11], [136, -12], [131, -11], [126, -14], [122, -17], [117, -20],
    ],
    [[145, -41], [148, -41], [148, -43], [145, -43]],
    [[173, -35], [175, -37], [178, -38], [177, -40], [174, -41], [172, -43], [170, -46], [167, -46], [169, -43], [171, -41], [173, -38]],
    /* Madagascar */
    [[49, -12], [50, -15], [50, -19], [47, -25], [45, -25], [44, -20], [44, -16], [46, -13]],
    /* South-East Asia & Oceania */
    [[95, 5], [98, 4], [103, -6], [105, -6], [100, 0], [97, 3]],
    [[105, -6], [114, -8], [114, -9], [105, -7]],
    [[109, 2], [117, 4], [119, 0], [116, -4], [110, -3]],
    [[119, 1], [125, 1], [125, -5], [122, -5], [120, -2]],
    [[131, -1], [141, -3], [147, -6], [150, -10], [143, -9], [137, -8], [131, -4]],
    [[120, 18], [122, 18], [126, 7], [125, 5], [121, 13]],
    [[80, 9], [82, 8], [81, 6], [80, 7]],
    /* Caribbean */
    [[-84, 22], [-78, 23], [-74, 20], [-80, 21]],
];

const ISLANDS: [number, number, number][] = [
    [-157.9, 21.5, 2.2], [-155.5, 19.6, 1.3], [-149.4, -17.6, 1.1], [-140.1, -8.9, 0.8], [-109.4, -27.1, 0.8],
    [178.4, -18.1, 1.2], [-172.0, -13.8, 0.6], [166.9, -22.3, 0.8], [-63.1, 18.2, 0.7], [-61.0, 14.6, 0.6],
    [57.5, -20.3, 0.6], [55.5, -21.1, 0.6], [-21.9, 64.1, 1.2], [-8.0, 53.0, 0.8], [9.0, 42.1, 0.7],
];

export const CLIENT_LOCATIONS: ClientLocation[] = [
    {id: 1, key: "tahiti", region: "pacific", lon: -149.57, lat: -17.65, flag: "pf"},
    {id: 2, key: "nukuHiva", region: "pacific", lon: -140.1, lat: -8.9, flag: "pf"},
    {id: 3, key: "rapaNui", region: "pacific", lon: -109.36, lat: -27.12, flag: "cl"},
    {id: 4, key: "france", region: "europe", lon: 2.2, lat: 46.6, flag: "fr"},
    {id: 5, key: "corsica", region: "europe", lon: 9.0, lat: 42.15, flag: "fr"},
    {id: 6, key: "switzerland", region: "europe", lon: 8.2, lat: 46.8, flag: "ch"},
    {id: 7, key: "belgium", region: "europe", lon: 4.5, lat: 50.8, flag: "be"},
    {id: 8, key: "brazzaville", region: "africa", lon: 15.28, lat: -4.26, flag: "cg"},
    {id: 9, key: "abidjan", region: "africa", lon: -4.02, lat: 5.35, flag: "ci"},
    {id: 10, key: "dubai", region: "middle-east", lon: 55.27, lat: 25.2, flag: "ae"},
];

export const SHENZHEN: [number, number] = [114.06, 22.54];

export const LAND_PATHS = LAND.map(toPath);

export const GRATICULE_LINES = (() => {
    const lines: { x1: number; y1: number; x2: number; y2: number }[] = [];
    for (let lon = -150; lon <= 150; lon += 30) {
        const x = project([lon, 0])[0];
        lines.push({x1: x, y1: 0, x2: x, y2: MAP_HEIGHT});
    }
    for (let lat = -60; lat <= 60; lat += 30) {
        const y = project([0, lat])[1];
        lines.push({x1: 0, y1: y, x2: MAP_WIDTH, y2: y});
    }
    return lines;
})();

export const ISLAND_DOTS = ISLANDS.map(([lon, lat, r]) => {
    const [x, y] = project([lon, lat]);
    return {x, y, r};
});

export const [HUB_X, HUB_Y] = project(SHENZHEN);

export const ROUTES = CLIENT_LOCATIONS.map((loc) => {
    const [x, y] = project([loc.lon, loc.lat]);
    const mx = (HUB_X + x) / 2;
    const my = (HUB_Y + y) / 2 - Math.abs(x - HUB_X) * 0.18;
    return {
        id: loc.id,
        region: loc.region,
        d: `M${HUB_X},${HUB_Y} Q${mx},${my} ${x.toFixed(1)},${y.toFixed(1)}`,
    };
});

export const PINS = CLIENT_LOCATIONS.map((loc) => {
    const [x, y] = project([loc.lon, loc.lat]);
    return {
        ...loc,
        x,
        y,
        left: `${(x / 10).toFixed(2)}%`,
        top: `${(y / 5).toFixed(2)}%`,
    };
});

export const FLAGS: Record<FlagKey, string> = {
    pf: `<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#fff"/><rect width="10" height="20" fill="#0a3d91"/><rect x="20" width="10" height="20" fill="#e03c31"/><circle cx="15" cy="10" r="3.1" fill="#f2c94c"/></svg>`,
    cl: `<svg viewBox="0 0 30 20"><rect width="30" height="10" fill="#fff"/><rect y="10" width="30" height="10" fill="#d52b1e"/><rect width="10" height="10" fill="#0039a6"/><path d="M5 2.4l1 2.1 2.3.3-1.7 1.6.4 2.3L5 7.6 3 8.7l.4-2.3L1.7 4.8 4 4.5z" fill="#fff"/></svg>`,
    fr: `<svg viewBox="0 0 30 20"><rect width="10" height="20" fill="#002395"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#ed2939"/></svg>`,
    ch: `<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#d52b1e"/><rect x="13" y="4" width="4" height="12" fill="#fff"/><rect x="9" y="8" width="12" height="4" fill="#fff"/></svg>`,
    be: `<svg viewBox="0 0 30 20"><rect width="10" height="20" fill="#111"/><rect x="10" width="10" height="20" fill="#fae042"/><rect x="20" width="10" height="20" fill="#ed2939"/></svg>`,
    cg: `<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#009543"/><path d="M0 20L30 0v20z" fill="#dc241f"/><path d="M0 20L30 0H18L0 12z" fill="#fbde4a"/></svg>`,
    ci: `<svg viewBox="0 0 30 20"><rect width="10" height="20" fill="#f77f00"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#009e60"/></svg>`,
    ae: `<svg viewBox="0 0 30 20"><rect width="30" height="6.7" fill="#00732f"/><rect y="6.7" width="30" height="6.6" fill="#fff"/><rect y="13.3" width="30" height="6.7" fill="#111"/><rect width="8" height="20" fill="#ff0000"/></svg>`,
};

/* Inset maps reuse the world geometry, cropped by viewBox. */
export const EUROPE_VIEWBOX = "471 90 82 64";
export const PACIFIC_VIEWBOX = "64 232 164 106";
export const EUROPE_PIN_IDS = [4, 5, 6, 7];
export const PACIFIC_PIN_IDS = [1, 2, 3];
