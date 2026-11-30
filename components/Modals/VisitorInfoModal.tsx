"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Ticket,
  Clock,
  MapPin,
  UserCheck,
  ShieldAlert,
  ExternalLink,
  CheckCircle2,
  Compass,
  Info
} from "lucide-react";
import { VisitorInfo } from "@/lib/tourData";

interface VisitorInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  visitorInfo?: VisitorInfo;
}

export default function VisitorInfoModal({
  isOpen,
  onClose,
  visitorInfo,
}: VisitorInfoModalProps) {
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

  const stopPropagation = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <AnimatePresence>
      {isOpen && visitorInfo && (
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
            onClick={stopPropagation}
            className="bg-[#061812] w-full max-w-4xl max-h-[90vh] overflow-y-auto custom-scrollbar rounded-2xl sm:rounded-3xl relative border border-[#F5EBD6]/20 shadow-2xl flex flex-col"
          >
            {/* Sticky Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 py-4 sm:px-8 sm:py-5 bg-[#05140F]/95 backdrop-blur-md border-b border-[#0D4735]/60">
              <div>
                <span className="text-[#D47A82] text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase block mb-1">
                  Pusat Informasi Pengunjung
                </span>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-serif font-medium text-[#FAF3E3] tracking-wide">
                  Info Wisata &amp; Panduan Kunjungan
                </h2>
                <p className="text-xs text-[#EADBC0]/75 mt-0.5">
                  {visitorInfo.siteName}
                </p>
              </div>

              <button
                onClick={onClose}
                className="bg-[#08221A] border border-[#0D4735] p-2.5 rounded-full text-[#EADBC0] hover:text-[#FAF3E3] hover:bg-[#7B1E26] hover:border-[#F5EBD6]/35 transition-all duration-300 flex-shrink-0 cursor-pointer"
                title="Tutup (ESC)"
                aria-label="Tutup Info Wisata"
              >
                <X size={20} />
              </button>
            </div>

            {/* Body Content */}
            <div className="p-5 sm:p-8 space-y-6">
              {/* Baris 1: Harga Tiket & Jam Operasional + Lokasi */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Kartu Harga Tiket */}
                <div className="bg-[#08221A] border border-[#0D4735]/70 rounded-2xl p-5 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2.5 mb-4">
                      <div className="w-9 h-9 rounded-xl bg-[#7B1E26]/25 border border-[#9E2A35]/50 flex items-center justify-center text-[#D47A82]">
                        <Ticket size={18} />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-serif text-[#FAF3E3]">
                          Harga Tiket Masuk
                        </h3>
                        <p className="text-xs text-[#EADBC0]/75">
                          {visitorInfo.tickets.category}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {visitorInfo.tickets.rates.map((rate, idx) => (
                        <div
                          key={idx}
                          className="bg-[#05140F] border border-[#0D4735]/80 rounded-xl p-3.5 flex flex-col gap-1"
                        >
                          <span className="text-[11px] uppercase tracking-wider text-[#EADBC0]/75 font-semibold">
                            {rate.label}
                          </span>
                          <span className="text-xl sm:text-2xl font-bold text-[#F5EBD6] tracking-tight">
                            {rate.price}
                          </span>
                          {rate.note && (
                            <span className="text-[11px] text-[#EADBC0]/65">
                              {rate.note}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {visitorInfo.tickets.paymentNote && (
                    <div className="flex items-start gap-2 text-xs text-[#EADBC0]/80 bg-[#05140F] border border-[#0D4735]/60 rounded-xl p-3">
                      <Info size={14} className="text-[#F5EBD6] flex-shrink-0 mt-0.5" />
                      <span>{visitorInfo.tickets.paymentNote}</span>
                    </div>
                  )}
                </div>

                {/* Kartu Jam Buka & Lokasi */}
                <div className="bg-[#08221A] border border-[#0D4735]/70 rounded-2xl p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-[#064E3B]/55 border border-[#F5EBD6]/25 flex items-center justify-center text-[#F5EBD6]">
                        <Clock size={18} />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-serif text-[#FAF3E3]">
                          Jam Buka &amp; Lokasi
                        </h3>
                        <p className="text-xs text-[#EADBC0]/75">
                          Jadwal kunjungan resmi kawasan
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {visitorInfo.operatingHours.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between bg-[#05140F] border border-[#0D4735]/80 rounded-xl px-4 py-2.5 text-sm"
                        >
                          <span className="text-[#EADBC0]/85 font-medium">
                            {item.days}
                          </span>
                          <span className="text-[#FAF3E3] font-semibold font-mono text-xs sm:text-sm bg-[#064E3B]/45 px-2.5 py-1 rounded-lg border border-[#F5EBD6]/15">
                            {item.hours}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-start gap-2.5 pt-1">
                      <MapPin size={16} className="text-[#D47A82] flex-shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm text-[#EADBC0]/85 leading-relaxed">
                        {visitorInfo.address}
                      </p>
                    </div>
                  </div>

                  {visitorInfo.mapQueryUrl && (
                    <a
                      href={visitorInfo.mapQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-[#064E3B]/70 hover:bg-[#7B1E26] border border-[#F5EBD6]/25 hover:border-[#F5EBD6]/45 text-xs font-semibold uppercase tracking-wider text-[#FAF3E3] transition-all duration-300"
                    >
                      <span>Buka Lokasi di Google Maps</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>

              {/* Baris 2: Informasi Pemandu Wisata (Tour Guide) */}
              <div className="bg-[#08221A] border border-[#0D4735]/70 rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#065F46]/45 border border-[#F5EBD6]/25 flex items-center justify-center text-[#F5EBD6]">
                      <UserCheck size={18} />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-serif text-[#FAF3E3]">
                        Layanan Pemandu Wisata (Tour Guide)
                      </h3>
                      <p className="text-xs text-[#EADBC0]/75">
                        {visitorInfo.guide.availability}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#FAF3E3] bg-[#064E3B]/75 border border-[#F5EBD6]/25 px-3 py-1.5 rounded-full w-fit">
                    <Compass size={13} className="text-[#D47A82]" />
                    {visitorInfo.guide.locationPoint}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {visitorInfo.guide.highlights.map((highlight, idx) => (
                    <div
                      key={idx}
                      className="bg-[#05140F] border border-[#0D4735]/80 rounded-xl p-3.5 flex items-start gap-2.5"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-[#D47A82] flex-shrink-0 mt-0.5"
                      />
                      <span className="text-xs sm:text-sm text-[#EADBC0]/90 leading-relaxed">
                        {highlight}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-[#EADBC0]/80 leading-relaxed bg-[#05140F] border border-[#0D4735]/60 rounded-xl p-3.5">
                  {visitorInfo.guide.note}
                </p>
              </div>

              {/* Baris 3: Etika & Aturan Kunjungan Kawasan Cagar Budaya */}
              <div className="bg-[#08221A] border border-[#0D4735]/70 rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#7B1E26]/25 border border-[#9E2A35]/50 flex items-center justify-center text-[#D47A82]">
                    <ShieldAlert size={18} />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-serif text-[#FAF3E3]">
                      Etika &amp; Aturan Kunjungan Kawasan
                    </h3>
                    <p className="text-xs text-[#EADBC0]/75">
                      Pedoman bersama untuk menjaga kelestarian cagar budaya &amp; kenyamanan pengunjung
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {visitorInfo.etiquette.map((rule, idx) => (
                    <div
                      key={idx}
                      className="bg-[#05140F] border border-[#0D4735]/80 rounded-xl p-4 flex items-start gap-3"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#7B1E26]/30 border border-[#9E2A35]/60 text-[#FAF3E3] text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <div className="space-y-1">
                        <h4 className="text-xs sm:text-sm font-semibold text-[#FAF3E3]">
                          {rule.title}
                        </h4>
                        <p className="text-xs text-[#EADBC0]/75 leading-relaxed">
                          {rule.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
