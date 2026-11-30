export interface HotspotInfo {
  pitch: number;
  yaw: number;
  title: string;
  text?: string;
  dataId?: string;
}

export interface HotspotScene {
  pitch: number;
  yaw: number;
  targetScene: string;
  text: string;
}

export interface SceneNarration {
  title: string;
  subtitle?: string;
  paragraphs: string[];
}

export interface ExhibitItem {
  id: string;
  title: string;
  fullTitle: string;
  category: string;
  imageUrl: string;
  isPlaceholderCrop?: boolean;
  description: string;
  highlights?: string[];
}

export interface FiveWOneH {
  what: string;
  who: string;
  when: string;
  where: string;
  why: string;
  how: string;
}

export interface BuildingDetail {
  id: string;
  title: string;
  subtitle: string;
  historyDesc: string;
  fiveWOneH: FiveWOneH;
  imgBefore?: string;
  imgAfter: string;
  relatedSceneId?: string;
}

export interface SceneData {
  id: string;
  title: string;
  panorama: string;
  type?: 'image' | 'video';
  mediaUrl?: string;
  historyDesc: string;
  fiveWOneH?: FiveWOneH;
  narration?: SceneNarration;
  imgBefore: string;
  imgAfter: string;
  infoHotspots: HotspotInfo[];
  sceneHotspots: HotspotScene[];
  shortDesc?: string;
  mapCoords?: { x: number; y: number };
  roomNumber?: number;
}

export interface TicketRate {
  label: string;
  price: string;
  note?: string;
}

export interface OperatingHour {
  days: string;
  hours: string;
}

export interface VisitorGuideInfo {
  availability: string;
  locationPoint: string;
  highlights: string[];
  note: string;
}

export interface EtiquetteRule {
  title: string;
  description: string;
}

export interface VisitorInfo {
  siteName: string;
  address: string;
  mapQueryUrl?: string;
  tickets: {
    category: string;
    rates: TicketRate[];
    paymentNote?: string;
  };
  operatingHours: OperatingHour[];
  guide: VisitorGuideInfo;
  etiquette: EtiquetteRule[];
}

export interface HeritageSite {
  id: string;
  title: string;
  category: string;
  location: string;
  thumbnail: string;
  isAvailable: boolean;
  visitorInfo?: VisitorInfo;
  exhibits?: ExhibitItem[];
  buildings?: Record<string, BuildingDetail>;
  rooms: Record<string, SceneData>;
  gallery?: { src: string; thumb?: string; alt?: string; }[];
}

export interface FortLocation {
  id: string;
  number: number;
  name: string;
  alias?: string;
  x: number; // percentage in map
  y: number; // percentage in map
  vx?: number; // vector canvas x (0-1000)
  vy?: number; // vector canvas y (0-650)
  photoX?: number; // percentage in photo map
  photoY?: number; // percentage in photo map
  status: 'active' | 'upcoming';
  sceneId?: string;
  description: string;
  thumbnail: string;
}

export interface TourCheckpoint {
  id: string;
  step: number;
  name: string;
  sub: string;
  fullTitle: string;
  desc: string;
  roomNumber: number;
  branch: 'main' | 'maket' | 'makam' | 'timur' | 'aviary' | 'barak' | 'perwira' | 'bastion-bl' | 'lantai2' | 'kaponier';
  vx: number; // vector canvas x (0-1100)
  vy: number; // vector canvas y (0-720)
  x: number; // percentage on vector canvas (0-100%)
  y: number; // percentage on vector canvas (0-100%)
  photoX: number; // percentage on photo board (denah-benteng.jpg)
  photoY: number; // percentage on photo board
  thumbnail: string;
}

// 49 Titik Jelajah Berurutan Tersinkronisasi Penuh (R01 - R44)
export const tourCheckpoints: TourCheckpoint[] = [
  {
    id: "r01-gerbang",
    step: 1,
    name: "Gerbang Luar",
    sub: "Titik Awal • Ruang #1",
    fullTitle: "Gerbang Masuk Benteng (Titik 1)",
    desc: "Pintu gerbang luar akses masuk dari jalan raya utama menuju kompleks benteng.",
    roomNumber: 1,
    branch: 'main',
    vx: 68,
    vy: 636,
    x: 6.2,
    y: 88.3,
    photoX: 13.0,
    photoY: 19.6,
    thumbnail: "/gambar/gerbang-masuk-benteng-titik1.png"
  },
  {
    id: "r01-gerbang-2",
    step: 2,
    name: "Jalan Masuk",
    sub: "Pintu Masuk • Ruang #1",
    fullTitle: "Gerbang Masuk Benteng (Titik 2)",
    desc: "Akses jalan pedestrian setelah melintasi gerbang luar pertama.",
    roomNumber: 1,
    branch: 'main',
    vx: 120,
    vy: 595,
    x: 10.9,
    y: 82.6,
    photoX: 9.5,
    photoY: 21.8,
    thumbnail: "/gambar/gerbang-masuk-benteng-titik2.png"
  },
  {
    id: "r01-gerbang-3",
    step: 3,
    name: "Akses Kawasan",
    sub: "Jalur Utama • Ruang #1",
    fullTitle: "Akses Menuju Benteng (Titik 3)",
    desc: "Jalur terbuka dengan pemandangan pegunungan menuju pos pemeriksaan tiket.",
    roomNumber: 1,
    branch: 'main',
    vx: 175,
    vy: 540,
    x: 15.9,
    y: 75.0,
    photoX: 6.2,
    photoY: 24.0,
    thumbnail: "/gambar/akses-menuju-benteng-titik3.png"
  },
  {
    id: "r01-gerbang-4",
    step: 4,
    name: "Depan Pos",
    sub: "Menuju Pos • Ruang #1",
    fullTitle: "Mendekati Checker Gate (Titik 4)",
    desc: "Titik transisi tepat di depan pintu pemeriksaan tiket benteng.",
    roomNumber: 1,
    branch: 'main',
    vx: 230,
    vy: 485,
    x: 20.9,
    y: 67.4,
    photoX: 3.8,
    photoY: 26.8,
    thumbnail: "/gambar/mendekati-checker-gate-titik4.png"
  },
  {
    id: "r02-checker-gate",
    step: 5,
    name: "Checker Gate",
    sub: "Pos Tiket • Ruang #2",
    fullTitle: "Checker Gate (Pos Tiket)",
    desc: "Pos seleksi dan pemeriksaan tiket resmi pengunjung wisata sejarah.",
    roomNumber: 2,
    branch: 'main',
    vx: 285,
    vy: 435,
    x: 25.9,
    y: 60.4,
    photoX: 2.8,
    photoY: 29.5,
    thumbnail: "/gambar/checker-gate-titik1.png"
  },
  {
    id: "r02-checker-gate-2",
    step: 6,
    name: "Halaman Pos",
    sub: "Area Dalam • Ruang #2",
    fullTitle: "Checker Gate (Area Setelah Pos)",
    desc: "Halaman dalam setelah pos tiket menuju perempatan pertama benteng.",
    roomNumber: 2,
    branch: 'main',
    vx: 355,
    vy: 415,
    x: 32.3,
    y: 57.6,
    photoX: 6.2,
    photoY: 32.8,
    thumbnail: "/gambar/checker-gate-titik2.png"
  },
  {
    id: "r03-perempatan-pertama",
    step: 7,
    name: "Perempatan 1",
    sub: "Persimpangan • Ruang #3",
    fullTitle: "Perempatan Pertama (Ruang #3)",
    desc: "Persimpangan utama pembagi rute ke makam dan kawasan dalam benteng.",
    roomNumber: 3,
    branch: 'main',
    vx: 430,
    vy: 415,
    x: 39.1,
    y: 57.6,
    photoX: 10.7,
    photoY: 33.2,
    thumbnail: "/gambar/thumb-r03-perempatan.jpg"
  },
  {
    id: "r03-lanjut-maju",
    step: 8,
    name: "Akses Maket",
    sub: "Lanjut Maju • Ruang #3",
    fullTitle: "Menuju Ruang Maket & Benteng",
    desc: "Jalan utama di depan paviliun maket denah dan dinding sayap barat benteng.",
    roomNumber: 3,
    branch: 'maket',
    vx: 505,
    vy: 385,
    x: 45.9,
    y: 53.5,
    photoX: 14.2,
    photoY: 34.8,
    thumbnail: "/gambar/thumb-r03-lanjut-maju.jpg"
  },
  {
    id: "r04-miniatur-denah",
    step: 9,
    name: "Ruang Maket",
    sub: "Diorama 3D • Ruang #15",
    fullTitle: "Ruang Literasi & Maket (Ruang #15)",
    desc: "Paviliun edukasi dengan miniatur maket 3D Benteng Fort Willem I.",
    roomNumber: 15,
    branch: 'maket',
    vx: 540,
    vy: 255,
    x: 49.1,
    y: 35.4,
    photoX: 19.6,
    photoY: 36.2,
    thumbnail: "/gambar/thumb-r04-miniatur.jpg"
  },
  {
    id: "r05-lanjut-dari-miniatur",
    step: 10,
    name: "Sayap Barat",
    sub: "Pelataran • Sayap Benteng",
    fullTitle: "Pelataran Sayap Benteng (Ruang Maket)",
    desc: "Pelataran terbuka antara Paviliun Ruang Literasi dan dinding lengkung dua lantai Sayap Benteng.",
    roomNumber: 15,
    branch: 'maket',
    vx: 570,
    vy: 355,
    x: 51.8,
    y: 49.3,
    photoX: 23.6,
    photoY: 36.2,
    thumbnail: "/gambar/thumb-r05-lanjut-miniatur.jpg"
  },
  {
    id: "r06-belok-kiri",
    step: 11,
    name: "Jalur Barat",
    sub: "Belok Kiri • Ruang #4",
    fullTitle: "Jalan Menuju Area Pemakaman",
    desc: "Jalur pejalan kaki setelah berbelok kiri dari perempatan pertama.",
    roomNumber: 4,
    branch: 'makam',
    vx: 425,
    vy: 345,
    x: 38.6,
    y: 47.9,
    photoX: 14.5,
    photoY: 31.6,
    thumbnail: "/gambar/thumb-r06-belok-kiri.jpg"
  },
  {
    id: "r07-menuju-pemakaman",
    step: 12,
    name: "Akses Makam",
    sub: "Pelataran Makam • Ruang #4",
    fullTitle: "Pelataran Masuk Makam & Monumen",
    desc: "Pelataran taman depan pendopo makam bersejarah.",
    roomNumber: 4,
    branch: 'makam',
    vx: 420,
    vy: 200,
    x: 38.2,
    y: 27.8,
    photoX: 17.5,
    photoY: 30.8,
    thumbnail: "/gambar/thumb-r07-menuju-makam.jpg"
  },
  {
    id: "r08-pemakaman",
    step: 13,
    name: "Makam Monumen",
    sub: "Joglo Pahlawan • Ruang #4",
    fullTitle: "Makam & Monumen Jogonianfu (Ruang #4)",
    desc: "Area makam ulama pejuang masa pendudukan Jepang serta monumen peringatan Jugun Ianfu.",
    roomNumber: 4,
    branch: 'makam',
    vx: 415,
    vy: 94,
    x: 37.7,
    y: 13.1,
    photoX: 20.2,
    photoY: 29.8,
    thumbnail: "/gambar/thumb-r08-pemakaman.jpg"
  },
  {
    id: "r09-menuju-platter-cafe",
    step: 14,
    name: "Akses Platter",
    sub: "Sisi Utara • Ruang #5",
    fullTitle: "Menuju Platter Cafe (Paardenstal)",
    desc: "Jalur taman utara dari area pemakaman menuju bangunan bata bekas Paardenstal.",
    roomNumber: 5,
    branch: 'timur',
    vx: 540,
    vy: 92,
    x: 49.1,
    y: 12.8,
    photoX: 24.2,
    photoY: 26.8,
    thumbnail: "/gambar/thumb-r09-menuju-platter.jpg"
  },
  {
    id: "r10-platter-cafe",
    step: 15,
    name: "Platter Cafe",
    sub: "Paardenstal • Ruang #5",
    fullTitle: "Platter Cafe (Paardenstal Luar)",
    desc: "Fasad depan bangunan bata ekspos berpelengkung bekas kandang kuda (Paardenstal).",
    roomNumber: 5,
    branch: 'timur',
    vx: 685,
    vy: 94,
    x: 62.3,
    y: 13.1,
    photoX: 28.2,
    photoY: 24.5,
    thumbnail: "/gambar/thumb-r10-platter.jpg"
  },
  {
    id: "r11-dalam-platter-cafe",
    step: 16,
    name: "Dalam Platter",
    sub: "Interior Paardenstal • #5",
    fullTitle: "Bagian Dalam Platter Cafe (Paardenstal)",
    desc: "Ruang kubah lengkung bata asli di bagian dalam bekas kandang kuda kolonial.",
    roomNumber: 5,
    branch: 'timur',
    vx: 745,
    vy: 94,
    x: 67.7,
    y: 13.1,
    photoX: 31.2,
    photoY: 25.0,
    thumbnail: "/gambar/thumb-r11-dalam-platter.jpg"
  },
  {
    id: "r12-menuju-bastion-timur-laut",
    step: 17,
    name: "Jalur Bastion TL",
    sub: "Sudut Utara • Ruang #6",
    fullTitle: "Menuju Bastion Timur Laut",
    desc: "Jalan lingkar utara dari Paardenstal menuju kubu sudut Bastion Timur Laut.",
    roomNumber: 6,
    branch: 'timur',
    vx: 865,
    vy: 104,
    x: 78.6,
    y: 14.4,
    photoX: 36.8,
    photoY: 24.2,
    thumbnail: "/gambar/thumb-r12-menuju-bastion.jpg"
  },
  {
    id: "r13-bastion-timur-laut",
    step: 18,
    name: "Bastion TL",
    sub: "Kubu Sudut • Ruang #6",
    fullTitle: "Bastion Timur Laut (Luar)",
    desc: "Pelataran struktur pertahanan sudut timur laut berpenampang poligonal.",
    roomNumber: 6,
    branch: 'timur',
    vx: 975,
    vy: 132,
    x: 88.6,
    y: 18.3,
    photoX: 42.5,
    photoY: 23.8,
    thumbnail: "/gambar/thumb-r13-bastion.jpg"
  },
  {
    id: "r14-isi-bastion-timur-laut",
    step: 19,
    name: "Dalam Bastion TL",
    sub: "Kubah Bata • Ruang #6",
    fullTitle: "Bagian Dalam Bastion Timur Laut",
    desc: "Interior lorong bata berkubah dengan tiang tangga kayu di Bastion Timur Laut.",
    roomNumber: 6,
    branch: 'timur',
    vx: 1022,
    vy: 152,
    x: 92.9,
    y: 21.1,
    photoX: 45.2,
    photoY: 24.5,
    thumbnail: "/gambar/thumb-r14-isi-bastion.jpg"
  },
  {
    id: "r15-menuju-main-gate-sinema",
    step: 20,
    name: "Jalur Timur 1",
    sub: "Sisi Timur • Ruang #8",
    fullTitle: "Menuju Main Gate & Sinema (Titik 1)",
    desc: "Jalur pelataran sisi timur selepas Bastion Timur Laut menuju Main Gate.",
    roomNumber: 8,
    branch: 'timur',
    vx: 1005,
    vy: 210,
    x: 91.4,
    y: 29.2,
    photoX: 52.5,
    photoY: 26.2,
    thumbnail: "/gambar/thumb-r15-menuju-main-gate.jpg"
  },
  {
    id: "r16-menuju-main-gate-sinema2",
    step: 21,
    name: "Lorong Timur 2",
    sub: "Pelengkung • Ruang #8",
    fullTitle: "Menuju Main Gate & Sinema (Titik 2)",
    desc: "Koridor terowongan bata berpelengkung menghadap fasad Main Gate & Sinema.",
    roomNumber: 8,
    branch: 'timur',
    vx: 1010,
    vy: 262,
    x: 91.8,
    y: 36.4,
    photoX: 58.5,
    photoY: 27.4,
    thumbnail: "/gambar/thumb-r16-menuju-main-gate-2.jpg"
  },
  {
    id: "r17-menuju-main-gate-sinema3",
    step: 22,
    name: "Depan Main Gate",
    sub: "Fasad Bata • Ruang #8",
    fullTitle: "Menuju Main Gate & Sinema (Titik 3)",
    desc: "Pelataran luar tepat di depan gerbang utama melengkung sisi timur.",
    roomNumber: 8,
    branch: 'timur',
    vx: 1015,
    vy: 315,
    x: 92.3,
    y: 43.8,
    photoX: 64.5,
    photoY: 28.5,
    thumbnail: "/gambar/thumb-r17-menuju-main-gate-3.jpg"
  },
  {
    id: "r18-main-gate-sinema",
    step: 23,
    name: "Main Gate Sinema",
    sub: "Gerbang Lama • Ruang #8",
    fullTitle: "Main Gate & Ruang Sinema (Ruang #8)",
    desc: "Gerbang utama lama sisi timur benteng yang kini menjadi akses Ruang Sinema sejarah.",
    roomNumber: 8,
    branch: 'timur',
    vx: 1020,
    vy: 370,
    x: 92.7,
    y: 51.4,
    photoX: 69.0,
    photoY: 29.4,
    thumbnail: "/gambar/thumb-r18-main-gate-sinema.jpg"
  },
  {
    id: "r19-menuju-aviary",
    step: 24,
    name: "Menuju Aviary",
    sub: "Jalur Tenggara • Ruang #9",
    fullTitle: "Menuju Penjara / Aviary Park",
    desc: "Jalur pelataran sisi timur dari Main Gate menuju blok bekas penjara dan Aviary Park.",
    roomNumber: 9,
    branch: 'aviary',
    vx: 1010,
    vy: 435,
    x: 91.8,
    y: 60.4,
    photoX: 76.5,
    photoY: 33.5,
    thumbnail: "/gambar/thumb-r19-menuju-aviary.jpg"
  },
  {
    id: "r20-loket-tiket-aviary",
    step: 25,
    name: "Loket Aviary",
    sub: "Pintu Masuk • Ruang #9",
    fullTitle: "Loket & Pintu Masuk Aviary (Ruang #9)",
    desc: "Serambi kubah bata dengan loket tiket masuk wahana Aviary Park di blok bekas tahanan.",
    roomNumber: 9,
    branch: 'aviary',
    vx: 1005,
    vy: 495,
    x: 91.4,
    y: 68.8,
    photoX: 83.8,
    photoY: 37.8,
    thumbnail: "/gambar/thumb-r20-loket-aviary.jpg"
  },
  {
    id: "r21-isi-aviary",
    step: 26,
    name: "Aviary (Bagian 1)",
    sub: "Bekas Penjara • Ruang #9",
    fullTitle: "Area Aviary Bekas Penjara (Titik 1)",
    desc: "Lorong bekas sel penahanan dengan jaringan kubah kawat burung Aviary Park.",
    roomNumber: 9,
    branch: 'aviary',
    vx: 1005,
    vy: 555,
    x: 91.4,
    y: 77.1,
    photoX: 85.8,
    photoY: 40.2,
    thumbnail: "/gambar/thumb-r21-isi-aviary.jpg"
  },
  {
    id: "r22-isi-aviary2",
    step: 27,
    name: "Aviary (Bagian 2)",
    sub: "Lorong Terbuka • Ruang #9",
    fullTitle: "Area Aviary Bekas Penjara (Titik 2)",
    desc: "Koridor pelengkung bata terbuka beratap jaring di bagian tengah taman burung Aviary.",
    roomNumber: 9,
    branch: 'aviary',
    vx: 990,
    vy: 624,
    x: 90.0,
    y: 86.7,
    photoX: 82.5,
    photoY: 41.8,
    thumbnail: "/gambar/thumb-r22-isi-aviary2.jpg"
  },
  {
    id: "r23-isi-aviary3",
    step: 28,
    name: "Aviary (Bagian 3)",
    sub: "Sayap Sel • Ruang #9",
    fullTitle: "Area Aviary Bekas Penjara (Titik 3)",
    desc: "Jalur batu alami di antara dinding tua bangunan tahanan yang belum direvitalisasi.",
    roomNumber: 9,
    branch: 'aviary',
    vx: 932,
    vy: 646,
    x: 84.7,
    y: 89.7,
    photoX: 79.2,
    photoY: 43.4,
    thumbnail: "/gambar/thumb-r23-isi-aviary3.jpg"
  },
  {
    id: "r24-isi-aviary-4",
    step: 29,
    name: "Sel Penjara 4",
    sub: "Koridor Tahanan • #9",
    fullTitle: "Ruang Bekas Sel Tahanan (Titik 4)",
    desc: "Lorong dalam blok bekas penjara militer dan lembaga pemasyarakatan dengan pintu besi hijau.",
    roomNumber: 9,
    branch: 'aviary',
    vx: 876,
    vy: 646,
    x: 79.6,
    y: 89.7,
    photoX: 75.8,
    photoY: 45.0,
    thumbnail: "/gambar/thumb-r24-isi-aviary4.jpg"
  },
  {
    id: "r25-isi-aviary5",
    step: 30,
    name: "Ruang Dalam Sel",
    sub: "Kamar Tahanan • Ruang #9",
    fullTitle: "Bagian Dalam Bekas Sel Tahanan (Titik 5)",
    desc: "Ruang barak tahanan dalam berdinding lengkung tebal dan jendela berteralis besi.",
    roomNumber: 9,
    branch: 'aviary',
    vx: 828,
    vy: 630,
    x: 75.3,
    y: 87.5,
    photoX: 72.2,
    photoY: 46.5,
    thumbnail: "/gambar/thumb-r25-isi-aviary5.jpg"
  },
  {
    id: "r26-menuju-barak",
    step: 31,
    name: "Gerbang Barak",
    sub: "Akses Dalam • Ruang #11",
    fullTitle: "Menuju Lorong Barak Tamtama",
    desc: "Gerbang lengkung bata penghubung antara kawasan timur dengan koridor utama Barak Tamtama.",
    roomNumber: 11,
    branch: 'barak',
    vx: 890,
    vy: 315,
    x: 80.9,
    y: 43.8,
    photoX: 66.5,
    photoY: 37.5,
    thumbnail: "/gambar/thumb-r26-menuju-barak.jpg"
  },
  {
    id: "r27-isi-barak",
    step: 32,
    name: "Lorong Barak 1",
    sub: "Paddock Bridge • Ruang #11",
    fullTitle: "Lorong Barak Tamtama (Titik 1 — Paddock)",
    desc: "Plaza ujung timur barak kembar berpelengkung putih dengan jembatan Paddock Fort Willem I menuju Rumah Perwira.",
    roomNumber: 11,
    branch: 'barak',
    vx: 835,
    vy: 290,
    x: 75.9,
    y: 40.3,
    photoX: 60.5,
    photoY: 33.5,
    thumbnail: "/gambar/thumb-r27-isi-barak.jpg"
  },
  {
    id: "r28-isi-barak2",
    step: 33,
    name: "Lorong Barak 2",
    sub: "Arsitektur Arcade • #11",
    fullTitle: "Lorong Barak Tamtama (Titik 2)",
    desc: "Poros utama antara dua deret bangunan barak bertingkat dua berciri bukaan lengkung arcade.",
    roomNumber: 11,
    branch: 'barak',
    vx: 780,
    vy: 290,
    x: 70.9,
    y: 40.3,
    photoX: 52.5,
    photoY: 31.2,
    thumbnail: "/gambar/thumb-r28-isi-barak2.jpg"
  },
  {
    id: "r29-isi-barak-hall-jembatan",
    step: 34,
    name: "Hall Jembatan",
    sub: "Penghubung • Ruang #12",
    fullTitle: "Hall dekat Jembatan Penghubung (Ruang #12)",
    desc: "Bagian tengah kompleks dengan jembatan penyeberangan lantai dua yang menghubungkan kedua sayap barak.",
    roomNumber: 12,
    branch: 'barak',
    vx: 725,
    vy: 290,
    x: 65.9,
    y: 40.3,
    photoX: 44.0,
    photoY: 33.2,
    thumbnail: "/gambar/thumb-r29-hall-jembatan.jpg"
  },
  {
    id: "r30-isi-barak-menuju-mushola",
    step: 35,
    name: "Barak ke Mushola",
    sub: "Jalur Barat • Ruang #13",
    fullTitle: "Dari Lorong Barak Menuju Mushola",
    desc: "Ujung barat koridor barak yang terhubung menuju bangunan Mushola (bekas dapur benteng).",
    roomNumber: 13,
    branch: 'barak',
    vx: 675,
    vy: 365,
    x: 61.4,
    y: 50.7,
    photoX: 29.5,
    photoY: 39.5,
    thumbnail: "/gambar/thumb-r30-menuju-mushola.jpg"
  },
  {
    id: "r31-mushola-bekas-dapur",
    step: 36,
    name: "Mushola (Dapur)",
    sub: "Simpang Tiga • Ruang #13",
    fullTitle: "Mushola (Bekas Dapur Garnisun — Ruang #13)",
    desc: "Bekas dapur militer beratap cerobong asap; simpul akses ke Lantai 2 Barak, Bastion Barat Laut, dan Sayap Benteng.",
    roomNumber: 13,
    branch: 'barak',
    vx: 635,
    vy: 485,
    x: 57.7,
    y: 67.4,
    photoX: 17.5,
    photoY: 43.2,
    thumbnail: "/gambar/thumb-r31-mushola.jpg"
  },
  {
    id: "r32-menuju-keluar-ke-sayap-benteng",
    step: 37,
    name: "Keluar ke Sayap",
    sub: "Terowongan Sayap • Barat",
    fullTitle: "Menuju Keluar ke Sayap Benteng",
    desc: "Terowongan lengkung di bawah gedung Sayap Benteng yang menghubungkan pelataran dalam dengan sisi luar barat.",
    roomNumber: 12,
    branch: 'barak',
    vx: 602,
    vy: 432,
    x: 54.7,
    y: 60.0,
    photoX: 22.2,
    photoY: 39.8,
    thumbnail: "/gambar/thumb-r32-keluar-sayap.jpg"
  },
  {
    id: "r33-sayap-benteng",
    step: 38,
    name: "Sayap Benteng",
    sub: "Fasad Barat • Akses Kaponier",
    fullTitle: "Pelataran Utama Sayap Benteng",
    desc: "Pelataran luar tepat di hadapan gerbang utama gedung Sayap Benteng menuju jalur lurus Kaponier — Makutoromo.",
    roomNumber: 15,
    branch: 'barak',
    vx: 580,
    vy: 392,
    x: 52.7,
    y: 54.4,
    photoX: 27.5,
    photoY: 36.0,
    thumbnail: "/gambar/thumb-r33-sayap-benteng.jpg"
  },
  {
    id: "r34-menuju-rumah-perwira",
    step: 39,
    name: "Akses Perwira",
    sub: "Bawah Paddock • Ruang #10",
    fullTitle: "Menuju Rumah Perwira (Archaeological Park)",
    desc: "Jalur lintasan di bawah jembatan Paddock Fort Willem I menuju kawasan Rumah Perwira.",
    roomNumber: 10,
    branch: 'perwira',
    vx: 835,
    vy: 368,
    x: 75.9,
    y: 51.1,
    photoX: 62.5,
    photoY: 36.8,
    thumbnail: "/gambar/thumb-r34-menuju-rumah-perwira.jpg"
  },
  {
    id: "r35-isi-rumah-perwira",
    step: 40,
    name: "Rumah Perwira 1",
    sub: "Taman Arkeologi • #10",
    fullTitle: "Rumah Perwira — Archaeological Park (Titik 1)",
    desc: "Kawasan kompleks hunian perwira kolonial dengan wahana mobil antik dan bangunan berarsitektur Indis.",
    roomNumber: 10,
    branch: 'perwira',
    vx: 838,
    vy: 454,
    x: 76.2,
    y: 63.1,
    photoX: 60.5,
    photoY: 39.8,
    thumbnail: "/gambar/thumb-r35-isi-rumah-perwira.jpg"
  },
  {
    id: "r36-isi-rumah-perwira2",
    step: 41,
    name: "Taman Arkeologi 2",
    sub: "Pendopo Putih • Ruang #10",
    fullTitle: "Rumah Perwira — Archaeological Park (Titik 2)",
    desc: "Lapangan tengah Archaeological Park dilengkapi pendopo segi delapan dan sisa dinding rumah dinas.",
    roomNumber: 10,
    branch: 'perwira',
    vx: 870,
    vy: 486,
    x: 79.1,
    y: 67.5,
    photoX: 56.5,
    photoY: 42.8,
    thumbnail: "/gambar/thumb-r36-isi-rumah-perwira2.jpg"
  },
  {
    id: "r37-isi-rumah-perwira3",
    step: 42,
    name: "Reruntuhan Perwira 3",
    sub: "Jejak Struktur • Ruang #10",
    fullTitle: "Rumah Perwira — Archaeological Park (Titik 3)",
    desc: "Reruntuhan dinding bata rumah dinas perwira serta hamparan taman koleksi kendaraan antik.",
    roomNumber: 10,
    branch: 'perwira',
    vx: 792,
    vy: 486,
    x: 72.0,
    y: 67.5,
    photoX: 51.2,
    photoY: 45.2,
    thumbnail: "/gambar/thumb-r37-isi-rumah-perwira3.jpg"
  },
  {
    id: "r38-dari-mushola-menuju-bastion-barat-laut",
    step: 43,
    name: "Jalur Bastion BL",
    sub: "Terowongan Barat • #14",
    fullTitle: "Dari Mushola Menuju Bastion Barat Laut",
    desc: "Jalur keluar terowongan kecil di sebelah Mushola menghadap kubu pertahanan Bastion Barat Laut.",
    roomNumber: 14,
    branch: 'bastion-bl',
    vx: 585,
    vy: 530,
    x: 53.2,
    y: 73.6,
    photoX: 11.0,
    photoY: 46.5,
    thumbnail: "/gambar/thumb-r38-menuju-bastion-bl.jpg"
  },
  {
    id: "r39-bastion-barat-laut",
    step: 44,
    name: "Bastion Barat Laut",
    sub: "Kubu Sudut • Ruang #14",
    fullTitle: "Bastion Barat Laut (Ruang #14)",
    desc: "Kubu pertahanan bersudut zig-zag gaya Vauban di penjuru barat laut benteng.",
    roomNumber: 14,
    branch: 'bastion-bl',
    vx: 540,
    vy: 565,
    x: 49.1,
    y: 78.5,
    photoX: 5.8,
    photoY: 49.0,
    thumbnail: "/gambar/thumb-r39-bastion-bl.jpg"
  },
  {
    id: "r40-menuju-lantai2-barak",
    step: 45,
    name: "Tangga Lt. 2 Barak",
    sub: "Koridor Atas • Lantai 2",
    fullTitle: "Menuju Lantai 2 Barak",
    desc: "Koridor atas beratap kanopi lengkung setelah menaiki tangga di area Mushola.",
    roomNumber: 11,
    branch: 'lantai2',
    vx: 680,
    vy: 442,
    x: 61.8,
    y: 61.4,
    photoX: 22.5,
    photoY: 41.2,
    thumbnail: "/gambar/thumb-r40-menuju-lt2.jpg"
  },
  {
    id: "r41-isi-lantai2-barak",
    step: 46,
    name: "Lantai 2 Barak",
    sub: "Selasar Atas • Lantai 2",
    fullTitle: "Bagian Dalam Lantai 2 Barak",
    desc: "Balkon lengkung lantai dua barak berpemandangan ke koridor utama dan blok bata bertingkat.",
    roomNumber: 11,
    branch: 'lantai2',
    vx: 725,
    vy: 405,
    x: 65.9,
    y: 56.3,
    photoX: 31.8,
    photoY: 37.2,
    thumbnail: "/gambar/thumb-r41-isi-lt2.jpg"
  },
  {
    id: "r42-dari-sayap-benteng-menuju-kaponier",
    step: 47,
    name: "Jalur Kaponier",
    sub: "Garis Lurus • Ruang #16",
    fullTitle: "Dari Sayap Benteng Menuju Kaponier",
    desc: "Trotoar lurus melintasi taman rumput dari pelataran Sayap Benteng menuju gedung Kaponier — Makutoromo.",
    roomNumber: 16,
    branch: 'kaponier',
    vx: 348,
    vy: 256,
    x: 31.6,
    y: 35.6,
    photoX: 21.5,
    photoY: 33.4,
    thumbnail: "/gambar/thumb-r42-menuju-kaponier.jpg"
  },
  {
    id: "r43-isi-kaponier",
    step: 48,
    name: "Kaponier Dalam 1",
    sub: "Makutoromo • Ruang #16",
    fullTitle: "Ruangan Kaponier — Makutoromo (Titik 1)",
    desc: "Bagian dalam bangunan memanjang Kaponier berarsitektur pelengkung bata yang kini menjadi galeri Makutoromo.",
    roomNumber: 16,
    branch: 'kaponier',
    vx: 180,
    vy: 152,
    x: 16.4,
    y: 21.1,
    photoX: 11.2,
    photoY: 27.6,
    thumbnail: "/gambar/thumb-r43-isi-kaponier.jpg"
  },
  {
    id: "r44-isi-kaponier2",
    step: 49,
    name: "Kaponier Tangga",
    sub: "Makutoromo • Ruang #16",
    fullTitle: "Ruangan Kaponier — Makutoromo (Titik 2)",
    desc: "Atrium kubah bata dengan tangga kayu lengkung menuju lantai dua di dalam Kaponier — Makutoromo.",
    roomNumber: 16,
    branch: 'kaponier',
    vx: 110,
    vy: 152,
    x: 10.0,
    y: 21.1,
    photoX: 8.2,
    photoY: 26.2,
    thumbnail: "/gambar/thumb-r44-isi-kaponier2.jpg"
  }
];

