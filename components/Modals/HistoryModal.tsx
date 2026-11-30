import { tourData, buildingDetails, FiveWOneH } from "@/lib/tourData";
import {
  X,
  BookOpen,
  Layers,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Users,
  Calendar,
  MapPin,
  Target,
  Compass,
  ArrowRight,
  Camera,
} from "lucide-react";
import { useState, useEffect } from "react";

type Props = {
  isOpen: boolean;
  dataId: string | null;
  initialTab?: "history" | "current";
  currentSceneId?: string;
  onSelectScene?: (sceneId: string) => void;
  onClose: () => void;
};

function renderFiveWCards(fiveW: FiveWOneH) {
  const items = [
    { key: "what", label: "WHAT • Apa", value: fiveW.what, icon: HelpCircle },
    { key: "who", label: "WHO • Siapa", value: fiveW.who, icon: Users },
    { key: "when", label: "WHEN • Kapan", value: fiveW.when, icon: Calendar },
    { key: "where", label: "WHERE • Di Mana", value: fiveW.where, icon: MapPin },
    { key: "why", label: "WHY • Mengapa", value: fiveW.why, icon: Target },
    { key: "how", label: "HOW • Bagaimana", value: fiveW.how, icon: Compass },
  ];

  return (
    <div className="pt-4 border-t border-[#0D4735]/60 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-semibold text-[#FAF3E3] flex items-center gap-2">
          <BookOpen size={15} className="text-[#D47A82]" />
          Informasi Terstruktur (5W + 1H)
        </span>
        <span className="text-[11px] text-[#EADBC0]/70 hidden sm:inline">
          Ringkasan historis &amp; spasial
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.key}
              className="bg-[#08221A] border border-[#0D4735]/70 rounded-xl p-3.5 sm:p-4 space-y-1.5"
            >
              <div className="flex items-center gap-2">
                <Icon size={14} className="text-[#D47A82] flex-shrink-0" />
                <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#D47A82]">
                  {item.label}
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#EADBC0]/90 leading-relaxed">
                {item.value}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function HistoryModal({
  isOpen,
  dataId,
  initialTab = "history",
  currentSceneId,
  onSelectScene,
  onClose,
}: Props) {
  const [activeTab, setActiveTab] = useState<"history" | "current">(initialTab);
  const [sliderValue, setSliderValue] = useState(50);

  const roomEntry = dataId ? tourData[dataId] : undefined;
  const buildingEntry = dataId ? buildingDetails[dataId] : undefined;
  const data = roomEntry || buildingEntry;

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setSliderValue(50);
    }
  }, [isOpen, initialTab, dataId]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !dataId || !data) return null;

  const hasComparison = Boolean(data.imgBefore && data.imgAfter);
  const subtitleLabel = buildingEntry ? buildingEntry.subtitle : "Arsip Kolonial Benteng";
  const targetJumpScene =
    buildingEntry?.relatedSceneId && buildingEntry.relatedSceneId !== currentSceneId
      ? buildingEntry.relatedSceneId
      : null;

  const renderVisualPanel = (tall: boolean) => {
    if (hasComparison) {
      return (
        <div
          className={`relative w-full aspect-video ${
            tall ? "" : "sm:aspect-[16/9]"
          } rounded-2xl overflow-hidden border border-[#F5EBD6]/15 group bg-[#04100C] select-none`}
        >
          <img
            src={data.imgAfter}
            alt={`${data.title} (Sesudah)`}
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div
            className="absolute inset-0 overflow-hidden border-r-2 border-[#9E2A35]"
            style={{ width: `${sliderValue}%` }}
          >
            <img
              src={data.imgBefore}
              alt={`${data.title} (Sebelum)`}
              className="absolute inset-0 w-full h-full object-cover"
              style={{ width: "100%", maxWidth: "none", objectFit: "cover" }}
            />
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-[#061812]/85 backdrop-blur-md px-3 py-1 rounded-full border border-[#F5EBD6]/25 text-[#D47A82] text-[11px] font-bold tracking-wider">
              SEBELUM (BENTENG LAMA)
            </div>
          </div>

          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-[#061812]/85 backdrop-blur-md px-3 py-1 rounded-full border border-[#F5EBD6]/25 text-[#FAF3E3] text-[11px] font-bold tracking-wider">
            SESUDAH (BENTENG BARU)
          </div>

          <input
            type="range"
            min="0"
            max="100"
            value={sliderValue}
            onChange={(e) => setSliderValue(Number(e.target.value))}
            aria-label="Geser perbandingan foto sebelum dan sesudah"
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
          />

          <div
            className="absolute top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#7B1E26] border-2 border-[#FAF3E3] flex items-center justify-center pointer-events-none z-10 shadow-xl transition-transform group-hover:scale-110"
            style={{ left: `calc(${sliderValue}% - 16px)` }}
          >
            <div className="flex gap-0.5 text-[#FAF3E3]">
              <ChevronLeft size={13} className="stroke-[3]" />
              <ChevronRight size={13} className="stroke-[3]" />
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-[#F5EBD6]/15 bg-[#04100C]">
        <img
          src={data.imgAfter}
          alt={data.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3 bg-[#061812]/85 backdrop-blur-md px-3 py-1 rounded-full border border-[#F5EBD6]/25 text-[#FAF3E3] text-[11px] font-semibold tracking-wider flex items-center gap-1.5">
          <Camera size={12} className="text-[#D47A82]" />
          <span>KONDISI KAWASAN SAAT INI</span>
        </div>
      </div>
    );
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 md:p-8 bg-black/85 backdrop-blur-md pointer-events-auto transition-opacity animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#061812] w-full max-w-5xl max-h-[92vh] overflow-y-auto custom-scrollbar rounded-2xl sm:rounded-3xl relative border border-[#F5EBD6]/20 flex flex-col shadow-2xl"
      >
        {/* Header / Nav */}
        <div className="sticky top-0 z-20 flex justify-between items-center p-4 sm:p-6 bg-[#05140F]/95 backdrop-blur-md border-b border-[#0D4735]/60 gap-3">
          <div className="bg-[#08221A] p-1 rounded-full flex gap-1.5 border border-[#0D4735]">
            <button
              type="button"
              onClick={() => setActiveTab("history")}
              className={`px-3.5 sm:px-5 py-1.5 rounded-full text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                activeTab === "history"
                  ? "bg-[#7B1E26] text-[#FAF3E3] font-bold shadow-md"
                  : "text-[#EADBC0]/75 hover:text-[#FAF3E3]"
              }`}
            >
              <BookOpen size={14} /> <span>Sejarah &amp; 5W+1H</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("current")}
              className={`px-3.5 sm:px-5 py-1.5 rounded-full text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                activeTab === "current"
                  ? "bg-[#7B1E26] text-[#FAF3E3] font-bold shadow-md"
                  : "text-[#EADBC0]/75 hover:text-[#FAF3E3]"
              }`}
            >
              <Layers size={14} />{" "}
              <span>{hasComparison ? "Sebelum & Sesudah" : "Foto Lokasi"}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="bg-[#08221A] border border-[#0D4735] p-2 rounded-full text-[#EADBC0] hover:text-[#FAF3E3] hover:bg-[#7B1E26] hover:border-[#F5EBD6]/35 transition-all duration-300 cursor-pointer"
            title="Tutup (ESC)"
            aria-label="Tutup Informasi"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-8 space-y-6">
          {activeTab === "history" ? (
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[#D47A82] text-[10px] sm:text-xs tracking-[0.25em] uppercase font-semibold">
                    {subtitleLabel}
                  </span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-medium text-[#FAF3E3] tracking-wide uppercase">
                    {data.title}
                  </h2>
                </div>

                {targetJumpScene && onSelectScene && (
                  <button
                    type="button"
                    onClick={() => {
                      onSelectScene(targetJumpScene);
                      onClose();
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#7B1E26] hover:bg-[#65161D] border border-[#F5EBD6]/25 text-[#FAF3E3] text-xs font-bold uppercase tracking-wider transition-colors self-start sm:self-auto flex-shrink-0 cursor-pointer"
                  >
                    <span>Masuk ke Titik Ini</span>
                    <ArrowRight size={14} />
                  </button>
                )}
              </div>

              <div className="w-16 h-[2px] bg-[#9E2A35]/80" />

              <p className="text-[#EADBC0]/90 leading-relaxed font-light text-sm sm:text-base md:text-lg">
                {data.historyDesc}
              </p>

              {/* Format 5W + 1H Terstruktur */}
              {data.fiveWOneH && renderFiveWCards(data.fiveWOneH)}

              {/* Visual Pendukung */}
              {data.imgAfter && (
                <div className="pt-4 border-t border-[#0D4735]/60 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#FAF3E3] flex items-center gap-2">
                      <Layers size={15} className="text-[#D47A82]" />
                      {hasComparison
                        ? "Perbandingan Sebelum & Sesudah"
                        : "Dokumentasi Lokasi"}
                    </span>
                    {hasComparison && (
                      <span className="text-[11px] text-[#EADBC0]/75 italic">
                        Geser slider untuk melihat perubahan
                      </span>
                    )}
                  </div>
                  {renderVisualPanel(false)}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4 sm:space-y-6 animate-fade-in">
              <div className="text-center space-y-2">
                <span className="text-[#D47A82] text-[10px] sm:text-xs tracking-[0.25em] uppercase font-semibold">
                  {hasComparison ? "Transformasi Bangunan" : subtitleLabel}
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-medium text-[#FAF3E3] tracking-wider uppercase">
                  {hasComparison
                    ? "Perbandingan Waktu: Sebelum & Sesudah"
                    : data.title}
                </h2>
                <p className="text-[#EADBC0]/75 text-xs sm:text-sm font-light">
                  {hasComparison
                    ? "Geser garis tengah untuk membandingkan foto benteng masa lampau (sebelum) dengan revitalisasi masa kini (sesudah)."
                    : "Dokumentasi visual bangunan dan area di titik ini."}
                </p>
              </div>

              {renderVisualPanel(true)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
