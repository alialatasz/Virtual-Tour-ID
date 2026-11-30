import { tourCheckpoints, TourCheckpoint, fortLocations } from "@/lib/tourData";

export const ARCH_PALETTE = {
  parchmentBg: "#F4ECD8",
  parchmentPanel: "#EFE4CC",
  parchmentHover: "#E5D6B6",
  limestoneLight: "#E8DAC0",
  limestoneMid: "#D4C2A3",
  cutawayCap: "#4B3A2E",
  terracottaRoof: "#8B322C",
  maroonActive: "#7B1E26",
  crimsonActive: "#7B1E26",
  emeraldAccent: "#065F46",
  emeraldDark: "#064E3B",
  emeraldHedge: "#1B5E46",
  lawnOlive: "#C7CCB0",
  courtyardStone: "#E1D5BC",
  pathStone: "#D7C6A5",
  cobblePlinth: "#B8A689",
  dioramaWood: "#3B241E",
  dioramaWoodTrim: "#4E2F26",
  brassAccent: "#C5A267",
  inkDark: "#2C241E",
  inkEdge: "#3D3128",
  inkMuted: "#695A4C",
  pinCream: "#FAF3E3",
  treeLeafLight: "#2A6B4F",
  treeLeafDark: "#1B4D3E",
  treeTrunk: "#5B4332",
} as const;

export type FortZoneKey =
  | "all"
  | "akses-makam"
  | "sayap-kaponier"
  | "lingkar-utara-timur"
  | "aviary"
  | "inti-barak-bastion";

export interface FortZoneGroup {
  key: Exclude<FortZoneKey, "all">;
  label: string;
  shortLabel: string;
  subtitle: string;
  focusCenter: [number, number, number];
  stepRangeText: string;
}

// Koordinat dunia 3D terpusat dari ruang vektor (1100 x 720) -> ~50 x 33 unit dunia
const WORLD_SCALE = 0.044;
const VECTOR_CENTER_X = 555;
const VECTOR_CENTER_Y = 370;

export function to3DCoord(vx: number, vy: number, elevation = 0.35): [number, number, number] {
  const x = Number(((vx - VECTOR_CENTER_X) * WORLD_SCALE).toFixed(2));
  const z = Number(((vy - VECTOR_CENTER_Y) * WORLD_SCALE).toFixed(2));
  return [x, elevation, z];
}

export const FORT_ZONE_GROUPS: FortZoneGroup[] = [
  {
    key: "akses-makam",
    label: "Gerbang, Pos & Makam Ulama",
    shortLabel: "Akses & Makam",
    subtitle: "Ruang #1 – #4",
    focusCenter: to3DCoord(295, 390, 0),
    stepRangeText: "01–07, 11–13",
  },
  {
    key: "sayap-kaponier",
    label: "Ruang Maket, Sayap & Kaponier",
    shortLabel: "Maket & Kaponier",
    subtitle: "Ruang #15 – #16",
    focusCenter: to3DCoord(375, 270, 0),
    stepRangeText: "08–10, 37–38, 47–49",
  },
  {
    key: "lingkar-utara-timur",
    label: "Paardenstal, Bastion TL & Main Gate",
    shortLabel: "Utara – Timur",
    subtitle: "Ruang #5 – #8",
    focusCenter: to3DCoord(845, 210, 0),
    stepRangeText: "14–23",
  },
  {
    key: "aviary",
    label: "Sayap Tenggara — Aviary",
    shortLabel: "Aviary (#9)",
    subtitle: "Bekas Penjara (#9)",
    focusCenter: to3DCoord(930, 575, 0),
    stepRangeText: "24–30",
  },
  {
    key: "inti-barak-bastion",
    label: "Barak, Perwira, Mushola & Bastion BL",
    shortLabel: "Kompleks Inti",
    subtitle: "Ruang #10 – #14 & Lt. 2",
    focusCenter: to3DCoord(725, 415, 0),
    stepRangeText: "31–36, 39–46",
  },
];

export interface Checkpoint3D extends TourCheckpoint {
  pos3D: [number, number, number];
  zoneKey: Exclude<FortZoneKey, "all">;
  stepCode: string;
}

export function resolveZoneKey(cp: TourCheckpoint): Exclude<FortZoneKey, "all"> {
  const s = cp.step;
  if ((s >= 1 && s <= 7) || (s >= 11 && s <= 13)) return "akses-makam";
  if ((s >= 8 && s <= 10) || s === 37 || s === 38 || s >= 47) return "sayap-kaponier";
  if (s >= 14 && s <= 23) return "lingkar-utara-timur";
  if (s >= 24 && s <= 30) return "aviary";
  return "inti-barak-bastion";
}

function resolveElevation(cp: TourCheckpoint): number {
  if (cp.step === 45 || cp.step === 46) return 2.15; // Lantai 2 Barak
  if (cp.step === 34) return 1.15; // Hall dekat Jembatan Penghubung
  if ([9, 10, 13, 15, 16, 18, 19, 23, 25, 26, 27, 28, 29, 30, 36, 40, 41, 42, 44, 48, 49].includes(cp.step)) {
    return 0.55; // Di atas lantai ruangan cutaway
  }
  return 0.36; // Jalur halaman & koridor
}

