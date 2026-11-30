"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { Maximize2 } from "lucide-react";
import { SceneData, tourCheckpoints, TourCheckpoint } from "@/lib/tourData";

interface MinimapRadarProps {
  currentScene: SceneData;
  onOpenFullMap: () => void;
}

const ROUTE_SEGMENTS: number[][] = [
  [1, 2, 3, 4, 5, 6, 7],
  [7, 8, 9],
  [8, 10],
  [7, 11, 12, 13, 14, 15, 16],
  [15, 17, 18, 19],
  [18, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38],
  [32, 39, 40, 41, 42],
  [36, 43, 44],
  [36, 45, 46],
  [38, 47, 48, 49],
];

export default function MinimapRadar({ currentScene, onOpenFullMap }: MinimapRadarProps) {
  const activeCheckpoint = useMemo<TourCheckpoint>(() => {
    const found = tourCheckpoints.find(
      (s) => s.id === currentScene.id || (currentScene.id === "lapangan-utama" && s.id === "r01-gerbang")
    );
    return found || tourCheckpoints[0];
  }, [currentScene.id]);

  const activeIndex = tourCheckpoints.findIndex((s) => s.id === activeCheckpoint.id);

  // Petakan koordinat peta 0..100% ke dalam lingkaran radar (padding aman 8..92)
  const toRadarCoord = (cp: TourCheckpoint) => ({
    x: 8 + cp.x * 0.84,
    y: 8 + cp.y * 0.84,
  });

  const stepMap = useMemo(() => {
    const m = new Map<number, TourCheckpoint>();
    tourCheckpoints.forEach((cp) => m.set(cp.step, cp));
    return m;
  }, []);

  const buildPath = (steps: number[]) =>
    steps
      .map((s, idx) => {
        const cp = stepMap.get(s);
        if (!cp) return "";
        const pt = toRadarCoord(cp);
        return `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
      })
      .filter(Boolean)
      .join(" ");

  const activeBranchPath = useMemo(() => {
    const step = activeCheckpoint.step;
    if (step <= 7) return buildPath([1, 2, 3, 4, 5, 6, 7].slice(0, step));
    if (step === 8 || step === 9) return buildPath([1, 2, 3, 4, 5, 6, 7, 8, ...(step === 9 ? [9] : [])]);
    if (step === 10) return buildPath([1, 2, 3, 4, 5, 6, 7, 8, 10]);
    if (step >= 11 && step <= 38) {
      const seq = [1, 2, 3, 4, 5, 6, 7, ...Array.from({ length: 28 }, (_, i) => 11 + i)];
      const cut = seq.indexOf(step);
      return buildPath(seq.slice(0, cut + 1));
    }
    if (step >= 39 && step <= 42) {
      return buildPath([26, 27, 28, 29, 30, 31, 32, ...Array.from({ length: step - 38 }, (_, i) => 39 + i)]);
    }
    if (step === 43 || step === 44) return buildPath([34, 35, 36, ...(step === 44 ? [43, 44] : [43])]);
    if (step === 45 || step === 46) return buildPath([34, 35, 36, ...(step === 46 ? [45, 46] : [45])]);
    if (step >= 47) return buildPath([36, 37, 38, ...Array.from({ length: step - 46 }, (_, i) => 47 + i)]);
    return buildPath([1, 2, 3, 4, 5, 6, 7]);
  }, [activeCheckpoint.step, stepMap]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="pointer-events-auto select-none"
    >
      {/* Kartu HUD Denah Museum Klasik (Tema Emerald, Maroon & Cream) */}
      <div
        onClick={onOpenFullMap}
        className="group relative bg-[#061812]/90 backdrop-blur-xl border border-[#F5EBD6]/25 hover:border-[#9E2A35]/75 rounded-xl p-2 shadow-[0_8px_28px_rgba(0,0,0,0.75)] cursor-pointer transition-all duration-300 flex items-center gap-2.5 max-w-[240px] sm:max-w-[260px]"
        title="Buka Peta & Rute Lengkap Benteng"
      >
        {/* Lingkaran Kompas Mini */}
        <div className="relative w-12 h-12 rounded-full bg-[#04100C] border border-[#065F46] group-hover:border-[#F5EBD6]/60 flex-shrink-0 overflow-hidden flex items-center justify-center">
          <div className="absolute inset-x-0 top-1/2 h-[1px] bg-[#F5EBD6]/10 pointer-events-none" />
          <div className="absolute inset-y-0 left-1/2 w-[1px] bg-[#F5EBD6]/10 pointer-events-none" />
          <div className="absolute inset-2 rounded-full border border-[#F5EBD6]/10 pointer-events-none" />

          <div className="absolute top-1 left-1/2 -translate-x-1/2 text-[7px] font-black tracking-widest text-[#FAF3E3] leading-none">
            U
          </div>

          <svg className="absolute inset-0 w-full h-full p-1.5 pointer-events-none" viewBox="0 0 100 100">
            {ROUTE_SEGMENTS.map((seg, i) => (
              <path
                key={i}
                d={buildPath(seg)}
                fill="none"
                stroke="rgba(245,235,214,0.22)"
                strokeWidth="1.5"
                strokeDasharray="2 1.5"
              />
            ))}
            <path d={activeBranchPath} fill="none" stroke="#F5EBD6" strokeWidth="2" className="opacity-90" />
          </svg>

          {tourCheckpoints.map((s, idx) => {
            const isCurrent = s.id === activeCheckpoint.id;
            const isPassed = activeIndex >= 0 && idx < activeIndex;
            const pt = toRadarCoord(s);

            return (
              <div
                key={s.id}
                className={`absolute rounded-full -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
                  isCurrent
                    ? "w-2 h-2 bg-[#7B1E26] ring-2 ring-[#FAF3E3] z-20 scale-110"
                    : isPassed
                    ? "w-[3px] h-[3px] bg-[#F5EBD6] z-10"
                    : "w-[3px] h-[3px] bg-[#F5EBD6]/35 z-0"
                }`}
                style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
              />
            );
          })}
        </div>

        {/* Status Langkah */}
        <div className="flex-1 min-w-0 pr-1">
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#9E2A35]" />
            <span className="text-[9px] font-bold tracking-widest text-[#F5EBD6] uppercase">
              Titik {activeCheckpoint.step} dari {tourCheckpoints.length}
            </span>
          </div>

          <h4 className="font-serif text-xs sm:text-[13px] font-semibold text-[#FAF3E3] truncate group-hover:text-[#F5EBD6] transition-colors">
            {activeCheckpoint.name}
          </h4>

          <div className="flex items-center gap-1 text-[10px] text-[#EADBC0]/75 mt-0.5">
            <span className="truncate max-w-[110px]">{activeCheckpoint.sub}</span>
            <span className="text-[#F5EBD6]/30">•</span>
            <span className="text-[#EADBC0] group-hover:text-white flex items-center gap-0.5 font-medium transition-colors">
              Peta <Maximize2 size={9} />
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
