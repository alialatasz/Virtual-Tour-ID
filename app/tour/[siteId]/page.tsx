"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navigation/Navbar";
import RoomCarousel from "@/components/Navigation/RoomCarousel";
import HistoryModal from "@/components/Modals/HistoryModal";
import GalleryModal from "@/components/Modals/GalleryModal";
import PannellumViewer from "@/components/360/PannellumViewer";
import AFrameViewer from "@/components/360/AFrameViewer";
import MinimapRadar from "@/components/Navigation/MinimapRadar";
import ExpandedMapModal from "@/components/Modals/ExpandedMapModal";
import VisitorInfoModal from "@/components/Modals/VisitorInfoModal";
import ExhibitModal from "@/components/Modals/ExhibitModal";
import NarrationBar from "@/components/ui/NarrationBar";
import TourSkeleton from "@/components/ui/TourSkeleton";
import { GyroToggle } from "@/components/ui/gyro-toggle";
import { Hand, Maximize, Minimize } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getSiteById, HeritageSite } from "@/lib/tourData";

export default function TourPage({ params }: { params: { siteId: string } }) {
  const [siteData, setSiteData] = useState<HeritageSite | null>(null);
  const [modalData, setModalData] = useState<{id: string, tab: 'history'|'current'} | null>(null);
  const [showGallery, setShowGallery] = useState(false);
  const [currentScene, setCurrentScene] = useState("r01-gerbang");
  const [showOverlay, setShowOverlay] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [isVisitorInfoOpen, setIsVisitorInfoOpen] = useState(false);
  const [activeExhibitId, setActiveExhibitId] = useState<string | null>(null);
  const [isMobileDevice, setIsMobileDevice] = useState(false);
  const [isGyroEnabled, setIsGyroEnabled] = useState(false);

  // Deteksi khusus perangkat HP / Tablet agar gyro hanya muncul di HP
  useEffect(() => {
    const checkMobile = () => {
      const ua = navigator.userAgent || "";
      const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
      const isMobileUA = /android|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(ua);
      setIsMobileDevice(isMobileUA || (isTouch && window.innerWidth < 1024));
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Otomatis sembunyikan tombol "Klik & Geser Layar" setelah 2 detik
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowOverlay(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleGyroToggle = () => {
    const orientationEvent = DeviceOrientationEvent as typeof DeviceOrientationEvent & {
      requestPermission?: () => Promise<string>;
    };

    if (!isGyroEnabled && typeof orientationEvent?.requestPermission === "function") {
      orientationEvent
        .requestPermission()
        .then((permissionState) => {
          if (permissionState === "granted") {
            setIsGyroEnabled(true);
          }
        })
        .catch((err: unknown) => console.warn("Gyro permission error:", err));
    } else {
      setIsGyroEnabled(!isGyroEnabled);
    }
  };

  useEffect(() => {
    // Load site data
    getSiteById(params.siteId).then(data => {
      setSiteData(data);
    });
  }, [params.siteId]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.warn("Fullscreen error:", err);
      });
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    const events = ["fullscreenchange", "webkitfullscreenchange", "mozfullscreenchange"];
    events.forEach(e => document.addEventListener(e, handleFullscreenChange));
    return () => events.forEach(e => document.removeEventListener(e, handleFullscreenChange));
  }, []);

  const [isTransitioning, setIsTransitioning] = useState(false);

  if (!siteData) {
    return <TourSkeleton />;
  }

  const handleHotspotClick = (id: string) => {
    setModalData(null);
    setShowGallery(false);
    setIsMapOpen(false);
    setIsVisitorInfoOpen(false);
    setActiveExhibitId(null);

    if (id === "visitor-info") {
      setIsVisitorInfoOpen(true);
      return;
    }

    if (siteData?.exhibits?.some((item) => item.id === id)) {
      setActiveExhibitId(id);
      return;
    }

    setModalData({ id, tab: 'history' });
  };
  const handleSceneChange = (sceneId: string) => { 
    if (!sceneId || !siteData?.rooms[sceneId]) return;
    setActiveExhibitId(null);
    setIsTransitioning(true);
    setCurrentScene(sceneId);
    setTimeout(() => {
      setIsTransitioning(false);
    }, 350);
  };
  const handleRoomClick = (id: string) => { 
    if (!id || !siteData?.rooms[id]) return;
    handleSceneChange(id); 
  };
  const handleRoomInfoClick = (id: string) => {
    if (!id || !siteData?.rooms[id]) return;
    setIsVisitorInfoOpen(false);
    setIsMapOpen(false);
    setShowGallery(false);
    setActiveExhibitId(null);
    setModalData({ id, tab: 'history' });
  };

  const handleNavMenuClick = (menu: string) => {
    setModalData(null);
    setShowGallery(false);
    setIsMapOpen(false);
    setIsVisitorInfoOpen(false);
    setActiveExhibitId(null);

    if (menu === "Sejarah") {
      setModalData({ id: "sejarah-umum", tab: "history" });
    } else if (menu === "Info Wisata") {
      setIsVisitorInfoOpen(true);
    } else if (menu === "Peta & Rute") {
      setIsMapOpen(true);
    } else if (menu === "Galeri") {
      setShowGallery(true);
    }
  };

  const activeMenu = isVisitorInfoOpen
    ? "Info Wisata"
    : isMapOpen
    ? "Peta & Rute"
    : showGallery
    ? "Galeri"
    : modalData
    ? "Sejarah"
    : "Jelajah 360";

  return (
    <main className="relative w-full h-screen overflow-hidden bg-[#04100C]">
      
      {/* Efek Transisi Melangkah Google Street View (Motion Blur & Warp Flash) */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="fixed inset-0 z-[120] pointer-events-none flex items-center justify-center bg-black/40 backdrop-blur-[8px]"
          >
            <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_transparent_20%,_rgba(4,16,12,0.8)_100%)]" />
          </motion.div>
        )}
      </AnimatePresence>
      
      <button 
        onClick={toggleFullscreen}
        className={`absolute top-24 right-4 sm:top-24 sm:right-8 z-[60] pointer-events-auto bg-[#061812]/90 backdrop-blur-md p-3 rounded-xl border border-[#F5EBD6]/20 text-[#EADBC0] hover:text-[#FAF3E3] hover:bg-[#064E3B] hover:border-[#F5EBD6]/45 transition-all duration-300 flex items-center justify-center shadow-lg`}
        title="Mode Layar Penuh"
      >
        {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
      </button>

      {/* Tombol Gyroscope - HANYA MUNCUL DI PERANGKAT HP / TABLET (TIDAK MUNCUL DI LAPTOP) */}
      {isMobileDevice && (
        <div 
          className={`fixed top-[155px] right-4 z-[60] transition-all duration-500 ease-in-out ${
            isFullscreen ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <GyroToggle 
            isOn={isGyroEnabled} 
            onToggle={handleGyroToggle}
            className="pointer-events-auto flex flex-col items-center gap-1 scale-[0.88] origin-top-right shadow-2xl"
          />
        </div>
      )}

      {/* Kontainer Viewer dengan Animasi Zoom Maju (Street View Surge) */}
      <div 
        className={`w-full h-full absolute inset-0 transition-transform duration-700 ease-in-out ${
          isTransitioning ? 'scale-[1.12]' : 'scale-100'
        } ${isMapOpen ? 'invisible' : 'visible'}`}
        style={{ transformOrigin: "center center" }}
      >
        {siteData.rooms[currentScene].type === "video" ? (
          <AFrameViewer 
            scene={siteData.rooms[currentScene]} 
            onSceneChange={handleSceneChange}
            onHotspotClick={handleHotspotClick}
            isGyroEnabled={isGyroEnabled}
          />
        ) : (
          <PannellumViewer 
            currentScene={currentScene}
            onHotspotClick={handleHotspotClick}
            onSceneChange={handleSceneChange} 
            hideUI={isFullscreen} 
          />
        )}
      </div>

      <div className={`absolute top-0 left-0 z-[100] w-full transition-opacity duration-1000 ease-in-out ${isFullscreen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        <Navbar onMenuClick={handleNavMenuClick} activeMenu={activeMenu} />
      </div>

      <div className={`absolute inset-0 pointer-events-none z-40 transition-all duration-1000 ease-in-out ${isFullscreen ? 'opacity-0 translate-y-[20px]' : 'opacity-100 translate-y-0'}`}>
        <AnimatePresence>
          {showOverlay && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => setShowOverlay(false)}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-auto bg-[#061812]/90 backdrop-blur-md px-6 py-3.5 rounded-full border border-[#9E2A35]/70 shadow-[0_0_30px_rgba(123,30,38,0.4)] flex items-center gap-3 cursor-pointer text-[#FAF3E3] text-xs font-semibold tracking-wider uppercase hover:border-[#F5EBD6]/60 transition-all"
            >
              <Hand className="animate-bounce text-[#D47A82]" size={18} />
              <span>Klik & Geser Layar</span>
            </motion.div>
          )}
        </AnimatePresence>

        <RoomCarousel 
          onRoomClick={handleRoomClick} 
          onInfoClick={handleRoomInfoClick}
          currentSceneId={currentScene} 
        />
      </div>

      {/* Minimap Radar Lingkaran Video Game HUD (Tepat di Bawah Tulisan JELAJAH VIRTUAL ID) */}
      <div 
        className={`fixed top-[88px] sm:top-[100px] left-6 sm:left-12 z-50 transition-all duration-500 ease-in-out ${
          isFullscreen ? 'opacity-0 pointer-events-none -translate-y-4' : 'opacity-100 translate-y-0'
        }`}
      >
        <MinimapRadar
          currentScene={siteData.rooms[currentScene] || siteData.rooms["r01-gerbang"]}
          onOpenFullMap={() => setIsMapOpen(true)}
        />
      </div>

      {/* Bar Narasi Teks (Gerbang Awal & Ruang Literasi) */}
      {!isFullscreen && !modalData && !showGallery && !isMapOpen && !isVisitorInfoOpen && !activeExhibitId && (
        <NarrationBar
          sceneId={currentScene}
          narration={siteData.rooms[currentScene]?.narration}
        />
      )}

      {/* Modal Peta Lengkap Benteng Fort Willem I */}
      <ExpandedMapModal
        isOpen={isMapOpen}
        onClose={() => setIsMapOpen(false)}
        currentSceneId={currentScene}
        onSelectScene={handleSceneChange}
      />
      
      <HistoryModal 
        isOpen={!!modalData} 
        dataId={modalData?.id || null}
        initialTab={modalData?.tab || 'history'}
        currentSceneId={currentScene}
        onSelectScene={handleSceneChange}
        onClose={() => setModalData(null)} 
      />

      <GalleryModal
        isOpen={showGallery}
        onClose={() => setShowGallery(false)}
        title={siteData?.title}
        images={siteData?.gallery}
      />

      <VisitorInfoModal
        isOpen={isVisitorInfoOpen}
        onClose={() => setIsVisitorInfoOpen(false)}
        visitorInfo={siteData.visitorInfo}
      />

      <ExhibitModal
        isOpen={!!activeExhibitId}
        exhibits={siteData.exhibits || []}
        activeExhibitId={activeExhibitId}
        onSelectExhibit={(id) => setActiveExhibitId(id)}
        onClose={() => setActiveExhibitId(null)}
      />

    </main>
  );
}