export const checkpoints3D: Checkpoint3D[] = tourCheckpoints.map((cp) => ({
  ...cp,
  pos3D: to3DCoord(cp.vx, cp.vy, resolveElevation(cp)),
  zoneKey: resolveZoneKey(cp),
  stepCode: cp.step < 10 ? `0${cp.step}` : `${cp.step}`,
}));

// Label zona utama yang ditampilkan rapi di atas bangunan 3D (tanpa bentrok)
export interface FortBuildingMarkerLabel {
  id: string;
  label: string;
  sub: string;
  zoneKey: Exclude<FortZoneKey, "all">;
  pos3D: [number, number, number];
  sceneId?: string;
  upcoming?: boolean;
}

export const FORT_3D_LABELS: FortBuildingMarkerLabel[] = [
  { id: "lbl-gerbang", label: "Gerbang (#1)", sub: "Akses Awal", zoneKey: "akses-makam", pos3D: to3DCoord(68, 672, 0.9), sceneId: "r01-gerbang" },
  { id: "lbl-checker", label: "Checker Gate (#2)", sub: "Pos Tiket", zoneKey: "akses-makam", pos3D: to3DCoord(285, 388, 1.3), sceneId: "r02-checker-gate" },
  { id: "lbl-makam", label: "Makam Ulama (#4)", sub: "Joglo & Monumen", zoneKey: "akses-makam", pos3D: to3DCoord(415, 44, 1.9), sceneId: "r08-pemakaman" },
  { id: "lbl-kaponier", label: "Kaponier (#16)", sub: "Makutoromo", zoneKey: "sayap-kaponier", pos3D: to3DCoord(139, 100, 1.65), sceneId: "r43-isi-kaponier" },
  { id: "lbl-maket", label: "Ruang Maket (#15)", sub: "Literasi 3D", zoneKey: "sayap-kaponier", pos3D: to3DCoord(540, 200, 1.65), sceneId: "r04-miniatur-denah" },
  { id: "lbl-sayap", label: "Sayap Benteng", sub: "Fasad Barat", zoneKey: "sayap-kaponier", pos3D: to3DCoord(555, 422, 1.8), sceneId: "r33-sayap-benteng" },
  { id: "lbl-paardenstal", label: "Paardenstal (#5)", sub: "Platter Cafe", zoneKey: "lingkar-utara-timur", pos3D: to3DCoord(712, 42, 1.65), sceneId: "r10-platter-cafe" },
  { id: "lbl-bastion-tl", label: "Bastion TL (#6)", sub: "Sudut Meriam", zoneKey: "lingkar-utara-timur", pos3D: to3DCoord(996, 92, 1.9), sceneId: "r13-bastion-timur-laut" },
  { id: "lbl-blok7", label: "Blok Timur (#7)", sub: "Segera Hadir", zoneKey: "lingkar-utara-timur", pos3D: to3DCoord(956, 204, 1.3), upcoming: true },
  { id: "lbl-main-gate", label: "Main Gate (#8)", sub: "Sinema Lama", zoneKey: "lingkar-utara-timur", pos3D: to3DCoord(1060, 366, 1.7), sceneId: "r18-main-gate-sinema" },
  { id: "lbl-aviary", label: "Aviary (#9)", sub: "Bekas Penjara", zoneKey: "aviary", pos3D: to3DCoord(918, 560, 1.65), sceneId: "r21-isi-aviary" },
  { id: "lbl-barak", label: "Lorong Barak (#11)", sub: "Arcade Kembar", zoneKey: "inti-barak-bastion", pos3D: to3DCoord(796, 232, 1.8), sceneId: "r27-isi-barak" },
  { id: "lbl-hall", label: "Hall Jembatan (#12)", sub: "Penghubung", zoneKey: "inti-barak-bastion", pos3D: to3DCoord(712, 232, 2.2), sceneId: "r29-isi-barak-hall-jembatan" },
  { id: "lbl-lt2", label: "Lantai 2 Barak", sub: "Selasar Atas", zoneKey: "inti-barak-bastion", pos3D: to3DCoord(706, 405, 2.75), sceneId: "r41-isi-lantai2-barak" },
  { id: "lbl-perwira", label: "Rumah Perwira (#10)", sub: "Archaeological Park", zoneKey: "inti-barak-bastion", pos3D: to3DCoord(835, 390, 1.55), sceneId: "r35-isi-rumah-perwira" },
  { id: "lbl-mushola", label: "Mushola / Dapur (#13)", sub: "Cerobong Asap", zoneKey: "inti-barak-bastion", pos3D: to3DCoord(636, 444, 1.85), sceneId: "r31-mushola-bekas-dapur" },
  { id: "lbl-bastion-bl", label: "Bastion Barat Laut (#14)", sub: "Vauban Zig-Zag", zoneKey: "inti-barak-bastion", pos3D: to3DCoord(540, 622, 1.85), sceneId: "r39-bastion-barat-laut" },
];

export const ROUTE_SEGMENTS_3D: { steps: number[]; elevate?: boolean }[] = [
  { steps: [1, 2, 3, 4, 5, 6, 7] },
  { steps: [7, 8, 9] },
  { steps: [8, 10] },
  { steps: [7, 11, 12, 13, 14, 15, 16] },
  { steps: [15, 17, 18, 19] },
  { steps: [18, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38] },
  { steps: [32, 39, 40, 41, 42] },
  { steps: [36, 43, 44] },
  { steps: [36, 45, 46], elevate: true },
  { steps: [38, 47, 48, 49] },
];

export { fortLocations };