export const fortLocations: FortLocation[] = [
  {
    id: "loc-1",
    number: 1,
    name: "Gerbang",
    alias: "Pintu Masuk Utama Kawasan Benteng",
    x: 5.9,
    y: 90.3,
    vx: 65,
    vy: 650,
    photoX: 13.0,
    photoY: 19.6,
    status: "active",
    sceneId: "r01-gerbang",
    description: "Gerbang masuk luar menuju kompleks bersejarah Benteng Fort Willem I dari akses jalan utama.",
    thumbnail: "/gambar/gerbang-masuk-benteng-titik1.png"
  },
  {
    id: "loc-2",
    number: 2,
    name: "Checker Gate",
    alias: "Pos Pemeriksaan Tiket",
    x: 25.9,
    y: 60.4,
    vx: 285,
    vy: 435,
    photoX: 2.8,
    photoY: 29.5,
    status: "active",
    sceneId: "r02-checker-gate",
    description: "Pintu gerbang pemeriksaan tiket dan titik awal masuk area inti kompleks benteng.",
    thumbnail: "/gambar/checker-gate-titik1.png"
  },
  {
    id: "loc-3",
    number: 3,
    name: "Perempatan Pertama",
    alias: "Persimpangan Utama Kawasan Luar",
    x: 39.1,
    y: 57.6,
    vx: 430,
    vy: 415,
    photoX: 10.7,
    photoY: 33.2,
    status: "active",
    sceneId: "r03-perempatan-pertama",
    description: "Titik percabangan utama setelah checker gate yang menghubungkan akses ke makam, ruang maket, dan sayap benteng.",
    thumbnail: "/gambar/thumb-r03-perempatan.jpg"
  },
  {
    id: "loc-4",
    number: 4,
    name: "Makam & Monumen Jogonianfu",
    alias: "Monumen Bersejarah",
    x: 37.7,
    y: 11.4,
    vx: 415,
    vy: 82,
    photoX: 20.2,
    photoY: 29.8,
    status: "active",
    sceneId: "r08-pemakaman",
    description: "Area makam ini menjadi tempat peristirahatan terakhir sejumlah ulama yang pernah ditahan di Benteng Willem I pada masa penjajahan Jepang (1942–1945), di dekat monumen peringatan Jugun Ianfu.",
    thumbnail: "/gambar/thumb-r08-pemakaman.jpg"
  },
  {
    id: "loc-5",
    number: 5,
    name: "Paardenstal (Platter Cafe)",
    alias: "Kandang & Garasi Kereta Kuda",
    x: 62.3,
    y: 11.9,
    vx: 685,
    vy: 86,
    photoX: 28.2,
    photoY: 24.5,
    status: "active",
    sceneId: "r10-platter-cafe",
    description: "Paardenstal merupakan bangunan pendukung untuk menampung kuda dan menyimpan kereta kuda di kompleks Benteng Willem I dengan ciri bukaan lengkung besar dan kecil di sisi timur; kini difungsikan sebagai Platter Cafe.",
    thumbnail: "/gambar/thumb-r10-platter.jpg"
  },
  {
    id: "loc-6",
    number: 6,
    name: "Bastion Timur Laut",
    alias: "Struktur Sudut Pertahanan Meriam",
    x: 88.6,
    y: 18.3,
    vx: 975,
    vy: 132,
    photoX: 42.5,
    photoY: 23.8,
    status: "active",
    sceneId: "r13-bastion-timur-laut",
    description: "Struktur sudut menonjol (trace italienne / star fort) untuk posisi pertahanan dan penembakan meriam, salah satu dari 4 bastion di Benteng Willem I.",
    thumbnail: "/gambar/thumb-r13-bastion.jpg"
  },
  {
    id: "loc-7",
    number: 7,
    name: "Blok Timur Penjara",
    alias: "Area Wahana & Fasilitas Publik",
    x: 89.1,
    y: 35.4,
    vx: 980,
    vy: 255,
    photoX: 56.5,
    photoY: 28.2,
    status: "upcoming",
    description: "Area wahana rekreasi publik: ATV, berkuda, kolam resapan, mini booth wahana, dan kursi pijat.",
    thumbnail: "/gambar/tahanan-kini.jpg"
  },
  {
    id: "loc-8",
    number: 8,
    name: "Main Gate (Gerbang Utama Lama)",
    alias: "Gerbang Utara Lama & Ruang Sinema",
    x: 92.7,
    y: 51.4,
    vx: 1020,
    vy: 370,
    photoX: 69.0,
    photoY: 29.4,
    status: "active",
    sceneId: "r18-main-gate-sinema",
    description: "Gerbang utama lama sisi utara-timur pada masa penggunaan militer, yang kini dilengkapi fasilitas Ruang Sinema sejarah Benteng Willem I.",
    thumbnail: "/gambar/thumb-r18-main-gate-sinema.jpg"
  },
  {
    id: "loc-9",
    number: 9,
    name: "Aviary (Bekas Penjara)",
    alias: "Bekas Blok Tahanan — Sekarang Aviary",
    x: 91.4,
    y: 77.1,
    vx: 1005,
    vy: 555,
    photoX: 85.8,
    photoY: 40.2,
    status: "active",
    sceneId: "r21-isi-aviary",
    description: "Bangunan bekas ruang penahanan pada masa pendudukan Jepang hingga pasca-1965 yang sebagian ruangnya belum direvitalisasi dan kini dimanfaatkan sebagai Aviary (tempat pemeliharaan burung).",
    thumbnail: "/gambar/thumb-r21-isi-aviary.jpg"
  },
  {
    id: "loc-10",
    number: 10,
    name: "Rumah Perwira (Archaeological Park)",
    alias: "Rumah Dinas Perwira & Taman Arkeologi",
    x: 76.8,
    y: 59.7,
    vx: 845,
    vy: 430,
    photoX: 60.5,
    photoY: 39.8,
    status: "active",
    sceneId: "r35-isi-rumah-perwira",
    description: "Bekas rumah dinas perwira berarsitektur Indis (atap limasan & beranda berkolom) yang mencerminkan hierarki militer Hindia Belanda; kini dimanfaatkan sebagai Archaeological Park dan wahana mobil antik.",
    thumbnail: "/gambar/thumb-r35-isi-rumah-perwira.jpg"
  },
  {
    id: "loc-11",
    number: 11,
    name: "Lorong Barak",
    alias: "Barak Tamtama & Koridor Arcade",
    x: 75.9,
    y: 40.3,
    vx: 835,
    vy: 290,
    photoX: 60.5,
    photoY: 33.5,
    status: "active",
    sceneId: "r27-isi-barak",
    description: "Barak tempat tinggal bersama para prajurit tamtama dengan lorong berderetan bukaan lengkung (arcade) khas pada lantai bawah dan lantai atas.",
    thumbnail: "/gambar/thumb-r27-isi-barak.jpg"
  },
  {
    id: "loc-12",
    number: 12,
    name: "Hall dekat Jembatan Penghubung",
    alias: "Aula Garnisun & Jembatan Lantai 2",
    x: 65.9,
    y: 40.3,
    vx: 725,
    vy: 290,
    photoX: 44.0,
    photoY: 33.2,
    status: "active",
    sceneId: "r29-isi-barak-hall-jembatan",
    description: "Bagian garnisun berkekuatan lengkung saling menekan serta jembatan penghubung antar-lantai dua berkonstruksi kayu ulin dari Kalimantan, Sulawesi, dan Sumatra.",
    thumbnail: "/gambar/thumb-r29-hall-jembatan.jpg"
  },
  {
    id: "loc-13",
    number: 13,
    name: "Mushola (Bekas Dapur)",
    alias: "Bekas Dapur Garnisun Bercerobong",
    x: 57.7,
    y: 67.4,
    vx: 635,
    vy: 485,
    photoX: 17.5,
    photoY: 43.2,
    status: "active",
    sceneId: "r31-mushola-bekas-dapur",
    description: "Bangunan bekas dapur pasukan yang selamat dari gempa tektonik 1865 dan 1872 dengan cerobong asap yang masih terlihat, kini difungsikan sebagai musala.",
    thumbnail: "/gambar/thumb-r31-mushola.jpg"
  },
  {
    id: "loc-14",
    number: 14,
    name: "Bastion Barat Laut",
    alias: "Kubu Pertahanan Bergaya Vauban",
    x: 49.1,
    y: 78.5,
    vx: 540,
    vy: 565,
    photoX: 5.8,
    photoY: 49.0,
    status: "active",
    sceneId: "r39-bastion-barat-laut",
    description: "Bastion menonjol bersudut zig-zag penjuru minor rancangan bergaya Sébastien Le Prestre de Vauban di sudut barat laut benteng.",
    thumbnail: "/gambar/thumb-r39-bastion-bl.jpg"
  },
  {
    id: "loc-15",
    number: 15,
    name: "Ruang Literasi & Maket",
    alias: "Pusat Edukasi & Diorama Maket",
    x: 49.1,
    y: 35.4,
    vx: 540,
    vy: 255,
    photoX: 19.6,
    photoY: 36.2,
    status: "active",
    sceneId: "r04-miniatur-denah",
    description: "Pusat informasi sejarah dengan arsip foto masa lalu, peta tempo dulu, dan miniatur maket arsitektur benteng.",
    thumbnail: "/gambar/thumb-r04-miniatur.jpg"
  },
  {
    id: "loc-16",
    number: 16,
    name: "Kaponier — Makutoromo",
    alias: "Gudang Logistik & Galeri Suvenir",
    x: 16.4,
    y: 21.1,
    vx: 180,
    vy: 152,
    photoX: 11.2,
    photoY: 27.6,
    status: "active",
    sceneId: "r43-isi-kaponier",
    description: "Bangunan kaponier memanjang dengan deretan lengkung di luar blok utama dekat jalur masuk (penjuru mayor sisi utara), dahulu gudang logistik dan kini galeri oleh-oleh Makutoromo.",
    thumbnail: "/gambar/thumb-r43-isi-kaponier.jpg"
  }
];

export const literasiExhibits: ExhibitItem[] = [
  {
    id: "literasi-maket",
    title: "MAKET BENTENG",
    fullTitle: "Maket Miniatur 3D Kompleks Benteng Fort Willem I",
    category: "Diorama Utama",
    imageUrl: "/gambar/denah-benteng.jpg",
    isPlaceholderCrop: false,
    description: "Meja kaca di tengah Ruang Literasi ini menampilkan maket tiga dimensi yang memetakan keseluruhan tata ruang kompleks Benteng Fort Willem I (Benteng Pendem Ambarawa), meliputi jalur gerbang luar, area pertahanan sudut (bastion), barak prajurit, kandang kuda, hingga bangunan sayap.",
    highlights: [
      "Memuat penanda 16 titik lokasi penting dari Gerbang Luar hingga Kaponieri.",
      "Menunjukkan pola denah segi empat simetris bergaya arsitektur militer Eropa abad ke-19.",
      "Membantu pengunjung memahami orientasi arah sebelum memasuki lorong inti benteng."
    ]
  },
  {
    id: "literasi-papan-kanan",
    title: "PAPAN PETA",
    fullTitle: "Papan Panel Peta Kawasan & Kronologi Penataan",
    category: "Panel Informasi",
    imageUrl: "/gambar/literasi-papan-kanan.jpg",
    isPlaceholderCrop: true,
    description: "Papan display berdiri di sisi kanan ruang pamer ini menyajikan 4 lembar panel infografis: bentang lanskap Ambarawa dari udara, pemetaan batas kawasan bersejarah, kronologi peristiwa dari masa konstruksi 1834 hingga kini, serta dokumentasi sebelum dan sesudah revitalisasi.",
    highlights: [
      "Menampilkan perbandingan peta wilayah Ambarawa dari era kolonial hingga penataan modern.",
      "Merangkum linimasa penting benteng sejak era Hindia Belanda, pendudukan Jepang, hingga pelestarian saat ini."
    ]
  },
  {
    id: "literasi-banner-pasukan",
    title: "ARSIP PASUKAN",
    fullTitle: "Banner Arsip Foto Pasukan Kolonial di Kompleks Benteng",
    category: "Arsip Pilar",
    imageUrl: "/gambar/literasi-banner-pasukan.jpg",
    isPlaceholderCrop: true,
    description: "Banner vertikal pada tiang pilar sisi kiri depan ini menampilkan dokumentasi fotografi lama serdadu militer Hindia Belanda (KNIL) yang bertugas dan ditempatkan di kawasan Benteng Fort Willem I Ambarawa.",
    highlights: [
      "Menggambarkan seragam, perlengkapan lapangan, serta aktivitas pasukan di area tangsi.",
      "Benteng ini dahulu dirancang untuk menampung ribuan tentara sebagai pusat garnisun pedalaman Jawa Tengah."
    ]
  },
  {
    id: "literasi-banner-tangsi",
    title: "ARSIP TANGSI",
    fullTitle: "Banner Dokumentasi Kehidupan Tangsi Militer Abad ke-19",
    category: "Arsip Pilar",
    imageUrl: "/gambar/literasi-banner-tangsi.jpg",
    isPlaceholderCrop: true,
    description: "Foto arsip bersejarah pada pilar kiri tengah ini merekam suasana keseharian di sekitar asrama dan halaman luar kompleks benteng pada masa operasional militernya.",
    highlights: [
      "Memperlihatkan fungsi Fort Willem I sebagai pusat kendali logistik dan markas pasukan.",
      "Menjadi referensi visual keaslian struktur tangga dan tata halaman benteng tempo dulu."
    ]
  },
  {
    id: "literasi-banner-arsitektur",
    title: "ARSIP BENTENG",
    fullTitle: "Banner Arsip Jalur Kereta Logistik & Bangunan Benteng",
    category: "Arsip Pilar",
    imageUrl: "/gambar/literasi-banner-arsitektur.jpg",
    isPlaceholderCrop: true,
    description: "Banner vertikal pada tiang pilar sisi kanan ini menampilkan foto arsip jalur transportasi dan fasad bangunan tua di sekitar kompleks Benteng Willem I yang terhubung erat dengan sejarah perkeretaapian Ambarawa.",
    highlights: [
      "Menunjukkan keterkaitan benteng dengan jaringan rel logistik militer menuju Stasiun Willem I (Museum Kereta Api Ambarawa).",
      "Memperlihatkan detail bukaan bangunan batu bata asli sebelum mengalami penuaan."
    ]
  },
  {
    id: "literasi-papan-kiri",
    title: "PAPAN KIRI",
    fullTitle: "Papan Display Foto Dokumentasi & Arsitektur Klasik",
    category: "Panel Informasi",
    imageUrl: "/gambar/literasi-papan-kiri.jpg",
    isPlaceholderCrop: true,
    description: "Papan display berdiri di sisi kiri Ruang Literasi ini menampilkan kumpulan cetakan foto bersejarah detail pintu lengkung bata, kondisi bangunan sebelum pemugaran, serta perbandingan bentuk ruang benteng.",
    highlights: [
      "Menampilkan ciri khas pelengkung bergaya Romawi (Roman arch) dan material bata merah ekspos.",
      "Menjadi pengantar edukasi teknik konstruksi zeni militer Belanda di lahan berair dekat Rawa Pening."
    ]
  },
  {
    id: "literasi-panel-dinding",
    title: "PANEL LINIMASA",
    fullTitle: "Panel Dinding Linimasa Sejarah & Tokoh Benteng",
    category: "Papan Dinding",
    imageUrl: "/gambar/literasi-panel-dinding.jpg",
    isPlaceholderCrop: true,
    description: "Panel informasi berbingkai di dinding sisi ruang pamer yang merangkum babak sejarah Fort Willem I dari awal perencanaan pasca-Perang Diponegoro hingga perubahan fungsi menjadi cagar budaya.",
    highlights: [
      "Mencatat tokoh-tokoh kunci dalam sejarah pembangunan serta pemanfaatan kompleks benteng.",
      "Dilengkapi bagan alur kronologis agar mudah dipahami oleh pelajar dan wisatawan."
    ]
  },
  {
    id: "literasi-arsip-dinding",
    title: "ARSIP DINDING",
    fullTitle: "Galeri Peta & Bingkai Dokumentasi Dinding Ujung",
    category: "Papan Dinding",
    imageUrl: "/gambar/literasi-arsip-dinding.jpg",
    isPlaceholderCrop: true,
    description: "Deretan bingkai peta kawasan dan foto dokumentasi di dinding belakang meja maket yang merangkum proses revitalisasi serta identifikasi blok-blok bersejarah di dalam benteng.",
    highlights: [
      "Menampilkan denah blok barak, rumah perwira, bastion, dan jalur sirkulasi pengunjung.",
      "Melengkapi informasi visual dari maket miniatur tiga dimensi di tengah ruangan."
    ]
  }
];

