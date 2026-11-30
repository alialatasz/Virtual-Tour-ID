"use client";

import { useState, useEffect, useRef } from "react";
import { BookOpen, ChevronDown, ChevronUp, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SceneNarration } from "@/lib/tourData";

interface NarrationBarProps {
  sceneId: string;
  narration?: SceneNarration;
}

export default function NarrationBar({ sceneId, narration }: NarrationBarProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isDismissed, setIsDismissed] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  // Di HP mulai ringkas agar layar 360 tetap lega; di PC langsung terbuka di ruang tengah atas
  useEffect(() => {
    setIsDismissed(false);
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
    if (typeof window !== "undefined") {
      setIsExpanded(window.innerWidth >= 640);
    }
  }, [sceneId]);

  if (!narration) return null;

  return (
    <div className="fixed top-[160px] left-4 right-4 sm:top-[84px] sm:left-1/2 sm:right-auto sm:-translate-x-1/2 z-50 pointer-events-none flex justify-start sm:justify-center">
      {isDismissed ? (
        <button
          type="button"
          onClick={() => {
            setIsDismissed(false);
            setIsExpanded(true);
          }}
          className="pointer-events-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#061812]/80 backdrop-blur-xl border border-[#F5EBD6]/25 hover:border-[#9E2A35] text-xs font-semibold text-[#FAF3E3] transition-colors shadow-md cursor-pointer"
          title="Tampilkan Narasi Ruangan"
        >
          <BookOpen size={14} className="text-[#D47A82]" />
          <span>Narasi Lokasi</span>
        </button>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className={`pointer-events-auto bg-[#061812]/78 backdrop-blur-xl border border-[#F5EBD6]/25 rounded-2xl shadow-xl overflow-hidden ${
            isExpanded
              ? "w-[calc(100vw-6rem)] max-w-[330px] sm:w-[460px] md:w-[520px] sm:max-w-none"
              : "w-auto max-w-[calc(100vw-6.5rem)] sm:w-[400px]"
          }`}
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 sm:px-4 sm:py-2.5 border-b border-[#F5EBD6]/15 bg-[#072119]/85">
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-2.5 text-left min-w-0 flex-1 cursor-pointer group"
            >
              <span className="w-7 h-7 rounded-lg bg-[#7B1E26]/85 border border-[#F5EBD6]/25 flex items-center justify-center text-[#FAF3E3] flex-shrink-0">
                <BookOpen size={14} />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#FAF3E3] truncate group-hover:text-[#F5EBD6] transition-colors">
                  {narration.title}
                </p>
                {narration.subtitle && (
                  <p className="text-[10px] sm:text-[11px] text-[#EADBC0] truncate">
                    {narration.subtitle}
                  </p>
                )}
              </div>
            </button>

            <div className="flex items-center gap-1 flex-shrink-0">
              <button
                type="button"
                onClick={() => setIsExpanded(!isExpanded)}
                className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
                aria-label={isExpanded ? "Perkecil Narasi" : "Perluas Narasi"}
                title={isExpanded ? "Perkecil" : "Baca Narasi"}
              >
                {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              <button
                type="button"
                onClick={() => setIsDismissed(true)}
                className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
                aria-label="Sembunyikan Narasi"
                title="Sembunyikan"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {/* Body Narasi Teks */}
          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div
                  ref={bodyRef}
                  className="px-3.5 py-2.5 sm:px-4 sm:py-3 max-h-32 sm:max-h-36 overflow-y-auto custom-scrollbar space-y-2 text-xs sm:text-[13px] text-[#FAF3E3] font-medium leading-relaxed"
                >
                  {narration.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
