"use client";

import React from "react";

export interface HeroActionButtonsProps {
  primaryLabel?: string;
  secondaryLabel?: string;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
  variant?: "maroon" | "emerald";
  className?: string;
}

/**
 * Pasangan tombol aksi bergaya Tactile 3D Modern dengan rotating conic-gradient stroke
 * dan bloom glow untuk overlay 360° maupun panel Deep Emerald Glassmorphism.
 */
export function HeroActionButtons({
  primaryLabel = "Mulai Jelajah 360°",
  secondaryLabel = "Lihat Peta Lokasi",
  onPrimaryClick,
  onSecondaryClick,
  variant = "maroon",
  className = "",
}: HeroActionButtonsProps) {
  return (
    <div className={`flex flex-wrap items-center gap-6 pointer-events-auto ${className}`}>
      <button
        type="button"
        onClick={onPrimaryClick}
        data-variant={variant}
        className="tactile-conic-btn cursor-pointer rounded-2xl px-7 py-3.5 text-sm sm:text-base font-semibold tracking-tight text-[#FAF3E3]"
      >
        <span className="relative z-10">{primaryLabel}</span>
      </button>

      {secondaryLabel && (
        <button
          type="button"
          onClick={onSecondaryClick}
          className="border-none bg-transparent px-1 py-2 text-sm sm:text-base font-medium text-[#EADBC0] [text-shadow:0_2px_10px_rgba(5,20,15,0.85)] transition-colors duration-200 hover:text-[#FAF3E3] hover:underline hover:underline-offset-4 hover:decoration-[#F5EBD6]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D47A82] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05140F] rounded-md cursor-pointer"
        >
          {secondaryLabel}
        </button>
      )}
    </div>
  );
}

export default HeroActionButtons;