export const buildingDetails: Record<string, BuildingDetail> = {
  "bldg-gerbang-utama": {
    id: "bldg-gerbang-utama",
    title: "Gerbang Utama Benteng Fort Willem I",
    subtitle: "Pintu Masuk Kawasan Cagar Budaya",
    historyDesc: "Gerbang utama menjadi penanda resmi memasuki kawasan Cagar Budaya Benteng Fort Willem I (Benteng Pendem Ambarawa). Dari titik gerbang ini pengunjung melintasi jalur akses menuju area pemeriksaan tiket dan kompleks pertahanan kolonial abad ke-19.",
    fiveWOneH: {
      what: "Gerbang masuk utama bertugu kembar bertuliskan Benteng Fort Willem I Ambarawa sebagai akses awal menuju kawasan situs cagar budaya.",
      who: "Kawasan ini diprakarsai Gubernur Jenderal Johannes van den Bosch (1834) bersama Direktur Zeni Van der Wijck, dinamai menurut Raja Belanda Willem I, dan kini ditata oleh Kementerian PU.",
      when: "Benteng utama dibangun tahun 1834–1845 (disempurnakan hingga 1853), ditetapkan sebagai Cagar Budaya melalui SK Bupati Semarang No. 432/0112/2021, dan direvitalisasi pada 2023–2025.",
      where: "Berada di akses jalan utama Bugisari, Kelurahan Lodoyong, Kecamatan Ambarawa, Kabupaten Semarang, Jawa Tengah, dekat Rawa Pening dan Museum Kereta Api Ambarawa.",
      why: "Menjadi titik orientasi pertama pengunjung sebelum memasuki kawasan benteng pertahanan pedalaman Jawa pasca-Perang Diponegoro (1825–1830).",
      how: "Dilengkapi dua pos gerbang sisi kiri-kanan serta akses jalan berpaving lebar menuju bundaran tugu kawasan dan pos pemeriksaan tiket."
    },
    imgBefore: "/gambar/benteng-lama.png",
    imgAfter: "/gambar/gerbang-masuk-benteng-titik1.png",
    relatedSceneId: "r01-gerbang"
  },
  "bldg-tugu-benteng": {
    id: "bldg-tugu-benteng",
    title: "Tugu Penanda Fort Willem I",
    subtitle: "Bundaran Orientasi Kawasan Luar",
    historyDesc: "Monumen bertuliskan 'FORT WILLEM I AMBARAWA' di tengah bundaran akses masuk ini membagi alur lalu lintas masuk-keluar serta menyambut pengunjung dengan lanskap pegunungan dan lembah Ambarawa.",
    fiveWOneH: {
      what: "Tugu nama kawasan 'Fort Willem I Ambarawa' berlandas batu bata dan taman pulau lalu lintas.",
      who: "Dibangun dalam rangkaian penataan kawasan wisata sejarah oleh pemerintah melalui Kementerian PU untuk orientasi pengunjung.",
      when: "Diresmikan dalam penataan modern kawasan benteng (tahap revitalisasi 2023–2025).",
      where: "Berada di titik kedua tepat setelah melewati gapura gerbang luar menuju jalur pejalan kaki dan parkir.",
      why: "Mengatur sirkulasi kendaraan dan pengunjung sekaligus memperkuat identitas visual cagar budaya sejak area pintu depan.",
      how: "Menggunakan komposisi dinding huruf monumental rendah agar pandangan terbuka ke arah gunung dan kompleks benteng tidak terhalang."
    },
    imgAfter: "/gambar/gerbang-masuk-benteng-titik2.png",
    relatedSceneId: "r01-gerbang-2"
  },
  "bldg-gedung-penunjang": {
    id: "bldg-gedung-penunjang",
    title: "Gedung Penunjang Zona Depan",
    subtitle: "Fasilitas Pelayanan Kawasan Wisata",
    historyDesc: "Bangunan dua lantai bercat putih bersih dengan deretan jendela simetris ini merupakan fasilitas penunjang kawasan luar sebelum memasuki area Checker Gate, yang menyelaraskan karakter arsitektur kolonial benteng.",
    fiveWOneH: {
      what: "Bangunan penunjang layanan wisatawan di area zona penerimaan depan sebelum pintu tiket.",
      who: "Disediakan sebagai bagian dari penataan infrastruktur wisata kawasan cagar budaya Benteng Pendem Ambarawa.",
      when: "Selesai ditata pada proyek penataan kawasan Benteng Pendem Ambarawa (2023–2025).",
      where: "Terletak di sisi kiri jalur pejalan kaki antara Titik Akses (#4) dan Pos Pemeriksaan Tiket (Checker Gate).",
      why: "Mendukung kenyamanan publik (area tunggu, fasilitas penunjang, dan sirkulasi) terpisah dari struktur bata asli cagar budaya di zona inti.",
      how: "Dirancang berfasad putih dengan jendela berkanopi dan elemen gerbang lengkung agar tetap selaras dengan estetika benteng."
    },
    imgAfter: "/gambar/mendekati-checker-gate-titik4.png",
    relatedSceneId: "r01-gerbang-4"
  },
  "bldg-checker-gate": {
    id: "bldg-checker-gate",
    title: "Pos Pemeriksaan Tiket (Checker Gate)",
    subtitle: "Loket Resmi & Pusat Pemandu Wisata",
    historyDesc: "Pos pemeriksaan tiket resmi yang menjadi titik transaksi karcis masuk kawasan sekaligus pos awal bagi pengunjung yang hendak berkonsultasi mengenai rute kunjungan atau jasa pemandu wisata.",
    fiveWOneH: {
      what: "Loket tiket masuk kawasan wisata dan gerbang kontrol akses pengunjung sebelum area inti benteng.",
      who: "Dikelola petugas operasional kawasan wisata sejarah; sekaligus tempat koordinasi layanan pemandu wisata lokal.",
      when: "Beroperasi setiap hari: Senin–Jumat pukul 08.00–20.00 WIB dan Sabtu–Minggu pukul 06.00–20.00 WIB.",
      where: "Berada di Zona Penerimaan (Titik #2 peta kompleks), antara jalur pejalan kaki depan dan Perempatan Pertama.",
      why: "Mengatur tertib kunjungan, pencatatan jumlah wisatawan, serta keamanan cagar budaya sebelum masuk ke area terbuka benteng.",
      how: "Melayani pembelian tiket domestik (Weekday Rp10.000, Weekend Rp15.000) dengan tiga loket pelayanan dan jalur ubin pemandu kuning."
    },
    imgAfter: "/gambar/checker-gate-titik1.png",
    relatedSceneId: "r02-checker-gate"
  },
  "bldg-mobil-antik": {
    id: "bldg-mobil-antik",
    title: "Area Mobil Antik Wisata",
    subtitle: "Atraksi Klasik Zona Halaman Depan",
    historyDesc: "Deretan kendaraan retro klasik yang terparkir di sisi kanan jalur setelah melewati Pos Checker Gate menjadi salah satu daya tarik wisata foto bergaya tempo dulu di kawasan Benteng Pendem Ambarawa.",
    fiveWOneH: {
      what: "Koleksi dan fasilitas mobil klasik bergaya antik di pelataran jalur masuk kawasan.",
      who: "Dikelola sebagai atraksi pelengkap wisata keluarga dan spot foto oleh pengelola fasilitas kawasan.",
      when: "Hadir mendukung operasional wisata baru pasca-penataan kawasan Benteng Fort Willem I.",
      where: "Berada di sisi kanan jalur utama tepat setelah Pos Pemeriksaan Tiket menuju Perempatan Pertama.",
      why: "Menghadirkan nuansa nostalgia yang melengkapi wisata edukasi sejarah kolonial bagi pengunjung lintas generasi.",
      how: "Ditempatkan di bahu jalur tertata agar pengunjung dapat berfoto maupun mengakses tur keliling tanpa mengganggu jalur utama pejalan kaki."
    },
    imgAfter: "/gambar/checker-gate-titik2.png",
    relatedSceneId: "r02-checker-gate-2"
  },
  "bldg-paviliun-literasi": {
    id: "bldg-paviliun-literasi",
    title: "Paviliun Ruang Literasi & Maket",
    subtitle: "Pusat Diorama 3D & Arsip Sejarah (Ruang #15)",
    historyDesc: "Paviliun terbuka satu lantai ini berfungsi sebagai pengantar sejarah visual sebelum pengunjung memasuki bangunan benteng utama. Di dalamnya tersimpan maket 3D seluruh kompleks benteng, panel linimasa, dan banner arsip foto era KNIL.",
    fiveWOneH: {
      what: "Paviliun edukasi sejarah berisi meja kaca maket miniatur 3D (16 titik lokasi), papan peta kawasan, dan banner arsip foto kolonial.",
      who: "Dirancang sebagai pusat literasi bagi wisatawan, pelajar, dan peneliti sejarah Benteng Fort Willem I.",
      when: "Dibangun dan dilengkapi materi arsipnya sebagai bagian dari revitalisasi edukasi cagar budaya modern.",
      where: "Terletak strategis di sebelah kiri jalan utama sebelum halaman depan bangunan sayap Kaponieri (Titik #15 pada peta).",
      why: "Memberi pemahaman menyeluruh tentang skala kompleks ±2,7 hektare, sejarah pembangunan 1834–1853, dan posisi tiap bangunan penting.",
      how: "Menggabungkan diorama maket fisik dengan panel infografis visual; di dalam tur 360° ini seluruh 8 objek pamernya dapat diklik langsung."
    },
    imgBefore: "/gambar/benteng-lama.png",
    imgAfter: "/gambar/thumb-r04-miniatur.jpg",
    relatedSceneId: "r04-miniatur-denah"
  },
  "bldg-sayap-kaponieri": {
    id: "bldg-sayap-kaponieri",
    title: "Sayap Benteng (Fasad Barat)",
    subtitle: "Bangunan Kolonial Dua Lantai & Terowongan Sayap",
    historyDesc: "Bangunan berarsitektur lengkung kolonial dua lantai dengan selasar balkon dan tangga baja hitam ini membentuk fasad sayap barat kompleks utama Benteng Fort Willem I, yang menghubungkan pelataran Ruang Literasi dengan terowongan menuju Mushola serta jalur lurus ke Kaponier — Makutoromo.",
    fiveWOneH: {
      what: "Bangunan sayap barat bersejarah dua lantai berciri selasar terbuka, jendela kayu lebar, dan terowongan gerbang utama Sayap Benteng.",
      who: "Dibangun korps zeni militer Hindia Belanda atas prakarsa Johannes van den Bosch (desain Van der Wijck), dan ditata kembali dalam revitalisasi 2023–2025.",
      when: "Struktur asli dibangun pada periode 1834–1853 dan direvitalisasi pada 2023–2025.",
      where: "Berada tepat di sebelah Paviliun Ruang Literasi (#15) pada sisi barat dinding inti Benteng Fort Willem I.",
      why: "Menjadi koridor penghubung antara kawasan luar benteng (Ruang Maket & jalur menuju Kaponier) dan kompleks bagian dalam barak.",
      how: "Struktur dinding dan pelengkung kolonial dipertahankan dengan penambahan lantai selasar atas bertangga baja hitam."
    },
    imgBefore: "/gambar/benteng-lama.png",
    imgAfter: "/gambar/thumb-r33-sayap-benteng.jpg",
    relatedSceneId: "r33-sayap-benteng"
  },
  "bldg-b13": {
    id: "bldg-b13",
    title: "Paviliun B13 Area Pemakaman",
    subtitle: "Pusat Informasi Jalur Barat",
    historyDesc: "Bangunan berkode penanda 'B13 — Fort Willem I' dengan atap limasan genteng merah dan beranda terbuka ini berdiri tepat di pelataran persimpangan menuju kompleks Makam Ulama dan Monumen Jugun Ianfu.",
    fiveWOneH: {
      what: "Bangunan satu lantai berpenanda plang hijau 'FORT WILLEM I / B13' yang memuat papan informasi jalur barat dan teras teduh.",
      who: "Menjadi titik pelayanan informasi bagi peziarah dan pengunjung yang menyusuri jalur sisi barat benteng.",
      when: "Ditata pada tahap revitalisasi kawasan terpadu (2023–2025) bersamaan dengan penataan jalur ramah difabel menuju pemakaman.",
      where: "Berada di sebelah kanan jalur belok kiri dari Perempatan Pertama, tepat di pelataran sebelum area pendopo makam.",
      why: "Menjadi penanda orientasi sekaligus fasilitas informasi agar pengunjung memahami konteks bersejarah kawasan pemakaman sebelum masuk area sakral.",
      how: "Dilengkapi undakan teras beratap lebar, banner informasi singkat di selasar, serta rambu penunjuk arah menuju area makam."
    },
    imgAfter: "/gambar/thumb-r07-menuju-makam.jpg",
    relatedSceneId: "r07-menuju-pemakaman"
  },
  "bldg-makam-monumen": {
    id: "bldg-makam-monumen",
    title: "Makam Ulama Pejuang & Monumen Jugun Ianfu",
    subtitle: "Situs Ziarah & Peringatan Era 1942–1945 (Ruang #4)",
    historyDesc: "Kawasan tenang dinaungi pendopo joglo dan pepohonan rindang ini merupakan kompleks makam sejumlah ulama pejuang—termasuk KH. Mahfudh Salam—yang wafat saat ditahan di Benteng Willem I pada masa pendudukan Jepang, serta area monumen peringatan korban Jugun Ianfu.",
    fiveWOneH: {
      what: "Kompleks makam tokoh ulama tahanan masa pendudukan Jepang serta monumen peringatan bagi perempuan korban perbudakan paksa (Jugun Ianfu).",
      who: "Di antaranya makam KH. Mahfudh Salam (ulama asal Kajen, Pati, ayahanda KH. M. Sahal Mahfudh) serta para ulama pejuang lain dan korban interniran Perang Dunia II.",
      when: "Peristiwa penahanan dan pendudukan berlangsung pada tahun 1942–1945 (KH. Mahfudh Salam wafat sekitar 1944); area makam kemudian ditemukan kembali dan dipugar menjadi pendopo ziarah.",
      where: "Terletak di sisi barat laut kompleks kawasan Benteng Fort Willem I (Titik #4), dapat dicapai dengan berbelok kiri dari Perempatan Pertama.",
      why: "Mengabadikan jejak sejarah kelam dan keteguhan perjuangan ulama maupun penderitaan korban kemanusiaan di Ambarawa pada masa Perang Dunia II.",
      how: "Area makam dilindungi bangunan joglo berkubah genteng dengan pelataran batu bersih; pengunjung diharapkan menjaga ketenangan dan kesopanan saat berziarah."
    },
    imgBefore: "/gambar/benteng-lama.png",
    imgAfter: "/gambar/thumb-r08-pemakaman.jpg",
    relatedSceneId: "r08-pemakaman"
  },
  "bldg-paardenstal": {
    id: "bldg-paardenstal",
    title: "Paardenstal (Platter Cafe)",
    subtitle: "Bekas Kandang & Garasi Kereta Kuda (Ruang #5)",
    historyDesc: "Paardenstal merupakan bangunan pendukung yang dahulu digunakan untuk menampung kuda sekaligus menyimpan kereta kuda di kompleks Benteng Willem I. Bangunan memiliki bukaan-bukaan lengkung besar dan kecil pada sisi timur yang selaras dengan arsitektur lorong barak. Kini bangunan ini berfungsi sebagai Platter Cafe.",
    fiveWOneH: {
      what: "Bangunan kandang kuda dan tempat menyimpan kereta kuda (Paardenstal) berbukaan lengkung bata merah besar dan kecil pada sisi timur.",
      who: "Dibangun korps zeni militer Hindia Belanda pada abad ke-19 bagi kebutuhan transportasi dan perbekalan pasukan; kini dikelola menjadi Platter Cafe.",
      when: "Dibangun pada pembangunan tahap kedua sekitar tahun 1844–1848 dan ditata ulang dalam program revitalisasi kawasan 2023–2025.",
      where: "Berada di sisi utara kompleks Benteng Fort Willem I (Titik #5 pada peta denah), sebelah timur area Pemakaman Ulama.",
      why: "Pada abad ke-19, kuda dan kereta menjadi sarana penting untuk perjalanan serta pengangkutan perlengkapan guna mendukung barak dan gudang pasukan.",
      how: "Struktur pelengkung bata besar dan kecil dipertahankan keasliannya serta diadaptasi dengan pintu kaca dan interior kafe."
    },
    imgAfter: "/gambar/thumb-r10-platter.jpg",
    relatedSceneId: "r10-platter-cafe"
  },
  "bldg-bastion-tl": {
    id: "bldg-bastion-tl",
    title: "Bastion Timur Laut",
    subtitle: "Kubu Sudut Tipe Trace Italienne & Penembakan Meriam (Ruang #6)",
    historyDesc: "Bastion merupakan struktur sudut menonjol pada benteng yang berfungsi utama sebagai posisi pertahanan dan area penembakan meriam. Mengusung konsep bastion fort / star fort (trace italienne) abad ke-16 hingga ke-18 khas Eropa yang dibawa oleh VOC dan Pemerintah Hindia Belanda ke Nusantara.",
    fiveWOneH: {
      what: "Salah satu dari 4 buah bastion sudut menonjol bergaya arsitektur militer Eropa (bastion fort / star fort / trace italienne).",
      who: "Dikembangkan bangsa Belanda pada abad ke-16–18 dan dibawa VOC serta Pemerintah Hindia Belanda ke Nusantara (sejajar Fort Rotterdam, Belgica, Vredeburg, Victoria).",
      when: "Dibangun dan disempurnakan bersama struktur pertahanan kompleks Benteng Willem I (1834–1853).",
      where: "Menempati sudut timur laut luar dinding benteng (Titik #6 pada peta denah), di antara Paardenstal dan jalur sisi timur.",
      why: "Berfungsi utama sebagai posisi pertahanan sudut yang menonjol dan area penembakan meriam tanpa titik buta.",
      how: "Dinding tebal menjorok keluar dipadukan kubah bata melingkar serta tangga kayu bersejarah menuju ruang pengawasan."
    },
    imgAfter: "/gambar/thumb-r13-bastion.jpg",
    relatedSceneId: "r13-bastion-timur-laut"
  },
  "bldg-main-gate": {
    id: "bldg-main-gate",
    title: "Main Gate (Gerbang Utama Lama)",
    subtitle: "Gerbang Utara Lama & Ruang Sinema (Ruang #8)",
    historyDesc: "Gerbang utama lama merupakan akses masuk ke kompleks Benteng Willem I pada masa penggunaan kawasan sebagai lingkungan militer di sisi utara benteng, sebelum diarahkan ke sisi barat karena kaitannya dengan area penahanan. Kini area gerbang lama dilengkapi fasilitas Ruang Sinema sejarah.",
    fiveWOneH: {
      what: "Gerbang utama lama bermaterial bata merah melengkung yang kini dilengkapi fasilitas pemutaran film sejarah (Ruang Sinema).",
      who: "Dibangun pada masa militer Hindia Belanda sebagai pintu utama kawasan dan kini menyajikan kisah sejarah Benteng Willem I bagi pengunjung.",
      when: "Berfungsi sejak masa militer abad ke-19 (1834–1853), disesuaikan saat era penjara, dan dilengkapi Ruang Sinema pada penataan modern (2023–2025).",
      where: "Berada di sisi timur/utara kawasan benteng (Titik #8 pada peta denah), terhubung dari Bastion Timur Laut.",
      why: "Menghubungkan bagian luar kawasan dengan bangunan di dalam kompleks pada masa militer, sebelum dialihfungsikan menjadi sarana edukasi audiovisual sejarah.",
      how: "Menyajikan kisah sejarah melalui film untuk melengkapi informasi pada bangunan dan Ruang Literasi di kawasan benteng."
    },
    imgAfter: "/gambar/thumb-r18-main-gate-sinema.jpg",
    relatedSceneId: "r18-main-gate-sinema"
  },
  "bldg-aviary": {
    id: "bldg-aviary",
    title: "Aviary (Bekas Penjara)",
    subtitle: "Bekas Blok Penahanan & Taman Burung (Ruang #9)",
    historyDesc: "Ruang-ruang pada bagian ini pernah difungsikan sebagai tempat penahanan pada berbagai periode—pendudukan Jepang, penjara militer, lembaga pemasyarakatan pascakemerdekaan, hingga penahanan peristiwa 30 September 1965. Sebagian ruang belum direvitalisasi dan kini dimanfaatkan sebagai area aviary.",
    fiveWOneH: {
      what: "Bekas bangunan sel penjara militer dan lembaga pemasyarakatan yang kini dimanfaatkan sebagian sebagai taman pemeliharaan burung (Aviary).",
      who: "Dahulu menampung interniran Belanda pada masa Jepang serta tahanan militer maupun tahanan politik (laki-laki dan perempuan secara terpisah) pasca-1965.",
      when: "Digunakan sebagai tempat penahanan mulai masa pendudukan Jepang (1942–1945), masa kemerdekaan, hingga pascaperistiwa 30 September 1965.",
      where: "Menempati blok sayap sisi tenggara kompleks Benteng Fort Willem I (Titik #9 pada peta kawasan).",
      why: "Mencatat sejarah perubahan fungsi benteng dari barak pertahanan menjadi tempat penahanan sebelum sebagian areanya ditata sebagai wisata edukasi.",
      how: "Penyesuaian penjara tampak dari penambahan kamar mandi dan toilet di dalam ruang hunian; lorong terbukanya kini dipasang jaring aviary tanpa mengubah dinding tua."
    },
    imgAfter: "/gambar/thumb-r21-isi-aviary.jpg",
    relatedSceneId: "r21-isi-aviary"
  },
  "bldg-rumah-perwira": {
    id: "bldg-rumah-perwira",
    title: "Rumah Perwira (Archaeological Park)",
    subtitle: "Hunian Perwira Kolonial & Mobil Antik (Ruang #10)",
    historyDesc: "Kompleks Benteng Willem I memiliki rumah dinas perwira sebagai tempat tinggal perwira dan keluarganya, terpisah dari barak prajurit. Arsitekturnya bercorak Indis (atap limasan, beranda berkolom depan-belakang, dan tata ruang simetris) dengan variasi jumlah pilar pencerminan pangkat. Kini menjadi Archaeological Park.",
    fiveWOneH: {
      what: "Kawasan bekas rumah dinas perwira militer Hindia Belanda bercorak arsitektur Indis yang kini difungsikan sebagai Archaeological Park dan wahana mobil antik.",
      who: "Dahulu dihuni para perwira militer dan keluarganya—seperti dokumentasi tahun 1902 Letnan Dua Infanteri Alberda bersama istrinya—terpisah dari barak tamtama.",
      when: "Dokumentasi kehidupan perwira tercatat awal abad ke-20 (foto tahun 1902) dengan bangunan abad ke-19 (sejak 1838–1843) yang kini dilestarikan.",
      where: "Berada di halaman dalam sisi selatan–timur kompleks Benteng Fort Willem I (Titik #10 pada peta denah).",
      why: "Mencerminkan perbedaan kedudukan hierarki militer serta memadukan gaya bangunan Eropa dengan penyesuaian iklim tropis.",
      how: "Variasi jumlah pilar pada fasad, beranda berkolom depan-belakang sebagai ruang peralihan, serta reruntuhannya ditata terbuka bersama wahana mobil antik."
    },
    imgAfter: "/gambar/thumb-r35-isi-rumah-perwira.jpg",
    relatedSceneId: "r35-isi-rumah-perwira"
  },
  "bldg-barak-tamtama": {
    id: "bldg-barak-tamtama",
    title: "Lorong Barak Tamtama",
    subtitle: "Hunian Los Prajurit & Deretan Arcade (Ruang #11)",
    historyDesc: "Barak tamtama merupakan tempat tinggal bersama berbentuk los bagi prajurit dengan tempat tidur dan lemari pribadi, dihubungkan lorong berderetan bukaan lengkung (arcade) di lantai bawah dan lantai atas. Ketika difungsikan sebagai penjara, fasilitas kebersihan ditambahkan ke dalam bangunan.",
    fiveWOneH: {
      what: "Kompleks los tidur bersama prajurit serta lorong panjang berbukaan lengkung (arcade) pada lantai satu dan lantai dua.",
      who: "Ditempati para prajurit tamtama militer Hindia Belanda, dan kemudian disesuaikan menjadi fasilitas kebersihan dalam bangunan ketika era penjara.",
      when: "Dibangun pada fase utama Benteng Fort Willem I (1834–1853) sebelum beralih fungsi pada pertengahan abad ke-20.",
      where: "Membentang pada sayap barak kembar di bagian tengah–utara kompleks benteng (Titik #11 pada peta kawasan).",
      why: "Memberi konektivitas antaruang di dalam barak prajurit serta sirkulasi udara alami melalui deretan pelengkung lantai bawah dan atas.",
      how: "Susunan ruang los panjang dengan pelengkung arcade dan selasar dua tingkat tanpa sekat permanen awal sebelum penyesuaian masa penjara."
    },
    imgAfter: "/gambar/thumb-r27-isi-barak.jpg",
    relatedSceneId: "r27-isi-barak"
  },
  "bldg-hall-jembatan": {
    id: "bldg-hall-jembatan",
    title: "Hall dekat Jembatan Penghubung",
    subtitle: "Struktur Garnisun Lengkung & Kayu Ulin (Ruang #12)",
    historyDesc: "Bagian garnisun tempat penempatan pasukan sekaligus benteng pertahanan yang dibangun tebal dan kokoh dengan bentuk lengkung saling menekan. Pada lantai dua digunakan balok kayu ulin dari Kalimantan, Sulawesi, dan Sumatra yang diberi pasak agar dinding tidak bergeser atau roboh.",
    fiveWOneH: {
      what: "Aula penghubung dan jembatan lantai atas bangunan garnisun berstruktur dinding bata lengkung saling menekan serta balok kayu ulin berpasak.",
      who: "Dirancang oleh korps zeni militer Belanda sebagai bagian inti kekuatan bangunan garnisun dan pertahanan pasukan.",
      when: "Dibangun pada periode konstruksi awal Benteng Willem I (1834–1853).",
      where: "Berada pada poros tengah barak dekat jembatan penyeberangan lantai dua (Titik #12 pada peta kompleks).",
      why: "Menahan beban tinggi dan guncangan mekanis bangunan dua lantai dengan prinsip lengkung saling menekan agar tidak bergeser ke depan maupun ke samping.",
      how: "Memadukan struktur lengkung bata tebal dengan balok kayu ulin yang didatangkan dari Kalimantan, Sulawesi, dan Sumatra lalu dikunci dengan pasak."
    },
    imgAfter: "/gambar/thumb-r29-hall-jembatan.jpg",
    relatedSceneId: "r29-isi-barak-hall-jembatan"
  },
  "bldg-mushola-dapur": {
    id: "bldg-mushola-dapur",
    title: "Mushola (Bekas Dapur)",
    subtitle: "Sisa Dapur Garnisun Gempa 1865 & 1872 (Ruang #13)",
    historyDesc: "Bangunan ini dahulu merupakan salah satu dapur di ujung sisi barat dan timur kompleks benteng. Setelah dua gempa tektonik pada 1865 dan 1872 meruntuhkan salah satu dapur di sisi terdampak, bangunan dapur yang masih tersisa dialihfungsikan menjadi musala dengan cerobong asap yang masih terlihat.",
    fiveWOneH: {
      what: "Bangunan musala cagar budaya yang merupakan alih fungsi dari dapur garnisun benteng yang masih menyimpan cerobong asap aslinya.",
      who: "Dahulu melayani kebutuhan konsumsi pasukan di benteng; kini digunakan pengunjung wisata sejarah untuk beribadah.",
      when: "Dibangun bersama kompleks awal benteng; salah satu dapur di sisi terdampak runtuh akibat gempa tektonik tahun 1865 dan 1872.",
      where: "Terletak di sudut ujung sisi barat kompleks benteng (Titik #13 pada peta kawasan), dekat akses naik Lantai 2 Barak dan terowongan ke Bastion Barat Laut.",
      why: "Melestarikan satu-satunya sisa struktur dapur bersejarah yang bertahan pascagempa abad ke-19 sambil memberi fasilitas ibadah bagi wisatawan.",
      how: "Struktur bata tua serta penanda cerobong asap aslinya dipertahankan saat area pelataran dan ruang dalamnya ditata menjadi musala."
    },
    imgAfter: "/gambar/thumb-r31-mushola.jpg",
    relatedSceneId: "r31-mushola-bekas-dapur"
  },
  "bldg-bastion-bl": {
    id: "bldg-bastion-bl",
    title: "Bastion Barat Laut",
    subtitle: "Kubu Pertahanan Gaya Vauban Penjuru Minor (Ruang #14)",
    historyDesc: "Bastion barat laut berdiri menonjol dengan denah zig-zag menyerong dari arah mata angin utama (penjuru minor) untuk area penembakan meriam dan pengawasan. Terinspirasi konsep Sébastien Le Prestre de Vauban (serupa benteng Gombong, Ngawi, Cilacap); pada era tahanan pasca-1965 pernah dipakai menempatkan tahanan perempuan.",
    fiveWOneH: {
      what: "Struktur kubu sudut zig-zag menonjol di luar blok utama benteng di penjuru minor barat laut.",
      who: "Rancangan terpengaruh sistem pertahanan arsitek militer Prancis abad ke-17 Sébastien Le Prestre de Vauban; pasca-1965 sempat menjadi ruang tahanan perempuan.",
      when: "Dibangun pada tahap konstruksi Benteng Willem I abad ke-19 (sejenis benteng Gombong, Ngawi, dan Cilacap) dan digunakan sebagai tahanan pascaperistiwa 1965.",
      where: "Berada di luar blok utama sudut barat laut kompleks benteng (Titik #14), dapat diakses langsung melalui lorong di sebelah Mushola.",
      why: "Sudut-sudut menonjol ditata agar saling melindungi dan tidak ada sisi tembok yang luput dari jangkauan tembakan pertahanan.",
      how: "Berdenah bersudut zig-zag menonjol dengan bukaan pengintai simetris berlapis batu bata dan halaman melingkar di depannya."
    },
    imgAfter: "/gambar/thumb-r39-bastion-bl.jpg",
    relatedSceneId: "r39-bastion-barat-laut"
  },
  "bldg-kaponier-makutoromo": {
    id: "bldg-kaponier-makutoromo",
    title: "Kaponier — Makutoromo",
    subtitle: "Gudang Logistik Gaya Vauban & Sentra UMKM (Ruang #16)",
    historyDesc: "Kaponier berdiri sebagai bangunan memanjang berderetan lengkung terpisah dari blok utama dekat jalur masuk (penjuru mayor sisi utara dekat Makutoromo). Dahulu berfungsi sebagai gudang logistik sistem Vauban dan sempat dipakai menahan tahanan perempuan pasca-1965; kini menjadi pusat suvenir & UMKM Makutoromo.",
    fiveWOneH: {
      what: "Bangunan kaponier memanjang berderetan pelengkung yang terpisah dari blok utama benteng dan berfungsi sebagai sentra oleh-oleh Makutoromo.",
      who: "Dibangun dalam sistem pertahanan gaya Vauban untuk gudang logistik; sempat menampung tahanan perempuan bersama bastion pada era tahanan politik; kini diisi pelaku UMKM lokal.",
      when: "Dibangun bersamaan periode konstruksi benteng abad ke-19 (1834–1853), mencatat sejarah tahanan pasca-1965, dan direvitalisasi menjadi Makutoromo pada 2023–2025.",
      where: "Terpisah di sisi luar barat-utara dekat jalur masuk kompleks (Titik #16 pada maket kawasan), terhubung jalur lurus dari pelataran Sayap Benteng.",
      why: "Menunjukkan penyimpanan perbekalan di penjuru mayor sisi utara merupakan bagian integral tata ruang pertahanan Benteng Willem I.",
      how: "Deretan lengkung bata interior beserta langit-langit kayu balok dan tangga kayu lengkung tetap dipertahankan menjadi ruang galeri UMKM dua lantai."
    },
    imgAfter: "/gambar/thumb-r43-isi-kaponier.jpg",
    relatedSceneId: "r43-isi-kaponier"
  }
};

