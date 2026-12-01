"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Map, Compass, Volume2 } from "lucide-react";
import { getHeritageSites, HeritageSite } from "@/lib/tourData";
import { ShinyButton } from "@/components/ui/shiny-button";
import TourSkeleton from "@/components/ui/TourSkeleton";
import { createTypewriterAudio } from "@/lib/typewriterAudio";

const LINE_ONE = "JELAJAH";
const LINE_TWO = "SEJARAH";
const TOTAL_CHARS = LINE_ONE.length + LINE_TWO.length;

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);
  const [introStage, setIntroStage] = useState<"gate" | "typing">("gate");
  const [typedCount, setTypedCount] = useState(0);
  const audioRef = useRef<ReturnType<typeof createTypewriterAudio> | null>(null);
  const handedOffOutroRef = useRef(false);

  const [sites, setSites] = useState<HeritageSite[]>([]);
  const [isLoadingSites, setIsLoadingSites] = useState(true);
  const [isEnteringTour, setIsEnteringTour] = useState(false);
  const [activeTab, setActiveTab] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    // Cek apakah user sudah pernah melihat splash screen di sesi ini
    if (
      typeof window !== "undefined" &&
      sessionStorage.getItem("hasSeenIntro")
    ) {
      setShowIntro(false);
    }
    getHeritageSites()
      .then((data) => setSites(data))
      .finally(() => setIsLoadingSites(false));
  }, []);

  // Inisialisasi Web Audio: langsung masuk ke pengetikan jika browser mengizinkan autoplay, atau tampilkan gerbang 1-ketuk agar 100% bersuara di HP & laptop
  useEffect(() => {
    if (!showIntro) return;
    let cancelled = false;
    handedOffOutroRef.current = false;

    const audio = createTypewriterAudio();
    audioRef.current = audio;

    if (!audio || audio.isRunning) {
      setIntroStage("typing");
    } else {
      // Jangan menahan tampilan di "checking": ctx.resume() di Chrome tidak resolve sebelum ada klik/tap
      setIntroStage("gate");
      audio.unlock().then((ok) => {
        if (!cancelled && ok) {
          setIntroStage("typing");
        }
      });
    }

    return () => {
      cancelled = true;
      // Jangan tutup AudioContext lebih awal jika sedang memutar whoosh transisi di handleStart
      if (audio && !handedOffOutroRef.current) {
        audio.dispose();
      }
      if (audioRef.current === audio) {
        audioRef.current = null;
      }
    };
  }, [showIntro]);

  const handleEnterGate = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.unlockSync();
      audio.unlock();
    }
    setIntroStage("typing");
  };

  // Penjadwalan mengetik Opsi 4 perlahan & sinkron tepat dengan bunyi ketikan mesin tik setelah gerbang terbuka
  useEffect(() => {
    if (!showIntro || introStage !== "typing") return;
    setTypedCount(0);

    const timers: ReturnType<typeof setTimeout>[] = [];
    let elapsed = 320;
    const charStepMs = 175;

    for (let i = 1; i <= LINE_ONE.length; i++) {
      const targetCount = i;
      const t = setTimeout(() => {
        setTypedCount(targetCount);
        audioRef.current?.playKeystroke(targetCount);
      }, elapsed);
      timers.push(t);
      elapsed += charStepMs;
    }

    const bellTime = elapsed + 80;
    timers.push(
      setTimeout(() => {
        audioRef.current?.playCarriageReturn();
      }, bellTime)
    );
    elapsed += 420;

    for (let i = 1; i <= LINE_TWO.length; i++) {
      const targetCount = LINE_ONE.length + i;
      const t = setTimeout(() => {
        setTypedCount(targetCount);
        audioRef.current?.playKeystroke(targetCount);
        if (targetCount === TOTAL_CHARS) {
          timers.push(
            setTimeout(() => {
              audioRef.current?.playLineSweep();
            }, 90)
          );
        }
      }, elapsed);
      timers.push(t);
      elapsed += charStepMs;
    }

    return () => {
      timers.forEach((id) => clearTimeout(id));
    };
  }, [showIntro, introStage]);

  const handleStart = () => {
    const activeAudio = audioRef.current;
    audioRef.current = null;
    if (activeAudio) {
      handedOffOutroRef.current = true;
      activeAudio.playWhoosh();
      setTimeout(() => activeAudio.dispose(), 1100);
    }
    setShowIntro(false);
    sessionStorage.setItem("hasSeenIntro", "true");
  };

  const filteredSites = sites.filter((site) => {
    const matchCategory = activeTab === "Semua" || site.category === activeTab;
    const matchSearch =
      site.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      site.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  if (isEnteringTour) {
    return <TourSkeleton />;
  }

  return (
    <main className="relative min-h-screen text-[#FAF3E3] font-sans overflow-x-hidden selection:bg-[#7B1E26] selection:text-[#FAF3E3]">
      {/* ---------------------------------------------------------------- */}
      {/* 1. SPLASH SCREEN (Tampil Paling Awal — Hitam Elegan Tanpa Emerald) */}
      {/* ---------------------------------------------------------------- */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, filter: "blur(20px)", scale: 1.1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050506] overflow-hidden"
          >
            {/* Kolase Bangunan Sejarah Indonesia sebagai latar Splash Screen */}
            <motion.div
              initial={{ scale: 1.08, opacity: 0.45 }}
              animate={{ scale: 1.0, opacity: 0.55 }}
              transition={{ duration: 18, ease: "easeOut" }}
              className="absolute inset-0 grid grid-cols-2 lg:grid-cols-4 pointer-events-none"
            >
              {[
                { src: "/gambar/candi-borobudur.jpg", alt: "Candi Borobudur" },
                { src: "/gambar/keraton-kasunanan.jpg", alt: "Keraton Kasunanan" },
                { src: "/gambar/lawang-sewu.jpg", alt: "Lawang Sewu" },
                { src: "/gambar/sam-poo-kong.jpg", alt: "Klenteng Sam Poo Kong" },
              ].map((item) => (
                <div key={item.src} className="relative w-full h-full overflow-hidden border-r border-white/10 last:border-r-0">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover grayscale-[28%] contrast-[1.1] brightness-[0.6]"
                  />
                </div>
              ))}
            </motion.div>
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at 50% 42%, rgba(123, 30, 38, 0.24) 0%, rgba(10, 10, 12, 0.86) 56%, rgba(4, 4, 5, 0.98) 100%)",
              }}
            ></div>

            <AnimatePresence mode="wait">
              {introStage === "gate" ? (
                <motion.div
                  key="intro-gate"
                  role="button"
                  tabIndex={0}
                  onClick={handleEnterGate}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleEnterGate();
                    }
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="relative z-30 w-full min-h-[100dvh] flex flex-col items-center justify-center px-6 text-center cursor-pointer select-none focus:outline-none"
                >
                  <div className="flex items-center gap-4 mb-7">
                    <div className="h-[1px] w-8 sm:w-14 bg-[#F5EBD6]/30" />
                    <span className="text-[#EADBC0]/85 text-[10px] sm:text-xs tracking-[0.5em] uppercase">
                      EST. 2026
                    </span>
                    <div className="h-[1px] w-8 sm:w-14 bg-[#F5EBD6]/30" />
                  </div>

                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                    className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#160609]/85 border border-[#9E2A35]/70 shadow-[0_0_45px_rgba(123,30,38,0.55)] flex items-center justify-center mb-7"
                  >
                    <Compass className="w-9 h-9 sm:w-10 sm:h-10 text-[#FAF3E3]" />
                    <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[#7B1E26] border border-[#F5EBD6]/40 flex items-center justify-center shadow-lg">
                      <Volume2 className="w-3.5 h-3.5 text-[#FAF3E3]" />
                    </span>
                  </motion.div>

                  <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#FAF3E3] tracking-wide mb-3">
                    Masuk ke Arsip Sejarah
                  </h2>
                  <p className="text-[#EADBC0]/75 text-xs sm:text-sm tracking-[0.18em] uppercase max-w-md leading-relaxed mb-8">
                    Sentuh di mana saja untuk memulai pengalaman immersive visual 360°
                  </p>

                  <span className="px-6 py-2.5 rounded-full bg-[#7B1E26]/35 border border-[#F5EBD6]/25 text-[#FAF3E3] text-[11px] font-semibold tracking-[0.25em] uppercase backdrop-blur-md">
                    Ketuk Layar untuk Mulai
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key="intro-typing"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.35 }}
                  className="relative z-30 flex flex-col items-center justify-between sm:justify-center min-h-[100dvh] sm:min-h-0 pt-14 pb-10 sm:py-0 text-center px-4 w-full max-w-5xl"
                >
                  <div className="flex flex-col items-center w-full mt-2 sm:mt-0">
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.25, duration: 1.2 }}
                      className="flex items-center gap-4 mb-6 sm:mb-10"
                    >
                      <div className="h-[1px] w-8 sm:w-16 bg-[#F5EBD6]/30"></div>
                      <span className="text-[#EADBC0] text-[10px] sm:text-xs tracking-[0.5em]">
                        EST. 2026
                      </span>
                      <div className="h-[1px] w-8 sm:w-16 bg-[#F5EBD6]/30"></div>
                    </motion.div>
                    {/* Judul Opsi 4: Kronik Typewriter Pelan & Sinkron Audio Mesin Tik */}
                    <div className="min-h-[135px] sm:min-h-[175px] md:min-h-[240px] flex flex-col items-center justify-center w-full select-none">
                      <div className="font-serif font-medium text-[3.75rem] sm:text-7xl md:text-[8rem] text-[#FAF3E3] tracking-wide uppercase leading-[0.88] flex justify-center items-center min-h-[1em]">
                        <span>{LINE_ONE.slice(0, Math.min(typedCount, LINE_ONE.length))}</span>
                        {typedCount <= LINE_ONE.length && (
                          <motion.span
                            animate={{ opacity: [1, 0, 1] }}
                            transition={{ duration: 0.75, repeat: Infinity }}
                            className="inline-block w-[3px] sm:w-[5px] h-14 sm:h-16 md:h-24 bg-[#FAF3E3]/85 ml-2"
                          />
                        )}
                      </div>

                      <div className="relative flex flex-col items-center mt-1 sm:mt-2 min-h-[1em]">
                        <div className="font-serif font-medium text-[3.75rem] sm:text-7xl md:text-[8rem] text-[#9E2A35] tracking-wide uppercase leading-[0.88] flex justify-center items-center min-h-[1em]">
                          <span>
                            {typedCount > LINE_ONE.length
                              ? LINE_TWO.slice(0, typedCount - LINE_ONE.length)
                              : "\u00A0"}
                          </span>
                          {typedCount > LINE_ONE.length && (
                            <motion.span
                              animate={{ opacity: [1, 0, 1] }}
                              transition={{ duration: 0.75, repeat: Infinity }}
                              className="inline-block w-[3px] sm:w-[5px] h-14 sm:h-16 md:h-24 bg-[#FAF3E3]/85 ml-2"
                            />
                          )}
                        </div>
                        <motion.div
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: typedCount >= TOTAL_CHARS ? 1 : 0 }}
                          transition={{ duration: 0.85, ease: "easeOut" }}
                          className="w-full h-[2px] sm:h-[3px] mt-2.5 origin-left bg-gradient-to-r from-[#9E2A35] via-[#FAF3E3]/70 to-[#9E2A35]"
                        />
                      </div>
                    </div>
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.9, duration: 1.1 }}
                      className="mt-7 sm:mt-10 text-[#EADBC0]/85 font-light text-[11px] sm:text-xs md:text-sm tracking-[0.42em] sm:tracking-[0.8em] uppercase max-w-2xl leading-relaxed"
                    >
                      Rumah Warisan Cagar Budaya Indonesia
                    </motion.p>
                  </div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.3, duration: 1.1 }}
                    className="mt-auto pt-8 pb-3 sm:mt-16 sm:pt-0 sm:pb-0"
                  >
                    <ShinyButton
                      label="MULAI JELAJAH"
                      onClick={handleStart}
                      fillColor="#160609"
                      labelColor="#FAF3E3"
                      accentColor="#FD6842"
                      accentSoftColor="#7B1E26"
                      className="font-glacial"
                    />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
      {/* ---------------------------------------------------------------- */}

      {/* 2. HALAMAN HOME / PORTAL (Muncul setelah Splash Screen) */}
      <div
        className={`transition-opacity duration-1000 relative ${showIntro ? "opacity-0 h-screen overflow-hidden" : "opacity-100"}`}
      >
        {/* BACKGROUND COLLAGE */}
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[#05140F]">
          <div className="absolute inset-0 flex grayscale-[25%] scale-105 opacity-[0.26]">
            {sites.slice(0, 4).map((site, i) => (
              <img
                key={i}
                src={site.thumbnail}
                className="w-1/4 h-full object-cover"
                alt=""
              />
            ))}
          </div>
          {/* Overlay gelap emerald-maroon gradasi agar teks tetap terbaca jelas */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(5, 24, 18, 0.62) 0%, rgba(16, 12, 14, 0.86) 55%, rgba(5, 20, 15, 0.98) 100%)",
            }}
          ></div>
        </div>
        <nav className="fixed top-3 inset-x-3 sm:inset-x-6 lg:inset-x-10 min-h-16 flex flex-wrap md:flex-nowrap items-center justify-between gap-2 px-3.5 py-2.5 md:py-0 sm:px-7 rounded-2xl bg-[#061812]/58 backdrop-blur-2xl border border-[#F5EBD6]/20 shadow-[0_14px_40px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(250,243,227,0.14)] z-50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-[#7B1E26] to-[#56131A] border border-[#F5EBD6]/25 rounded-xl flex items-center justify-center shadow-md">
              <Compass className="text-[#FAF3E3] w-5 h-5" />
            </div>
            <strong className="font-serif text-lg sm:text-xl tracking-wide text-[#FAF3E3]">
              Jelajah <span className="text-[#D47A82] font-semibold">Sejarah</span>
            </strong>
          </div>
          <div className="flex items-center gap-1 sm:gap-2.5 w-full md:w-auto justify-between sm:justify-start md:justify-end text-[10px] sm:text-xs font-semibold uppercase tracking-[0.03em] sm:tracking-widest">
            <a
              href="#katalog-koleksi"
              data-variant="maroon"
              data-active="true"
              className="tactile-conic-btn px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[#FAF3E3] whitespace-nowrap"
            >
              <span className="relative z-10">Katalog Area</span>
            </a>
            <Link
              href="/tour/fort-willem-i"
              onClick={() => setIsEnteringTour(true)}
              data-variant="emerald"
              data-hover-maroon="true"
              className="tactile-conic-btn px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[#EADBC0] hover:text-[#FAF3E3] whitespace-nowrap"
            >
              <span className="relative z-10">Peta Interaktif</span>
            </Link>
            <a
              href="#katalog-koleksi"
              data-variant="emerald"
              data-hover-maroon="true"
              className="tactile-conic-btn px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[#EADBC0] hover:text-[#FAF3E3] whitespace-nowrap"
            >
              <span className="relative z-10">Tentang Kami</span>
            </a>
          </div>
        </nav>
        <section className="relative pt-44 md:pt-40 pb-16 sm:pb-20 px-6 md:px-12 z-10 flex flex-col items-center text-center">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-6 text-[#FAF3E3]">
            Katalog Cagar Budaya
          </h1>
          <p className="text-[#EADBC0]/80 max-w-2xl text-sm md:text-base leading-relaxed mb-12">
            Pilih destinasi sejarah Anda di bawah ini dan mulailah perjalanan
            melintasi waktu.
          </p>

          <div className="flex flex-col items-center gap-6 mb-12 sm:mb-16 w-full max-w-5xl mx-auto px-4 md:px-0">
            {/* Kotak Pencarian Tactile 3D Glassmorphism + Conic Glow */}
            <div className="tactile-conic-input w-full md:max-w-md h-12 flex items-center gap-3 px-4 rounded-2xl flex-shrink-0">
              <Search className="relative z-10 text-[#FAF3E3]/85 w-4 h-4 flex-shrink-0 pointer-events-none" />
              <input
                type="text"
                placeholder="Cari cagar budaya..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="relative z-10 w-full h-full bg-transparent text-sm focus:outline-none text-[#FAF3E3] placeholder-[#EADBC0]/65"
              />
            </div>

            {/* Tab Kategori Tactile 3D + Rotating Conic-Gradient Stroke & Bloom Glow */}
            <div className="flex gap-3 overflow-x-auto py-8 -my-5 px-4 hide-scrollbar justify-start md:justify-center w-full">
              {[
                "Semua",
                "Benteng",
                "Candi",
                "Keraton",
                "Gedung",
                "Kelenteng",
                "Vihara",
              ].map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    data-variant={isActive ? "maroon" : "emerald"}
                    data-active={isActive ? "true" : undefined}
                    data-hover-maroon={!isActive ? "true" : undefined}
                    className={`tactile-conic-btn flex-shrink-0 px-6 py-3 rounded-xl text-xs font-semibold tracking-tight uppercase whitespace-nowrap cursor-pointer ${isActive ? "text-[#FAF3E3]" : "text-[#EADBC0] hover:text-[#FAF3E3]"
                      }`}
                  >
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
        <section id="katalog-koleksi" className="px-6 md:px-12 pb-32 max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#F5EBD6]/20 to-transparent"></div>
            <span className="text-[#EADBC0]/85 text-xs font-bold uppercase tracking-[0.3em]">
              Koleksi Cagar Budaya
            </span>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#F5EBD6]/20 to-transparent"></div>
          </div>

          <div className="flex flex-col gap-12 md:gap-16">
            {isLoadingSites ? (
              [0, 1].map((skeletonIdx) => (
                <div
                  key={skeletonIdx}
                  className="bg-[#061812]/42 backdrop-blur-2xl border border-[#F5EBD6]/18 rounded-[2rem] overflow-hidden shadow-[0_18px_48px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(250,243,227,0.14)] flex flex-col md:flex-row h-auto md:h-[400px] animate-pulse"
                >
                  <div className="w-full md:w-[55%] h-64 md:h-full bg-[#064E3B]/25" />
                  <div className="w-full md:w-[45%] p-8 md:p-12 flex flex-col justify-center gap-5">
                    <div className="h-9 w-3/4 rounded-xl bg-[#FAF3E3]/15" />
                    <div className="h-4 w-1/2 rounded-lg bg-[#EADBC0]/12" />
                    <div className="h-12 w-56 rounded-xl bg-[#7B1E26]/40 border border-[#F5EBD6]/15 mt-4" />
                  </div>
                </div>
              ))
            ) : (
              filteredSites.map((site) => (
                <div key={site.id} className="w-full">
                  {site.isAvailable ? (
                    <Link
                      href={`/tour/${site.id}`}
                      onClick={() => setIsEnteringTour(true)}
                      className="block group"
                    >
                      <div className="bg-[#061812]/42 backdrop-blur-2xl border border-[#F5EBD6]/22 rounded-[2rem] overflow-hidden transition-all duration-500 shadow-[0_18px_48px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(250,243,227,0.15)] group-hover:bg-[#072018]/50 group-hover:border-[#9E2A35]/75 group-hover:-translate-y-2 group-hover:shadow-[0_24px_56px_rgba(123,30,38,0.28)] flex flex-col md:flex-row h-auto md:h-[400px]">
                        {/* Bagian Gambar */}
                        <div className="w-full md:w-[55%] h-64 md:h-full relative overflow-hidden flex-shrink-0">
                          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-l from-[#061812]/75 md:from-[#061812]/65 via-transparent to-transparent z-10"></div>
                          <img
                            src={site.thumbnail}
                            alt={site.title}
                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out"
                          />
                          <div className="absolute top-6 left-6 z-20">
                            <span className="bg-[#7B1E26]/85 backdrop-blur-md border border-[#F5EBD6]/30 text-[#FAF3E3] px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">
                              {site.category}
                            </span>
                          </div>
                        </div>

                        {/* Bagian Konten Text */}
                        <div className="w-full md:w-[45%] p-8 md:p-12 flex flex-col justify-center relative z-20">
                          <h3 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-4 text-[#FAF3E3] group-hover:text-[#F5EBD6] transition-colors leading-tight">
                            {site.title}
                          </h3>
                          <p className="text-[#EADBC0]/85 text-sm md:text-base flex items-center gap-2 mb-8 md:mb-12">
                            <Map className="w-4 h-4 text-[#C8646D]" />{" "}
                            {site.location}
                          </p>
                          <div className="w-full md:w-max px-8 py-4 text-center bg-gradient-to-r from-[#7B1E26] to-[#D94E28] border border-[#F5EBD6]/30 text-[#FAF3E3] group-hover:from-[#92242E] group-hover:to-[#FD6842] group-hover:border-[#F5EBD6]/55 transition-all duration-300 text-xs font-bold tracking-widest rounded-xl shadow-xl">
                            MULAI JELAJAH SEJARAH
                          </div>
                        </div>
                      </div>
                    </Link>
                  ) : (
                    <div className="block group opacity-80 cursor-not-allowed">
                      <div className="bg-[#061812]/32 backdrop-blur-2xl border border-[#F5EBD6]/14 rounded-[2rem] overflow-hidden shadow-[0_14px_40px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(250,243,227,0.1)] flex flex-col md:flex-row h-auto md:h-[400px]">
                        <div className="w-full md:w-[55%] h-64 md:h-full relative overflow-hidden flex-shrink-0">
                          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-l from-[#061812]/70 via-[#061812]/40 to-transparent z-10"></div>
                          <img
                            src={site.thumbnail}
                            alt={site.title}
                            className="w-full h-full object-cover grayscale opacity-45"
                          />
                          <div className="absolute top-6 left-6 z-20">
                            <span className="bg-[#061812]/60 backdrop-blur-md text-[#EADBC0]/75 border border-[#F5EBD6]/20 px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest">
                              {site.category}
                            </span>
                          </div>
                        </div>

                        <div className="w-full md:w-[45%] p-8 md:p-12 flex flex-col justify-center relative z-20">
                          <h3 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-4 text-[#EADBC0]/65 leading-tight">
                            {site.title}
                          </h3>
                          <p className="text-[#EADBC0]/45 text-sm md:text-base flex items-center gap-2 mb-8 md:mb-12">
                            <Map className="w-4 h-4 text-[#EADBC0]/45" />{" "}
                            {site.location}
                          </p>
                          <div className="w-full md:w-max px-8 py-4 text-center bg-[#061812]/45 backdrop-blur-xl border border-[#F5EBD6]/15 text-[#EADBC0]/55 transition-all duration-300 text-xs font-bold tracking-widest rounded-xl">
                            SEGERA HADIR
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
