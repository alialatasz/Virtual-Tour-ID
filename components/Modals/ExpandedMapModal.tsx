"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Compass,
  Video,
  Check,
  AlertCircle,
  ArrowRight,
  Layers,
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Box,
} from "lucide-react";
import {
  fortLocations,
  FortLocation,
  tourCheckpoints,
  TourCheckpoint,
} from "@/lib/tourData";

const Fort3DMap = dynamic(() => import("@/components/Map3D/Fort3DMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center rounded-xl border-2 border-[#5E4E40] bg-[#F4ECD8] text-[#2C241E] font-serif text-sm">
      Memuat Denah 3D Kartografi Benteng Fort Willem I...
    </div>
  ),
});

interface ExpandedMapModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSceneId: string;
  onSelectScene: (sceneId: string) => void;
}

interface RouteSegment {
  steps: number[];
  color: string;
  dashed?: boolean;
}

// Palet Kartografi Heritage (Sandstone Brass untuk rute utama, Steel Slate untuk percabangan sekunder)
const ROUTE_PATHS: RouteSegment[] = [
  { steps: [1, 2, 3, 4, 5, 6, 7], color: "#C5A267", dashed: true },
  { steps: [7, 8, 9], color: "#C5A267", dashed: true },
  { steps: [8, 10], color: "#C5A267", dashed: true },
  { steps: [7, 11, 12, 13, 14, 15, 16], color: "#C5A267", dashed: true },
  { steps: [15, 17, 18, 19], color: "#C5A267", dashed: true },
  {
    steps: [18, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38],
    color: "#C5A267",
    dashed: true,
  },
  { steps: [32, 39, 40, 41, 42], color: "#8BA3B2", dashed: true },
  { steps: [36, 43, 44], color: "#8BA3B2", dashed: true },
  { steps: [36, 45, 46], color: "#8BA3B2", dashed: true },
  // Garis lurus dari Sayap Benteng (38) langsung ke Ruangan Kaponier (#16)
  { steps: [38, 47, 48, 49], color: "#DEC08A", dashed: true },
];