export const heritageSites: HeritageSite[] = [
  {
    id: "fort-willem-i",
    title: "Benteng Fort Willem I",
    category: "Benteng",
    location: "Ambarawa, Jawa Tengah",
    thumbnail: "/gambar/katalog-willem.png",
    isAvailable: true,
    exhibits: literasiExhibits,
    buildings: buildingDetails,
    visitorInfo: {
      siteName: "Benteng Fort Willem I (Benteng Pendem Ambarawa)",
      address: "Bugisari, Lodoyong, Kec. Ambarawa, Kabupaten Semarang, Jawa Tengah.",
      mapQueryUrl: "https://www.google.com/maps/search/?api=1&query=Benteng+Fort+Willem+I+Bugisari+Lodoyong+Ambarawa",
      tickets: {
        category: "Tiket Masuk Kawasan (Domestik)",
        rates: [
          { label: "Weekday (Senin–Jumat)", price: "Rp10.000", note: "Per pengunjung" },
          { label: "Weekend (Sabtu–Minggu)", price: "Rp15.000", note: "Per pengunjung" }
        ],
        paymentNote: "Tiket masuk kawasan dibeli di loket resmi (Checker Gate / Titik 2). Tarif dapat berubah sewaktu-waktu sesuai kebijakan pengelola kawasan."
      },
      operatingHours: [
        { days: "Weekday (Senin – Jumat)", hours: "08.00 – 20.00 WIB" },
        { days: "Weekend (Sabtu – Minggu)", hours: "06.00 – 20.00 WIB" }
      ],
      guide: {
        availability: "Layanan pemandu wisata lokal tersedia bagi pengunjung individu maupun rombongan.",
        locationPoint: "Pos Informasi / Loket Checker Gate",
        highlights: [
          "Penjelasan alur sejarah kolonial Hindia Belanda (1834–1845) hingga pendudukan Jepang.",
          "Pengenalan fungsi tiap bangunan bersejarah seperti Bastion, Kaponieri, Barak, dan Paardenstal.",
          "Pendampingan rute jelajah yang aman serta rekomendasi titik dokumentasi foto terbaik."
        ],
        note: "Pengunjung dapat menanyakan ketersediaan dan koordinasi jasa pemandu langsung kepada petugas loket atau pos informasi saat berada di gerbang masuk."
      },
      etiquette: [
        {
          title: "Dilarang Vandalisme & Merusak Cagar Budaya",
          description: "Dilarang mencoret, mengukir, menempel stiker, atau merusak dinding bata bersejarah dan ornamen asli benteng."
        },
        {
          title: "Dilarang Memanjat Struktur Bangunan Tua",
          description: "Demi keselamatan dan kelestarian situs, dilarang memanjat, duduk, atau berjalan di atas atap, tembok parapet, dan bagian struktur rentan tanpa izin."
        },
        {
          title: "Jaga Kebersihan Kawasan Benteng",
          description: "Dilarang membuang sampah sembarangan di area halaman, parit pertahanan, maupun lorong bangunan. Gunakan tempat sampah yang tersedia."
        },
        {
          title: "Jaga Etika, Ketertiban & Kesopanan",
          description: "Berpakaian rapi dan menjaga ketenangan, khususnya saat mengunjungi area sakral seperti Makam & Monumen Jogonianfu maupun area Mushola."
        },
        {
          title: "Patuhi Batas Zona & Rambu Kawasan",
          description: "Ikuti jalur kunjungan resmi dan arahan petugas. Dilarang memasuki area non-publik atau batas wilayah operasional yang diberi garis pembatas."
        },
        {
          title: "Izin Penerbangan Drone & Dokumentasi Komersial",
          description: "Foto/video pribadi diperbolehkan, sedangkan penggunaan drone maupun pemotretan komersial/produksi wajib melapor dan mendapat izin pengelola."
        },
        {
          title: "Larangan Api, Merokok di Ruang Tertutup & Benda Berbahaya",
          description: "Dilarang menyalakan api, merokok di dalam Ruang Literasi/Maket maupun ruang pamer tertutup, serta membawa senjata tajam atau bahan mudah terbakar."
        }
      ]
    },
    gallery: [
      { src: "/gambar/galeri1 (1).png", thumb: "/gambar/galeri1 (1).png", alt: "Galeri Benteng Fort Willem I (1)" },
      { src: "/gambar/galeri1 (2).png", thumb: "/gambar/galeri1 (2).png", alt: "Galeri Benteng Fort Willem I (2)" },
      { src: "/gambar/galeri1 (3).png", thumb: "/gambar/galeri1 (3).png", alt: "Galeri Benteng Fort Willem I (3)" },
      { src: "/gambar/galeri1 (4).png", thumb: "/gambar/galeri1 (4).png", alt: "Galeri Benteng Fort Willem I (4)" },
      { src: "/gambar/galeri1 (5).png", thumb: "/gambar/galeri1 (5).png", alt: "Galeri Benteng Fort Willem I (5)" },
      { src: "/gambar/galeri1 (6).png", thumb: "/gambar/galeri1 (6).png", alt: "Galeri Benteng Fort Willem I (6)" }
    ],
    rooms: {
      "sejarah-umum": {
        id: "sejarah-umum",
        title: "Sejarah Benteng Pendem",
        panorama: "",
        historyDesc: "Benteng Pendem Ambarawa (Fort Willem I) merupakan benteng pertahanan militer Hindia Belanda abad ke-19 yang berdiri di kawasan strategis Bugisari, Lodoyong, Ambarawa. Setelah menjadi markas besar pasukan KNIL, kompleks ini turut mencatat sejarah interniran masa pendudukan Jepang (1942–1945) serta peristiwa Palagan Ambarawa sebelum direvitalisasi sebagai situs cagar budaya.",
        fiveWOneH: {
          what: "Kompleks benteng pertahanan militer Hindia Belanda (Fort Willem I) yang dijuluki Benteng Pendem Ambarawa, kini berstatus Situs Cagar Budaya.",
          who: "Diprakarsai Gubernur Jenderal Johannes van den Bosch dan dirancang Direktur Zeni Van der Wijck atas perintah Kerajaan Belanda di masa Raja Willem I.",
          when: "Dibangun bertahap mulai tahun 1834, struktur utama rampung 1845 dan selesai menyeluruh 1848–1853; aktif hingga masa pendudukan Jepang (1942–1945) dan ditetapkan cagar budaya lewat SK Bupati Semarang No. 432/0112/2021.",
          where: "Berlokasi di Bugisari, Kelurahan Lodoyong, Kecamatan Ambarawa, Kabupaten Semarang, Jawa Tengah, berdekatan dengan Rawa Pening, Sungai Tuntang, dan Museum Kereta Api Ambarawa.",
          why: "Dibangun sebagai pusat konsolidasi militer pedalaman Jawa (sistem Benteng Stelsel) untuk mengantisipasi perlawanan pasca-Perang Diponegoro (1825–1830) serta menjaga jalur strategis Semarang–Solo–Magelang.",
          how: "Menggunakan bata merah ekspos pelengkung bergaya Eropa dengan fondasi kayu jati agar kokoh di lahan lembah dekat rawa, yang kini ditata ulang oleh Kementerian PU (2023–2025)."
        },
        imgBefore: "/gambar/benteng-lama.png",
        imgAfter: "/gambar/benteng-baru.png",
        infoHotspots: [],
        sceneHotspots: []
      },

      // ==========================================
      // URUTAN 6 VIDEO TEST 360 BERJALAN
      // ==========================================

      // 1. R01-gerbang
      "r01-gerbang": {
        id: "r01-gerbang",
        title: "Gerbang Masuk Benteng (Titik 1)",
        type: "video",
        mediaUrl: "/R01-gerbang.mp4",
        panorama: "/R01-gerbang.mp4",
        historyDesc: "Terletak di Bugisari, Kelurahan Lodoyong, Kec. Ambarawa, Kab. Semarang, Benteng Fort Willem I (Benteng Pendem) merupakan Situs Cagar Budaya (SK Bupati Semarang No. 432/0112/2021). Dibangun mulai 1834 atas prakarsa Gubernur Jenderal Johannes van den Bosch dan perancang zeni Van der Wijck pasca-Perang Diponegoro (1825–1830), benteng yang rampung 1845–1853 ini dinamai untuk menghormati Raja Willem I dari Belanda.",
        fiveWOneH: {
          what: "Gerbang luar masuk kawasan wisata sejarah dan Situs Cagar Budaya Benteng Fort Willem I (Benteng Pendem Ambarawa).",
          who: "Kawasan benteng diprakarsai Johannes van den Bosch dengan rancangan zeni Van der Wijck untuk menghormati Raja Willem I; kini terbuka bagi wisatawan umum & pelajar.",
          when: "Konstruksi awal kompleks berlangsung 1834–1845 (penyempurnaan 1848–1853), ditetapkan sebagai Cagar Budaya tahun 2021, dan gerbang kawasan ditata pada revitalisasi 2023–2025.",
          where: "Bugisari, Kelurahan Lodoyong, Kec. Ambarawa, Kab. Semarang, di lembah dekat Rawa Pening pada jalur penghubung Semarang–Salatiga–Solo–Magelang.",
          why: "Menjadi batas penyambutan pertama sekaligus orientasi awal sebelum memasuki zona parkir, loket tiket, dan bangunan benteng abad ke-19.",
          how: "Ditata dengan gapura masuk bertugu kembar dan jalur dua arah menuju bundaran penanda kawasan serta loket pemeriksaan tiket."
        },
        narration: {
          title: "Narasi Gerbang Utama",
          subtitle: "Lokasi, Sejarah Awal & Akses Parkir Benteng Fort Willem I",
          paragraphs: [
            "Selamat datang di Benteng Fort Willem I—yang akrab dijuluki Benteng Pendem Ambarawa—berlokasi di kawasan Bugisari, Kelurahan Lodoyong, Kecamatan Ambarawa, Kabupaten Semarang, Jawa Tengah. Kawasan seluas ±2,7 hektare ini telah ditetapkan sebagai Situs Cagar Budaya melalui SK Bupati Semarang No. 432/0112/2021.",
            "Cikal bakal pertahanan kolonial di lembah dekat Rawa Pening ini berawal dari pos perbekalan Perang Diponegoro (1825–1830), sebelum Gubernur Jenderal Johannes van den Bosch memprakarsai benteng permanen pada 1834 bersama perancang zeni Van der Wijck. Rampung bertahap pada 1845–1853, benteng ini dinamai untuk menghormati Raja Willem I dari Belanda dan berfungsi sebagai tangsi militer di jalur strategis Semarang–Solo–Magelang.",
            "Gerbang Masuk Area Parkir Benteng Fort Willem I Ambarawa merupakan bagian dari akses fasilitas pendukung wisata yang berfungsi sebagai jalur keluar-masuk kendaraan pengunjung sebelum memasuki kawasan bangunan utama benteng. Keberadaan gerbang ini menjadi elemen penting dalam pengaturan sirkulasi kendaraan sekaligus memberikan kemudahan bagi wisatawan untuk mengakses area parkir yang telah disediakan. Penataan kawasan Benteng Fort Willem I melalui program revitalisasi oleh Kementerian Pekerjaan Umum juga mencakup pembangunan area parkir seluas 6.429,93 m² dan peningkatan akses jalan seluas 5.873,42 m². Fasilitas tersebut menunjukkan adanya upaya pengembangan infrastruktur pendukung pariwisata tanpa mengesampingkan nilai historis dan prinsip pelestarian bangunan cagar budaya. Dengan demikian, gerbang masuk area parkir tidak hanya berfungsi sebagai sarana aksesibilitas, tetapi juga menjadi bagian dari penataan kawasan untuk menunjang kenyamanan dan keteraturan kunjungan wisata sejarah di Benteng Fort Willem I Ambarawa.",
            "Silakan klik tombol 'INFO WISATA' di sisi kiri gerbang untuk informasi tiket, jam operasional, pemandu wisata, serta aturan kunjungan, tombol 'GERBANG UTAMA' di sisi kanan untuk profil lokasi, atau klik 'MASUK!' untuk mulai menyusuri kawasan benteng."
          ]
        },
        shortDesc: "Gerbang masuk utama menuju kawasan Cagar Budaya Benteng Fort Willem I.",
        imgBefore: "/gambar/barak-dulu.jpg",
        imgAfter: "/gambar/gerbang-masuk-benteng-titik1.png",
        mapCoords: { x: 13.1, y: 19.9 },
        roomNumber: 1,
        infoHotspots: [
          {
            pitch: 4,
            yaw: 16,
            title: "INFO WISATA",
            text: "Tiket, Jam Buka & Guide",
            dataId: "visitor-info"
          },
          {
            pitch: 0,
            yaw: -21,
            title: "GERBANG UTAMA",
            text: "Lokasi & Sejarah Awal",
            dataId: "bldg-gerbang-utama"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 0, targetScene: "r01-gerbang-2", text: "MASUK!" }
        ]
      },

      // 2. R01-gerbang(02)
      "r01-gerbang-2": {
        id: "r01-gerbang-2",
        title: "Gerbang Masuk Benteng (Titik 2)",
        type: "video",
        mediaUrl: "/R01-gerbang(02).mp4",
        panorama: "/R01-gerbang(02).mp4",
        historyDesc: "Titik transisi tepat setelah melewati gerbang luar benteng. Di tengah jalur ini berdiri tugu penanda kawasan 'FORT WILLEM I AMBARAWA' yang mengarahkan kendaraan menuju area parkir dan akses pedestrian.",
        fiveWOneH: {
          what: "Bundaran akses jalan depan bertugu penanda nama 'Fort Willem I Ambarawa'.",
          who: "Dibangun sebagai sarana penunjuk dan pengatur arus wisatawan yang datang ke kompleks benteng.",
          when: "Ditata pada tahap penataan lanskap dan akses jalan kawasan Benteng Pendem tahun 2023–2025.",
          where: "Tepat berada di belakang gerbang luar pada jalur masuk utama kawasan wisata Bugisari, Ambarawa.",
          why: "Memisahkan jalur kendaraan dan pejalan kaki menuju pelataran parkir serta memberikan penanda identitas cagar budaya.",
          how: "Dirancang sebagai pulau jalan berpaving beton bertugu huruf monumental di tengah bundaran."
        },
        shortDesc: "Akses jalan setelah melewati gerbang masuk pertama.",
        imgBefore: "/gambar/barak-dulu.jpg",
        imgAfter: "/gambar/gerbang-masuk-benteng-titik2.png",
        mapCoords: { x: 10.5, y: 23.0 },
        roomNumber: 1,
        infoHotspots: [
          {
            pitch: 9,
            yaw: 0,
            title: "TUGU BENTENG",
            text: "Penanda Kawasan Fort Willem I",
            dataId: "bldg-tugu-benteng"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 0, targetScene: "r01-gerbang-3", text: "LANJUT" },
          { pitch: -3, yaw: 180, targetScene: "r01-gerbang", text: "KEMBALI" }
        ]
      },

      // 3. R01-gerbang(03) -> file R01-gerbang(3).mp4
      "r01-gerbang-3": {
        id: "r01-gerbang-3",
        title: "Akses Menuju Benteng (Titik 3)",
        type: "video",
        mediaUrl: "/R01-gerbang(3).mp4",
        panorama: "/R01-gerbang(3).mp4",
        historyDesc: "Jalur pedestrian luas yang menghubungkan gerbang luar menuju area pos pemeriksaan benteng dengan panorama alam terbuka dan pemandangan gugusan gunung di lembah Ambarawa.",
        fiveWOneH: {
          what: "Koridor pedestrian terbuka (jalur akses pejalan kaki) lengkap dengan ubin pemandu difabel kuning dan pelat penanda lantai benteng.",
          who: "Diakses oleh pejalan kaki dan rombongan wisatawan dari area parkir menuju pintu tiket Checker Gate.",
          when: "Dibangun dalam program penataan kawasan seluas ±27.286 m² pada periode 2023–2025.",
          where: "Membentang di antara bundaran tugu masuk dan bangunan penunjang di depan Checker Gate.",
          why: "Menyediakan akses jalan kaki yang aman, terpisah dari kendaraan, dan ramah penyandang disabilitas sebelum memasuki zona inti.",
          how: "Menggunakan perkerasan batu andesit/paving berpola garis pengarah langsung menuju loket tiket."
        },
        shortDesc: "Jalur pejalan kaki menuju gerbang pemeriksaan.",
        imgBefore: "/gambar/barak-dulu.jpg",
        imgAfter: "/gambar/akses-menuju-benteng-titik3.png",
        mapCoords: { x: 7.0, y: 26.0 },
        roomNumber: 1,
        infoHotspots: [
          {
            pitch: 6,
            yaw: 44,
            title: "ZONA DEPAN",
            text: "Akses Menuju Pos Tiket",
            dataId: "bldg-checker-gate"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 0, targetScene: "r01-gerbang-4", text: "MAJU" },
          { pitch: -3, yaw: 180, targetScene: "r01-gerbang-2", text: "KEMBALI" }
        ]
      },

      // 4. R01-gerbang(04) -> file R01-gerbang(4).mp4
      "r01-gerbang-4": {
        id: "r01-gerbang-4",
        title: "Mendekati Checker Gate (Titik 4)",
        type: "video",
        mediaUrl: "/R01-gerbang(4).mp4",
        panorama: "/R01-gerbang(4).mp4",
        historyDesc: "Area transisi di samping Gedung Penunjang Zona Depan sebelum tiba di gerbang tiket dan pos penjagaan (Checker Gate). Dari sini pengunjung bersiap melakukan verifikasi tiket masuk benteng.",
        fiveWOneH: {
          what: "Pelataran pedestrian di sisi Gedung Penunjang dua lantai tepat di depan area antrean pos pemeriksaan tiket.",
          who: "Menampung alur keluar-masuk wisatawan individu maupun rombongan bus/travel yang tiba di zona penyambutan.",
          when: "Diresmikan dalam penataan kawasan wisata terpadu Benteng Fort Willem I tahap I (2023–2025).",
          where: "Titik ke-4 pada jalur depan, tepat bersebelahan dengan Gedung Penunjang putih menuju Pos Checker Gate.",
          why: "Memastikan transisi tertib sebelum wisatawan masuk ke gerbang pemeriksaan tiket dan zona bersejarah benteng.",
          how: "Dihubungkan oleh pelataran batu rata serta marka titik jemput dan papan penunjuk menuju loket."
        },
        shortDesc: "Tepat di depan pos pemeriksaan tiket masuk.",
        imgBefore: "/gambar/barak-dulu.jpg",
        imgAfter: "/gambar/mendekati-checker-gate-titik4.png",
        mapCoords: { x: 4.8, y: 28.5 },
        roomNumber: 1,
        infoHotspots: [
          {
            pitch: 7,
            yaw: 38,
            title: "GEDUNG DEPAN",
            text: "Bangunan Penunjang Wisata",
            dataId: "bldg-gedung-penunjang"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 0, targetScene: "r02-checker-gate", text: "KE CHECKER GATE" },
          { pitch: -3, yaw: 180, targetScene: "r01-gerbang-3", text: "KEMBALI" }
        ]
      },

      // 5. R02-checker-gate
      "r02-checker-gate": {
        id: "r02-checker-gate",
        title: "Checker Gate (Titik 1)",
        type: "video",
        mediaUrl: "/R02-checker-gate.mp4",
        panorama: "/R02-checker-gate.mp4",
        historyDesc: "Pos pemeriksaan tiket resmi (Checker Gate) Benteng Fort Willem I. Area ini menjadi pintu sirkulasi masuk serta pos pemeriksaan dan pengawasan mobilitas pengunjung maupun kendaraan, mencerminkan keterkaitan pengelolaan kawasan cagar budaya dengan fungsi pengamanan lembaga pemasyarakatan.",
        fiveWOneH: {
          what: "Pos loket tiket masuk dan titik pemeriksaan/pengawasan akses (Checker Gate) bagi pengunjung maupun kendaraan.",
          who: "Dioperasikan petugas pengelola kawasan sekaligus mendukung pengamanan akses kawasan yang masih terkait dengan aktivitas lembaga pemasyarakatan serta layanan pemandu wisata.",
          when: "Beroperasi setiap hari: Senin–Jumat pukul 08.00–20.00 WIB dan Sabtu–Minggu pukul 06.00–20.00 WIB.",
          where: "Berada di Zona #2 pada peta kawasan, antara pelataran parkir depan dan jalan masuk Perempatan Pertama.",
          why: "Mengatur pembelian tiket resmi (Weekday Rp10.000, Weekend Rp15.000), mengawasi mobilitas pengunjung dan kendaraan, serta menjaga keamanan kawasan bersejarah.",
          how: "Pengunjung membeli karcis di tiga lajur loket pelayanan dan melalui pemeriksaan akses sebelum memasuki area kompleks benteng."
        },
        narration: {
          title: "Narasi Checker Gate",
          subtitle: "Pos Pemeriksaan & Pengaturan Akses Kawasan",
          paragraphs: [
            "Checker Gate di Benteng Fort Willem I Ambarawa merupakan salah satu bagian akses masuk kawasan benteng yang berfungsi sebagai titik pemeriksaan dan pengawasan terhadap mobilitas pengunjung maupun kendaraan yang memasuki area kompleks. Keberadaan gerbang pemeriksaan ini memperlihatkan bahwa kawasan Benteng Fort Willem I tidak hanya memiliki nilai historis sebagai peninggalan kolonial Belanda, tetapi juga berkaitan dengan fungsi pengamanan kawasan yang hingga kini masih memiliki keterkaitan dengan aktivitas lembaga pemasyarakatan. Oleh karena itu, checker gate menjadi bagian dari sistem pengaturan akses kawasan yang perlu diperhatikan dalam memahami perubahan fungsi dan pengelolaan Benteng Fort Willem I dari masa kolonial hingga masa kini."
          ]
        },
        shortDesc: "Pos tiket dan pemeriksaan pintu masuk resmi.",
        imgBefore: "/gambar/barak-dulu.jpg",
        imgAfter: "/gambar/checker-gate-titik1.png",
        mapCoords: { x: 3.3, y: 30.0 },
        roomNumber: 2,
        infoHotspots: [
          {
            pitch: 3,
            yaw: 20,
            title: "POS CHECKER",
            text: "Loket Tiket & Guide",
            dataId: "bldg-checker-gate"
          },
          {
            pitch: 8,
            yaw: 145,
            title: "GEDUNG DEPAN",
            text: "Fasilitas Penunjang Zona Depan",
            dataId: "bldg-gedung-penunjang"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 0, targetScene: "r02-checker-gate-2", text: "LEWATI POS TIKET" },
          { pitch: -3, yaw: 180, targetScene: "r01-gerbang-4", text: "KEMBALI" }
        ]
      },

      // 6. R02-checker-gate(02)
      "r02-checker-gate-2": {
        id: "r02-checker-gate-2",
        title: "Checker Gate (Titik 2)",
        type: "video",
        mediaUrl: "/R02-checker-gate(02).mp4",
        panorama: "/R02-checker-gate(02).mp4",
        historyDesc: "Halaman dalam setelah melewati pos tiket, membuka pandangan pertama secara utuh ke arah kompleks dinding dan atap merah Benteng Fort Willem I, serta berdekatan dengan area wahana mobil antik.",
        fiveWOneH: {
          what: "Halaman terusan setelah Pos Checker Gate menuju Perempatan Pertama dan atraksi mobil antik wisata.",
          who: "Dilalui seluruh wisatawan yang baru memasuki kawasan dalam Benteng Fort Willem I.",
          when: "Jalur pelataran modern ditata tahun 2023–2025 untuk membingkai pandangan langsung ke arah benteng abad ke-19.",
          where: "Titik ke-6 tepat di belakang loket tiket pada sisi barat daya kompleks benteng.",
          why: "Menjadi titik pengenalan awal lanskap kompleks inti benteng sebelum pengunjung memilih cabang rute di Perempatan Pertama.",
          how: "Ditata dengan hamparan taman hijau terbuka di sisi kiri dan bahu jalan tempat pamer kendaraan klasik di sisi kanan."
        },
        shortDesc: "Halaman dalam setelah pos tiket menuju perempatan pertama.",
        imgBefore: "/gambar/barak-dulu.jpg",
        imgAfter: "/gambar/checker-gate-titik2.png",
        mapCoords: { x: 6.5, y: 31.5 },
        roomNumber: 2,
        infoHotspots: [
          {
            pitch: 8,
            yaw: 2,
            title: "INTI BENTENG",
            text: "Arah Kompleks Benteng Utama",
            dataId: "bldg-sayap-kaponieri"
          },
          {
            pitch: -1,
            yaw: -72,
            title: "MOBIL ANTIK",
            text: "Wahana Kendaraan Klasik",
            dataId: "bldg-mobil-antik"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 0, targetScene: "r03-perempatan-pertama", text: "KE PEREMPATAN PERTAMA" },
          { pitch: -3, yaw: 180, targetScene: "r02-checker-gate", text: "KEMBALI KE POS" }
        ]
      },

      // 7. R03-perempatan-pertama
      "r03-perempatan-pertama": {
        id: "r03-perempatan-pertama",
        title: "Perempatan Pertama (Titik 1)",
        type: "video",
        mediaUrl: "/R03-perempatan-pertama.mp4",
        panorama: "/R03-perempatan-pertama.mp4",
        historyDesc: "Persimpangan jalan utama setelah melewati pos checker gate. Dari titik ini, jalur bercabang ke arah Makam Ulama & Monumen Jogonianfu di sisi kiri, serta menuju Ruang Literasi Maket dan sayap bangunan utama benteng di arah lurus depan.",
        fiveWOneH: {
          what: "Titik simpul persimpangan utama pembagi dua jalur eksplorasi kawasan cagar budaya.",
          who: "Menghubungkan jalur peziarah/pengunjung menuju makam tokoh agama dengan wisatawan sejarah menuju bangunan utama benteng.",
          when: "Beroperasi sebagai persimpangan sirkulasi utama kawasan wisata pasca-revitalisasi 2023–2025.",
          where: "Titik #3 di sisi barat kompleks: belok kiri mengarah ke Paviliun B13 & Makam Ulama, lurus mengarah ke Ruang Literasi & Sayap Kaponieri.",
          why: "Memudahkan orientasi arah agar pengunjung tidak tersesat saat menyusuri kawasan seluas ±2,7 hektare.",
          how: "Ditandai simpang plaza batu berpola radial dengan jalur kuning pengarah pejalan kaki ke tiap cabang tujuan."
        },
        shortDesc: "Persimpangan jalan utama pembagi rute kawasan luar benteng.",
        narration: {
          title: "Narasi Perempatan Pertama",
          subtitle: "Titik Orientasi & Percabangan Rute Kawasan Benteng",
          paragraphs: [
            "Setelah memasuki kawasan Benteng Fort Willem I Ambarawa dan tiba di Perempatan Pertama, pengunjung akan menjumpai persimpangan jalan utama yang menjadi titik pembagi rute penjelajahan kawasan benteng. Dari titik ini, apabila pengunjung mengambil arah lurus, perjalanan akan mengarah menuju bangunan utama atau Sayap Benteng. Sementara itu, pada sisi kiri terdapat area Pavilion B13 yang menjadi salah satu bangunan di lingkungan kompleks benteng. Persimpangan ini menjadi titik orientasi bagi pengunjung untuk mengenali posisi bangunan dan menentukan arah perjalanan selanjutnya.",
            "Adapun apabila pengunjung memilih arah kanan, silakan mengikuti jalur yang tersedia menuju area fasilitas dan bangunan lainnya di dalam kompleks benteng. Dengan demikian, Perempatan Pertama menjadi titik percabangan penting yang membantu pengunjung mengeksplorasi kawasan Benteng Fort Willem I secara lebih terarah."
          ]
        },
        imgBefore: "/gambar/benteng-lama.png",
        imgAfter: "/gambar/thumb-r03-perempatan.jpg",
        mapCoords: { x: 10.7, y: 33.2 },
        roomNumber: 3,
        infoHotspots: [
          {
            pitch: 3,
            yaw: -22,
            title: "SAYAP BENTENG",
            text: "Arsitektur Kompleks Utama",
            dataId: "bldg-sayap-kaponieri"
          },
          {
            pitch: 8,
            yaw: 48,
            title: "PAVILIUN B13",
            text: "Informasi Jalur Barat",
            dataId: "bldg-b13"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 0, targetScene: "r03-lanjut-maju", text: "LURUS KE BENTENG" },
          { pitch: -3, yaw: 72, targetScene: "r06-belok-kiri", text: "KE ARAH MAKAM" },
          { pitch: -3, yaw: 180, targetScene: "r02-checker-gate-2", text: "KEMBALI KE CHECKER GATE" }
        ]
      },

      // 8. R03-lanjut-maju-dari-perempatan
      "r03-lanjut-maju": {
        id: "r03-lanjut-maju",
        title: "Menuju Ruang Maket & Benteng",
        type: "video",
        mediaUrl: "/R03-lanjut-maju-dari-perempatan.mp4",
        panorama: "/R03-lanjut-maju-dari-perempatan.mp4",
        historyDesc: "Jalan utama berpaving di depan fasad Paviliun Ruang Literasi dan Gedung Sayap Kaponieri / Makutoromo, di mana pengunjung langsung berhadapan dengan arsitektur pelengkung kolonial dua lantai Benteng Fort Willem I.",
        fiveWOneH: {
          what: "Pelataran jalan utama tepat di muka Paviliun Ruang Literasi (#15) dan Gedung Sayap Kaponieri (#16).",
          who: "Dilalui pengunjung yang ingin masuk mempelajari maket sejarah maupun menuju pusat oleh-oleh Makutoromo dan barak inti.",
          when: "Menampilkan kombinasi bangunan peninggalan kolonial (1834–1853) di latar depan dan paviliun literasi hasil penataan modern (2023–2025).",
          where: "Berada di sisi timur Perempatan Pertama menghadap langsung tembok lengkung dua lantai sayap barat benteng.",
          why: "Menjadi gerbang transisi langsung dari zona penyambutan luar menuju bangunan fisik bersejarah abad ke-19.",
          how: "Pengunjung dapat berbelok ke kiri masuk ke Ruang Literasi atau melangkah maju ke pelataran selasar Sayap Kaponieri."
        },
        shortDesc: "Akses jalan utama di depan paviliun maket denah benteng.",
        imgBefore: "/gambar/benteng-lama.png",
        imgAfter: "/gambar/thumb-r03-lanjut-maju.jpg",
        mapCoords: { x: 14.5, y: 34.8 },
        roomNumber: 3,
        infoHotspots: [
          {
            pitch: 8,
            yaw: 2,
            title: "SAYAP BENTENG",
            text: "Gedung Kaponieri & Makutoromo",
            dataId: "bldg-sayap-kaponieri"
          },
          {
            pitch: 6,
            yaw: 58,
            title: "RUANG LITERASI",
            text: "Paviliun Diorama & Maket 3D",
            dataId: "bldg-paviliun-literasi"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: -40, targetScene: "r05-lanjut-dari-miniatur", text: "LANJUT KE SAYAP BENTENG" },
          { pitch: -3, yaw: 115, targetScene: "r03-perempatan-pertama", text: "KEMBALI KE PEREMPATAN" }
        ]
      },

      // 9. R04-miniatur-denah
      "r04-miniatur-denah": {
        id: "r04-miniatur-denah",
        title: "Ruang Literasi & Maket Benteng",
        type: "video",
        mediaUrl: "/R04-miniatur-denah.mp4",
        panorama: "/R04-miniatur-denah.mp4",
        historyDesc: "Paviliun terbuka pusat literasi sejarah Benteng Fort Willem I. Di tengah ruangan terdapat meja kaca besar berisi maket miniatur 3D arsitektur lengkap kompleks benteng, foto-foto arsip masa kolonial, dan panel edukasi sejarah.",
        fiveWOneH: {
          what: "Paviliun edukasi sejarah berisi meja kaca maket miniatur 3D (16 titik bangunan benteng), panel peta, linimasa sejarah, serta banner foto arsip KNIL.",
          who: "Disiapkan bagi pelajar, mahasiswa, peneliti, dan masyarakat umum guna memahami sejarah dan tata ruang benteng.",
          when: "Dilengkapi materi arsip periode 1834–1853 hingga masa kini dalam rangkaian penataan kawasan cagar budaya 2023–2025.",
          where: "Berada di sisi kanan jalan akses menuju Sayap Kaponieri (tercatat sebagai Ruang #15 pada maket denah).",
          why: "Menyajikan gambaran utuh tata letak kompleks ±2,7 ha (termasuk area berbatas Lapas) yang tidak semuanya terlihat sekaligus dari permukaan tanah.",
          how: "Pengunjung dapat mengelilingi maket kaca serta mengklik seluruh 8 titik objek informasi yang tersedia di dalam ruangan ini."
        },
        narration: {
          title: "Narasi Ruang Literasi & Maket",
          subtitle: "Pusat Arsip Visual & Diorama Kompleks Benteng",
          paragraphs: [
            "Selamat datang di Ruang Literasi dan Maket Benteng Fort Willem I. Paviliun edukasi ini menjadi titik pengenalan tata ruang, linimasa sejarah, serta koleksi arsip foto kolonial sebelum Anda menyusuri bagian inti kompleks benteng.",
            "Di tengah ruangan berdiri meja kaca berisi maket miniatur tiga dimensi yang memetakan 16 titik penting benteng—mulai dari Gerbang Luar, Perempatan, Kandang Kuda (Paardenstal), Bastion sudut pertahanan, Barak Tamtama, hingga area sayap Kaponieri.",
            "Seluruh objek informasi di ruangan ini dapat diklik. Silakan sentuh tombol info di atas meja maket, banner arsip di tiang pilar, maupun papan informasi di sekitar ruangan untuk melihat detail gambar dan keterangannya."
          ]
        },
        shortDesc: "Paviliun edukasi dengan miniatur maket 3D Benteng Fort Willem I.",
        imgBefore: "/gambar/benteng-lama.png",
        imgAfter: "/gambar/thumb-r04-miniatur.jpg",
        mapCoords: { x: 19.6, y: 36.2 },
        roomNumber: 15,
        infoHotspots: [
          { pitch: -20, yaw: -5, title: "MAKET BENTENG", dataId: "literasi-maket" },
          { pitch: 2, yaw: -103, title: "PAPAN PETA", dataId: "literasi-papan-kanan" },
          { pitch: 4, yaw: 105, title: "ARSIP PASUKAN", dataId: "literasi-banner-pasukan" },
          { pitch: 4, yaw: 56, title: "ARSIP TANGSI", dataId: "literasi-banner-tangsi" },
          { pitch: 2, yaw: -56, title: "ARSIP BENTENG", dataId: "literasi-banner-arsitektur" },
          { pitch: 2, yaw: 152, title: "PAPAN KIRI", dataId: "literasi-papan-kiri" },
          { pitch: 3, yaw: -175, title: "PANEL LINIMASA", dataId: "literasi-panel-dinding" },
          { pitch: 2, yaw: -2, title: "ARSIP DINDING", dataId: "literasi-arsip-dinding" }
        ],
        sceneHotspots: [
          { pitch: -2, yaw: 30, targetScene: "r05-lanjut-dari-miniatur", text: "KELUAR KE SAYAP BENTENG" },
          { pitch: -2, yaw: -140, targetScene: "r03-lanjut-maju", text: "KELUAR KE JALAN UTAMA" }
        ]
      },

      // 10. R05-lanjut-dari-miniatur
      "r05-lanjut-dari-miniatur": {
        id: "r05-lanjut-dari-miniatur",
        title: "Pelataran Sayap Benteng (Barat)",
        type: "video",
        mediaUrl: "/R05-lanjut-dari-miniatur.mp4",
        panorama: "/R05-lanjut-dari-miniatur.mp4",
        historyDesc: "Area pelataran luas di antara Paviliun Ruang Literasi (#15) dan fasad dua lantai Sayap Benteng dengan tangga baja hitam serta deretan jendela kayu kolonialnya yang khas.",
        fiveWOneH: {
          what: "Pelataran sisi barat benteng antara Ruang Literasi dan gedung Sayap Benteng berselasar balkon lengkung dua lantai.",
          who: "Dahulu menjadi area tangsi/pertahanan sisi barat pasukan Hindia Belanda; kini menjadi akses wisata menuju fasad utama Sayap Benteng dan Kaponier — Makutoromo.",
          when: "Struktur bangunan benteng berasal dari pembangunan 1834–1853, dengan selasar pengaman dan tata halaman hasil revitalisasi 2023–2025.",
          where: "Tepat di sebelah Paviliun Ruang Literasi (#15) pada sisi barat dinding Benteng Fort Willem I.",
          why: "Mempertahankan keaslian bangunan bersejarah abad ke-19 sekaligus menghubungkan wisatawan menuju jalur pelataran Sayap Benteng & Kaponier.",
          how: "Bata tebal berplaster putih dipadukan struktur baja tangga hitam tanpa merusak dinding asli cagar budaya."
        },
        shortDesc: "Pelataran antara Ruang Literasi dan sudut Sayap Benteng Barat.",
        imgBefore: "/gambar/benteng-lama.png",
        imgAfter: "/gambar/thumb-r05-lanjut-miniatur.jpg",
        mapCoords: { x: 23.6, y: 36.2 },
        roomNumber: 15,
        infoHotspots: [
          {
            pitch: 8,
            yaw: -28,
            title: "SAYAP BENTENG",
            text: "Fasad Kolonial Sisi Barat",
            dataId: "bldg-sayap-kaponieri"
          },
          {
            pitch: 10,
            yaw: 92,
            title: "RUANG LITERASI",
            text: "Paviliun Maket & Arsip",
            dataId: "bldg-paviliun-literasi"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: -165, targetScene: "r33-sayap-benteng", text: "KE FASAD SAYAP BENTENG" },
          { pitch: -2.5, yaw: 148, targetScene: "r04-miniatur-denah", text: "MASUK RUANG MAKET" },
          { pitch: -3, yaw: 2, targetScene: "r42-dari-sayap-benteng-menuju-kaponier", text: "KE KAPONIER (MAKUTOROMO)" },
          { pitch: -3, yaw: 180, targetScene: "r03-lanjut-maju", text: "KEMBALI KE JALAN UTAMA" }
        ]
      },

      // 11. R06-belok-kiri-dari-perempatan
      "r06-belok-kiri": {
        id: "r06-belok-kiri",
        title: "Jalan Menuju Area Pemakaman",
        type: "video",
        mediaUrl: "/R06-belok-kiri-dari-perempatan.mp4",
        panorama: "/R06-belok-kiri-dari-perempatan.mp4",
        historyDesc: "Jalan pedestrian luas sisi barat daya setelah berbelok kiri dari Perempatan Pertama dengan jalur ubin pemandu difabel kuning, membuka pandangan ke arah tiang bendera, Paviliun B13, dan pendopo Makam Ulama.",
        fiveWOneH: {
          what: "Jalur akses sisi barat menuju kompleks Makam Ulama Pejuang dan Monumen Jugun Ianfu.",
          who: "Dilalui peziarah dan pengunjung wisata sejarah dari simpang Perempatan Pertama menuju sisi barat laut kawasan.",
          when: "Ditata dengan jalur pejalan kaki baru dan taman hijau pada proyek penataan kawasan tahun 2023–2025.",
          where: "Berbelok ke arah barat/kiri dari Perempatan Pertama (#3), diapit oleh Paviliun B13 di sisi kanan dan taman rumput di sisi kiri.",
          why: "Menghubungkan rute utama benteng dengan zona ziarah dan refleksi sejarah kemanusiaan era 1942–1945.",
          how: "Menggunakan pelataran paving datar berjalur pemandu kuning langsung menuju pelataran Paviliun B13 dan Pendopo Makam."
        },
        shortDesc: "Jalur pejalan kaki setelah berbelok kiri dari perempatan pertama.",
        imgBefore: "/gambar/benteng-lama.png",
        imgAfter: "/gambar/thumb-r06-belok-kiri.jpg",
        mapCoords: { x: 14.8, y: 31.8 },
        roomNumber: 4,
        infoHotspots: [
          {
            pitch: 6,
            yaw: -12,
            title: "AREA MAKAM",
            text: "Plaza & Pendopo Ziarah",
            dataId: "bldg-makam-monumen"
          },
          {
            pitch: 10,
            yaw: -102,
            title: "PAVILIUN B13",
            text: "Bangunan Transisi Jalur Barat",
            dataId: "bldg-b13"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 0, targetScene: "r07-menuju-pemakaman", text: "KE DEPAN PAVILIUN MAKAM" },
          { pitch: -3, yaw: 180, targetScene: "r03-perempatan-pertama", text: "KEMBALI KE PEREMPATAN" }
        ]
      },

      // 12. R07-menuju-pemakaman
      "r07-menuju-pemakaman": {
        id: "r07-menuju-pemakaman",
        title: "Akses Masuk Makam & Monumen",
        type: "video",
        mediaUrl: "/R07-menuju-pemakaman.mp4",
        panorama: "/R07-menuju-pemakaman.mp4",
        historyDesc: "Pelataran depan Paviliun Informasi B13 dan taman terbuka sebelum memasuki area cungkup makam ulama pahlawan dan monumen peringatan sejarah benteng.",
        fiveWOneH: {
          what: "Pelataran depan Paviliun Informasi B13 sekaligus jalur masuk menuju taman dan pendopo pemakaman bersejarah.",
          who: "Disinggahi peziarah dan pengunjung sebelum memasuki kawasan tenang makam tokoh ulama dan monumen peringatan.",
          when: "Paviliun dan pelataran ditata dalam revitalisasi kawasan tahap I (2023–2025) di sisi zona pemakaman yang memuat sejarah era 1942–1945.",
          where: "Berada di ujung jalur barat (Titik #12 tur), tepat di muka bangunan berplang 'FORT WILLEM I / B13' sebelum pendopo makam.",
          why: "Menjadi titik informasi pengantar mengenai sejarah penahanan tokoh ulama dan korban masa pendudukan Jepang di Ambarawa.",
          how: "Menyediakan akses tangga/selasar teduh beratap limasan dan pelataran batu bersih menuju pendopo joglo makam."
        },
        shortDesc: "Pelataran depan taman dan pintu masuk kawasan pemakaman.",
        imgBefore: "/gambar/benteng-lama.png",
        imgAfter: "/gambar/thumb-r07-menuju-makam.jpg",
        mapCoords: { x: 17.5, y: 31.0 },
        roomNumber: 4,
        infoHotspots: [
          {
            pitch: 10,
            yaw: 0,
            title: "PAVILIUN B13",
            text: "Pusat Informasi Jalur Barat",
            dataId: "bldg-b13"
          },
          {
            pitch: 6,
            yaw: 112,
            title: "SAYAP BENTENG",
            text: "Fasad Benteng Fort Willem I",
            dataId: "bldg-sayap-kaponieri"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 180, targetScene: "r08-pemakaman", text: "MASUK KE MAKAM & MONUMEN" },
          { pitch: -2, yaw: 40, targetScene: "r06-belok-kiri", text: "KEMBALI KE JALUR BARAT" }
        ]
      },

      // 13. R08-pemakaman
      "r08-pemakaman": {
        id: "r08-pemakaman",
        title: "Makam & Monumen Jogonianfu",
        type: "video",
        mediaUrl: "/R08-pemakaman.mp4",
        panorama: "/R08-pemakaman.mp4",
        historyDesc: "Area makam ini menjadi tempat peristirahatan terakhir sejumlah ulama yang pernah ditahan di Benteng Willem I dan wafat pada masa penjajahan Jepang (1942–1945), di antaranya KH. Mahfudh Salam (ulama asal Kajen, Pati, ayahanda KH. Sahal Mahfudh). Di dekat kawasan ini terdapat pula monumen peringatan korban Jugun Ianfu.",
        fiveWOneH: {
          what: "Kompleks Makam Ulama Pejuang di bawah pendopo joglo serta area monumen peringatan korban perbudakan paksa Jugun Ianfu.",
          who: "Salah satu tokoh yang dimakamkan adalah KH. Mahfudh Salam (ayahanda KH. M. Sahal Mahfudh), ulama pejuang asal Pati; monumen mengenang para perempuan korban Jugun Ianfu.",
          when: "Peristiwa penahanan di benteng terjadi pada era pendudukan Jepang (1942–1945; KH. Mahfudh Salam wafat sekitar 1944), sebelum makam ditemukan kembali dan dipugar menjadi pendopo ziarah.",
          where: "Berada di area barat laut luar tembok inti Benteng Fort Willem I (Titik #4 pada peta kawasan).",
          why: "Menjadi situs penghormatan atas jasa dan keteguhan perjuangan ulama serta pengingat tragedi kemanusiaan Perang Dunia II di Ambarawa.",
          how: "Kawasan makam dipugar dengan bangunan joglo kayu terbuka berpaving bersih; pengunjung diminta berpakaian sopan dan menjaga ketenangan."
        },
        shortDesc: "Makam ulama pejuang kemerdekaan & Monumen korban Jugun Ianfu di bawah pendopo joglo benteng.",
        imgBefore: "/gambar/benteng-lama.png",
        imgAfter: "/gambar/thumb-r08-pemakaman.jpg",
        mapCoords: { x: 19.9, y: 30.5 },
        roomNumber: 4,
        infoHotspots: [
          {
            pitch: 10,
            yaw: 3,
            title: "MAKAM & MONUMEN",
            text: "Makam Ulama & Jugun Ianfu",
            dataId: "bldg-makam-monumen"
          },
          {
            pitch: 6,
            yaw: 158,
            title: "PAVILIUN B13",
            text: "Paviliun Jalur Pemakaman",
            dataId: "bldg-b13"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: -62, targetScene: "r09-menuju-platter-cafe", text: "KE PLATTER CAFE" },
          { pitch: -3, yaw: 180, targetScene: "r07-menuju-pemakaman", text: "KELUAR DARI AREA MAKAM" },
          { pitch: -3, yaw: -130, targetScene: "r03-perempatan-pertama", text: "KE PEREMPATAN PERTAMA" }
        ]
      },

      // 14. R09-menuju-platter-cafe
      "r09-menuju-platter-cafe": {
        id: "r09-menuju-platter-cafe",
        title: "Menuju Platter Cafe (Paardenstal)",
        type: "video",
        mediaUrl: "/R09-menuju-platter-cafe.mp4",
        panorama: "/R09-menuju-platter-cafe.mp4",
        historyDesc: "Jalur pelataran sisi utara setelah area pemakaman yang mengarah langsung ke bangunan melengkung bata merah bekas Paardenstal (kandang kuda kolonial), yang kini ditata menjadi Platter Cafe.",
        fiveWOneH: {
          what: "Koridor akses sisi utara yang memperlihatkan keseluruhan fasad melengkung bata merah bangunan Paardenstal (Platter Cafe).",
          who: "Dilalui wisatawan yang berpindah dari zona Makam Ulama (#4) menuju zona utara Paardenstal (#5) dan Bastion Timur Laut (#6).",
          when: "Jalur taman batu andesit dan dinding pembatas rumput ditata pada revitalisasi 2023–2025 di depan bangunan abad ke-19 (1844–1848).",
          where: "Berada di sisi utara luar tembok benteng, menghubungkan area Pemakaman Ulama dengan bangunan Paardenstal.",
          why: "Memandu pengunjung menikmati transisi dari area ziarah terbuka menuju bangunan berpelengkung bata khas arsitektur kavaleri kolonial.",
          how: "Menggunakan jalur paving batu datar dengan dinding batu alam rendah di sepanjang pelataran depan Platter Cafe."
        },
        shortDesc: "Jalur akses sisi utara menuju bangunan bata Paardenstal (Platter Cafe).",
        imgBefore: "/gambar/benteng-lama.png",
        imgAfter: "/gambar/thumb-r09-menuju-platter.jpg",
        mapCoords: { x: 24.0, y: 26.2 },
        roomNumber: 5,
        infoHotspots: [
          {
            pitch: 6,
            yaw: -8,
            title: "PAARDENSTAL",
            text: "Kandang Kuda & Platter Cafe",
            dataId: "bldg-paardenstal"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: -2, targetScene: "r10-platter-cafe", text: "KE PLATTER CAFE" },
          { pitch: -3, yaw: -158, targetScene: "r08-pemakaman", text: "KEMBALI KE MAKAM" }
        ]
      },

      // 15. R10-platter-cafe
      "r10-platter-cafe": {
        id: "r10-platter-cafe",
        title: "Platter Cafe (Paardenstal Luar)",
        type: "video",
        mediaUrl: "/R10-platter-cafe.mp4",
        panorama: "/R10-platter-cafe.mp4",
        historyDesc: "Fasad depan Platter Cafe yang menempati bangunan bersejarah Paardenstal (bekas kandang kuda dan garasi kereta kavaleri Hindia Belanda, dibangun 1844–1848) dengan lengkungan bata merah ekspos tanpa plester.",
        fiveWOneH: {
          what: "Gerbang lengkung bata utama Platter Cafe yang berdiri di dalam bangunan historis Paardenstal (Ruang #5).",
          who: "Dahulu digunakan oleh pasukan kavaleri & logistik KNIL untuk menampung kuda dan kereta meriam; kini dimanfaatkan sebagai kafe heritage.",
          when: "Struktur Paardenstal dibangun pada pembangunan tahap kedua (1844–1848) dan diadaptasi menjadi kafe pada masa penataan modern (2023–2025).",
          where: "Berada di sisi utara kompleks Benteng Fort Willem I (Titik #5 pada peta denah), di jalur menuju Bastion Timur Laut.",
          why: "Menjadi contoh pelestarian adaptif (adaptive reuse) bangunan cagar budaya agar tetap hidup dan nyaman dinikmati wisatawan masa kini.",
          how: "Rangka pintu kayu dan kaca dipasang di balik pelengkung bata asli tanpa merusak lengkungan kubah maupun dinding bersejarahnya."
        },
        narration: {
          title: "Narasi Paardenstal (Platter Cafe)",
          subtitle: "Bekas Kandang & Garasi Kereta Kuda (Ruang #5)",
          paragraphs: [
            "Paardenstal merupakan bangunan pendukung yang dahulu digunakan untuk menampung kuda di kompleks Benteng Willem I. Nama paardenstal berasal dari bahasa Belanda yang berarti kandang kuda. Bangunan ini juga digunakan sebagai tempat menyimpan kereta kuda. Pada abad ke-19, kuda dan kereta menjadi sarana penting untuk perjalanan serta pengangkutan perlengkapan. Keberadaan kandang berkaitan dengan kebutuhan transportasi dalam lingkungan kompleks militer.",
            "Bangunan paardenstal memiliki bukaan-bukaan lengkung besar dan kecil pada sisi timur. Bentuk lengkung juga ditemukan pada lorong barak dan menjadi salah satu ciri arsitektur bangunan di Benteng Willem I. Paardenstal melengkapi fasilitas barak dan gudang yang mendukung kegiatan serta perbekalan pasukan."
          ]
        },
        shortDesc: "Pelataran pintu masuk Platter Cafe di bangunan bersejarah Paardenstal.",
        imgBefore: "/gambar/benteng-lama.png",
        imgAfter: "/gambar/thumb-r10-platter.jpg",
        mapCoords: { x: 28.2, y: 22.1 },
        roomNumber: 5,
        infoHotspots: [
          {
            pitch: 4,
            yaw: 28,
            title: "PAARDENSTAL",
            text: "Sejarah & Platter Cafe",
            dataId: "bldg-paardenstal"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 0, targetScene: "r11-dalam-platter-cafe", text: "MASUK PLATTER CAFE" },
          { pitch: -3, yaw: -115, targetScene: "r12-menuju-bastion-timur-laut", text: "KE BASTION TIMUR LAUT" },
          { pitch: -3, yaw: 122, targetScene: "r09-menuju-platter-cafe", text: "KEMBALI" }
        ]
      },

      // 16. R11-dalam-platter-cafe
      "r11-dalam-platter-cafe": {
        id: "r11-dalam-platter-cafe",
        title: "Dalam Platter Cafe (Paardenstal)",
        type: "video",
        mediaUrl: "/R11-dalam-platter-cafe.mp4",
        panorama: "/R11-dalam-platter-cafe.mp4",
        historyDesc: "Bagian dalam bangunan Paardenstal yang kini beroperasi sebagai Platter Cafe, memperlihatkan langit-langit kubah bata melengkung (barrel vault), rusuk penguat besi, serta lubang lengkung antar-ruang asli abad ke-19.",
        fiveWOneH: {
          what: "Interior ruang kubah bata melengkung di dalam bangunan Paardenstal yang kini berisi area meja makan dan bar Platter Cafe.",
          who: "Dahulu ruang istal pasukan berkuda KNIL; kini melayani pengunjung wisata sejarah Benteng Fort Willem I.",
          when: "Langit-langit kubah dibangun pada tahap kedua (1844–1848) dan ditata interiornya pada periode revitalisasi modern.",
          where: "Di bagian dalam bangunan Titik #5 (Paardenstal) di sisi utara kompleks benteng.",
          why: "Struktur lengkung bata tebal tanpa tiang tengah dirancang agar ruangan tetap sejuk, tahan api, dan lapang bagi kuda serta kereta logistik.",
          how: "Interior modern menggunakan furnitur kayu dan lampu gantung klasik agar menyatu dengan dinding bata ekspos aslinya."
        },
        shortDesc: "Ruang kubah lengkung bata di dalam Platter Cafe (bekas Paardenstal).",
        imgBefore: "/gambar/benteng-lama.png",
        imgAfter: "/gambar/thumb-r11-dalam-platter.jpg",
        mapCoords: { x: 31.0, y: 21.5 },
        roomNumber: 5,
        infoHotspots: [
          {
            pitch: 10,
            yaw: -22,
            title: "INTERIOR ISTAL",
            text: "Kubah Bata Paardenstal",
            dataId: "bldg-paardenstal"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 162, targetScene: "r10-platter-cafe", text: "KELUAR CAFE" }
        ]
      },

      // 17. R12-menuju-bastion-timur-laut
      "r12-menuju-bastion-timur-laut": {
        id: "r12-menuju-bastion-timur-laut",
        title: "Menuju Bastion Timur Laut",
        type: "video",
        mediaUrl: "/R12-menuju-bastion-timur-laut.mp4",
        panorama: "/R12-menuju-bastion-timur-laut.mp4",
        historyDesc: "Jalur koridor luar menyusuri sisi timur dinding bata Paardenstal yang mengarah langsung ke struktur sudut pertahanan Bastion Timur Laut serta deretan dinding utara kompleks utama.",
        fiveWOneH: {
          what: "Jalur penghubung sisi utara–timur laut di antara dinding ujung Paardenstal dan pelataran Bastion Timur Laut.",
          who: "Menjadi jalur lintasan pengunjung dari kawasan Platter Cafe menuju kubu sudut pertahanan timur laut.",
          when: "Menampilkan dinding bata tua fase 1844–1848 dengan jalan batu tertata hasil penataan 2023–2025.",
          where: "Terletak tepat di sisi timur bangunan Paardenstal sebelum memasuki pelataran Bastion Timur Laut (#6).",
          why: "Memperlihatkan keterhubungan ruang logistik (istal) dengan struktur pertahanan sudut benteng.",
          how: "Jalur pejalan kaki berpaving batu sejajar tembok bata berdasar plester putih mengantarkan langkah tepat ke muka Bastion Timur Laut."
        },
        shortDesc: "Jalur penyambung dari Paardenstal menuju sudut Bastion Timur Laut.",
        imgBefore: "/gambar/benteng-lama.png",
        imgAfter: "/gambar/thumb-r12-menuju-bastion.jpg",
        mapCoords: { x: 37.5, y: 21.0 },
        roomNumber: 6,
        infoHotspots: [
          {
            pitch: 8,
            yaw: 48,
            title: "PAARDENSTAL",
            text: "Sisi Timur Kandang Kuda",
            dataId: "bldg-paardenstal"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: -8, targetScene: "r13-bastion-timur-laut", text: "KE BASTION TIMUR LAUT" },
          { pitch: -3, yaw: 132, targetScene: "r10-platter-cafe", text: "KE PLATTER CAFE" }
        ]
      },

      // 18. R13-bastion-timur-laut
      "r13-bastion-timur-laut": {
        id: "r13-bastion-timur-laut",
        title: "Bastion Timur Laut (Luar)",
        type: "video",
        mediaUrl: "/R13-bastion-timur-laut.mp4",
        panorama: "/R13-bastion-timur-laut.mp4",
        historyDesc: "Pelataran utama di depan Bastion Timur Laut, salah satu struktur pertahanan sudut menonjol berbentuk poligonal yang menjadi bagian sistem benteng tipe bastion (trace italienne) Hindia Belanda abad ke-19.",
        fiveWOneH: {
          what: "Bangunan kubu sudut pertahanan Bastion Timur Laut berwarna putih dengan lubang pengintai, lengkungan bata, dan gardu pantau kecil di bagian puncak.",
          who: "Dirancang oleh zeni militer Belanda (rancangan Van der Wijck) sebagai pos pengawasan artileri sudut timur laut.",
          when: "Dibangun dan disempurnakan pada rentang pembangunan Benteng Fort Willem I (1834–1853).",
          where: "Menempati sudut timur laut luar kompleks benteng (Titik #6 pada peta denah), menjadi titik temu jalur utara dan jalur timur.",
          why: "Berfungsi mencegah adanya titik buta pertahanan dengan memberi sudut tembak silang ke sisi utara dan timur.",
          how: "Bentuknya menonjol melingkar/bersudut dengan bukaan pintu lengkung di bagian dasar yang dapat dimasuki hingga ke ruang kubah dalam."
        },
        narration: {
          title: "Narasi Bastion Timur Laut",
          subtitle: "Kubu Pertahanan Sudut Tipe Trace Italienne (Ruang #6)",
          paragraphs: [
            "Bastion merupakan struktur sudut menonjol pada benteng yang berfungsi utama sebagai posisi pertahanan dan area penembakan meriam. Benteng yang mengusung sistem ini secara keseluruhan dikenal sebagai benteng tipe bastion (bastion fort), star fort, atau trace italienne—sebuah gaya arsitektur militer khas Eropa yang dikembangkan secara intensif oleh bangsa Belanda pada abad ke-16 hingga ke-18. Arsitektur pertahanan ini kemudian dibawa oleh VOC dan Pemerintah Hindia Belanda ke berbagai wilayah di Nusantara.",
            "Salah satu penerapannya dapat dilihat pada Benteng Willem I, yang memiliki 4 buah bastion. Selain Benteng Willem I, beberapa contoh benteng peninggalan Belanda di Indonesia yang juga mengusung arsitektur tipe bastion meliputi: Fort Rotterdam (Makassar), Fort Belgica (Banda Neira), Fort Vredeburg (Yogyakarta), dan Fort Victoria (Ambon)."
          ]
        },
        shortDesc: "Pelataran luar kubu sudut pertahanan Bastion Timur Laut (Ruang #6).",
        imgBefore: "/gambar/benteng-lama.png",
        imgAfter: "/gambar/thumb-r13-bastion.jpg",
        mapCoords: { x: 43.5, y: 20.3 },
        roomNumber: 6,
        infoHotspots: [
          {
            pitch: 14,
            yaw: -18,
            title: "BASTION TL",
            text: "Sudut Pertahanan Meriam",
            dataId: "bldg-bastion-tl"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 0, targetScene: "r14-isi-bastion-timur-laut", text: "MASUK BASTION" },
          { pitch: -3, yaw: -145, targetScene: "r15-menuju-main-gate-sinema", text: "KE MAIN GATE SINEMA" },
          { pitch: -3, yaw: 165, targetScene: "r12-menuju-bastion-timur-laut", text: "KEMBALI" }
        ]
      },

      // 19. R14-isi-bastion-timur-laut
      "r14-isi-bastion-timur-laut": {
        id: "r14-isi-bastion-timur-laut",
        title: "Bagian Dalam Bastion Timur Laut",
        type: "video",
        mediaUrl: "/R14-isi-bastion-timur-laut.mp4",
        panorama: "/R14-isi-bastion-timur-laut.mp4",
        historyDesc: "Interior melingkar Bastion Timur Laut yang menampilkan lengkungan kubah bata merah masif tanpa beton bertulang modern, lorong penghubung antar-sayap, serta tiang kayu dan anak tangga batu menuju lantai pengawasan atas.",
        fiveWOneH: {
          what: "Ruang dalam berkubah bata merah (casemate / ruang bastion) dilengkapi tangga batu dan balok struktur kayu melingkar di bagian tengah.",
          who: "Dahulu ditempati prajurit artileri dan penjaga pos sudut benteng KNIL.",
          when: "Konstruksi asli bata merah abad ke-19 (1834–1853) yang dipertahankan keasliannya tanpa plester penutup di bagian kubah.",
          where: "Berada di bagian interior bangunan Bastion Timur Laut (Titik #6).",
          why: "Kubah bata melengkung tebal dirancang mampu menahan getaran tembakan meriam serta serangan artileri dari luar.",
          how: "Tersusun dari susunan bata lengkung bertumpu pada dinding tebal dan balok kayu jati besar sebagai penopang akses naik ke puncak bastion."
        },
        shortDesc: "Interior kubah bata dan tangga bersejarah di dalam Bastion Timur Laut.",
        imgBefore: "/gambar/benteng-lama.png",
        imgAfter: "/gambar/thumb-r14-isi-bastion.jpg",
        mapCoords: { x: 46.8, y: 21.5 },
        roomNumber: 6,
        infoHotspots: [
          {
            pitch: 8,
            yaw: -6,
            title: "TANGGA BASTION",
            text: "Konstruksi Dalam & Kubah",
            dataId: "bldg-bastion-tl"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: -152, targetScene: "r15-menuju-main-gate-sinema", text: "KELUAR KE MAIN GATE" },
          { pitch: -3, yaw: 175, targetScene: "r13-bastion-timur-laut", text: "KELUAR KE PELATARAN" }
        ]
      },

      // 20. R15-menuju-main-gate-sinema
      "r15-menuju-main-gate-sinema": {
        id: "r15-menuju-main-gate-sinema",
        title: "Menuju Main Gate & Sinema (Titik 1)",
        type: "video",
        mediaUrl: "/R15-menuju-main-gate-sinema.mp4",
        panorama: "/R15-menuju-main-gate-sinema.mp4",
        historyDesc: "Pelataran sisi timur selepas Bastion Timur Laut yang membelah menuju area Blok Timur serta deretan struktur bata tua dua lantai sebelum memasuki koridor Main Gate & Sinema.",
        fiveWOneH: {
          what: "Pelataran jalur timur yang memperlihatkan menara putih Bastion Timur Laut di belakang serta kompleks bangunan bata tua sisi timur di depan.",
          who: "Dilalui wisatawan dalam rangkaian rute memutar ke arah gerbang timur benteng.",
          when: "Memperlihatkan bangunan kolonial abad ke-19 (1834–1853) dengan pelataran & taman terbuka penataan 2023–2025.",
          where: "Berada di sisi timur kompleks di antara Bastion Timur Laut (#6), area Blok Timur (#7), dan Main Gate (#8).",
          why: "Menghubungkan sudut pertahanan timur laut dengan bangunan gerbang utama di tengah sayap timur.",
          how: "Jalan batu andesit lebar mengarah langsung ke mulut lorong gerbang bata merah menuju Main Gate Sinema."
        },
        shortDesc: "Pelataran jalur timur dari Bastion Timur Laut menuju Main Gate.",
        imgBefore: "/gambar/benteng-lama.png",
        imgAfter: "/gambar/thumb-r15-menuju-main-gate.jpg",
        mapCoords: { x: 54.0, y: 24.5 },
        roomNumber: 8,
        infoHotspots: [
          {
            pitch: 7,
            yaw: -62,
            title: "BLOK TIMUR",
            text: "Kompleks Bata & Sinema",
            dataId: "bldg-main-gate"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: -85, targetScene: "r16-menuju-main-gate-sinema2", text: "LANJUT KE MAIN GATE" },
          { pitch: -3, yaw: 132, targetScene: "r13-bastion-timur-laut", text: "KE BASTION TIMUR LAUT" }
        ]
      },

      // 21. R16-menuju-main-gate-sinema2
      "r16-menuju-main-gate-sinema2": {
        id: "r16-menuju-main-gate-sinema2",
        title: "Menuju Main Gate & Sinema (Titik 2)",
        type: "video",
        mediaUrl: "/R16-menuju-main-gate-sinema2.mp4",
        panorama: "/R16-menuju-main-gate-sinema2.mp4",
        historyDesc: "Bagian dalam galeri bata lengkung di sisi timur kompleks benteng sebelum pelataran Main Gate & Sinema. Dari gerbang lengkung depannya sudah tampak fasad monumental lengkung Main Gate.",
        fiveWOneH: {
          what: "Koridor beratap kubah bata merah bertumpu pada pilar-pilar pelengkung tebal khas arsitektur militer kolonial.",
          who: "Dahulu menjadi lorong jaga dan penghubung antar-bangsal di sisi timur benteng.",
          when: "Dibangun pada fase konstruksi abad ke-19 (1834–1853) dengan dasar plester putih modern sebagai pelindung lembap.",
          where: "Berada tepat di jalur gerbang menuju pelataran Main Gate sisi timur (Ruang #8).",
          why: "Menjadi koridor berstruktur tebal yang menahan beban atap bata serta membingkai akses menuju gerbang timur.",
          how: "Bukaan melengkung besar di sisi depan-belakang dan kanan-kiri mengalirkan cahaya dan udara alami ke seluruh koridor."
        },
        shortDesc: "Koridor bata berpelengkung menuju bangunan Main Gate & Sinema.",
        imgBefore: "/gambar/benteng-lama.png",
        imgAfter: "/gambar/thumb-r16-menuju-main-gate-2.jpg",
        mapCoords: { x: 60.5, y: 26.2 },
        roomNumber: 8,
        infoHotspots: [
          {
            pitch: 10,
            yaw: -22,
            title: "LORONG BATA",
            text: "Pelengkung Kolonial Timur",
            dataId: "bldg-main-gate"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 0, targetScene: "r17-menuju-main-gate-sinema3", text: "LANJUT" },
          { pitch: -3, yaw: 178, targetScene: "r15-menuju-main-gate-sinema", text: "KEMBALI" }
        ]
      },

      // 22. R17-menuju-main-gate-sinema3
      "r17-menuju-main-gate-sinema3": {
        id: "r17-menuju-main-gate-sinema3",
        title: "Menuju Main Gate & Sinema (Titik 3)",
        type: "video",
        mediaUrl: "/R17-menuju-main-gate-sinema3.mp4",
        panorama: "/R17-menuju-main-gate-sinema3.mp4",
        historyDesc: "Pelataran luar tepat di hadapan bangunan melengkung raksasa Main Gate sisi timur yang berdinding bata merah ekspos dan parit batu pengaman, menjadi pintu gerbang masuk menuju ruang Sinema.",
        fiveWOneH: {
          what: "Pelataran depan gerbang utama melengkung (Main Gate) bermaterial bata merah ekspos dengan pelengkung tinggi.",
          who: "Menghubungkan pelataran luar sisi timur bagi pengunjung yang menuju Ruang Sinema sejarah benteng.",
          when: "Struktur bata utama dibangun abad ke-19 (1834–1853), sedangkan penataan halaman depan disempurnakan tahun 2023–2025.",
          where: "Tepat di depan pintu masuk bangunan Main Gate & Sinema (Titik #8) di sayap timur Benteng Fort Willem I.",
          why: "Menjadi pintu monumental sisi timur yang melindungi akses utama masuk ke dalam benteng pada masa kolonial.",
          how: "Ditata dengan jalur pelataran batu andesit mengarah lurus ke pelengkung tengah gerbang utama."
        },
        shortDesc: "Pelataran tepat di muka fasad gerbang bata Main Gate & Sinema.",
        imgBefore: "/gambar/benteng-lama.png",
        imgAfter: "/gambar/thumb-r17-menuju-main-gate-3.jpg",
        mapCoords: { x: 66.8, y: 27.0 },
        roomNumber: 8,
        infoHotspots: [
          {
            pitch: 12,
            yaw: 22,
            title: "MAIN GATE",
            text: "Gerbang Timur & Sinema",
            dataId: "bldg-main-gate"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 0, targetScene: "r18-main-gate-sinema", text: "MASUK MAIN GATE" },
          { pitch: -3, yaw: 158, targetScene: "r16-menuju-main-gate-sinema2", text: "KEMBALI" }
        ]
      },

      // 23. R18-main-gate-sinema
      "r18-main-gate-sinema": {
        id: "r18-main-gate-sinema",
        title: "Main Gate (Gerbang Utama Lama — Sinema)",
        type: "video",
        mediaUrl: "/R18-main-gate-sinema.mp4",
        panorama: "/R18-main-gate-sinema.mp4",
        historyDesc: "Gerbang utama lama merupakan akses masuk ke kompleks Benteng Willem I pada masa penggunaan kawasan sebagai lingkungan militer di sisi utara benteng, yang kini dilengkapi fasilitas Ruang Sinema sejarah.",
        fiveWOneH: {
          what: "Gerbang utama lama (Main Gate) berbentuk struktur bata merah tebal melingkar dengan akses terowongan menuju Ruang Sinema sejarah.",
          who: "Dahulu menjadi pintu akses militer di sisi utara kompleks; kini melayani edukasi audiovisual pengunjung mengenai kisah sejarah Benteng Willem I.",
          when: "Berfungsi sejak masa konstruksi abad ke-19 (1834–1853), disesuaikan saat era penjara, dan dilengkapi Ruang Sinema pada revitalisasi 2023–2025.",
          where: "Berada di sisi timur/utara kawasan benteng (Titik #8 pada peta denah dan maket kawasan).",
          why: "Menghubungkan bagian luar kawasan dengan bangunan di dalam kompleks pada masa militer, kini menyajikan film dokumenter melengkapi Ruang Literasi.",
          how: "Struktur dinding pertahanan bata asli dipertahankan mengelilingi pelataran dalam di depan terowongan pemutaran film sejarah."
        },
        narration: {
          title: "Narasi Main Gate (Gerbang Utama Lama)",
          subtitle: "Gerbang Militer Sisi Utara & Fasilitas Sinema Sejarah (Ruang #8)",
          paragraphs: [
            "Gerbang utama lama merupakan akses masuk ke kompleks Benteng Willem I pada masa penggunaan kawasan sebagai lingkungan militer. Jalur utama pada awalnya berada di sisi utara benteng. Akses tersebut menghubungkan bagian luar kawasan dengan bangunan-bangunan di dalam kompleks. Dalam perkembangan berikutnya, sebagian bangunan benteng digunakan sebagai penjara. Pengaturan jalur masuk kemudian mengalami penyesuaian karena letaknya berkaitan dengan area penahanan. Akses ke dalam kawasan lebih diarahkan melalui sisi barat.",
            "Kini, area gerbang lama dilengkapi fasilitas sinema yang menyajikan kisah sejarah Benteng Willem I. Penyajian melalui film melengkapi informasi yang tersedia pada bangunan dan ruang literasi di kawasan benteng."
          ]
        },
        shortDesc: "Gerbang utama lama & akses Ruang Sinema sejarah (Ruang #8).",
        imgBefore: "/gambar/benteng-lama.png",
        imgAfter: "/gambar/thumb-r18-main-gate-sinema.jpg",
        mapCoords: { x: 69.0, y: 29.4 },
        roomNumber: 8,
        infoHotspots: [
          {
            pitch: 12,
            yaw: 0,
            title: "RUANG SINEMA",
            text: "Main Gate & Film Sejarah",
            dataId: "bldg-main-gate"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: -162, targetScene: "r19-menuju-aviary", text: "LANJUT KE ARAH AVIARY" },
          { pitch: -3, yaw: 165, targetScene: "r17-menuju-main-gate-sinema3", text: "KELUAR" }
        ]
      },

      // 24. R19-menuju-aviary
      "r19-menuju-aviary": {
        id: "r19-menuju-aviary",
        title: "Menuju Aviary Park (Ruang #9)",
        type: "video",
        mediaUrl: "/R19-menuju-aviary.mp4",
        panorama: "/R19-menuju-aviary.mp4",
        historyDesc: "Pelataran batu andesit sisi tenggara antara bangunan Willem Cinema (#8) dan deretan sayap dua lantai bata ekspos menuju pintu masuk area Aviary (Bekas Penjara).",
        fiveWOneH: {
          what: "Koridor pelataran terbuka yang menghubungkan area Main Gate & Sinema dengan blok bekas tahanan yang kini berfungsi sebagai Aviary Park.",
          who: "Dilalui wisatawan yang berpindah dari gerbang timur menuju kawasan selatan–tenggara benteng.",
          when: "Menampilkan arsitektur bata tua abad ke-19 berdampingan dengan jalur taman batu hasil revitalisasi 2023–2025.",
          where: "Membentang sepanjang dinding sayap timur luar antara Main Gate (#8) dan Aviary Park (#9).",
          why: "Menghubungkan rute jelajah lingkar luar timur menuju pintu masuk bagian dalam sayap bekas penjara dan barak.",
          how: "Jalur pelataran lebar diapit pepohonan palem dan fasad bata bertingkat dua mengarahkan pengunjung ke loket Aviary."
        },
        shortDesc: "Jalur timur dari Main Gate menuju blok bekas penjara & Aviary Park.",
        imgBefore: "/gambar/benteng-lama.png",
        imgAfter: "/gambar/thumb-r19-menuju-aviary.jpg",
        mapCoords: { x: 76.5, y: 33.5 },
        roomNumber: 9,
        infoHotspots: [
          {
            pitch: 8,
            yaw: 120,
            title: "SAYAP AVIARY",
            text: "Bekas Blok Penjara",
            dataId: "bldg-aviary"
          },
          {
            pitch: 6,
            yaw: -68,
            title: "MAIN GATE",
            text: "Willem Cinema (#8)",
            dataId: "bldg-main-gate"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 158, targetScene: "r20-loket-tiket-aviary", text: "KE LOKET AVIARY" },
          { pitch: -3, yaw: -68, targetScene: "r18-main-gate-sinema", text: "KEMBALI KE MAIN GATE" }
        ]
      },

      // 25. R20-loket-tiket-aviary
      "r20-loket-tiket-aviary": {
        id: "r20-loket-tiket-aviary",
        title: "Loket & Serambi Aviary (Ruang #9)",
        type: "video",
        mediaUrl: "/R20-loket-tiket-aviary.mp4",
        panorama: "/R20-loket-tiket-aviary.mp4",
        historyDesc: "Serambi kubah bata dengan penanda 'Aviary Park Willem' dan konter tiket masuk di sudut sayap timur–selatan benteng, bekas akses blok penahanan.",
        fiveWOneH: {
          what: "Pos loket masuk wahana Aviary Park di dalam serambi lengkung bata bertulang rusuk abad ke-19.",
          who: "Melayani pengunjung wisata edukasi satwa burung di bekas sayap tahanan Fort Willem I.",
          when: "Struktur kubah bata berasal dari abad ke-19 dan area Aviary dibuka sebagai bagian penataan wisata kawasan.",
          where: "Berada di sudut timur–selatan kompleks benteng (Titik #9 pada maket kawasan).",
          why: "Mengatur akses masuk menuju koridor Aviary tanpa mengubah lengkungan bata tua maupun jeruji besi asli.",
          how: "Memasang konter kayu bertema alam dan papan penunjuk 'Aviary Park Willem' di balik pelengkung gerbang berteralis."
        },
        shortDesc: "Serambi loket masuk taman burung Aviary di bangunan bekas penjara.",
        imgBefore: "/gambar/tahanan-kini.jpg",
        imgAfter: "/gambar/thumb-r20-loket-aviary.jpg",
        mapCoords: { x: 83.8, y: 37.8 },
        roomNumber: 9,
        infoHotspots: [
          {
            pitch: 12,
            yaw: -72,
            title: "AVIARY PARK",
            text: "Bekas Penjara & Taman Burung",
            dataId: "bldg-aviary"
          }
        ],
        sceneHotspots: [
          { pitch: -2, yaw: -75, targetScene: "r21-isi-aviary", text: "MASUK AVIARY" },
          { pitch: -3, yaw: -165, targetScene: "r19-menuju-aviary", text: "KELUAR KE PELATARAN" }
        ]
      },

      // 26. R21-isi-aviary
      "r21-isi-aviary": {
        id: "r21-isi-aviary",
        title: "Aviary — Bekas Penjara (Titik 1)",
        type: "video",
        mediaUrl: "/R21-isi-aviary.mp4",
        panorama: "/R21-isi-aviary.mp4",
        historyDesc: "Pintu awal bagian dalam Aviary (Bekas Penjara), memperlihatkan koridor dinding bata tua bercat putih pudar dengan tambahan jaring atap pemeliharaan burung.",
        fiveWOneH: {
          what: "Zona awal Aviary Park yang memanfaatkan lorong bangunan bekas tempat penahanan era pendudukan Jepang dan pascakemerdekaan.",
          who: "Dahulu menampung interniran Belanda pada masa Jepang dan tahanan militer/politik; kini menjadi kawasan wisata aviary.",
          when: "Difungsikan sebagai tempat penahanan sejak 1942 hingga pasca-1965 sebelum sebagian menjadi taman burung.",
          where: "Bagian dalam sayap timur–selatan benteng (Titik #9).",
          why: "Menunjukkan jejak alih fungsi bangunan benteng dari fasilitas militer dan penjara menjadi ruang wisata edukasi.",
          how: "Atap berkerangka lengkung dipasang jaring halus di atas dinding tua yang sengaja dipertahankan keasliannya tanpa renovasi penuh."
        },
        narration: {
          title: "Narasi Aviary (Bekas Penjara)",
          subtitle: "Jejak Penjara Militer, Tahanan Pasca-1965 & Taman Burung (Ruang #9)",
          paragraphs: [
            "Ruang-ruang di bagian ini pernah digunakan sebagai tempat penahanan dalam kompleks Benteng Willem I. Fungsi tersebut merupakan bagian dari perubahan penggunaan bangunan yang berlangsung dalam beberapa periode pemerintahan. Pada masa pendudukan Jepang, kawasan benteng menampung tahanan, termasuk orang-orang Belanda yang diinternir. Setelah kemerdekaan, sebagian kompleks tetap digunakan sebagai penjara militer dan lembaga pemasyarakatan.",
            "Penyesuaian fungsi tersebut memengaruhi pembagian ruang dan fasilitas pada bangunan benteng. Pada sejumlah bangunan yang digunakan sebagai penjara, kamar mandi dan toilet ditambahkan di dalam ruang hunian. Sebagian bangunan bekas penjara di titik ini belum direvitalisasi. Kini, area tersebut juga dimanfaatkan sebagai aviary atau tempat pemeliharaan burung dalam kawasan wisata.",
            "Sebagian besar bangunan di kompleks Benteng Willem I pernah difungsikan sebagai tempat penahanan pada masa kolonial dan pendudukan Jepang. Penggunaan benteng sebagai tempat penahanan berlanjut setelah Indonesia merdeka. Setelah peristiwa 30 September 1965, benteng ini digunakan untuk menahan orang-orang yang dituduh memiliki keterkaitan dengan PKI maupun organisasi yang berafiliasi dengannya. Para tahanan kebanyakan berasal dari kalangan militer, termasuk tahanan perempuan (meskipun dilakukan pemisahan area tahanan laki-laki dan perempuan). Riwayat tersebut menjadi bagian dari perubahan fungsi Benteng Willem I, dari kompleks pertahanan dan barak militer menjadi tempat penahanan dalam berbagai periode sejarah."
          ]
        },
        shortDesc: "Area depan dalam Aviary Park di koridor bangunan bekas penjara.",
        imgBefore: "/gambar/tahanan-kini.jpg",
        imgAfter: "/gambar/thumb-r21-isi-aviary.jpg",
        mapCoords: { x: 85.8, y: 40.2 },
        roomNumber: 9,
        infoHotspots: [
          {
            pitch: 10,
            yaw: -15,
            title: "BEKAS PENJARA",
            text: "Sejarah Penahanan Benteng",
            dataId: "bldg-aviary"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 12, targetScene: "r22-isi-aviary2", text: "LANJUT KE DALAM AVIARY" },
          { pitch: -3, yaw: -165, targetScene: "r20-loket-tiket-aviary", text: "KEMBALI KE LOKET" }
        ]
      },

      // 27. R22-isi-aviary2
      "r22-isi-aviary2": {
        id: "r22-isi-aviary2",
        title: "Aviary — Bekas Penjara (Titik 2)",
        type: "video",
        mediaUrl: "/R22-isi-aviary2.mp4",
        panorama: "/R22-isi-aviary2.mp4",
        historyDesc: "Koridor terbuka dengan deretan lengkungan bata besar di sisi kanan yang berbatas pagar kayu alami menuju taman luar serta sel-sel berteralis di sisi kiri.",
        fiveWOneH: {
          what: "Lorong tengah taman burung Aviary di antara bekas sel tahanan berdinding tebal dan lengkungan luar terbuka.",
          who: "Bagian dari blok bekas penahanan yang dahulu menampung tawanan militer dan tahanan politik.",
          when: "Konstruksi bata berasal dari abad ke-19 dengan penataan sangkar kubah terbuka pada era wisata modern.",
          where: "Bagian tengah koridor Aviary (Ruang #9) di sisi tenggara Benteng Fort Willem I.",
          why: "Mempertahankan struktur lengkung asli yang belum direvitalisasi sebagai saksi sejarah masa penjara benteng.",
          how: "Pagar kayu pengaman dan tanaman hias ditambahkan di tepi lorong tanpa mengubah fasad bata tua."
        },
        shortDesc: "Lorong lengkung terbuka di bagian tengah taman burung Aviary.",
        imgBefore: "/gambar/tahanan-kini.jpg",
        imgAfter: "/gambar/thumb-r22-isi-aviary2.jpg",
        mapCoords: { x: 82.5, y: 41.8 },
        roomNumber: 9,
        infoHotspots: [
          {
            pitch: 12,
            yaw: -60,
            title: "KORIDOR PENJARA",
            text: "Struktur Bata Belum Direvitalisasi",
            dataId: "bldg-aviary"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 12, targetScene: "r23-isi-aviary3", text: "LANJUT" },
          { pitch: -3, yaw: -168, targetScene: "r21-isi-aviary", text: "KEMBALI" }
        ]
      },

      // 28. R23-isi-aviary3
      "r23-isi-aviary3": {
        id: "r23-isi-aviary3",
        title: "Aviary — Bekas Penjara (Titik 3)",
        type: "video",
        mediaUrl: "/R23-isi-aviary3.mp4",
        panorama: "/R23-isi-aviary3.mp4",
        historyDesc: "Bagian dalam taman kubah jaring burung dengan akar tanaman rambat, jalur batu kerikil taman burung, dan jendela berteralis besi bekas sel tahanan.",
        fiveWOneH: {
          what: "Taman burung tertutup jaring tinggi di tengah bekas bangunan sayap tahanan berkerikil batu alam.",
          who: "Habitat berbagai burung hias di bekas halaman dan sel tahanan Benteng Fort Willem I.",
          when: "Disesuaikan menjadi taman burung pada fase wisata modern tanpa memugar plester dinding tuanya.",
          where: "Sisi dalam ujung selatan koridor Aviary Park (Titik #9).",
          why: "Memanfaatkan ruang sayap tua yang rindang secara kreatif sambil mempertahankan jejak autentik bekas penjara.",
          how: "Jalan setapak semen bermotif kayu diapit hamparan tanaman tropis di sepanjang deretan dinding berjeruji."
        },
        shortDesc: "Jalur taman dalam Aviary di antara akar tanaman & dinding penjara tua.",
        imgBefore: "/gambar/tahanan-kini.jpg",
        imgAfter: "/gambar/thumb-r23-isi-aviary3.jpg",
        mapCoords: { x: 79.2, y: 43.4 },
        roomNumber: 9,
        infoHotspots: [],
        sceneHotspots: [
          { pitch: -3, yaw: 5, targetScene: "r24-isi-aviary-4", text: "MASUK KE BLOK SEL" },
          { pitch: -3, yaw: -168, targetScene: "r22-isi-aviary2", text: "KEMBALI" }
        ]
      },

      // 29. R24-isi-aviary-4
      "r24-isi-aviary-4": {
        id: "r24-isi-aviary-4",
        title: "Blok Sel Bekas Penjara (Titik 4)",
        type: "video",
        mediaUrl: "/R24-isi-aviary-4.mp4",
        panorama: "/R24-isi-aviary-4.mp4",
        historyDesc: "Koridor dalam bangunan bekas penjara militer dengan langit-langit kubah rusuk, dinding berlumut asli tanpa cat baru, dan pintu besi tebal berwarna hijau.",
        fiveWOneH: {
          what: "Selasar dalam blok bekas penjara berpintu besi hijau dan jendela berteralis tebal di sudut sayap timur–selatan.",
          who: "Dahulu menjadi akses kamar penahanan militer maupun tahanan politik di Benteng Willem I.",
          when: "Memperlihatkan kondisi fisik asli pascamasa lembaga pemasyarakatan tanpa revitalisasi modern.",
          where: "Berada di ujung dalam sayap Aviary (#9) menghadap akses keluar menuju gerbang Barak.",
          why: "Menjadi bukti fisik nyata kondisi bangunan penjara bersejarah di Benteng Pendem Ambarawa.",
          how: "Pintu pelat besi tebal dan bukaan ventilasi berjeruji dibiarkan terbuka agar wisatawan dapat menengok bagian dalam sel."
        },
        shortDesc: "Koridor dalam blok sel tahanan berpintu besi hijau dan teralis.",
        imgBefore: "/gambar/tahanan-kini.jpg",
        imgAfter: "/gambar/thumb-r24-isi-aviary4.jpg",
        mapCoords: { x: 75.8, y: 45.0 },
        roomNumber: 9,
        infoHotspots: [
          {
            pitch: 10,
            yaw: 0,
            title: "PINTU SEL",
            text: "Bekas Ruang Tahanan",
            dataId: "bldg-aviary"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 8, targetScene: "r25-isi-aviary5", text: "MASUK KE DALAM SEL" },
          { pitch: -3, yaw: -85, targetScene: "r26-menuju-barak", text: "KELUAR KE GERBANG BARAK" },
          { pitch: -3, yaw: -170, targetScene: "r23-isi-aviary3", text: "KEMBALI KE AVIARY" }
        ]
      },

      // 30. R25-isi-aviary5
      "r25-isi-aviary5": {
        id: "r25-isi-aviary5",
        title: "Bagian Dalam Sel Penjara (Titik 5)",
        type: "video",
        mediaUrl: "/R25-isi-aviary5.mp4",
        panorama: "/R25-isi-aviary5.mp4",
        historyDesc: "Ruang dalam bekas bangsal tahanan dengan tiang pelengkung bata besar, balok langit-langit kayu tua, jendela berteralis, dan jejak bak/sekat fasilitas kebersihan era penjara.",
        fiveWOneH: {
          what: "Ruang hunian tahanan bagian dalam berpelengkung kokoh serta fasilitas bak/sekat kebersihan tambahan masa penjara.",
          who: "Dahulu ditempati para tahanan interniran dan tahanan pasca-1965 sebelum kompleks dibuka menjadi wisata sejarah.",
          when: "Merekam perubahan ruang barak militer abad ke-19 menjadi ruang tahanan abad ke-20.",
          where: "Bagian terdalam blok penjara sisi tenggara kompleks benteng (Titik #9).",
          why: "Memperlihatkan langsung bukti perubahan tata ruang ketika kamar mandi dan sekat ditambahkan ke dalam bangunan hunian tahanan.",
          how: "Pencahayaan alami masuk melalui jendela daun kayu hijau berjeruji besi di sisi dinding luar."
        },
        shortDesc: "Ruang dalam sel tahanan dengan pelengkung asli & jendela jeruji.",
        imgBefore: "/gambar/tahanan-kini.jpg",
        imgAfter: "/gambar/thumb-r25-isi-aviary5.jpg",
        mapCoords: { x: 72.2, y: 46.5 },
        roomNumber: 9,
        infoHotspots: [
          {
            pitch: 10,
            yaw: 0,
            title: "RUANG SEL",
            text: "Kondisi Asli Penahanan",
            dataId: "bldg-aviary"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 132, targetScene: "r24-isi-aviary-4", text: "KELUAR DARI SEL" },
          { pitch: -3, yaw: 165, targetScene: "r26-menuju-barak", text: "LANJUT KE BARAK" }
        ]
      },

      // 31. R26-menuju-barak
      "r26-menuju-barak": {
        id: "r26-menuju-barak",
        title: "Gerbang Menuju Lorong Barak (Ruang #11)",
        type: "video",
        mediaUrl: "/R26-menuju-barak.mp4",
        panorama: "/R26-menuju-barak.mp4",
        historyDesc: "Terowongan lengkung bata di sisi timur benteng yang membingkai pemandangan lurus menyusuri poros utama bangunan kembar putih Barak Tamtama.",
        fiveWOneH: {
          what: "Gerbang penghubung kubah bata merah dari kawasan timur/aviary masuk menuju poros tengah kompleks Barak Tamtama.",
          who: "Menjadi gerbang peralihan bagi pengunjung memasuki kompleks bangunan barak utama pasukan.",
          when: "Struktur gerbang lengkung berasal dari konstruksi abad ke-19 dan ditata ulang jalurnya pada 2023–2025.",
          where: "Berada di sisi timur gerbang masuk menuju koridor tengah Barak Tamtama (#11).",
          why: "Menghubungkan zona luar timur & bekas penjara langsung ke poros simetri utama barak prajurit.",
          how: "Dari balik pelengkung bata di samping gerai kopi & foto wisata, pandangan terbuka lurus sepanjang barisan tiang arcade putih."
        },
        shortDesc: "Gerbang lengkung masuk menuju poros utama Lorong Barak Tamtama.",
        imgBefore: "/gambar/barak-dulu.jpg",
        imgAfter: "/gambar/thumb-r26-menuju-barak.jpg",
        mapCoords: { x: 66.5, y: 37.5 },
        roomNumber: 11,
        infoHotspots: [
          {
            pitch: 6,
            yaw: 0,
            title: "POROS BARAK",
            text: "Akses Barak Tamtama (#11)",
            dataId: "bldg-barak-tamtama"
          }
        ],
        sceneHotspots: [
          { pitch: -2, yaw: 0, targetScene: "r27-isi-barak", text: "MASUK AREA BARAK" },
          { pitch: -2, yaw: 175, targetScene: "r25-isi-aviary5", text: "KEMBALI KE AVIARY" }
        ]
      },

      // 32. R27-isi-barak (GAMBAR 1 - Tombol Rumah Perwira dibawah PADDOCK FORT WILLEM I)
      "r27-isi-barak": {
        id: "r27-isi-barak",
        title: "Lorong Barak Tamtama — Paddock Bridge (Titik 1)",
        type: "video",
        mediaUrl: "/R27-isi-barak.mp4",
        panorama: "/R27-isi-barak.mp4",
        historyDesc: "Ujung timur koridor tengah Barak Tamtama dengan deretan pelengkung arcade dua lantai di kiri-kanan serta jembatan besi bertuliskan 'PADDOCK FORT WILLEM I' menuju Rumah Perwira.",
        fiveWOneH: {
          what: "Pelataran poros tengah kompleks Barak Tamtama dengan akses cabang di bawah tanda Paddock Fort Willem I menuju Rumah Perwira.",
          who: "Dahulu dihuni para prajurit tamtama dalam los-los tidur bersama berfasilitas tempat tidur dan lemari masing-masing.",
          when: "Dibangun pada tahap utama benteng (1834–1853) sebelum direvitalisasi kembali menjadi jalur wisata utama.",
          where: "Berada di ujung timur koridor Barak Tamtama (Titik #11), persimpangan menuju kawasan Rumah Perwira (#10).",
          why: "Menunjukkan simetri tata ruang barak prajurit serta pemisah jalur menuju kawasan hunian perwira.",
          how: "Pengunjung dapat melanjutkan lurus menyusuri koridor barak atau mengklik tombol di bawah Paddock Fort Willem I menuju Rumah Perwira."
        },
        narration: {
          title: "Narasi Lorong Barak",
          subtitle: "Hunian Los Prajurit Tamtama & Arsitektur Arcade (Ruang #11)",
          paragraphs: [
            "Barak tamtama menjadi tempat tinggal bersama bagi prajurit yang ditempatkan di Benteng Willem I. Ruang hunian berbentuk los yang menampung beberapa penghuni dalam satu ruang bersama. Setiap prajurit memiliki tempat tidur dan lemari untuk menyimpan barang keperluannya.",
            "Lorong menghubungkan bagian-bagian ruang dalam bangunan barak. Deretan bukaan lengkung atau arcade merupakan salah satu ciri arsitektur yang ditemukan pada bangunan benteng. Bentuk tersebut terdapat pada lantai bawah maupun lantai atas. Kamar mandi dan toilet pada awalnya ditempatkan di luar barak. Ketika sebagian bangunan digunakan sebagai penjara, fasilitas kebersihan ditambahkan di dalam bangunan untuk menyesuaikan kebutuhan penghuninya."
          ]
        },
        shortDesc: "Poros timur Barak Tamtama & persimpangan Paddock menuju Rumah Perwira.",
        imgBefore: "/gambar/barak-dulu.jpg",
        imgAfter: "/gambar/thumb-r27-isi-barak.jpg",
        mapCoords: { x: 60.5, y: 33.5 },
        roomNumber: 11,
        infoHotspots: [
          {
            pitch: 14,
            yaw: -55,
            title: "LORONG BARAK",
            text: "Arsitektur Arcade 2 Lantai",
            dataId: "bldg-barak-tamtama"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 0, targetScene: "r28-isi-barak2", text: "LANJUT LORONG BARAK" },
          { pitch: -1, yaw: 108, targetScene: "r34-menuju-rumah-perwira", text: "MENUJU RUMAH PERWIRA" },
          { pitch: -3, yaw: -165, targetScene: "r26-menuju-barak", text: "KEMBALI KE GERBANG" }
        ]
      },

      // 33. R28-isi-barak2
      "r28-isi-barak2": {
        id: "r28-isi-barak2",
        title: "Lorong Barak Tamtama (Titik 2)",
        type: "video",
        mediaUrl: "/R28-isi-barak2.mp4",
        panorama: "/R28-isi-barak2.mp4",
        historyDesc: "Pemandangan koridor simetris dua bangunan barak kembar berplaster putih dengan deretan bukaan lengkung (arcade) di lantai dasar dan lantai dua serta ubin pemandu kuning.",
        fiveWOneH: {
          what: "Segmen tengah pelataran di antara dua bangunan los Barak Tamtama dua lantai berfasad lengkung arcade putih.",
          who: "Menampilkan jalur pengarah pejalan kaki antara deretan ruang los prajurit dan gerai kreatif modern di lantai bawah.",
          when: "Struktur bangunan asli abad ke-19 (1834–1853) dipadukan tata halaman pedestrian modern 2023–2025.",
          where: "Bagian tengah poros timur–barat di kompleks barak inti Benteng Fort Willem I (Titik #11).",
          why: "Memudahkan pengamatan simetri gaya arsitektur benteng kolonial dan proporsi selasar arcade dua tingkat.",
          how: "Bangunan kanan-kiri berjarak lapang agar cahaya matahari dan sirkulasi udara mengalir bebas sepanjang barak."
        },
        shortDesc: "Simetri deretan lengkung arcade dua lantai di tengah koridor barak.",
        imgBefore: "/gambar/barak-dulu.jpg",
        imgAfter: "/gambar/thumb-r28-isi-barak2.jpg",
        mapCoords: { x: 52.5, y: 31.2 },
        roomNumber: 11,
        infoHotspots: [
          {
            pitch: 12,
            yaw: -60,
            title: "BARAK KEMBAR",
            text: "Bukaan Arcade Lantai 1 & 2",
            dataId: "bldg-barak-tamtama"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 0, targetScene: "r29-isi-barak-hall-jembatan", text: "KE HALL & JEMBATAN" },
          { pitch: -3, yaw: 180, targetScene: "r27-isi-barak", text: "KEMBALI" }
        ]
      },

      // 34. R29-isi-barak-hall-jembatan
      "r29-isi-barak-hall-jembatan": {
        id: "r29-isi-barak-hall-jembatan",
        title: "Hall dekat Jembatan Penghubung (Ruang #12)",
        type: "video",
        mediaUrl: "/R29-isi-barak-hall-jembatan.mp4",
        panorama: "/R29-isi-barak-hall-jembatan.mp4",
        historyDesc: "Titik tengah garnisun tepat di depan jembatan penyeberangan lantai dua yang menghubungkan kedua sayap bangunan barak berkonstruksi kayu ulin berpasak dan lengkung saling menekan.",
        fiveWOneH: {
          what: "Hall tengah dan jembatan penghubung lantai atas di jantung kompleks garnisun Benteng Fort Willem I.",
          who: "Dibangun zeni militer Belanda sebagai pusat kekuatan struktur garnisun sekaligus penghubung langsung antarsayap lantai atas.",
          when: "Dibangun pada periode konstruksi benteng abad ke-19 menggunakan pasokan kayu ulin Kalimantan, Sulawesi, dan Sumatra.",
          where: "Berada di jantung poros barak (Titik #12 pada peta maket dan denah kawasan).",
          why: "Konstruksi lengkung yang saling menekan dan pasak balok kayu ulin menjaga dinding tetap kokoh dan tidak bergeser.",
          how: "Jembatan baja/kayu melintang di ketinggian lantai dua diapit terowongan batu lengkung sayap samping."
        },
        narration: {
          title: "Narasi Hall dekat Jembatan Penghubung",
          subtitle: "Konstruksi Garnisun Lengkung & Kayu Ulin Berpasak (Ruang #12)",
          paragraphs: [
            "Bangunan ini merupakan bagian dari kompleks Benteng Willem I yang sejak awal dibangun sebagai garnisun, yaitu tempat penempatan pasukan sekaligus benteng pertahanan. Konstruksinya dibuat tebal dan kokoh, dengan bentuk lengkung yang dirancang saling menekan sehingga struktur menjadi lebih kuat.",
            "Pada bagian lantai dua digunakan kayu ulin yang didatangkan dari Kalimantan, Sulawesi, dan Sumatra. Balok-balok kayunya diberi pasak agar dinding tidak bergeser atau roboh, baik ke depan maupun ke samping."
          ]
        },
        shortDesc: "Aula tengah & jembatan lantai dua penghubung antarsayap barak (#12).",
        imgBefore: "/gambar/barak-dulu.jpg",
        imgAfter: "/gambar/thumb-r29-hall-jembatan.jpg",
        mapCoords: { x: 44.0, y: 33.2 },
        roomNumber: 12,
        infoHotspots: [
          {
            pitch: 12,
            yaw: 2,
            title: "JEMBATAN & HALL",
            text: "Struktur Kayu Ulin Berpasak",
            dataId: "bldg-hall-jembatan"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 0, targetScene: "r30-isi-barak-menuju-mushola", text: "LANJUT MENUJU MUSHOLA" },
          { pitch: -3, yaw: 180, targetScene: "r28-isi-barak2", text: "KEMBALI" }
        ]
      },

      // 35. R30-isi-barak-menuju-mushola
      "r30-isi-barak-menuju-mushola": {
        id: "r30-isi-barak-menuju-mushola",
        title: "Koridor Barak Menuju Mushola",
        type: "video",
        mediaUrl: "/R30-isi-barak-menuju-mushola.mp4",
        panorama: "/R30-isi-barak-menuju-mushola.mp4",
        historyDesc: "Segmen barat pelataran barak yang mempertemukan dinding putih sayap utara dengan fasad bata merah ekspos bangunan ujung barat menuju halaman Mushola (Bekas Dapur).",
        fiveWOneH: {
          what: "Pelataran penghubung di ujung barat koridor barak sebelum berbelok masuk ke kompleks Mushola bekas dapur benteng.",
          who: "Menjadi jalur lintasan pengunjung dari koridor barak utama menuju area Mushola dan Bastion Barat Laut.",
          when: "Memperlihatkan transisi antara bangunan barak bercat putih dan sayap ujung bata merah abad ke-19.",
          where: "Berada di persimpangan dalam sisi barat antara Hall Jembatan (#12) dan Mushola (#13).",
          why: "Mengalihkan alur dari bangunan tempat tinggal prajurit ke area fasilitas pendukung dapur (kini musala).",
          how: "Jalur ubin pemandu kuning terus mengarah lurus menuju pelataran depan sayap bata Mushola."
        },
        shortDesc: "Ujung barat koridor barak menuju area Mushola (Bekas Dapur).",
        imgBefore: "/gambar/barak-dulu.jpg",
        imgAfter: "/gambar/thumb-r30-menuju-mushola.jpg",
        mapCoords: { x: 29.5, y: 39.5 },
        roomNumber: 13,
        infoHotspots: [],
        sceneHotspots: [
          { pitch: -3, yaw: 0, targetScene: "r31-mushola-bekas-dapur", text: "KE MUSHOLA (BEKAS DAPUR)" },
          { pitch: -3, yaw: 180, targetScene: "r29-isi-barak-hall-jembatan", text: "KEMBALI KE HALL" }
        ]
      },

      // 36. R31-mushola-bekas-dapur (GAMBAR 2 - Tombol Lantai 2 di tangga, Bastion BL di lorong!)
      "r31-mushola-bekas-dapur": {
        id: "r31-mushola-bekas-dapur",
        title: "Mushola — Bekas Dapur (Ruang #13)",
        type: "video",
        mediaUrl: "/R31-mushola-bekas-dapur.mp4",
        panorama: "/R31-mushola-bekas-dapur.mp4",
        historyDesc: "Bekas dapur garnisun di ujung barat kompleks yang masih mempertahankan cerobong asap aslinya. Menjadi titik simpul penting menuju tangga Lantai 2 Barak, lorong Bastion Barat Laut, serta terowongan keluar Sayap Benteng.",
        fiveWOneH: {
          what: "Bangunan musala cagar budaya yang menempati struktur bekas dapur benteng dengan ciri khas cerobong asap bata merah.",
          who: "Dahulu dapur logistik pasukan; kini menjadi tempat ibadah pengunjung dan titik simpang jalur atas/luar benteng.",
          when: "Salah satu bangunan dapur terdampak runtuh akibat gempa tektonik 1865 dan 1872, sedangkan dapur tersisa ini dialihfungsikan menjadi musala.",
          where: "Terletak di sudut ujung sisi barat bagian dalam kompleks (Titik #13 pada peta kawasan).",
          why: "Menjadi penanda sisa infrastruktur pendukung makanan pasukan pascagempa besar abad ke-19.",
          how: "Di sebelah kanan terdapat lorong kecil menuju Bastion Barat Laut, di sisi tangga bertiang batu tersedia akses naik ke Lantai 2 Barak, dan di belakang terdapat gerbang keluar ke Sayap Benteng."
        },
        narration: {
          title: "Narasi Mushola (Bekas Dapur)",
          subtitle: "Sisa Dapur Garnisun Gempa 1865 & 1872 Bercerobong Asap (Ruang #13)",
          paragraphs: [
            "Bangunan ini dahulu merupakan dapur benteng. Pada awalnya terdapat dapur di bagian ujung sisi barat dan sisi timur kompleks untuk mendukung kebutuhan pasukan yang ditempatkan di benteng.",
            "Benteng Willem I pernah mengalami dua kali gempa tektonik, yaitu pada 1865 dan 1872. Salah satu bangunan yang runtuh pada sisi yang terdampak adalah dapur. Bangunan dapur yang masih tersisa kini dialihfungsikan menjadi musala. Cerobong asap pada bangunan ini masih dapat terlihat dan menjadi penanda fungsi awalnya."
          ]
        },
        shortDesc: "Bekas dapur bercerobong (Mushola); akses ke Lantai 2 & Bastion Barat Laut.",
        imgBefore: "/gambar/barak-dulu.jpg",
        imgAfter: "/gambar/thumb-r31-mushola.jpg",
        mapCoords: { x: 17.5, y: 43.2 },
        roomNumber: 13,
        infoHotspots: [
          {
            pitch: 20,
            yaw: -12,
            title: "CEROBONG DAPUR",
            text: "Penanda Bekas Dapur (Mushola)",
            dataId: "bldg-mushola-dapur"
          }
        ],
        sceneHotspots: [
          { pitch: -4, yaw: 26, targetScene: "r40-menuju-lantai2-barak", text: "NAIK KE LANTAI 2 BARAK" },
          { pitch: -3, yaw: -33, targetScene: "r38-dari-mushola-menuju-bastion-barat-laut", text: "KE BASTION BARAT LAUT" },
          { pitch: -3, yaw: -155, targetScene: "r32-menuju-keluar-ke-sayap-benteng", text: "KELUAR KE SAYAP BENTENG" },
          { pitch: -3, yaw: 150, targetScene: "r30-isi-barak-menuju-mushola", text: "KEMBALI KE BARAK" }
        ]
      },

      // 37. R32-menuju-keluar-ke-sayap-benteng
      "r32-menuju-keluar-ke-sayap-benteng": {
        id: "r32-menuju-keluar-ke-sayap-benteng",
        title: "Terowongan Keluar ke Sayap Benteng",
        type: "video",
        mediaUrl: "/R32-menuju-keluar-ke-sayap-benteng.mp4",
        panorama: "/R32-menuju-keluar-ke-sayap-benteng.mp4",
        historyDesc: "Terowongan gerbang utama berlengkung bata tebal di bawah bangunan Sayap Benteng yang menghubungkan pelataran dalam dengan pelataran luar sisi barat.",
        fiveWOneH: {
          what: "Lorong gerbang berkubah rusuk bata dan kayu berat dengan bangku kayu utuh yang menembus ketebalan gedung Sayap Benteng.",
          who: "Menjadi jalur keluar-masuk utama pengunjung dari halaman dalam kompleks benteng ke pelataran barat.",
          when: "Konstruksi lorong bata berasal dari abad ke-19 (1834–1853) dengan jalur difabel kuning hasil revitalisasi modern.",
          where: "Tepat berada di tengah lantai dasar gedung Sayap Benteng sisi barat kompleks.",
          why: "Memberikan jalur langsung dari kawasan dalam (Mushola/Barak) menuju pelataran Sayap Benteng, Ruang Maket, dan jalur Kaponier.",
          how: "Terowongan batu lengkung tebal yang tembus lurus dari halaman dalam keluar menuju pelataran depan bangunan putih Sayap Benteng."
        },
        shortDesc: "Lorong tembus di bawah Sayap Benteng menuju pelataran barat.",
        imgBefore: "/gambar/benteng-lama.png",
        imgAfter: "/gambar/thumb-r32-keluar-sayap.jpg",
        mapCoords: { x: 22.2, y: 39.8 },
        roomNumber: 12,
        infoHotspots: [
          {
            pitch: 10,
            yaw: 0,
            title: "SAYAP BENTENG",
            text: "Terowongan Akses Barat",
            dataId: "bldg-sayap-kaponieri"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 180, targetScene: "r33-sayap-benteng", text: "KELUAR KE SAYAP BENTENG" },
          { pitch: -3, yaw: 2, targetScene: "r31-mushola-bekas-dapur", text: "KEMBALI KE MUSHOLA" }
        ]
      },

      // 38. R33-sayap-benteng
      "r33-sayap-benteng": {
        id: "r33-sayap-benteng",
        title: "Sayap Benteng (Pelataran Utama)",
        type: "video",
        mediaUrl: "/R33-sayap-benteng.mp4",
        panorama: "/R33-sayap-benteng.mp4",
        historyDesc: "Pelataran luar luas tepat di muka bangunan utama dua lantai bertuliskan 'FORT WILLEM I AMBARAWA' (Sayap Benteng), yang terhubung garis lurus dengan Kaponier — Makutoromo.",
        fiveWOneH: {
          what: "Pelataran utama di hadapan fasad lengkung putih 'Fort Willem I Ambarawa' dengan akses ke terowongan dalam, Ruang Maket, dan jalur Kaponier.",
          who: "Menjadi titik orientasi utama di sisi barat bangunan inti benteng bagi wisatawan yang selesai menjelajah halaman dalam atau menuju Kaponier.",
          when: "Fasad dua lantai kolonial 1834–1853 ditata dengan plaza batu luas dan taman hijau pada revitalisasi 2023–2025.",
          where: "Tepat di luar dinding barat kompleks benteng di samping Paviliun Ruang Literasi (#15).",
          why: "Menghubungkan gerbang keluar blok utama langsung dengan trotoar lurus menuju gedung Kaponier — Makutoromo (#16).",
          how: "Berbalik menghadap arah utara dari depan fasad bertuliskan 'Fort Willem I Ambarawa' membuka jalur lurus ke Kaponier."
        },
        shortDesc: "Pelataran fasad Sayap Benteng & pangkal garis lurus menuju Kaponier.",
        imgBefore: "/gambar/benteng-lama.png",
        imgAfter: "/gambar/thumb-r33-sayap-benteng.jpg",
        mapCoords: { x: 27.5, y: 36.0 },
        roomNumber: 15,
        infoHotspots: [
          {
            pitch: 14,
            yaw: 0,
            title: "SAYAP BENTENG",
            text: "Fasad Fort Willem I Ambarawa",
            dataId: "bldg-sayap-kaponieri"
          },
          {
            pitch: 6,
            yaw: -78,
            title: "RUANG LITERASI",
            text: "Paviliun Maket (#15)",
            dataId: "bldg-paviliun-literasi"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: -162, targetScene: "r42-dari-sayap-benteng-menuju-kaponier", text: "MENUJU KAPONIER (MAKUTOROMO)" },
          { pitch: -3, yaw: 2, targetScene: "r32-menuju-keluar-ke-sayap-benteng", text: "MASUK KE DALAM BENTENG" },
          { pitch: -3, yaw: -115, targetScene: "r05-lanjut-dari-miniatur", text: "KE SUDUT RUANG MAKET" }
        ]
      },

      // 39. R34-menuju-rumah-perwira
      "r34-menuju-rumah-perwira": {
        id: "r34-menuju-rumah-perwira",
        title: "Menuju Rumah Perwira (Archaeological Park)",
        type: "video",
        mediaUrl: "/R34-menuju-rumah-perwira.mp4",
        panorama: "/R34-menuju-rumah-perwira.mp4",
        historyDesc: "Koridor akses tepat setelah melewati bawah jembatan Paddock Fort Willem I, diapit sayap bata merah dengan deretan mobil klasik di kiri menuju kompleks Rumah Perwira.",
        fiveWOneH: {
          what: "Jalur lintasan selatan dari kawasan Paddock Fort Willem I menuju zona Rumah Perwira dan taman arkeologi.",
          who: "Dilalui wisatawan yang menuju bekas area hunian perwira militer Hindia Belanda dan wahana mobil antik.",
          when: "Dinding bata tua abad ke-19 bersebelahan dengan pelataran parkir mobil klasik penataan wisata 2023–2025.",
          where: "Tepat di sebelah selatan jembatan Paddock Fort Willem I (antara Barak #11 dan Rumah Perwira #10).",
          why: "Memisahkan sirkulasi barak prajurit tamtama dengan zona rumah dinas perwira yang dahulu berstatus lebih tinggi.",
          how: "Jalan berpaving datar menuntun langsung ke sudut bangunan bata ekspos Rumah Perwira."
        },
        shortDesc: "Jalur di bawah jembatan Paddock menuju area Rumah Perwira (#10).",
        imgBefore: "/gambar/rumah-dinas-dulu.jpg",
        imgAfter: "/gambar/thumb-r34-menuju-rumah-perwira.jpg",
        mapCoords: { x: 62.5, y: 36.8 },
        roomNumber: 10,
        infoHotspots: [
          {
            pitch: 10,
            yaw: 80,
            title: "RUMAH PERWIRA",
            text: "Kawasan Archaeological Park",
            dataId: "bldg-rumah-perwira"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: -8, targetScene: "r35-isi-rumah-perwira", text: "MASUK RUMAH PERWIRA" },
          { pitch: -3, yaw: 170, targetScene: "r27-isi-barak", text: "KEMBALI KE LORONG BARAK" }
        ]
      },

      // 40. R35-isi-rumah-perwira
      "r35-isi-rumah-perwira": {
        id: "r35-isi-rumah-perwira",
        title: "Rumah Perwira — Archaeological Park (Titik 1)",
        type: "video",
        mediaUrl: "/R35-isi-rumah-perwira.mp4",
        panorama: "/R35-isi-rumah-perwira.mp4",
        historyDesc: "Kawasan kompleks Rumah Perwira dengan bangunan bata berkolom beranda Indis di sisi kanan serta hamparan reruntuhan dinding bata dan wahana mobil antik di sisi kiri.",
        fiveWOneH: {
          what: "Pelataran kawasan bekas rumah dinas perwira militer Hindia Belanda (kini Archaeological Park & wahana mobil antik).",
          who: "Dahulu dihuni para perwira beserta keluarganya—seperti Letnan Dua Infanteri Alberda pada dokumentasi 1902—terpisah dari barak prajurit.",
          when: "Rumah perwira berasal dari fase konstruksi awal abad ke-19 (catatan foto era 1902) dan kini menjadi taman arkeologi wisata.",
          where: "Berada di halaman dalam sisi tenggara/selatan kompleks Benteng Fort Willem I (Titik #10 pada maket).",
          why: "Memperlihatkan pemisahan hierarki hunian militer serta perpaduan corak Indis dan bangunan tropis kolonial.",
          how: "Pilar-pilar beranda bata ekspos beserta dinding reruntuhan dipertahankan di tengah taman rumput dan koleksi mobil klasik."
        },
        narration: {
          title: "Narasi Rumah Perwira (Sekarang Archaeological Park)",
          subtitle: "Hunian Perwira Bercorak Indis & Taman Arkeologi (Ruang #10)",
          paragraphs: [
            "Kompleks Benteng Willem I memiliki rumah dinas perwira yang digunakan sebagai tempat tinggal anggota militer berpangkat perwira beserta keluarganya. Hunian ini terpisah dari barak bersama para prajurit dan mencerminkan perbedaan kedudukan dalam hierarki militer Hindia Belanda. Fasad rumah memperlihatkan variasi jumlah pilar pada masing-masing bangunan. Arsitekturnya memiliki corak Indis yang memadukan unsur bangunan Eropa dengan penyesuaian terhadap lingkungan tropis. Atap limasan, beranda berkolom, dan susunan ruang yang simetris menjadi ciri rumah-rumah tersebut.",
            "Beranda di bagian depan dan belakang menyediakan ruang peralihan antara bagian dalam rumah dan lingkungan sekitarnya. Salah satu dokumentasi tahun 1902 memperlihatkan Letnan Dua Infanteri Alberda bersama istrinya di depan rumah mereka di Benteng Willem I. Foto tersebut merekam kehidupan seorang perwira dan keluarganya dalam lingkungan hunian benteng pada awal abad ke-20. Kini, area rumah perwira dimanfaatkan sebagai Archaeological Park dan wahana mobil antik."
          ]
        },
        shortDesc: "Pelataran Rumah Perwira Indis & taman Archaeological Park (#10).",
        imgBefore: "/gambar/rumah-dinas-dulu.jpg",
        imgAfter: "/gambar/thumb-r35-isi-rumah-perwira.jpg",
        mapCoords: { x: 60.5, y: 39.8 },
        roomNumber: 10,
        infoHotspots: [
          {
            pitch: 10,
            yaw: -68,
            title: "ARCHAEOLOGICAL PARK",
            text: "Rumah Perwira & Mobil Antik",
            dataId: "bldg-rumah-perwira"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 72, targetScene: "r36-isi-rumah-perwira2", text: "LANJUT TAMAN ARKEOLOGI" },
          { pitch: -3, yaw: -175, targetScene: "r34-menuju-rumah-perwira", text: "KEMBALI" }
        ]
      },

      // 41. R36-isi-rumah-perwira2
      "r36-isi-rumah-perwira2": {
        id: "r36-isi-rumah-perwira2",
        title: "Archaeological Park Rumah Perwira (Titik 2)",
        type: "video",
        mediaUrl: "/R36-isi-rumah-perwira2.mp4",
        panorama: "/R36-isi-rumah-perwira2.mp4",
        historyDesc: "Plaza terbuka dengan pendopo gazebo putih di tengah Archaeological Park, dikelilingi tembok pembatas tua di belakang dan reruntuhan kompleks rumah dinas perwira di depan.",
        fiveWOneH: {
          what: "Titik tengah taman terbuka Archaeological Park dilengkapi gazebo duduk di antara sisa dinding hunian perwira.",
          who: "Menjadi area peristirahatan sekaligus titik pengamatan menyeluruh terhadap blok bangunan perwira Hindia Belanda.",
          when: "Gazebo dan jalur setapak ditata dalam program penataan kawasan 2023–2025 di sekitar sisa fondasi abad ke-19.",
          where: "Bagian selatan tengah zona Rumah Perwira / Archaeological Park (Titik #10).",
          why: "Menyajikan tampilan terbuka jejak tata letak permukiman perwira dan sumur tua benteng secara edukatif.",
          how: "Jalan setapak batu mengitari pendopo segi delapan putih berhadapan langsung dengan reruntuhan bata tua rumah perwira."
        },
        shortDesc: "Taman tengah Archaeological Park dengan pendopo & sumur tua.",
        imgBefore: "/gambar/rumah-dinas-dulu.jpg",
        imgAfter: "/gambar/thumb-r36-isi-rumah-perwira2.jpg",
        mapCoords: { x: 56.5, y: 42.8 },
        roomNumber: 10,
        infoHotspots: [
          {
            pitch: 8,
            yaw: 38,
            title: "JEJAK HUNIAN",
            text: "Reruntuhan Rumah Perwira",
            dataId: "bldg-rumah-perwira"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 20, targetScene: "r37-isi-rumah-perwira3", text: "KE RERUNTUHAN PERWIRA" },
          { pitch: -3, yaw: 92, targetScene: "r35-isi-rumah-perwira", text: "KEMBALI" }
        ]
      },

      // 42. R37-isi-rumah-perwira3
      "r37-isi-rumah-perwira3": {
        id: "r37-isi-rumah-perwira3",
        title: "Reruntuhan Rumah Perwira (Titik 3)",
        type: "video",
        mediaUrl: "/R37-isi-rumah-perwira3.mp4",
        panorama: "/R37-isi-rumah-perwira3.mp4",
        historyDesc: "Sisi paling dalam Archaeological Park tepat di antara dua blok reruntuhan rumah dinas perwira berdinding bata tanpa atap serta mobil sedan dan jip klasik.",
        fiveWOneH: {
          what: "Pelataran di antara sisa struktur bata rumah dinas perwira berpola simetris yang kini dibiarkan terbuka sebagai situs arkeologi.",
          who: "Dahulu menjadi bagian kelompok hunian perwira Garnisun Fort Willem I Ambarawa.",
          when: "Menunjukkan bagian bangunan hunian awal abad ke-19 yang runtuh/lapuk sebelum ditetapkan sebagai taman arkeologi.",
          where: "Sisi barat–tengah zona Archaeological Park (#10) menghadap bangunan pelengkung bata besar.",
          why: "Menjadi artefak terbuka agar pengunjung dapat mengamati langsung susunan ketebalan tembok dan variasi bukaan bangunan kolonial.",
          how: "Pintu-pintu tinggi dan relung jendela dibiarkan terbuka berdampingan dengan koleksi wahana mobil antik di halaman rumput."
        },
        shortDesc: "Reruntuhan dinding bata rumah dinas perwira & mobil antik (#10).",
        imgBefore: "/gambar/rumah-dinas-dulu.jpg",
        imgAfter: "/gambar/thumb-r37-isi-rumah-perwira3.jpg",
        mapCoords: { x: 51.2, y: 45.2 },
        roomNumber: 10,
        infoHotspots: [
          {
            pitch: 12,
            yaw: 0,
            title: "ARSITEKTUR INDIS",
            text: "Struktur Bata & Beranda",
            dataId: "bldg-rumah-perwira"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: -165, targetScene: "r36-isi-rumah-perwira2", text: "KEMBALI KE PENDOPO" },
          { pitch: -3, yaw: 5, targetScene: "r34-menuju-rumah-perwira", text: "KELUAR KE PADDOCK" }
        ]
      },

      // 43. R38-dari-mushola-menuju-bastion-barat-laut
      "r38-dari-mushola-menuju-bastion-barat-laut": {
        id: "r38-dari-mushola-menuju-bastion-barat-laut",
        title: "Menuju Bastion Barat Laut (Ruang #14)",
        type: "video",
        mediaUrl: "/R38-dari-mushola-menuju-bastion-barat-laut.mp4",
        panorama: "/R38-dari-mushola-menuju-bastion-barat-laut.mp4",
        historyDesc: "Pelataran sudut tepat di sebelah luar terowongan kecil Mushola, membuka pandangan ke parit tembok pengaman serta fasad putih menjorok Bastion Barat Laut.",
        fiveWOneH: {
          what: "Pelataran luar penghubung antara lorong samping Mushola (#13) dan struktur sudut pertahanan Bastion Barat Laut (#14).",
          who: "Dilalui wisatawan yang keluar menyusuri lorong dapur tua menuju sudut pertahanan barat laut benteng.",
          when: "Memperlihatkan dinding bata tua di samping kubu putih hasil penataan 2023–2025.",
          where: "Tepat di luar tembok sudut ujung barat kompleks benteng menuju Bastion Barat Laut (#14).",
          why: "Menjadi jalur keluar aman dari kompleks inti menuju bagian sudut luar bastion gaya Vauban.",
          how: "Jalan batu datar berpagar tembok batu kali rendah menuntun langsung ke halaman melingkar Bastion Barat Laut."
        },
        shortDesc: "Pelataran keluar terowongan Mushola menuju Bastion Barat Laut.",
        imgBefore: "/gambar/bastion-dulu.jpg",
        imgAfter: "/gambar/thumb-r38-menuju-bastion-bl.jpg",
        mapCoords: { x: 11.0, y: 46.5 },
        roomNumber: 14,
        infoHotspots: [
          {
            pitch: 10,
            yaw: -85,
            title: "BASTION BARAT LAUT",
            text: "Kubu Pertahanan Vauban",
            dataId: "bldg-bastion-bl"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: -85, targetScene: "r39-bastion-barat-laut", text: "KE BASTION BARAT LAUT" },
          { pitch: -3, yaw: 148, targetScene: "r31-mushola-bekas-dapur", text: "KEMBALI KE MUSHOLA" }
        ]
      },

      // 44. R39-bastion-barat-laut
      "r39-bastion-barat-laut": {
        id: "r39-bastion-barat-laut",
        title: "Bastion Barat Laut (Ruang #14)",
        type: "video",
        mediaUrl: "/R39-bastion-barat-laut.mp4",
        panorama: "/R39-bastion-barat-laut.mp4",
        historyDesc: "Halaman di depan kubu pertahanan Bastion Barat Laut berdenah zig-zag gaya Sébastien Le Prestre de Vauban (penjuru minor), lengkap dengan plakat logam 'Fort Willem I / Benteng Pendem' di pelataran batu.",
        fiveWOneH: {
          what: "Bastion sudut penjuru minor berwarna putih berdenah zig-zag menonjol ke luar blok utama benteng.",
          who: "Rancangan terpengaruh arsitek militer Prancis abad ke-17 Sébastien Le Prestre de Vauban; pasca-1965 pernah dipakai untuk menahan tahanan perempuan.",
          when: "Dibangun pada abad ke-19 (serupa benteng Gombong, Ngawi, Cilacap) dan digunakan sebagai bagian ruang tahanan perempuan pascaperistiwa 1965.",
          where: "Berada di sudut barat laut luar kompleks Benteng Fort Willem I (Titik #14 pada peta denah).",
          why: "Sudut menonjolnya memastikan setiap sisi tembok terlindungi oleh jarak jangkauan tembakan tanpa titik buta.",
          how: "Dilengkapi dua pelengkung masuk simetris, lubang-lubang pengintaian berderet di lantai satu dan dua, serta kolam lingkaran batu."
        },
        narration: {
          title: "Narasi Bastion Barat Laut",
          subtitle: "Pertahanan Sudut Gaya Vauban & Penjuru Minor (Ruang #14)",
          paragraphs: [
            "Bastion barat laut berdiri menonjol di luar blok utama benteng, dengan denah bersudut seperti zig-zag. Struktur ini berfungsi sebagai posisi pertahanan dan area penembakan meriam. Posisinya menyerong dari arah mata angin utama sehingga tergolong penjuru minor.",
            "Rancangan Benteng Willem I dipengaruhi konsep pertahanan arsitek militer Prancis abad ke-17, Sébastien Le Prestre de Vauban. Dalam konsep ini, sudut-sudut menonjol ditata agar saling melindungi dan tidak ada sisi tembok yang luput dari jangkauan tembakan. Bentuk serupa dijumpai pada benteng Gombong, Ngawi, dan Cilacap.",
            "Ketika benteng digunakan untuk menahan tahanan politik setelah peristiwa 1965, bagian bastion dan kaponir dipakai untuk menempatkan tahanan perempuan, karena penghuni dipisahkan berdasarkan jenis kelamin."
          ]
        },
        shortDesc: "Kubu sudut zig-zag gaya Vauban di sisi barat laut benteng (#14).",
        imgBefore: "/gambar/bastion-dulu.jpg",
        imgAfter: "/gambar/thumb-r39-bastion-bl.jpg",
        mapCoords: { x: 5.8, y: 49.0 },
        roomNumber: 14,
        infoHotspots: [
          {
            pitch: 12,
            yaw: 0,
            title: "BASTION BARAT LAUT",
            text: "Kubu Sudut Vauban (#14)",
            dataId: "bldg-bastion-bl"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 155, targetScene: "r38-dari-mushola-menuju-bastion-barat-laut", text: "KEMBALI KE MUSHOLA" }
        ]
      },

      // 45. R40-menuju-lantai2-barak
      "r40-menuju-lantai2-barak": {
        id: "r40-menuju-lantai2-barak",
        title: "Koridor Menuju Lantai 2 Barak",
        type: "video",
        mediaUrl: "/R40-menuju-lantai2-barak.mp4",
        panorama: "/R40-menuju-lantai2-barak.mp4",
        historyDesc: "Selasar lantai atas bangunan bata berkanopi lengkung transparan, berpaving terakota tradisional, dengan pintu kayu ganda kolonial dan bukaan balkon menghadap aula bawah.",
        fiveWOneH: {
          what: "Koridor atas lantai dua menuju selasar barak bertingkat, terletak di atas area sayap Mushola/Barak barat.",
          who: "Dahulu dilalui prajurit dan perwira pengawas menuju ruang los tidur tingkat atas; kini aman diakses wisatawan.",
          when: "Dinding bata dan pintu kayu tebal berasal dari abad ke-19 dengan kanopi pengaman kaca lengkung tambahan modern.",
          where: "Lantai dua tepat di atas tangga naik dari halaman Mushola (#13) menuju Lorong Barak atas (#11).",
          why: "Menghubungkan tangga naik dengan deretan lorong selasar lantai atas bangunan barak utama.",
          how: "Atap pelindung kanopi ringan dipasang di atas dinding tua untuk melindungi bata terakota dan lantai atas dari hujan."
        },
        shortDesc: "Selasar koridor atas berkanopi setelah menaiki tangga di area Mushola.",
        imgBefore: "/gambar/barak-dulu.jpg",
        imgAfter: "/gambar/thumb-r40-menuju-lt2.jpg",
        mapCoords: { x: 22.5, y: 41.2 },
        roomNumber: 11,
        infoHotspots: [
          {
            pitch: 8,
            yaw: -92,
            title: "BALKON GARISAN",
            text: "Struktur Bata Lantai 2",
            dataId: "bldg-barak-tamtama"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 2, targetScene: "r41-isi-lantai2-barak", text: "MASUK LANTAI 2 BARAK" },
          { pitch: -3, yaw: 175, targetScene: "r31-mushola-bekas-dapur", text: "TURUN KE MUSHOLA" }
        ]
      },

      // 46. R41-isi-lantai2-barak
      "r41-isi-lantai2-barak": {
        id: "r41-isi-lantai2-barak",
        title: "Bagian Dalam Lantai 2 Barak",
        type: "video",
        mediaUrl: "/R41-isi-lantai2-barak.mp4",
        panorama: "/R41-isi-lantai2-barak.mp4",
        historyDesc: "Selasar terbuka lantai dua barak berlangit-langit bata melengkung berusuk tebal dengan deretan pelengkung putih yang menyajikan panorama ke arah halaman tengah dan sayap barak seberang.",
        fiveWOneH: {
          what: "Galeri arcade lantai dua di bagian atas Barak Tamtama yang terbuka menghadap poros halaman utama benteng.",
          who: "Dahulu menjadi jalur patroli serta akses kamar los prajurit tingkat atas; kini menjadi spot pengamatan arsitektur arcade.",
          when: "Konstruksi pelengkung bata langit-langit berasal dari fase awal benteng (1834–1853).",
          where: "Sepanjang koridor lantai dua bangunan sayap barak utama benteng.",
          why: "Menunjukkan bentuk arcade lantai atas yang serasi dengan lantai bawah dan mengandalkan struktur lengkung berusuk.",
          how: "Dinding bata bagian dalam tetap dibiarkan ekspos sedangkan kolom pelengkung tepi luar diberi lapisan plester putih."
        },
        shortDesc: "Balkon arcade lantai 2 Barak dengan pemandangan ke koridor utama.",
        imgBefore: "/gambar/barak-dulu.jpg",
        imgAfter: "/gambar/thumb-r41-isi-lt2.jpg",
        mapCoords: { x: 31.8, y: 37.2 },
        roomNumber: 11,
        infoHotspots: [
          {
            pitch: 2,
            yaw: -85,
            title: "ARCADE LANTAI 2",
            text: "Panorama Sayap Barak Sebrang",
            dataId: "bldg-barak-tamtama"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 165, targetScene: "r40-menuju-lantai2-barak", text: "KEMBALI KE KORIDOR LT. 2" }
        ]
      },

      // 47. R42-dari-sayap-benteng-menuju-kaponier
      "r42-dari-sayap-benteng-menuju-kaponier": {
        id: "r42-dari-sayap-benteng-menuju-kaponier",
        title: "Jalur Lurus Sayap Benteng ke Kaponier",
        type: "video",
        mediaUrl: "/R42-dari-sayap-benteng-menuju-kaponier.mp4",
        panorama: "/R42-dari-sayap-benteng-menuju-kaponier.mp4",
        historyDesc: "Jalur pedestrian lurus berubin kuning melintasi taman rumput hijau dari pelataran Sayap Benteng langsung menuju bangunan memanjang Kaponier — Makutoromo di penjuru mayor sisi utara.",
        fiveWOneH: {
          what: "Koridor pejalan kaki lurus yang menghubungkan langsung kawasan luar Sayap Benteng dengan Kaponier — Makutoromo (#16).",
          who: "Menjadi jalur peralihan pengunjung dari blok utama benteng menuju bangunan terpisah Kaponier di dekat akses masuk.",
          when: "Jalur taman dan trotoar dibangun dalam program penataan kawasan modern (2023–2025).",
          where: "Membentang lurus di sisi utara–barat kompleks antara pelataran Sayap Benteng / Maket dan gedung Kaponier (#16).",
          why: "Memperlihatkan keterpisahan fisik Kaponier dari blok utama sekaligus menyediakan rute langsung bagi wisatawan.",
          how: "Menggunakan trotoar batu datar dengan jalur pemandu difabel mengarah lurus tepat ke fasad bertuliskan Makutoromo."
        },
        shortDesc: "Garis lurus trotoar dari Sayap Benteng menuju Kaponier (Makutoromo).",
        imgBefore: "/gambar/benteng-lama.png",
        imgAfter: "/gambar/thumb-r42-menuju-kaponier.jpg",
        mapCoords: { x: 21.5, y: 33.4 },
        roomNumber: 16,
        infoHotspots: [
          {
            pitch: 6,
            yaw: 0,
            title: "GEDUNG KAPONIER",
            text: "Arah Makutoromo (#16)",
            dataId: "bldg-kaponier-makutoromo"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 0, targetScene: "r43-isi-kaponier", text: "MASUK KAPONIER (MAKUTOROMO)" },
          { pitch: -3, yaw: -162, targetScene: "r33-sayap-benteng", text: "KEMBALI KE SAYAP BENTENG" }
        ]
      },

      // 48. R43-isi-kaponier
      "r43-isi-kaponier": {
        id: "r43-isi-kaponier",
        title: "Kaponier — Makutoromo (Titik 1)",
        type: "video",
        mediaUrl: "/R43-isi-kaponier.mp4",
        panorama: "/R43-isi-kaponier.mp4",
        historyDesc: "Interior ruangan memanjang Kaponier dengan deretan lengkung bata ekspos dan langit-langit balok kayu gaya Vauban. Dahulu gudang logistik di penjuru mayor utara, kini pusat suvenir Makutoromo.",
        fiveWOneH: {
          what: "Galeri oleh-oleh dan sentra UMKM di dalam bangunan memanjang Kaponier yang tetap menonjolkan deretan lengkung bata merah aslinya.",
          who: "Dahulu gudang perbekalan militer gaya Vauban (sempat menampung tahanan perempuan pasca-1965 bersama bastion); kini dikelola sentra UMKM Makutoromo.",
          when: "Dibangun pada periode konstruksi benteng abad ke-19 dan direvitalisasi adaptif sebagai sentra ekonomi kreatif pada 2023–2025.",
          where: "Bangunan terpisah di sisi luar dekat jalur masuk kompleks di penjuru mayor sisi utara (Titik #16 pada peta maket).",
          why: "Menunjukkan tata ruang pertahanan kolonial yang menempatkan penyimpanan logistik strategis di penjuru mayor utara.",
          how: "Rak suvenir dan produk UMKM ditata rapi di bawah lengkungan bata dan balok penopang atap kayu tanpa merusak dinding asli."
        },
        narration: {
          title: "Narasi Kaponier — Makutoromo",
          subtitle: "Gudang Logistik Penjuru Mayor Utara & Sentra Oleh-oleh (Ruang #16)",
          paragraphs: [
            "Kaponier berdiri sebagai bangunan memanjang dengan deretan lengkung, terpisah dari blok utama benteng dan berada di dekat jalur masuk. Pada masa awal, bangunan ini berfungsi sebagai gudang penyimpanan logistik. Dalam literatur arsitektur militer, kaponier dikenal sebagai struktur pelindung dalam sistem pertahanan bergaya Vauban.",
            "Bangunan sejenis terdapat di berbagai penjuru benteng, terutama pada penjuru mayor, yaitu penjuru yang tepat menghadap arah mata angin. Salah satunya berada di sekitar Makutoromo, yang merupakan penjuru mayor sisi utara. Penempatan gudang logistik di titik seperti ini menunjukkan bahwa penyimpanan perbekalan menjadi bagian dari tata ruang pertahanan. Pada masa penahanan tahanan politik, bagian kaponir bersama bastion dipakai untuk menempatkan tahanan perempuan."
          ]
        },
        shortDesc: "Galeri UMKM di dalam struktur bata lengkung Kaponier — Makutoromo.",
        imgBefore: "/gambar/benteng-lama.png",
        imgAfter: "/gambar/thumb-r43-isi-kaponier.jpg",
        mapCoords: { x: 11.2, y: 27.6 },
        roomNumber: 16,
        infoHotspots: [
          {
            pitch: 14,
            yaw: 0,
            title: "KAPONIER MAKUTOROMO",
            text: "Gudang Logistik Gaya Vauban",
            dataId: "bldg-kaponier-makutoromo"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 175, targetScene: "r44-isi-kaponier2", text: "KE TANGGA KAPONIER" },
          { pitch: -3, yaw: -130, targetScene: "r42-dari-sayap-benteng-menuju-kaponier", text: "KELUAR KE JALUR SAYAP" }
        ]
      },

      // 49. R44-isi-kaponier2
      "r44-isi-kaponier2": {
        id: "r44-isi-kaponier2",
        title: "Kaponier — Makutoromo Tangga & Atrium (Titik 2)",
        type: "video",
        mediaUrl: "/R44-isi-kaponier2.mp4",
        panorama: "/R44-isi-kaponier2.mp4",
        historyDesc: "Atrium utama di dalam bangunan Kaponier — Makutoromo yang memperlihatkan lengkungan kubah bata besar, tangga kayu melengkung ke lantai dua UMKM, dan pintu keluar dekat akses masuk kawasan.",
        fiveWOneH: {
          what: "Atrium kubah bata utama dan tangga kayu akses lantai dua di bagian ujung gedung Kaponier — Makutoromo (#16).",
          who: "Menampung ratusan produk suvenir, busana batik, kriya, dan kuliner khas Ambarawa yang dikelola UMKM lokal.",
          when: "Interior bangunan cagar budaya abad ke-19 dilengkapi tangga kayu lengkung dan penanda akses pada revitalisasi 2023–2025.",
          where: "Bagian atrium timur/ujung gedung Kaponier — Makutoromo dekat gerbang keluar menuju jalan masuk Perempatan Pertama (#16).",
          why: "Menutup rangkaian perjalanan sejarah dengan pengalaman belanja kriya lokal sekaligus akses keluar kembali ke area depan.",
          how: "Tangga kayu melengkung bertumpu mandiri tanpa membebani dinding bata berkubah tinggi."
        },
        shortDesc: "Atrium kubah bata & tangga kayu lengkung di dalam Kaponier (#16).",
        imgBefore: "/gambar/benteng-lama.png",
        imgAfter: "/gambar/thumb-r44-isi-kaponier2.jpg",
        mapCoords: { x: 8.2, y: 26.2 },
        roomNumber: 16,
        infoHotspots: [
          {
            pitch: 14,
            yaw: 105,
            title: "ATRIUM KAPONIER",
            text: "Kubah Bata & Tangga Kayu",
            dataId: "bldg-kaponier-makutoromo"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 12, targetScene: "r43-isi-kaponier", text: "KEMBALI KE GALERI KAPONIER" },
          { pitch: -4, yaw: -85, targetScene: "r03-perempatan-pertama", text: "KELUAR KE PEREMPATAN PERTAMA" }
        ]
      },

      // Alias untuk backwards compatibility
      "lapangan-utama": {
        id: "lapangan-utama",
        title: "Gerbang Masuk Benteng (Titik 1)",
        type: "video",
        mediaUrl: "/R01-gerbang.mp4",
        panorama: "/R01-gerbang.mp4",
        historyDesc: "Terletak di Bugisari, Kelurahan Lodoyong, Kec. Ambarawa, Kab. Semarang, Benteng Fort Willem I (Benteng Pendem) merupakan Situs Cagar Budaya (SK Bupati Semarang No. 432/0112/2021). Dibangun mulai 1834 atas prakarsa Gubernur Jenderal Johannes van den Bosch dan perancang zeni Van der Wijck pasca-Perang Diponegoro (1825–1830), benteng yang rampung 1845–1853 ini dinamai untuk menghormati Raja Willem I dari Belanda.",
        fiveWOneH: {
          what: "Gerbang luar masuk kawasan wisata sejarah dan Situs Cagar Budaya Benteng Fort Willem I (Benteng Pendem Ambarawa).",
          who: "Kawasan benteng diprakarsai Johannes van den Bosch dengan rancangan zeni Van der Wijck untuk menghormati Raja Willem I; kini terbuka bagi wisatawan umum & pelajar.",
          when: "Konstruksi awal kompleks berlangsung 1834–1845 (penyempurnaan 1848–1853), ditetapkan sebagai Cagar Budaya tahun 2021, dan gerbang kawasan ditata pada revitalisasi 2023–2025.",
          where: "Bugisari, Kelurahan Lodoyong, Kec. Ambarawa, Kab. Semarang, di lembah dekat Rawa Pening pada jalur penghubung Semarang–Salatiga–Solo–Magelang.",
          why: "Menjadi batas penyambutan pertama sekaligus orientasi awal sebelum memasuki zona parkir, loket tiket, dan bangunan benteng abad ke-19.",
          how: "Ditata dengan gapura masuk bertugu kembar dan jalur dua arah menuju bundaran penanda kawasan serta loket pemeriksaan tiket."
        },
        narration: {
          title: "Narasi Gerbang Utama",
          subtitle: "Lokasi, Sejarah Awal & Akses Parkir Benteng Fort Willem I",
          paragraphs: [
            "Selamat datang di Benteng Fort Willem I—yang akrab dijuluki Benteng Pendem Ambarawa—berlokasi di kawasan Bugisari, Kelurahan Lodoyong, Kecamatan Ambarawa, Kabupaten Semarang, Jawa Tengah. Kawasan seluas ±2,7 hektare ini telah ditetapkan sebagai Situs Cagar Budaya melalui SK Bupati Semarang No. 432/0112/2021.",
            "Cikal bakal pertahanan kolonial di lembah dekat Rawa Pening ini berawal dari pos perbekalan Perang Diponegoro (1825–1830), sebelum Gubernur Jenderal Johannes van den Bosch memprakarsai benteng permanen pada 1834 bersama perancang zeni Van der Wijck. Rampung bertahap pada 1845–1853, benteng ini dinamai untuk menghormati Raja Willem I dari Belanda dan berfungsi sebagai tangsi militer di jalur strategis Semarang–Solo–Magelang.",
            "Gerbang Masuk Area Parkir Benteng Fort Willem I Ambarawa merupakan bagian dari akses fasilitas pendukung wisata yang berfungsi sebagai jalur keluar-masuk kendaraan pengunjung sebelum memasuki kawasan bangunan utama benteng. Keberadaan gerbang ini menjadi elemen penting dalam pengaturan sirkulasi kendaraan sekaligus memberikan kemudahan bagi wisatawan untuk mengakses area parkir yang telah disediakan. Penataan kawasan Benteng Fort Willem I melalui program revitalisasi oleh Kementerian Pekerjaan Umum juga mencakup pembangunan area parkir seluas 6.429,93 m² dan peningkatan akses jalan seluas 5.873,42 m². Fasilitas tersebut menunjukkan adanya upaya pengembangan infrastruktur pendukung pariwisata tanpa mengesampingkan nilai historis dan prinsip pelestarian bangunan cagar budaya. Dengan demikian, gerbang masuk area parkir tidak hanya berfungsi sebagai sarana aksesibilitas, tetapi juga menjadi bagian dari penataan kawasan untuk menunjang kenyamanan dan keteraturan kunjungan wisata sejarah di Benteng Fort Willem I Ambarawa.",
            "Silakan klik tombol 'INFO WISATA' di sisi kiri gerbang untuk informasi tiket, jam operasional, pemandu wisata, serta aturan kunjungan, tombol 'GERBANG UTAMA' di sisi kanan untuk profil lokasi, atau klik 'MASUK!' untuk mulai menyusuri kawasan benteng."
          ]
        },
        shortDesc: "Akses gerbang utama menuju kawasan Benteng Fort Willem I.",
        imgBefore: "/gambar/barak-dulu.jpg",
        imgAfter: "/gambar/gerbang-masuk-benteng-titik1.png",
        mapCoords: { x: 13.1, y: 19.9 },
        roomNumber: 1,
        infoHotspots: [
          {
            pitch: 4,
            yaw: 16,
            title: "INFO WISATA",
            text: "Tiket, Jam Buka & Guide",
            dataId: "visitor-info"
          },
          {
            pitch: 0,
            yaw: -21,
            title: "GERBANG UTAMA",
            text: "Lokasi & Sejarah Awal",
            dataId: "bldg-gerbang-utama"
          }
        ],
        sceneHotspots: [
          { pitch: -3, yaw: 0, targetScene: "r01-gerbang-2", text: "MASUK!" }
        ]
      },

      // Ruangan Lainnya (Static / Historical Data)
      "room-tahanan": {
        id: "room-tahanan",
        title: "Penjara / Aviary (Ruang Tahanan)",
        panorama: "https://pannellum.org/images/bma-1.jpg",
        historyDesc: "Blok bekas sel tahanan di sisi timur kompleks benteng dengan dinding batu bata tebal dan jeruji besi. Sebagian ruangannya kini dialihfungsikan sementara menjadi kandang aviary burung di zona belum direvitalisasi penuh.",
        fiveWOneH: {
          what: "Blok sel tahanan militer berjeruji besi di sisi timur kompleks benteng yang sebagian areanya kini menjadi kandang aviary.",
          who: "Dahulu menampung tahanan militer maupun tahanan politik pada masa kolonial dan pendudukan Jepang; kini dikelola dalam zona wisata benteng.",
          when: "Dibangun pada fase konstruksi benteng abad ke-19 (1834–1853) dan dialihfungsikan pada era modern.",
          where: "Berada di blok sisi timur kompleks (Titik #9 pada denah kawasan Benteng Fort Willem I).",
          why: "Dulunya dirancang tertutup dan kokoh untuk menahan tawanan perang dan politik, kini mempertahankan bentuk fisik sebagai pengingat sejarah.",
          how: "Struktur bata tua dan bukaan berteralis masih dipertahankan di sebelah area aviary burung pengunjung."
        },
        shortDesc: "Ruang bawah tanah tanpa cahaya untuk tahanan politik.",
        imgBefore: "https://images.unsplash.com/photo-1519097871630-65db4051a842?ixlib=rb-4.0.3&grayscale=true",
        imgAfter: "/gambar/tahanan-kini.jpg",
        mapCoords: { x: 85.1, y: 38.7 },
        roomNumber: 9,
        infoHotspots: [],
        sceneHotspots: [
          { pitch: 5, yaw: 180, targetScene: "r01-gerbang", text: "Kembali ke Gerbang" }
        ]
      },
      "room-barak": {
        id: "room-barak",
        title: "Lorong Barak Tamtama KNIL",
        panorama: "https://pannellum.org/images/bma-0.jpg",
        historyDesc: "Barak ini dahulu digunakan sebagai tempat istirahat ratusan prajurit KNIL. Struktur bangunannya panjang dengan deretan lengkungan bata bergaya Eropa dan sirkulasi udara yang dirancang untuk iklim tropis.",
        fiveWOneH: {
          what: "Kompleks koridor dan bangsal tidur pasukan militer Hindia Belanda dengan deretan pelengkung bata simetris.",
          who: "Dihuni oleh serdadu korps zeni dan infantri Tentara Kerajaan Hindia Belanda (KNIL) sebagai markas garnisun besar di pedalaman Jawa.",
          when: "Berfungsi aktif sejak selesainya benteng sekitar 1845–1853 hingga dekade awal abad ke-20 (sebelum beralih fungsi menjadi interniran tahun 1942).",
          where: "Terletak di sayap lorong dalam sisi utara–tengah kompleks benteng (Titik #11 pada maket kawasan).",
          why: "Menampung ratusan hingga ribuan prajurit guna menjaga kendali logistik dan keamanan jalur strategis Jawa Tengah.",
          how: "Mengandalkan dinding bata tebal, plafon tinggi, serta koridor melengkung berlapis (Indische empire & Roman arch) agar tetap sejuk."
        },
        shortDesc: "Bekas tempat istirahat prajurit KNIL berkapasitas 100 orang.",
        imgBefore: "/gambar/barak-dulu.jpg",
        imgAfter: "/gambar/barak-sekarang.jpg",
        mapCoords: { x: 44.2, y: 29.3 },
        roomNumber: 11,
        infoHotspots: [],
        sceneHotspots: [
          { pitch: 0, yaw: 90, targetScene: "r01-gerbang", text: "Kembali ke Gerbang" }
        ]
      },
      "bastion": {
        id: "bastion",
        title: "Bastion Timur Laut",
        panorama: "/gambar/bastion-360.jpg",
        historyDesc: "Bastion merupakan struktur sudut menonjol pada benteng yang berfungsi utama sebagai posisi pertahanan dan area penembakan meriam. Benteng yang mengusung sistem ini dikenal sebagai bastion fort atau trace italienne—gaya arsitektur militer khas Eropa.",
        fiveWOneH: {
          what: "Struktur kubu sudut menonjol berbentuk poligonal yang berfungsi sebagai dudukan meriam dan menara pengawas sudut benteng.",
          who: "Dirancang oleh korps insinyur zeni Hindia Belanda di bawah rancangan Van der Wijck.",
          when: "Dibangun pada tahap pembangunan utama dan disempurnakan pada fase bastion sekitar tahun 1848–1853.",
          where: "Menempati sudut timur laut kompleks pertahanan (Titik #6 pada peta denah benteng).",
          why: "Menghilangkan titik buta tembakan sehingga prajurit benteng dapat melindungi dinding benteng dari berbagai sudut serangan.",
          how: "Dibangun menjorok keluar dari denah utama dengan tembok bata tebal serta parit pertahanan di sekeliling luar."
        },
        shortDesc: "Struktur sudut benteng untuk pertahanan dan penembakan meriam.",
        imgBefore: "/gambar/bastion-dulu.jpg",
        imgAfter: "/gambar/bastion-kini.jpg",
        mapCoords: { x: 43.5, y: 20.3 },
        roomNumber: 6,
        infoHotspots: [],
        sceneHotspots: [
          { pitch: 0, yaw: 180, targetScene: "r01-gerbang", text: "Kembali ke Gerbang" }
        ]
      },
      "rumah-dinas": {
        id: "rumah-dinas",
        title: "Rumah Perwira (Archaeological Park)",
        panorama: "/gambar/rumah-dinas-360.jpg",
        historyDesc: "Kompleks Benteng Willem I memiliki lima strata rumah dinas perwira yang dibangun pada rentang tahun 1838 hingga 1843. Struktur arsitektur bangunan tersebut mencerminkan hierarki militer Hindia Belanda, di mana jumlah pilar membedakan tingkatan jabatan.",
        fiveWOneH: {
          what: "Deretan bekas bangunan rumah tinggal perwira militer Hindia Belanda berpilar monumental yang kini menjadi taman arkeologi.",
          who: "Dihuni oleh para komandan dan perwira militer KNIL sesuai tingkatan pangkat serta keluarganya.",
          when: "Dibangun pada rentang tahun 1838–1843 di tengah masa pembangunan awal kompleks Benteng Fort Willem I.",
          where: "Terletak di halaman dalam sisi selatan/tengah kompleks (Titik #10 pada peta denah).",
          why: "Menyediakan hunian representatif di dalam zona pertahanan sekaligus menegaskan hierarki kepemimpinan militer melalui bentuk pilar.",
          how: "Struktur sisa dinding dan pilar-pilar aslinya kini dilestarikan sebagai area taman terbuka bersejarah (Archaeological Park)."
        },
        shortDesc: "Area kediaman hierarkis untuk perwira militer Hindia Belanda.",
        imgBefore: "/gambar/rumah-dinas-dulu.jpg",
        imgAfter: "/gambar/rumah-dinas-kini.jpg",
        mapCoords: { x: 61.0, y: 35.6 },
        roomNumber: 10,
        infoHotspots: [],
        sceneHotspots: [
          { pitch: 0, yaw: 180, targetScene: "r01-gerbang", text: "Kembali ke Gerbang" }
        ]
      },
      "ruang-literasi": {
        id: "ruang-literasi",
        title: "Ruang Literasi & Diorama",
        panorama: "/gambar/ruang-literasi-360.jpg",
        historyDesc: "Ruang Literasi menyajikan informasi kesejarahan melalui poster arsip, peta sejarah, dan berbagai foto dari masa lalu. Disediakan juga miniatur maket tiga dimensi dari keseluruhan bangunan kompleks benteng.",
        fiveWOneH: {
          what: "Paviliun edukasi sejarah berisi maket miniatur 3D kompleks benteng dan koleksi panel poster sejarah.",
          who: "Disediakan pengelola cagar budaya bagi pengunjung umum, pelajar, dan peneliti sejarah.",
          when: "Dibuka sebagai fasilitas edukasi modern sejak penataan kawasan wisata Benteng Fort Willem I.",
          where: "Berada di area barat kompleks berdekatan dengan Sayap Kaponieri (Titik #15 pada denah).",
          why: "Memudahkan wisatawan memahami struktur fisik benteng seluas ±2,7 ha sebelum menjelajah langsung ke tiap lorong bangunan.",
          how: "Memadukan maket miniatur berskala di meja kaca dengan panel kronologi bergambar di tiang dan dinding paviliun."
        },
        narration: {
          title: "Narasi Ruang Literasi & Maket",
          subtitle: "Pusat Arsip Visual & Diorama Kompleks Benteng",
          paragraphs: [
            "Ruang Literasi menyajikan informasi kesejarahan Benteng Fort Willem I melalui poster arsip, peta sejarah, dan miniatur maket tiga dimensi kompleks benteng."
          ]
        },
        shortDesc: "Pusat informasi sejarah dengan miniatur dan poster masa lalu.",
        imgBefore: "/gambar/literasi-dulu.jpg",
        imgAfter: "/gambar/literasi-kini.jpg",
        mapCoords: { x: 19.6, y: 36.2 },
        roomNumber: 15,
        infoHotspots: [],
        sceneHotspots: [
          { pitch: 0, yaw: 180, targetScene: "r01-gerbang", text: "Kembali ke Gerbang" }
        ]
      },
      "paardenstal": {
        id: "paardenstal",
        title: "Paardenstal (Kandang Kuda)",
        panorama: "/gambar/paardenstal-360.jpg",
        historyDesc: "Bangunan paardenstal berarti kandang kuda dan dalam penggunaannya juga dikenal sebagai tempat atau garasi kereta kuda. Terdapat dua paardenstal dengan lengkungan besar dan enam lengkungan kecil di sisi timur, dibangun pada tahap kedua (1844–1848).",
        fiveWOneH: {
          what: "Bangunan istal kandang kuda kavaleri serta garasi kereta kuda logistik militer Hindia Belanda.",
          who: "Digunakan pasukan kavaleri, artileri, dan unit pengangkut logistik garnisun Fort Willem I.",
          when: "Dibangun pada pembangunan tahap kedua benteng sepanjang tahun 1844–1848.",
          where: "Terletak di sisi utara luar tembok inti benteng (Titik #5 pada maket denah kompleks).",
          why: "Pada abad ke-19, kuda dan kereta meriam merupakan tulang punggung mobilitas pasukan dan logistik antarkota pedalaman Jawa.",
          how: "Dibangun kokoh dengan pelengkung bata besar dan enam lengkungan kecil bersirkulasi udara baik."
        },
        shortDesc: "Kandang dan garasi kereta kuda bergaya arsitektur sentrifugal.",
        imgBefore: "/gambar/paardenstal-dulu.jpg",
        imgAfter: "/gambar/paardenstal-kini.jpg",
        mapCoords: { x: 28.2, y: 22.1 },
        roomNumber: 5,
        infoHotspots: [],
        sceneHotspots: [
          { pitch: 0, yaw: 180, targetScene: "r01-gerbang", text: "Kembali ke Gerbang" }
        ]
      }
    }
  },
  {
    id: "candi-borobudur",
    title: "Candi Borobudur",
    category: "Candi",
    location: "Magelang, Jawa Tengah",
    thumbnail: "/gambar/candi-borobudur.jpg",
    isAvailable: false,
    gallery: [
      { src: "https://images.unsplash.com/photo-1596401057658-3e54589d972c?q=80&w=1200", thumb: "https://images.unsplash.com/photo-1596401057658-3e54589d972c?q=80&w=300", alt: "Candi Borobudur Pagi Hari" },
      { src: "https://images.unsplash.com/photo-1572111504021-40d998064a32?q=80&w=1200", thumb: "https://images.unsplash.com/photo-1572111504021-40d998064a32?q=80&w=300", alt: "Stupa Borobudur" }
    ],
    rooms: {}
  },
  {
    id: "keraton-kasunanan",
    title: "Keraton Kasunanan",
    category: "Keraton",
    location: "Surakarta, Jawa Tengah",
    thumbnail: "/gambar/keraton-kasunanan.jpg",
    isAvailable: false,
    rooms: {}
  },
  {
    id: "lawang-sewu",
    title: "Lawang Sewu",
    category: "Gedung",
    location: "Semarang, Jawa Tengah",
    thumbnail: "/gambar/lawang-sewu.jpg",
    isAvailable: false,
    rooms: {}
  },
  {
    id: "sam-poo-kong",
    title: "Kelenteng Sam Poo Kong",
    category: "Kelenteng",
    location: "Semarang, Jawa Tengah",
    thumbnail: "/gambar/sam-poo-kong.jpg",
    isAvailable: false,
    rooms: {}
  },
  {
    id: "vihara-watugong",
    title: "Vihara Buddhagaya Watugong",
    category: "Vihara",
    location: "Semarang, Jawa Tengah",
    thumbnail: "/gambar/vihara-watugong.jpg",
    isAvailable: false,
    rooms: {}
  },
  {
    id: "gedung-marba",
    title: "Gedung Marba",
    category: "Gedung",
    location: "Kota Lama Semarang",
    thumbnail: "/gambar/gedung-marba.jpg",
    isAvailable: false,
    rooms: {}
  }
];

export async function getHeritageSites(): Promise<HeritageSite[]> {
  return heritageSites;
}

export async function getSiteById(id: string): Promise<HeritageSite | null> {
  const site = heritageSites.find(s => s.id === id);
  return site || null;
}

export const tourData = heritageSites[0].rooms;
