"use client";

import { Html } from "@react-three/drei";
import {
  ARCH_PALETTE,
  Checkpoint3D,
  checkpoints3D,
  FORT_3D_LABELS,
  FortZoneKey,
} from "./fort3dConfig";

interface RoomPins3DProps {
  currentSceneId: string;
  activeZone: FortZoneKey;
  hoveredStep: number | null;
  selectedStep: number | null;
  showZoneLabels: boolean;
  onHoverStep: (step: number | null, zoneKey: FortZoneKey | null) => void;
  onSelectScene: (sceneId: string) => void;
}

export default function RoomPins3D({
  currentSceneId,
  activeZone,
  hoveredStep,
  selectedStep,
  showZoneLabels,
  onHoverStep,
  onSelectScene,
}: RoomPins3DProps) {
  return (
    <group>
      {/* Label Nama Blok Bangunan (Toggleable agar bebas clutter) */}
      {showZoneLabels &&
        FORT_3D_LABELS.map((item) => {
          const isDim = activeZone !== "all" && activeZone !== item.zoneKey;
          return (
            <Html
              key={item.id}
              position={item.pos3D}
              center
              zIndexRange={[8, 0]}
              style={{ pointerEvents: "none" }}
            >
              <div
                className={`transition-opacity duration-200 select-none text-center ${
                  isDim ? "opacity-25" : "opacity-95"
                }`}
              >
                <div
                  className="px-1.5 py-0.5 rounded border shadow-sm whitespace-nowrap"
                  style={{
                    backgroundColor: item.upcoming ? "#E9DFC8" : ARCH_PALETTE.pinCream,
                    borderColor: item.upcoming ? "#8D7D6B" : ARCH_PALETTE.emeraldDark,
                    color: ARCH_PALETTE.inkDark,
                  }}
                >
                  <p className="font-serif text-[9px] font-bold leading-tight tracking-wide">
                    {item.label}
                  </p>
                </div>
              </div>
            </Html>
          );
        })}

      {/* 49 Pin Bernomor Klasik — Posisi Html & Hitbox Statis Sepenuhnya (Anti-Joget) */}
      {checkpoints3D.map((cp: Checkpoint3D) => {
        const isCurrent =
          cp.id === currentSceneId ||
          (currentSceneId === "lapangan-utama" && cp.id === "r01-gerbang");
        const isHovered = hoveredStep === cp.step;
        const isSelected = selectedStep === cp.step;
        const isDimmed =
          activeZone !== "all" && activeZone !== cp.zoneKey && !isCurrent && !isHovered;

        // Ketinggian Html tetap konstan supaya tidak bergerak menjauh dari kursor saat di-hover
        const staticY = cp.pos3D[1] + 0.25;

        const circleBg = isCurrent
          ? ARCH_PALETTE.maroonActive
          : isHovered || isSelected
          ? ARCH_PALETTE.emeraldAccent
          : ARCH_PALETTE.pinCream;

        const circleText =
          isCurrent || isHovered || isSelected
            ? ARCH_PALETTE.pinCream
            : ARCH_PALETTE.inkDark;

        const circleBorder = isCurrent
          ? "#F5EBD6"
          : isHovered || isSelected
          ? ARCH_PALETTE.emeraldDark
          : ARCH_PALETTE.inkDark;

        return (
          <Html
            key={cp.id}
            position={[cp.pos3D[0], staticY, cp.pos3D[2]]}
            center
            zIndexRange={[isCurrent || isHovered ? 35 : 14, 0]}
          >
            <div className="relative flex items-center justify-center">
              {/* Tooltip Mengambang Out-of-Flow (tidak menggeser tombol) */}
              {(isHovered || isSelected) && (
                <div
                  className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2.5 py-1 rounded border shadow-lg whitespace-nowrap flex items-center gap-1.5 z-40"
                  style={{
                    backgroundColor: ARCH_PALETTE.pinCream,
                    borderColor: isCurrent ? ARCH_PALETTE.maroonActive : ARCH_PALETTE.emeraldDark,
                    color: ARCH_PALETTE.inkDark,
                  }}
                >
                  <span className="font-serif text-[10px] font-bold">
                    {cp.stepCode}. {cp.name}
                  </span>
                  <span
                    className="text-[8px] font-bold uppercase px-1 py-0.5 rounded"
                    style={{
                      backgroundColor: ARCH_PALETTE.maroonActive,
                      color: ARCH_PALETTE.pinCream,
                    }}
                  >
                    360°
                  </span>
                </div>
              )}

              {/* Hitbox Statis (tidak mengecil/membesar atau pindah posisi saat hover/tap) */}
              <button
                type="button"
                onMouseEnter={() => onHoverStep(cp.step, cp.zoneKey)}
                onMouseLeave={() => onHoverStep(null, null)}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectScene(cp.id);
                }}
                aria-label={`Titik ${cp.step}: ${cp.fullTitle}`}
                title={`${cp.stepCode}. ${cp.fullTitle} — Klik masuk ke 360°`}
                className={`relative w-7 h-7 sm:w-6 sm:h-6 flex items-center justify-center rounded-full cursor-pointer select-none focus:outline-none ${
                  isDimmed ? "opacity-25 pointer-events-none" : "opacity-100"
                }`}
              >
                <span
                  className={`pointer-events-none flex items-center justify-center rounded-full border font-sans font-bold leading-none shadow-sm transition-all duration-150 ${
                    isCurrent
                      ? "w-6 h-6 text-[10px] ring-2 ring-[#7B1E26]/45"
                      : isHovered || isSelected
                      ? "w-6 h-6 text-[10px] ring-2 ring-[#065F46]/40"
                      : "w-[19px] h-[19px] text-[8.5px]"
                  }`}
                  style={{
                    backgroundColor: circleBg,
                    borderColor: circleBorder,
                    color: circleText,
                  }}
                >
                  {cp.stepCode}
                </span>
              </button>

              {/* Badge Posisi Aktif Out-of-Flow */}
              {isCurrent && (
                <span
                  className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-0.5 px-1.5 py-[1px] rounded text-[7px] font-bold tracking-wider uppercase border whitespace-nowrap shadow-sm"
                  style={{
                    backgroundColor: ARCH_PALETTE.maroonActive,
                    borderColor: "#F5EBD6",
                    color: ARCH_PALETTE.pinCream,
                  }}
                >
                  Posisi Anda
                </span>
              )}
            </div>
          </Html>
        );
      })}
    </group>
  );
}
