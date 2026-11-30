"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  BookOpen,
  Image as ImageIcon,
  CheckCircle2,
} from "lucide-react";
import { ExhibitItem } from "@/lib/tourData";

interface ExhibitModalProps {
  isOpen: boolean;
  exhibits: ExhibitItem[];
  activeExhibitId: string | null;
  onSelectExhibit: (id: string) => void;
  onClose: () => void;
}

export default function ExhibitModal({
  isOpen,
  exhibits,
  activeExhibitId,
  onSelectExhibit,
  onClose,
}: ExhibitModalProps) {
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    setIsZoomed(false);
  }, [activeExhibitId, isOpen]);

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

  const currentIndex = exhibits.findIndex((item) => item.id === activeExhibitId);
  const activeItem = currentIndex >= 0 ? exhibits[currentIndex] : exhibits[0];

  const handlePrev = () => {
    if (!exhibits.length) return;
    const prevIdx = (currentIndex - 1 + exhibits.length) % exhibits.length;
    onSelectExhibit(exhibits[prevIdx].id);
  };

  const handleNext = () => {
    if (!exhibits.length) return;
    const nextIdx = (currentIndex + 1) % exhibits.length;
    onSelectExhibit(exhibits[nextIdx].id);
  };

  return (
    <AnimatePresence>
      {isOpen && activeItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 md:p-8 bg-black/85 backdrop-blur-md pointer-events-auto"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 16 }}
            transition={{ type: "spring", damping: 26, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#061812] w-full max-w-5xl max-h-[92vh] overflow-y-auto custom-scrollbar rounded-2xl sm:rounded-3xl relative border border-[#F5EBD6]/20 shadow-2xl flex flex-col"
          >
            {/* Header Sticky */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 py-4 sm:px-7 sm:py-5 bg-[#05140F]/95 backdrop-blur-md border-b border-[#0D4735]/60">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-[#D47A82] text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase">
                    {activeItem.category}
                  </span>
                  <span className="text-[#6F8F81] text-xs">•</span>
                  <span className="text-[#EADBC0]/80 text-[11px] font-medium">
                    Objek {currentIndex + 1} dari {exhibits.length}
                  </span>
                </div>
                <h2 className="text-lg sm:text-2xl font-serif font-medium text-[#FAF3E3] truncate">
                  {activeItem.fullTitle}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="bg-[#08221A] border border-[#0D4735] p-2.5 rounded-full text-[#EADBC0] hover:text-[#FAF3E3] hover:bg-[#7B1E26] hover:border-[#F5EBD6]/35 transition-colors flex-shrink-0 cursor-pointer"
                title="Tutup (ESC)"
                aria-label="Tutup Detail Ruang Literasi"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content Split: Gambar Close-Up / Placeholder + Informasi */}
            <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Kolom Gambar */}
              <div className="lg:col-span-7 space-y-3">
                <div
                  className={`relative rounded-2xl overflow-hidden border border-[#F5EBD6]/15 bg-[#04100C] ${
                    isZoomed ? "overflow-auto max-h-[60vh]" : "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={activeItem.imageUrl}
                    alt={activeItem.fullTitle}
                    onClick={() => setIsZoomed(!isZoomed)}
                    className={`w-full transition-transform duration-300 cursor-pointer ${
                      isZoomed
                        ? "scale-150 origin-center object-contain"
                        : "h-full object-contain bg-[#04100C]"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setIsZoomed(!isZoomed)}
                    className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#061812]/90 border border-[#F5EBD6]/25 hover:border-[#9E2A35] text-xs font-semibold text-[#FAF3E3] transition-colors cursor-pointer"
                  >
                    {isZoomed ? <ZoomOut size={14} /> : <ZoomIn size={14} />}
                    <span>{isZoomed ? "Perkecil" : "Perbesar Gambar"}</span>
                  </button>
                </div>

                {activeItem.isPlaceholderCrop && (
                  <div className="flex items-start gap-2 text-[11px] text-[#EADBC0]/80 bg-[#08221A] border border-[#0D4735]/60 rounded-xl px-3.5 py-2.5">
                    <ImageIcon size={14} className="text-[#F5EBD6] flex-shrink-0 mt-0.5" />
                    <span>
                      Tampilan gambar saat ini merupakan hasil potongan pratinjau dari kamera 360° Ruang Literasi dan siap diganti kapan saja dengan foto close-up resolusi tinggi.
                    </span>
                  </div>
                )}
              </div>

              {/* Kolom Penjelasan */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-[#D47A82] text-xs font-bold uppercase tracking-wider">
                    <BookOpen size={15} />
                    <span>Keterangan Materi Literasi</span>
                  </div>

                  <p className="text-sm sm:text-[15px] text-[#EADBC0]/90 leading-relaxed">
                    {activeItem.description}
                  </p>

                  {activeItem.highlights && activeItem.highlights.length > 0 && (
                    <div className="bg-[#08221A] border border-[#0D4735]/70 rounded-xl p-4 space-y-2.5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#FAF3E3]">
                        Poin Penting pada Objek Ini:
                      </p>
                      <ul className="space-y-2">
                        {activeItem.highlights.map((point, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs sm:text-sm text-[#EADBC0]/85 leading-relaxed"
                          >
                            <CheckCircle2
                              size={14}
                              className="text-[#D47A82] flex-shrink-0 mt-1"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Navigasi Prev / Next Antar Papan */}
                <div className="pt-4 border-t border-[#0D4735]/60 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#08221A] hover:bg-[#7B1E26] border border-[#F5EBD6]/20 hover:border-[#F5EBD6]/40 text-xs font-semibold text-[#FAF3E3] transition-colors cursor-pointer"
                    >
                      <ChevronLeft size={16} />
                      <span>Objek Sebelumnya</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#08221A] hover:bg-[#7B1E26] border border-[#F5EBD6]/20 hover:border-[#F5EBD6]/40 text-xs font-semibold text-[#FAF3E3] transition-colors cursor-pointer"
                    >
                      <span>Objek Berikutnya</span>
                      <ChevronRight size={16} />
                    </button>
                  </div>

                  {/* Daftar Cepat Semua Objek Ruang Literasi */}
                  <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
                    {exhibits.map((item, idx) => {
                      const isCurrent = item.id === activeItem.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => onSelectExhibit(item.id)}
                          className={`flex-shrink-0 px-3 py-1.5 rounded-lg border text-[11px] font-semibold transition-colors cursor-pointer ${
                            isCurrent
                              ? "bg-[#7B1E26] border-[#F5EBD6]/40 text-[#FAF3E3]"
                              : "bg-[#08221A] border-[#0D4735] text-[#EADBC0]/80 hover:text-[#FAF3E3] hover:border-[#F5EBD6]/35"
                          }`}
                        >
                          {idx + 1}. {item.title}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