export default function ExpandedMapModal({
  isOpen,
  onClose,
  currentSceneId,
  onSelectScene,
}: ExpandedMapModalProps) {
  const [mapMode, setMapMode] = useState<"3d" | "vector" | "photo">("3d");
  const [selectedRoom, setSelectedRoom] = useState<FortLocation | null>(null);
  const [hoveredCp, setHoveredCp] = useState<TourCheckpoint | null>(null);

  // Zoom & pan state untuk Foto Maket
  const [photoZoom, setPhotoZoom] = useState<number>(1);
  const [photoPan, setPhotoPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDraggingPhoto, setIsDraggingPhoto] = useState<boolean>(false);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number; moved: boolean } | null>(null);

  const checkpointsScrollRef = useRef<HTMLDivElement>(null);
  const activeCpBtnRef = useRef<HTMLButtonElement>(null);
  const photoViewportRef = useRef<HTMLDivElement>(null);

  const currentCheckpoint = useMemo<TourCheckpoint>(() => {
    const found = tourCheckpoints.find(
      (cp) => cp.id === currentSceneId || (currentSceneId === "lapangan-utama" && cp.id === "r01-gerbang")
    );
    return found || tourCheckpoints[0];
  }, [currentSceneId]);

  const stepLookup = useMemo(() => {
    const map = new Map<number, TourCheckpoint>();
    tourCheckpoints.forEach((cp) => map.set(cp.step, cp));
    return map;
  }, []);

  const buildSvgPath = (steps: number[], mode: "vx" | "photo") =>
    steps
      .map((s, idx) => {
        const cp = stepLookup.get(s);
        if (!cp) return "";
        const x = mode === "vx" ? cp.vx : cp.photoX;
        const y = mode === "vx" ? cp.vy : cp.photoY;
        return `${idx === 0 ? "M" : "L"} ${x} ${y}`;
      })
      .filter(Boolean)
      .join(" ");

  useEffect(() => {
    if (isOpen && activeCpBtnRef.current) {
      setTimeout(() => {
        activeCpBtnRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center",
        });
      }, 100);
    }
  }, [isOpen, currentSceneId]);

  const handleCheckpointsWheel = (e: React.WheelEvent) => {
    if (checkpointsScrollRef.current) {
      checkpointsScrollRef.current.scrollLeft += e.deltaY;
    }
  };

  const scrollCheckpoints = (direction: "left" | "right") => {
    if (checkpointsScrollRef.current) {
      checkpointsScrollRef.current.scrollBy({
        left: direction === "left" ? -240 : 240,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const matchRoom = fortLocations.find((r) => r.sceneId === currentSceneId);
    setSelectedRoom(matchRoom || null);
  }, [currentSceneId]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const applyZoom = (nextZoom: number) => {
    const clamped = Math.min(4.5, Math.max(1, Number(nextZoom.toFixed(2))));
    setPhotoZoom(clamped);
    if (clamped === 1) {
      setPhotoPan({ x: 0, y: 0 });
    }
  };

  useEffect(() => {
    const el = photoViewportRef.current;
    if (!isOpen || mapMode !== "photo" || !el) return;
    const onNativeWheel = (e: WheelEvent) => {
      e.preventDefault();
      setPhotoZoom((prev) => {
        const next = Math.min(4.5, Math.max(1, Number((prev + (e.deltaY < 0 ? 0.45 : -0.45)).toFixed(2))));
        if (next === 1) setPhotoPan({ x: 0, y: 0 });
        return next;
      });
    };
    el.addEventListener("wheel", onNativeWheel, { passive: false });
    return () => el.removeEventListener("wheel", onNativeWheel);
  }, [isOpen, mapMode]);

  const handlePhotoPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (photoZoom <= 1) return;
    if ((e.target as HTMLElement).closest("button")) return;
    setIsDraggingPhoto(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: photoPan.x,
      panY: photoPan.y,
      moved: false,
    };
  };

  const handlePhotoPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingPhoto || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      dragStartRef.current.moved = true;
    }
    const maxOffset = (photoZoom - 1) * 260;
    setPhotoPan({
      x: Math.max(-maxOffset, Math.min(maxOffset, dragStartRef.current.panX + dx)),
      y: Math.max(-maxOffset * 1.4, Math.min(maxOffset * 1.4, dragStartRef.current.panY + dy)),
    });
  };

  const handlePhotoPointerUp = () => {
    setIsDraggingPhoto(false);
    dragStartRef.current = null;
  };

  const handleJumpToVideo = (sceneId: string) => {
    onSelectScene(sceneId);
    onClose();
  };

  if (!isOpen) return null;

  const photoPinScale = 1 / Math.pow(photoZoom, 0.85);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[150] flex items-center justify-center p-2 sm:p-4 md:p-5 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/88 backdrop-blur-xl"
        />

        {/* Modal Container (Viewport-Safe, Zero Clipping) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="relative w-full max-w-6xl h-[93vh] max-h-[840px] bg-[#061812] border border-[#F5EBD6]/20 rounded-2xl sm:rounded-3xl shadow-[0_25px_70px_rgba(0,0,0,0.92)] flex flex-col overflow-hidden z-10"
        >
          {/* Header Bar */}
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-between px-3 sm:px-5 py-2.5 border-b border-[#0D4735]/70 bg-[#05140F] flex-shrink-0 gap-2">
            <div className="flex items-center gap-2.5 min-w-0 flex-1 order-1">
              <div className="w-8 h-8 rounded-lg bg-[#7B1E26]/35 border border-[#9E2A35]/60 flex items-center justify-center text-[#FAF3E3] flex-shrink-0">
                <Compass size={17} />
              </div>
              <div className="min-w-0">
                <h3 className="font-serif text-xs sm:text-base font-semibold text-[#FAF3E3] truncate">
                  Peta Denah Benteng Fort Willem I
                </h3>
                <div className="flex items-center gap-1.5 text-[10px] text-[#EADBC0] truncate">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9E2A35] flex-shrink-0" />
                  <span className="font-medium truncate">
                    Posisi Anda: Titik {currentCheckpoint.step} dari {tourCheckpoints.length} ({currentCheckpoint.name})
                  </span>
                </div>
              </div>
            </div>

            <div className="w-full sm:w-auto order-3 sm:order-2 flex items-center justify-center bg-[#08221A] p-0.5 sm:p-1 rounded-xl border border-[#0D4735] flex-shrink-0">
              <button
                onClick={() => setMapMode("3d")}
                className={`flex-1 sm:flex-initial justify-center px-2.5 sm:px-3 py-1 rounded-lg text-[10px] sm:text-[11px] font-semibold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                  mapMode === "3d"
                    ? "bg-[#7B1E26] text-[#FAF3E3] shadow-sm"
                    : "text-[#EADBC0]/75 hover:text-[#FAF3E3]"
                }`}
                title="Denah 3D Kartografi Dollhouse Interaktif"
              >
                <Box size={12} />
                <span>Peta 3D</span>
              </button>
              <button
                onClick={() => setMapMode("vector")}
                className={`flex-1 sm:flex-initial justify-center px-2.5 sm:px-3 py-1 rounded-lg text-[10px] sm:text-[11px] font-semibold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                  mapMode === "vector"
                    ? "bg-[#7B1E26] text-[#FAF3E3] shadow-sm"
                    : "text-[#EADBC0]/75 hover:text-[#FAF3E3]"
                }`}
                title="Peta Vektor Arsitektur Lengkap"
              >
                <Layers size={12} />
                <span>Peta Vektor</span>
              </button>
              <button
                onClick={() => setMapMode("photo")}
                className={`flex-1 sm:flex-initial justify-center px-2.5 sm:px-3 py-1 rounded-lg text-[10px] sm:text-[11px] font-semibold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                  mapMode === "photo"
                    ? "bg-[#7B1E26] text-[#FAF3E3] shadow-sm"
                    : "text-[#EADBC0]/75 hover:text-[#FAF3E3]"
                }`}
                title="Foto Maket Asli Benteng (Dapat Di-Zoom)"
              >
                <ImageIcon size={12} />
                <span>Foto Maket</span>
              </button>
            </div>

            <button
              onClick={onClose}
              className="order-2 sm:order-3 w-8 h-8 rounded-lg bg-[#08221A] border border-[#0D4735] text-[#EADBC0] hover:text-[#FAF3E3] hover:bg-[#7B1E26] hover:border-[#F5EBD6]/40 flex items-center justify-center transition-colors flex-shrink-0 cursor-pointer"
              title="Tutup Peta (ESC)"
            >
              <X size={16} />
            </button>
          </div>

          {/* Bilah 49 Titik Jelajah (Khusus Mode 2D/Maket; di Mode 3D tersedia Panel Legenda Samping) */}
          {mapMode !== "3d" && (
          <div className="relative bg-[#151310] border-b border-[#27221C] flex items-center px-2 sm:px-4 py-1.5 flex-shrink-0">
            <button
              type="button"
              onClick={() => scrollCheckpoints("left")}
              className="hidden sm:flex w-7 h-7 rounded-lg bg-[#1E1A16] hover:bg-[#A93226] hover:text-white border border-[#322B24] items-center justify-center text-[#9E9487] transition-colors flex-shrink-0 mr-1.5 cursor-pointer"
              title="Geser titik jelajah ke kiri"
            >
              <ChevronLeft size={14} />
            </button>

            <div
              ref={checkpointsScrollRef}
              onWheel={handleCheckpointsWheel}
              className="flex items-center gap-1.5 overflow-x-auto py-1 px-1 flex-1 select-none scrollbar-thin scrollbar-thumb-[#322B24] scrollbar-track-transparent hover:scrollbar-thumb-[#C5A267]/50"
              style={{ scrollBehavior: "smooth" }}
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#C5A267] whitespace-nowrap mr-1 flex items-center gap-1 flex-shrink-0">
                {tourCheckpoints.length} Titik Jelajah:
              </span>
              {tourCheckpoints.map((cp) => {
                const isCurrent = currentCheckpoint.id === cp.id;
                return (
                  <button
                    key={cp.id}
                    ref={isCurrent ? activeCpBtnRef : null}
                    onClick={() => handleJumpToVideo(cp.id)}
                    onMouseEnter={() => setHoveredCp(cp)}
                    onMouseLeave={() => setHoveredCp(null)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 flex-shrink-0 cursor-pointer ${
                      isCurrent
                        ? "bg-[#A93226] text-[#FAF6EE] ring-1 ring-[#F4EFE6]/60 font-bold"
                        : "bg-[#1D1916] border border-[#2F2821] text-[#B7AEA2] hover:text-[#F4EFE6] hover:border-[#C5A267] hover:bg-[#25201B]"
                    }`}
                    title={`Klik untuk langsung pindah ke ${cp.fullTitle}`}
                  >
                    {isCurrent ? (
                      <Check size={11} className="stroke-[3]" />
                    ) : (
                      <span className="opacity-60">{cp.step}.</span>
                    )}
                    <span>{cp.name}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => scrollCheckpoints("right")}
              className="hidden sm:flex w-7 h-7 rounded-lg bg-[#1E1A16] hover:bg-[#A93226] hover:text-white border border-[#322B24] items-center justify-center text-[#9E9487] transition-colors flex-shrink-0 ml-1.5 cursor-pointer"
              title="Geser titik jelajah ke kanan"
            >
              <ChevronRight size={14} />
            </button>
          </div>
          )}

          {/* Area Konten Peta (Proporsional Utuh — Tidak Pernah Terpotong) */}
          <div className="flex-1 min-h-0 p-2 sm:p-3 flex items-center justify-center bg-[#0F0E0C] relative overflow-hidden">
            {mapMode === "3d" ? (
              <Fort3DMap
                currentSceneId={currentSceneId}
                onSelectScene={handleJumpToVideo}
              />
            ) : mapMode === "vector" ? (
              /* ============================================================== */
              /* PETA VEKTOR HERITAGE BENTENG FORT WILLEM I (VIEWBOX 1100x720)   */
              /* ============================================================== */
              <svg
                className="max-w-full max-h-full w-auto h-auto block rounded-xl border border-[#2F2821] shadow-2xl bg-[#161412] select-none"
                viewBox="0 0 1100 720"
                preserveAspectRatio="xMidYMid meet"
                style={{ aspectRatio: "1100 / 720" }}
              >
                <defs>
                  <pattern id="archGridWarm" width="44" height="44" patternUnits="userSpaceOnUse">
                    <path d="M 44 0 L 0 0 0 44" fill="none" stroke="rgba(229,215,192,0.035)" strokeWidth="1" />
                  </pattern>
                </defs>

                {/* Latar Belakang Arsitektur Slate Hangat */}
                <rect width="1100" height="720" fill="#161412" />
                <rect width="1100" height="720" fill="url(#archGridWarm)" />

                {/* ========================================================== */}
                {/* ZONA LANSEKAP & TAMAN                                      */}
                {/* ========================================================== */}
                <polygon
                  points="26,690 26,410 300,375 270,690"
                  fill="#1A1815"
                  stroke="#2B2620"
                  strokeWidth="1.5"
                />
                <polygon
                  points="335,175 495,175 495,38 335,38"
                  fill="#1A1815"
                  stroke="#2C2721"
                  strokeWidth="1.5"
                />
                <text x="415" y="28" fill="#8C8173" fontSize="9.5" fontWeight="bold" textAnchor="middle" letterSpacing="1.2">
                  TAMAN MEMORIAL &amp; PEMAKAMAN
                </text>
                <circle cx="352" cy="88" r="10" fill="#211D18" stroke="#363028" strokeWidth="1" />
                <circle cx="478" cy="88" r="10" fill="#211D18" stroke="#363028" strokeWidth="1" />

                {/* ========================================================== */}
                {/* KORIDOR JALAN & JALUR PEDESTRIAN                          */}
                {/* ========================================================== */}
                <g fill="none" stroke="#221E1A" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round">
                  {ROUTE_PATHS.map((seg, i) => (
                    <path key={`bg-${i}`} d={buildSvgPath(seg.steps, "vx")} />
                  ))}
                </g>
                <g fill="none" stroke="#2C2722" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round">
                  {ROUTE_PATHS.map((seg, i) => (
                    <path key={`road-${i}`} d={buildSvgPath(seg.steps, "vx")} />
                  ))}
                </g>

                {/* ========================================================== */}
                {/* STRUKTUR DINDING BENTENG FORT WILLEM I                     */}
                {/* ========================================================== */}
                <polygon
                  points="565,535 568,162 648,134 980,134 1030,370 1012,658 622,658"
                  fill="#1C1815"
                  stroke="#42362C"
                  strokeWidth="5.5"
                />
                <polygon
                  points="572,530 575,168 650,140 974,140 1022,370 1005,651 628,651"
                  fill="#141210"
                  stroke="#5A4A3C"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />

                {/* Lapangan Kompleks Inti */}
                <rect
                  x="650"
                  y="228"
                  width="258"
                  height="290"
                  rx="8"
                  fill="#191613"
                  stroke="#322B24"
                  strokeWidth="1.5"
                />
                <text x="775" y="212" fill="#766B5D" fontSize="9.5" fontWeight="bold" textAnchor="middle" letterSpacing="2">
                  KOMPLEKS INTI BENTENG
                </text>

                {/* ========================================================== */}
                {/* ZONA BANGUNAN INTERAKTIF (RAPI, TANPA TEKS TUMPAH)         */}
                {/* ========================================================== */}

                {/* #16: RUANGAN KAPONIER — MAKUTOROMO (DIBAWAH LEGENDA KIRI ATAS) */}
                <g className="cursor-pointer" onClick={() => handleJumpToVideo("r43-isi-kaponier")}>
                  <rect
                    x="50"
                    y="114"
                    width="178"
                    height="70"
                    rx="7"
                    fill="#231E19"
                    stroke="#C5A267"
                    strokeWidth="1.8"
                  />
                  <rect
                    x="57"
                    y="121"
                    width="164"
                    height="56"
                    rx="4"
                    fill="#191612"
                    stroke="#8E7247"
                    strokeWidth="0.9"
                    strokeDasharray="3 2"
                  />
                  <text x="139" y="134" fill="#E6CFA3" fontSize="9" fontWeight="bold" textAnchor="middle">
                    RUANGAN KAPONIER (#16)
                  </text>
                  <text x="139" y="172" fill="#B59B70" fontSize="7.2" textAnchor="middle">
                    MAKUTOROMO • PENJURU UTARA
                  </text>
                </g>

                {/* #1: GERBANG LUAR */}
                <g className="cursor-pointer" onClick={() => handleJumpToVideo("r01-gerbang")}>
                  <rect x="42" y="614" width="52" height="44" rx="5" fill="#231E19" stroke="#9B7E52" strokeWidth="1.8" />
                  <text x="68" y="672" fill="#DFC79C" fontSize="8" fontWeight="bold" textAnchor="middle">
                    GERBANG (#1)
                  </text>
                </g>

                {/* #2: CHECKER GATE */}
                <g className="cursor-pointer" onClick={() => handleJumpToVideo("r02-checker-gate")}>
                  <rect x="256" y="412" width="58" height="48" rx="5" fill="#231E19" stroke="#9B7E52" strokeWidth="1.8" />
                  <text x="285" y="403" fill="#DFC79C" fontSize="7.8" fontWeight="bold" textAnchor="middle">
                    CHECKER GATE (#2)
                  </text>
                </g>

                {/* #3: PEREMPATAN PERTAMA */}
                <g className="cursor-pointer" onClick={() => handleJumpToVideo("r03-perempatan-pertama")}>
                  <circle cx="430" cy="415" r="22" fill="#231E19" stroke="#9B7E52" strokeWidth="1.8" />
                  <text x="430" y="449" fill="#DFC79C" fontSize="7.8" fontWeight="bold" textAnchor="middle">
                    PEREMPATAN (#3)
                  </text>
                </g>

                {/* #4: MAKAM & MONUMEN JOGONIANFU */}
                <g className="cursor-pointer" onClick={() => handleJumpToVideo("r08-pemakaman")}>
                  <rect x="368" y="42" width="94" height="68" rx="6" fill="#231E19" stroke="#9B7E52" strokeWidth="1.8" />
                  <polygon points="415,47 386,61 444,61" fill="#322A22" />
                  <text x="415" y="74" fill="#E6CFA3" fontSize="7.8" fontWeight="bold" textAnchor="middle">
                    MAKAM ULAMA (#4)
                  </text>
                </g>

                {/* #5: PAARDENSTAL / PLATTER CAFE */}
                <g className="cursor-pointer" onClick={() => handleJumpToVideo("r10-platter-cafe")}>
                  <rect x="632" y="54" width="160" height="56" rx="5" fill="#231E19" stroke="#9B7E52" strokeWidth="1.8" />
                  <text x="712" y="70" fill="#E6CFA3" fontSize="8" fontWeight="bold" textAnchor="middle">
                    PAARDENSTAL — PLATTER CAFE (#5)
                  </text>
                </g>

                {/* #6: BASTION TIMUR LAUT */}
                <g className="cursor-pointer" onClick={() => handleJumpToVideo("r13-bastion-timur-laut")}>
                  <polygon points="955,134 1002,100 1038,154 985,180" fill="#231E19" stroke="#C5A267" strokeWidth="2" />
                  <text x="965" y="96" fill="#E6CFA3" fontSize="8" fontWeight="bold" textAnchor="middle">
                    BASTION TL (#6)
                  </text>
                </g>

                {/* #7: BLOK TIMUR PENJARA (UPCOMING) */}
                <g
                  className="cursor-pointer"
                  onClick={() => setSelectedRoom(fortLocations.find((l) => l.number === 7) || null)}
                >
                  <rect x="932" y="218" width="48" height="56" rx="4" fill="#1C1916" stroke="#574E44" strokeWidth="1.3" strokeDasharray="3 2" />
                  <text x="956" y="244" fill="#9E9385" fontSize="7.5" fontWeight="bold" textAnchor="middle">
                    BLOK #7
                  </text>
                  <text x="956" y="256" fill="#776E62" fontSize="6.5" textAnchor="middle">
                    (Upcoming)
                  </text>
                </g>

                {/* #8: MAIN GATE & SINEMA */}
                <g className="cursor-pointer" onClick={() => handleJumpToVideo("r18-main-gate-sinema")}>
                  <rect x="998" y="340" width="42" height="58" rx="5" fill="#231E19" stroke="#C5A267" strokeWidth="1.8" />
                  <text x="1046" y="366" fill="#E6CFA3" fontSize="7.8" fontWeight="bold" textAnchor="start">
                    MAIN GATE
                  </text>
                  <text x="1046" y="378" fill="#B59B70" fontSize="7.5" fontWeight="bold" textAnchor="start">
                    (#8)
                  </text>
                </g>

                {/* #9: AVIARY (BEKAS PENJARA) */}
                <g className="cursor-pointer" onClick={() => handleJumpToVideo("r21-isi-aviary")}>
                  <polygon
                    points="962,480 1026,480 1026,662 808,662 808,582 962,582"
                    fill="#231E19"
                    stroke="#9B7E52"
                    strokeWidth="1.8"
                  />
                  <text x="892" y="601" fill="#E6CFA3" fontSize="8" fontWeight="bold" textAnchor="middle">
                    AVIARY — BEKAS PENJARA (#9)
                  </text>
                </g>

                {/* #10: RUMAH PERWIRA / ARCHAEOLOGICAL PARK */}
                <g className="cursor-pointer" onClick={() => handleJumpToVideo("r35-isi-rumah-perwira")}>
                  <rect x="762" y="398" width="136" height="106" rx="6" fill="#231E19" stroke="#9B7E52" strokeWidth="1.8" />
                  <text x="830" y="414" fill="#E6CFA3" fontSize="8" fontWeight="bold" textAnchor="middle">
                    RUMAH PERWIRA (#10)
                  </text>
                  <text x="830" y="426" fill="#B59B70" fontSize="6.8" textAnchor="middle">
                    ARCHAEOLOGICAL PARK
                  </text>
                  <line x1="774" y1="432" x2="886" y2="432" stroke="#3B3228" strokeWidth="1" />
                </g>

                {/* #11: LORONG BARAK TAMTAMA */}
                <g className="cursor-pointer" onClick={() => handleJumpToVideo("r27-isi-barak")}>
                  <rect x="646" y="260" width="218" height="56" rx="5" fill="#231E19" stroke="#9B7E52" strokeWidth="1.8" />
                  <text x="802" y="249" fill="#E6CFA3" fontSize="8" fontWeight="bold" textAnchor="middle">
                    LORONG BARAK TAMTAMA (#11)
                  </text>
                </g>

                {/* #12: HALL DEKAT JEMBATAN PENGHUBUNG */}
                <g className="cursor-pointer" onClick={() => handleJumpToVideo("r29-isi-barak-hall-jembatan")}>
                  <rect x="702" y="265" width="46" height="48" rx="4" fill="#2B221A" stroke="#C5A267" strokeWidth="1.8" />
                  <line x1="725" y1="265" x2="725" y2="313" stroke="#B8392B" strokeWidth="2" strokeDasharray="3 2" />
                  <text x="698" y="249" fill="#DFC79C" fontSize="7.5" fontWeight="bold" textAnchor="end">
                    HALL JEMBATAN (#12)
                  </text>
                </g>

                {/* LANTAI 2 BARAK */}
                <g className="cursor-pointer" onClick={() => handleJumpToVideo("r41-isi-lantai2-barak")}>
                  <rect x="658" y="384" width="92" height="78" rx="5" fill="#1E1C1A" stroke="#8BA3B2" strokeWidth="1.6" strokeDasharray="3 2" />
                  <text x="742" y="452" fill="#AEC1CE" fontSize="7.4" fontWeight="bold" textAnchor="end">
                    LT. 2 BARAK
                  </text>
                </g>

                {/* #13: MUSHOLA (BEKAS DAPUR) */}
                <g className="cursor-pointer" onClick={() => handleJumpToVideo("r31-mushola-bekas-dapur")}>
                  <rect x="600" y="460" width="72" height="50" rx="5" fill="#231E19" stroke="#9B7E52" strokeWidth="1.8" />
                  <text x="678" y="505" fill="#E6CFA3" fontSize="7.5" fontWeight="bold" textAnchor="start">
                    MUSHOLA / DAPUR (#13)
                  </text>
                </g>

                {/* #14: BASTION BARAT LAUT */}
                <g className="cursor-pointer" onClick={() => handleJumpToVideo("r39-bastion-barat-laut")}>
                  <polygon points="540,528 500,565 540,602 578,565" fill="#231E19" stroke="#C5A267" strokeWidth="2" />
                  <text x="540" y="618" fill="#E6CFA3" fontSize="8" fontWeight="bold" textAnchor="middle">
                    BASTION BARAT LAUT (#14)
                  </text>
                </g>

                {/* #15: RUANG LITERASI & MAKET 3D */}
                <g className="cursor-pointer" onClick={() => handleJumpToVideo("r04-miniatur-denah")}>
                  <rect x="496" y="220" width="88" height="66" rx="6" fill="#231E19" stroke="#9B7E52" strokeWidth="1.8" />
                  <text x="540" y="210" fill="#E6CFA3" fontSize="8" fontWeight="bold" textAnchor="middle">
                    RUANG MAKET (#15)
                  </text>
                </g>

                {/* SAYAP BENTENG (PANGKAL GARIS LURUS KE KAPONIER) */}
                <g className="cursor-pointer" onClick={() => handleJumpToVideo("r33-sayap-benteng")}>
                  <rect x="548" y="336" width="62" height="78" rx="5" fill="#231E19" stroke="#C5A267" strokeWidth="1.8" />
                  <text x="544" y="428" fill="#E6CFA3" fontSize="8" fontWeight="bold" textAnchor="end">
                    SAYAP BENTENG
                  </text>
                </g>

                {/* ========================================================== */}
                {/* GARIS RUTE PERJALANAN 1 S.D. 49                            */}
                {/* ========================================================== */}
                {ROUTE_PATHS.map((seg, i) => (
                  <path
                    key={`line-${i}`}
                    d={buildSvgPath(seg.steps, "vx")}
                    fill="none"
                    stroke={seg.color}
                    strokeWidth="2.4"
                    strokeDasharray={seg.dashed ? "5 4" : undefined}
                    opacity="0.92"
                  />
                ))}

                {/* Penanda Arah Rute Bersih */}
                <g pointerEvents="none">
                  <rect x="200" y="198" width="130" height="16" rx="3" fill="#1D1915" stroke="#8E7247" strokeWidth="1" />
                  <text x="265" y="209" fill="#E6CFA3" fontSize="7.2" fontWeight="bold" textAnchor="middle">
                    ← LURUS KE KAPONIER
                  </text>

                  <rect x="320" y="318" width="76" height="15" rx="3" fill="#1D1915" stroke="#8E7247" strokeWidth="1" />
                  <text x="358" y="328.5" fill="#E6CFA3" fontSize="7.2" fontWeight="bold" textAnchor="middle">
                    ← KE MAKAM
                  </text>
                </g>

                {/* ========================================================== */}
                {/* PIN CHECKPOINT 1 S.D. 49                                   */}
                {/* ========================================================== */}
                {tourCheckpoints.map((cp) => {
                  const isCurrent = currentCheckpoint.id === cp.id;
                  const isHovered = hoveredCp?.id === cp.id;

                  return (
                    <g
                      key={cp.id}
                      className="cursor-pointer"
                      onClick={() => handleJumpToVideo(cp.id)}
                      onMouseEnter={() => setHoveredCp(cp)}
                      onMouseLeave={() => setHoveredCp(null)}
                    >
                      {isCurrent && (
                        <circle
                          cx={cp.vx}
                          cy={cp.vy}
                          r="15"
                          fill="#B8392B"
                          fillOpacity="0.22"
                          stroke="#B8392B"
                          strokeWidth="1.2"
                        />
                      )}

                      <circle
                        cx={cp.vx}
                        cy={cp.vy}
                        r={isCurrent ? "11.5" : isHovered ? "10.5" : "8.5"}
                        fill={isCurrent ? "#B8392B" : isHovered ? "#C5A267" : "#322B24"}
                        stroke={isCurrent ? "#FAF6EE" : "#D6B883"}
                        strokeWidth={isCurrent ? "2.4" : "1.5"}
                      />

                      <text
                        x={cp.vx}
                        y={cp.vy + 3}
                        fill={isHovered && !isCurrent ? "#141210" : "#FAF6EE"}
                        fontSize={isCurrent ? "9" : cp.step >= 10 ? "7.4" : "8"}
                        fontWeight="bold"
                        textAnchor="middle"
                        pointerEvents="none"
                      >
                        {cp.step}
                      </text>

                      {isCurrent && (
                        <g pointerEvents="none">
                          <rect
                            x={cp.vx - 34}
                            y={cp.vy - 27}
                            width="68"
                            height="15"
                            rx="4"
                            fill="#161310"
                            stroke="#B8392B"
                            strokeWidth="1.2"
                          />
                          <text
                            x={cp.vx}
                            y={cp.vy - 16.5}
                            fill="#F2C6B8"
                            fontSize="7.4"
                            fontWeight="bold"
                            textAnchor="middle"
                          >
                            POSISI ANDA
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* Kompas Utara */}
                <g transform="translate(1055, 44)">
                  <circle cx="0" cy="0" r="18" fill="#1A1714" stroke="#362E26" strokeWidth="1.4" />
                  <line x1="0" y1="12" x2="0" y2="-12" stroke="#5A4F42" strokeWidth="1.3" />
                  <line x1="-12" y1="0" x2="12" y2="0" stroke="#5A4F42" strokeWidth="1.3" />
                  <polygon points="0,-16 -4,-4 4,-4" fill="#B8392B" />
                  <text x="0" y="-20" fill="#E6CFA3" fontSize="9" fontWeight="bold" textAnchor="middle">
                    U
                  </text>
                </g>

                {/* Legenda Peta Vektor */}
                <g transform="translate(24, 18)">
                  <rect x="0" y="0" width="196" height="68" rx="6" fill="#191613" stroke="#332C24" strokeWidth="1.1" fillOpacity="0.96" />
                  <circle cx="15" cy="18" r="5" fill="#B8392B" stroke="#FAF6EE" strokeWidth="1" />
                  <text x="28" y="21" fill="#F4EFE6" fontSize="9" fontWeight="bold">
                    Posisi Saat Ini
                  </text>

                  <circle cx="15" cy="36" r="5" fill="#322B24" stroke="#D6B883" strokeWidth="1.2" />
                  <text x="28" y="39" fill="#C9BEB0" fontSize="9">
                    Titik 360 Aktif (1-{tourCheckpoints.length})
                  </text>

                  <rect x="10" y="48" width="10" height="10" rx="2" fill="#231E19" stroke="#9B7E52" strokeWidth="1" />
                  <text x="28" y="57" fill="#C9BEB0" fontSize="9">
                    Zona Ruangan Benteng
                  </text>
                </g>
              </svg>
            ) : (
              /* ============================================================== */
              /* FOTO PAPAN MAKET ASLI BENTENG WILLEM I — BISA DI-ZOOM & PAN    */
              /* ============================================================== */
              <div className="relative w-full h-full flex items-center justify-center min-h-0">
                {/* Kontrol Zoom Foto Maket */}
                <div className="absolute top-2 right-2 z-50 flex items-center gap-1 bg-[#181512]/95 backdrop-blur-md border border-[#352E26] rounded-xl px-2 py-1.5 shadow-xl">
                  <button
                    type="button"
                    onClick={() => applyZoom(photoZoom - 0.5)}
                    disabled={photoZoom <= 1}
                    className="w-7 h-7 rounded-lg bg-[#231E19] hover:bg-[#A93226] disabled:opacity-35 text-[#F4EFE6] flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed"
                    title="Perkecil Peta"
                    aria-label="Perkecil Peta"
                  >
                    <ZoomOut size={14} />
                  </button>
                  <span className="text-[11px] font-bold text-[#E6CFA3] min-w-[42px] text-center">
                    {photoZoom.toFixed(1)}x
                  </span>
                  <button
                    type="button"
                    onClick={() => applyZoom(photoZoom + 0.5)}
                    disabled={photoZoom >= 4.5}
                    className="w-7 h-7 rounded-lg bg-[#231E19] hover:bg-[#A93226] disabled:opacity-35 text-[#F4EFE6] flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed"
                    title="Perbesar Foto agar Angka Berjarak"
                    aria-label="Perbesar Peta"
                  >
                    <ZoomIn size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => applyZoom(1)}
                    className="w-7 h-7 rounded-lg bg-[#231E19] hover:bg-white/15 text-[#B7AEA2] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                    title="Reset Zoom"
                    aria-label="Reset Zoom"
                  >
                    <RotateCcw size={13} />
                  </button>
                </div>

                <div className="hidden sm:flex absolute bottom-2 left-2 z-40 items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#161310]/88 border border-[#2F2821] text-[10px] text-[#C9BEB0] pointer-events-none">
                  <span>Gunakan tombol + / scroll mouse untuk memperbesar agar angka berjarak • Seret untuk menggeser</span>
                </div>

                {/* Viewport Foto Maket */}
                <div
                  ref={photoViewportRef}
                  onPointerDown={handlePhotoPointerDown}
                  onPointerMove={handlePhotoPointerMove}
                  onPointerUp={handlePhotoPointerUp}
                  onPointerLeave={handlePhotoPointerUp}
                  className={`relative mx-auto rounded-xl overflow-hidden border border-[#2F2821] shadow-2xl bg-[#12100E] select-none touch-none ${
                    photoZoom > 1 ? (isDraggingPhoto ? "cursor-grabbing" : "cursor-grab") : "cursor-default"
                  }`}
                  style={{
                    aspectRatio: "576 / 1024",
                    maxHeight: "100%",
                    maxWidth: "100%",
                    height: "100%",
                    width: "auto",
                  }}
                >
                  <div
                    className="relative w-full h-full origin-center transition-transform duration-150 ease-out"
                    style={{
                      transform: `translate(${photoPan.x}px, ${photoPan.y}px) scale(${photoZoom})`,
                    }}
                  >
                    <img
                      src="/gambar/denah-benteng.jpg"
                      alt="Denah Maket Benteng Fort Willem I"
                      draggable={false}
                      className="w-full h-full object-contain pointer-events-none filter brightness-[0.96] contrast-[1.04]"
                    />

                    {/* Rute Halus 1..49 pada Foto Maket */}
                    <svg
                      className="absolute inset-0 w-full h-full pointer-events-none z-10"
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                    >
                      {ROUTE_PATHS.map((seg, i) => (
                        <path
                          key={`photo-path-${i}`}
                          d={buildSvgPath(seg.steps, "photo")}
                          fill="none"
                          stroke={seg.color}
                          strokeWidth={Math.max(0.32, 0.85 / Math.sqrt(photoZoom))}
                          strokeDasharray={`${1.4 / Math.sqrt(photoZoom)} ${1.0 / Math.sqrt(photoZoom)}`}
                          className="opacity-90"
                        />
                      ))}
                    </svg>

                    {/* 49 Waypoint Angka (Mengecil Relatif Ketika Zoom sehingga Berjarak Rapi) */}
                    {tourCheckpoints.map((cp) => {
                      const isCurrent = currentCheckpoint.id === cp.id;
                      return (
                        <button
                          key={cp.id}
                          type="button"
                          onClick={() => handleJumpToVideo(cp.id)}
                          className={`absolute z-30 flex items-center justify-center rounded-full text-[#FAF6EE] transition-colors cursor-pointer ${
                            isCurrent
                              ? "w-5 h-5 bg-[#B8392B] ring-2 ring-[#FAF6EE] z-40 font-black shadow-lg"
                              : "w-3.5 h-3.5 bg-[#2A241E] hover:bg-[#C5A267] hover:text-[#141210] shadow-sm ring-[0.9px] ring-[#D6B883] font-bold"
                          }`}
                          style={{
                            left: `${cp.photoX}%`,
                            top: `${cp.photoY}%`,
                            transform: `translate(-50%, -50%) scale(${
                              isCurrent ? photoPinScale * 1.15 : photoPinScale
                            })`,
                          }}
                          title={`Titik ${cp.step}: ${cp.name} (Klik untuk langsung pindah)`}
                        >
                          <span className={isCurrent ? "text-[8px]" : cp.step >= 10 ? "text-[6.5px]" : "text-[7px]"}>
                            {cp.step}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer Bar */}
          <div className="px-3 sm:px-5 py-2.5 bg-[#05140F] border-t border-[#0D4735]/70 flex items-center justify-between gap-3 flex-shrink-0">
            {selectedRoom && selectedRoom.status === "upcoming" ? (
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-0.5 min-w-0">
                  <span className="text-[10px] uppercase font-bold text-[#F5EBD6] tracking-wider truncate">
                    Ruangan #{selectedRoom.number}: {selectedRoom.name}
                  </span>
                  <span className="hidden sm:inline-flex text-[9px] px-1.5 py-0.5 rounded bg-[#08221A] text-[#EADBC0] border border-[#0D4735] font-medium items-center gap-1 whitespace-nowrap flex-shrink-0">
                    <AlertCircle size={10} /> Tahap Rekaman Selanjutnya
                  </span>
                </div>
                <p className="text-[11px] text-[#EADBC0]/75 truncate max-w-sm sm:max-w-md">
                  {selectedRoom.description}
                </p>
              </div>
            ) : (
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-0.5 min-w-0">
                  <span className="text-[10px] uppercase font-bold text-[#FAF3E3] tracking-wider truncate">
                    Titik {currentCheckpoint.step} dari {tourCheckpoints.length}: {currentCheckpoint.fullTitle}
                  </span>
                  <span className="hidden sm:inline-flex text-[9px] px-1.5 py-0.5 rounded bg-[#064E3B]/75 text-[#FAF3E3] border border-[#F5EBD6]/25 font-medium items-center gap-1 whitespace-nowrap flex-shrink-0">
                    <Check size={10} /> Video 360 Aktif
                  </span>
                </div>
                <p className="text-[11px] text-[#EADBC0]/75 truncate max-w-sm sm:max-w-md">
                  {currentCheckpoint.desc}
                </p>
              </div>
            )}

            <div className="flex items-center gap-2 flex-shrink-0">
              {selectedRoom && selectedRoom.status === "upcoming" ? (
                <>
                  <button
                    disabled
                    className="py-1.5 px-3 rounded-lg bg-[#08221A] border border-[#0D4735] text-[#EADBC0]/50 text-[11px] font-medium whitespace-nowrap cursor-not-allowed flex items-center gap-1.5"
                    title="Video untuk ruangan ini belum tersedia"
                  >
                    <span>Video Belum Ada</span>
                  </button>
                  <button
                    onClick={() => handleJumpToVideo(currentCheckpoint.id)}
                    className="py-1.5 px-3.5 rounded-lg bg-[#7B1E26] hover:bg-[#65161D] border border-[#F5EBD6]/25 text-[#FAF3E3] text-[11px] font-semibold whitespace-nowrap transition-all shadow-md flex items-center gap-1 cursor-pointer"
                  >
                    <span>Lanjut Tur</span>
                    <ArrowRight size={12} />
                  </button>
                </>
              ) : (
                <button
                  onClick={() => handleJumpToVideo(currentCheckpoint.id)}
                  className="py-1.5 px-3.5 rounded-lg bg-[#7B1E26] hover:bg-[#65161D] border border-[#F5EBD6]/25 text-[#FAF3E3] text-[11px] font-semibold whitespace-nowrap transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
                >
                  <Video size={13} />
                  <span>Jelajahi Titik Ini</span>
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
