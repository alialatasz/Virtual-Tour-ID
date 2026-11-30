"use client";

import { useMemo, useState } from "react";
import {
  ChevronRight,
  ChevronLeft,
  ChevronUp,
  ChevronDown,
  Search,
  Eye,
  Compass,
} from "lucide-react";
import {
  ARCH_PALETTE,
  Checkpoint3D,
  checkpoints3D,
  FORT_ZONE_GROUPS,
  FortZoneKey,
  fortLocations,
} from "./fort3dConfig";

interface VintageLegendPanelProps {
  currentSceneId: string;
  activeZone: FortZoneKey;
  selectedStep: number | null;
  hoveredStep: number | null;
  onSelectZone: (zone: FortZoneKey) => void;
  onFocusCheckpoint: (cp: Checkpoint3D) => void;
  onHoverStep: (step: number | null, zoneKey: FortZoneKey | null) => void;
  onSelectScene: (sceneId: string) => void;
}

export default function VintageLegendPanel({
  currentSceneId,
  activeZone,
  selectedStep,
  hoveredStep,
  onSelectZone,
  onFocusCheckpoint,
  onHoverStep,
  onSelectScene,
}: VintageLegendPanelProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const groupedItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FORT_ZONE_GROUPS.filter(
      (grp) => activeZone === "all" || activeZone === grp.key
    )
      .map((grp) => {
        const items = checkpoints3D.filter((cp) => {
          if (cp.zoneKey !== grp.key) return false;
          if (!q) return true;
          return (
            cp.name.toLowerCase().includes(q) ||
            cp.fullTitle.toLowerCase().includes(q) ||
            cp.sub.toLowerCase().includes(q) ||
            cp.stepCode.includes(q) ||
            String(cp.step) === q
          );
        });
        return { group: grp, items };
      })
      .filter((entry) => entry.items.length > 0);
  }, [activeZone, searchQuery]);

  const upcomingBlok7 = fortLocations.find((l) => l.number === 7);

  const renderLegendBody = () => (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header Judul Legenda Klasik */}
      <div
        className="px-3.5 pt-3 pb-2.5 border-b flex-shrink-0"
        style={{ borderColor: "rgba(94, 78, 64, 0.25)" }}
      >
        <div className="flex items-center justify-between gap-2 mb-2">
          <div>
            <p
              className="text-[9px] font-bold tracking-[0.2em] uppercase"
              style={{ color: ARCH_PALETTE.crimsonActive }}
            >
              Indeks Arsitektur
            </p>
            <h4
              className="font-serif text-sm font-bold tracking-wide"
              style={{ color: ARCH_PALETTE.inkDark }}
            >
              LEGENDA UTAMA ({checkpoints3D.length} TITIK)
            </h4>
          </div>
          <button
            type="button"
            onClick={() => setIsDesktopCollapsed(true)}
            className="hidden md:flex w-6 h-6 rounded border items-center justify-center transition-colors hover:bg-[#E2D3B3] cursor-pointer"
            style={{ borderColor: "#9A8772", color: ARCH_PALETTE.inkDark }}
            title="Sembunyikan Panel Legenda"
            aria-label="Sembunyikan Panel Legenda"
          >
            <ChevronRight size={14} />
          </button>
        </div>

        {/* Kolom Pencarian */}
        <div className="relative mb-2">
          <Search
            size={13}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: ARCH_PALETTE.inkMuted }}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari ruangan / nomor (misal: Kaponier)..."
            className="w-full pl-8 pr-2.5 py-1.5 text-[11px] rounded border focus:outline-none transition-colors"
            style={{
              backgroundColor: ARCH_PALETTE.pinCream,
              borderColor: "#A5927C",
              color: ARCH_PALETTE.inkDark,
            }}
          />
        </div>

        {/* Filter Cepat Zona Gedung */}
        <div className="flex flex-wrap gap-1">
          <button
            type="button"
            onClick={() => onSelectZone("all")}
            className="px-2 py-0.5 rounded text-[9.5px] font-semibold border transition-colors cursor-pointer"
            style={{
              backgroundColor:
                activeZone === "all" ? ARCH_PALETTE.inkDark : ARCH_PALETTE.pinCream,
              borderColor: "#7E6C59",
              color:
                activeZone === "all" ? ARCH_PALETTE.pinCream : ARCH_PALETTE.inkDark,
            }}
          >
            Semua
          </button>
          {FORT_ZONE_GROUPS.map((grp) => {
            const isActive = activeZone === grp.key;
            return (
              <button
                key={grp.key}
                type="button"
                onClick={() => onSelectZone(grp.key)}
                className="px-2 py-0.5 rounded text-[9.5px] font-semibold border transition-colors cursor-pointer"
                style={{
                  backgroundColor: isActive
                    ? ARCH_PALETTE.emeraldAccent
                    : ARCH_PALETTE.pinCream,
                  borderColor: isActive ? ARCH_PALETTE.emeraldDark : "#B09D87",
                  color: isActive ? ARCH_PALETTE.pinCream : ARCH_PALETTE.inkDark,
                }}
              >
                {grp.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Daftar Ruangan Terkelompok */}
      <div className="flex-1 overflow-y-auto px-3 py-2.5 space-y-3 custom-scrollbar">
        {groupedItems.length === 0 ? (
          <p
            className="text-center text-xs py-6 italic"
            style={{ color: ARCH_PALETTE.inkMuted }}
          >
            Tidak ada ruangan yang cocok dengan pencarian Anda.
          </p>
        ) : (
          groupedItems.map(({ group, items }) => (
            <div key={group.key}>
              <div
                className="pb-1 mb-1.5 border-b flex items-baseline justify-between gap-2"
                style={{ borderColor: "rgba(94, 78, 64, 0.2)" }}
              >
                <h5
                  className="font-serif text-[11px] font-bold uppercase tracking-wider"
                  style={{ color: ARCH_PALETTE.inkDark }}
                >
                  {group.label}
                </h5>
                <span
                  className="text-[9px] font-medium whitespace-nowrap"
                  style={{ color: ARCH_PALETTE.inkMuted }}
                >
                  {group.subtitle}
                </span>
              </div>

              <div className="space-y-1">
                {items.map((cp) => {
                  const isCurrent =
                    cp.id === currentSceneId ||
                    (currentSceneId === "lapangan-utama" && cp.id === "r01-gerbang");
                  const isFocused = selectedStep === cp.step;
                  const isHovered = hoveredStep === cp.step;

                  return (
                    <div
                      key={cp.id}
                      onMouseEnter={() => onHoverStep(cp.step, cp.zoneKey)}
                      onMouseLeave={() => onHoverStep(null, null)}
                      onClick={() => onFocusCheckpoint(cp)}
                      className="group rounded-md border px-2 py-1.5 transition-all cursor-pointer flex items-center justify-between gap-2"
                      style={{
                        backgroundColor: isCurrent
                          ? "rgba(123, 30, 38, 0.14)"
                          : isFocused || isHovered
                          ? "rgba(6, 95, 70, 0.12)"
                          : "rgba(250, 243, 227, 0.72)",
                        borderColor: isCurrent
                          ? ARCH_PALETTE.crimsonActive
                          : isFocused || isHovered
                          ? ARCH_PALETTE.emeraldAccent
                          : "rgba(154, 135, 114, 0.45)",
                      }}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold border flex-shrink-0"
                          style={{
                            backgroundColor: isCurrent
                              ? ARCH_PALETTE.crimsonActive
                              : ARCH_PALETTE.pinCream,
                            borderColor: ARCH_PALETTE.inkDark,
                            color: isCurrent
                              ? ARCH_PALETTE.pinCream
                              : ARCH_PALETTE.inkDark,
                          }}
                        >
                          {cp.stepCode}
                        </span>
                        <div className="min-w-0">
                          <p
                            className="text-[11px] font-semibold truncate leading-tight"
                            style={{ color: ARCH_PALETTE.inkDark }}
                          >
                            {cp.name}
                          </p>
                          <p
                            className="text-[9.5px] truncate leading-tight"
                            style={{ color: ARCH_PALETTE.inkMuted }}
                          >
                            {cp.sub}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectScene(cp.id);
                        }}
                        className="px-2 py-1 rounded text-[9px] font-bold uppercase tracking-wide flex items-center gap-1 flex-shrink-0 transition-transform hover:scale-105 cursor-pointer"
                        style={{
                          backgroundColor: isCurrent
                            ? ARCH_PALETTE.crimsonActive
                            : ARCH_PALETTE.emeraldAccent,
                          color: ARCH_PALETTE.pinCream,
                        }}
                        title={`Masuk langsung ke 360° ${cp.name}`}
                      >
                        <Eye size={10} />
                        <span>360°</span>
                      </button>
                    </div>
                  );
                })}
              </div>

              {group.key === "lingkar-utara-timur" && upcomingBlok7 && !searchQuery && (
                <div
                  className="mt-1.5 rounded border border-dashed px-2 py-1 text-[9.5px] flex items-center justify-between opacity-75"
                  style={{
                    borderColor: "#8D7D6B",
                    backgroundColor: "rgba(230, 215, 188, 0.35)",
                    color: ARCH_PALETTE.inkMuted,
                  }}
                >
                  <span>#7 Blok Timur Penjara</span>
                  <span className="italic text-[8.5px]">Tahap Selanjutnya</span>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* DESKTOP SIDEBAR PANEL (COLLAPSIBLE) */}
      <div className="hidden md:flex h-full flex-shrink-0 relative z-20">
        {isDesktopCollapsed ? (
          <button
            type="button"
            onClick={() => setIsDesktopCollapsed(false)}
            className="h-full px-1.5 border-l flex flex-col items-center justify-center gap-2 transition-colors hover:bg-[#E5D6B6] cursor-pointer"
            style={{
              backgroundColor: ARCH_PALETTE.parchmentPanel,
              borderColor: "#8D7D6B",
              color: ARCH_PALETTE.inkDark,
            }}
            title="Tampilkan Panel Legenda"
          >
            <ChevronLeft size={16} />
            <span
              className="font-serif text-[10px] font-bold tracking-widest uppercase"
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            >
              Legenda 49 Titik
            </span>
          </button>
        ) : (
          <aside
            className="w-72 lg:w-80 h-full border-l flex flex-col shadow-inner"
            style={{
              backgroundColor: ARCH_PALETTE.parchmentPanel,
              borderColor: "#8D7D6B",
            }}
          >
            {renderLegendBody()}
          </aside>
        )}
      </div>

      {/* MOBILE BOTTOM SHEET DRAWER */}
      <div className="md:hidden absolute inset-x-0 bottom-0 z-30 flex flex-col pointer-events-auto">
        <button
          type="button"
          onClick={() => setIsMobileOpen((v) => !v)}
          className="mx-auto mb-0 px-4 py-1.5 rounded-t-xl border border-b-0 shadow-md flex items-center gap-2 text-[11px] font-serif font-bold cursor-pointer"
          style={{
            backgroundColor: ARCH_PALETTE.parchmentPanel,
            borderColor: "#7E6C59",
            color: ARCH_PALETTE.inkDark,
          }}
        >
          <Compass size={13} style={{ color: ARCH_PALETTE.crimsonActive }} />
          <span>Legenda 49 Ruangan</span>
          {isMobileOpen ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
        </button>

        {isMobileOpen && (
          <div
            className="w-full h-[46vh] border-t shadow-2xl"
            style={{
              backgroundColor: ARCH_PALETTE.parchmentPanel,
              borderColor: "#7E6C59",
            }}
          >
            {renderLegendBody()}
          </div>
        )}
      </div>
    </>
  );
}
