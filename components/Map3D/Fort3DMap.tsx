"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { Plus, Minus, RotateCcw, Tag } from "lucide-react";
import {
  ARCH_PALETTE,
  Checkpoint3D,
  FORT_ZONE_GROUPS,
  FortZoneKey,
} from "./fort3dConfig";
import FortArchitecture3D from "./FortArchitecture3D";
import RoomPins3D from "./RoomPins3D";
import CameraRig3D, { CameraActionRef } from "./CameraRig3D";
import VintageLegendPanel from "./VintageLegendPanel";

interface Fort3DMapProps {
  currentSceneId: string;
  onSelectScene: (sceneId: string) => void;
}

export default function Fort3DMap({ currentSceneId, onSelectScene }: Fort3DMapProps) {
  const [activeZone, setActiveZone] = useState<FortZoneKey>("all");
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const [hoveredZone, setHoveredZone] = useState<FortZoneKey | null>(null);
  const [selectedStep, setSelectedStep] = useState<number | null>(null);
  const [showZoneLabels, setShowZoneLabels] = useState<boolean>(false);
  const [isMobileGpu, setIsMobileGpu] = useState<boolean>(false);

  const [flyToTarget, setFlyToTarget] = useState<[number, number, number] | null>(null);
  const [flyToTrigger, setFlyToTrigger] = useState<number>(0);

  const compassNeedleRef = useRef<SVGGElement>(null);
  const cameraActionRef = useRef<CameraActionRef | null>(null);

  useEffect(() => {
    const updateDeviceClass = () => {
      setIsMobileGpu(window.innerWidth < 768);
    };
    updateDeviceClass();
    window.addEventListener("resize", updateDeviceClass);
    return () => window.removeEventListener("resize", updateDeviceClass);
  }, []);

  const handleSelectZone = (zone: FortZoneKey) => {
    setActiveZone(zone);
    setSelectedStep(null);
    if (zone === "all") {
      cameraActionRef.current?.resetView();
      return;
    }
    const found = FORT_ZONE_GROUPS.find((g) => g.key === zone);
    if (found) {
      setFlyToTarget(found.focusCenter);
      setFlyToTrigger((n) => n + 1);
    }
  };

  const handleFocusCheckpoint = (cp: Checkpoint3D) => {
    setSelectedStep(cp.step);
    setFlyToTarget([cp.pos3D[0], 0, cp.pos3D[2]]);
    setFlyToTrigger((n) => n + 1);
  };

  const handleHoverStep = (step: number | null, zoneKey: FortZoneKey | null) => {
    setHoveredStep(step);
    setHoveredZone(zoneKey);
  };

  return (
    <div
      className="relative w-full h-full flex overflow-hidden rounded-xl border-2 select-none"
      style={{
        backgroundColor: ARCH_PALETTE.parchmentBg,
        borderColor: "#5E4E40",
      }}
    >
      {/* Kanvas 3D Kiri / Tengah */}
      <div className="relative flex-1 h-full min-w-0 overflow-hidden">
        {/* Bingkai Ganda & Ornamen Sudut Peta Kartografi Klasik */}
        <div
          className="pointer-events-none absolute inset-2 border z-10 rounded-lg"
          style={{ borderColor: "rgba(94, 78, 64, 0.35)" }}
        />

        {/* Ornamen Pojok SVG Halus */}
        <svg
          className="pointer-events-none absolute top-2.5 left-2.5 w-7 h-7 z-10 opacity-70"
          viewBox="0 0 32 32"
          fill="none"
        >
          <path d="M2 24V6C2 3.8 3.8 2 6 2H24" stroke="#5E4E40" strokeWidth="1.4" />
          <path d="M6 16V7H15" stroke="#8C735B" strokeWidth="1" />
        </svg>
        <svg
          className="pointer-events-none absolute top-2.5 right-2.5 w-7 h-7 z-10 opacity-70"
          viewBox="0 0 32 32"
          fill="none"
        >
          <path d="M30 24V6C30 3.8 28.2 2 26 2H8" stroke="#5E4E40" strokeWidth="1.4" />
          <path d="M26 16V7H17" stroke="#8C735B" strokeWidth="1" />
        </svg>

        {/* Banner Judul Kartografi Klasik */}
        <div className="pointer-events-none absolute top-3.5 left-1/2 -translate-x-1/2 z-10 text-center px-3">
          <div
            className="inline-block px-4 py-1.5 rounded border shadow-sm"
            style={{
              backgroundColor: "rgba(244, 236, 216, 0.92)",
              borderColor: "#8D7D6B",
            }}
          >
            <p
              className="text-[8px] sm:text-[9px] font-bold tracking-[0.22em] uppercase leading-tight"
              style={{ color: ARCH_PALETTE.crimsonActive }}
            >
              DENAH 360° JELAJAH SEJARAH
            </p>
            <h4
              className="font-serif text-xs sm:text-sm font-bold tracking-wider whitespace-nowrap"
              style={{ color: ARCH_PALETTE.inkDark }}
            >
              — BENTENG FORT WILLEM I AMBARAWA —
            </h4>
          </div>
        </div>

        {/* Scene WebGL Three.js / React Three Fiber */}
        <Suspense
          fallback={
            <div
              className="w-full h-full flex items-center justify-center text-xs font-serif"
              style={{ color: ARCH_PALETTE.inkDark }}
            >
              Menyiapkan maket 3D Benteng Fort Willem I...
            </div>
          }
        >
          <Canvas
            shadows={!isMobileGpu}
            dpr={isMobileGpu ? [1, 1.25] : [1, 1.75]}
            camera={{ position: [-1.5, 34, 34], fov: 44, near: 0.5, far: 180 }}
            gl={{ antialias: true, powerPreference: "high-performance" }}
            className="w-full h-full block touch-none cursor-grab active:cursor-grabbing"
          >
            <color attach="background" args={[ARCH_PALETTE.parchmentBg]} />

            {/* Pencahayaan Natural Lembut Bergaya Maket Arsitektur Museum */}
            <hemisphereLight args={["#FFF9EC", "#C5B496", 1.02]} />
            <directionalLight
              position={[16, 28, 16]}
              intensity={0.95}
              color="#FFF6E5"
              castShadow={!isMobileGpu}
              shadow-mapSize={isMobileGpu ? [512, 512] : [1024, 1024]}
              shadow-camera-left={-30}
              shadow-camera-right={30}
              shadow-camera-top={24}
              shadow-camera-bottom={-24}
              shadow-bias={-0.0005}
            />

            <FortArchitecture3D
              activeZone={activeZone}
              hoveredZone={hoveredZone}
              hoveredStep={hoveredStep}
            />

            <RoomPins3D
              currentSceneId={currentSceneId}
              activeZone={activeZone}
              hoveredStep={hoveredStep}
              selectedStep={selectedStep}
              showZoneLabels={showZoneLabels}
              onHoverStep={handleHoverStep}
              onSelectScene={onSelectScene}
            />

            <ContactShadows
              position={[0, -0.02, 0]}
              frames={1}
              resolution={isMobileGpu ? 256 : 512}
              opacity={0.22}
              scale={60}
              blur={2.2}
              far={12}
              color={ARCH_PALETTE.inkEdge}
            />

            <CameraRig3D
              flyToTarget={flyToTarget}
              flyToTrigger={flyToTrigger}
              compassNeedleRef={compassNeedleRef}
              actionRef={cameraActionRef}
            />
          </Canvas>
        </Suspense>

        {/* Kontrol Kamera Minimal di Pojok Kiri Bawah + Skala Kartografi */}
        <div className="absolute bottom-11 md:bottom-4 left-4 z-20 flex flex-col gap-2">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => cameraActionRef.current?.zoomIn()}
              className="w-7 h-7 rounded border flex items-center justify-center shadow-sm transition-colors hover:bg-[#E2D3B3] cursor-pointer"
              style={{
                backgroundColor: ARCH_PALETTE.pinCream,
                borderColor: "#7E6C59",
                color: ARCH_PALETTE.inkDark,
              }}
              title="Perbesar Tampilan 3D (+)"
              aria-label="Perbesar Peta 3D"
            >
              <Plus size={14} />
            </button>
            <button
              type="button"
              onClick={() => cameraActionRef.current?.zoomOut()}
              className="w-7 h-7 rounded border flex items-center justify-center shadow-sm transition-colors hover:bg-[#E2D3B3] cursor-pointer"
              style={{
                backgroundColor: ARCH_PALETTE.pinCream,
                borderColor: "#7E6C59",
                color: ARCH_PALETTE.inkDark,
              }}
              title="Perkecil Tampilan 3D (-)"
              aria-label="Perkecil Peta 3D"
            >
              <Minus size={14} />
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveZone("all");
                setSelectedStep(null);
                cameraActionRef.current?.resetView();
              }}
              className="px-2 h-7 rounded border flex items-center gap-1 text-[10px] font-semibold shadow-sm transition-colors hover:bg-[#E2D3B3] cursor-pointer"
              style={{
                backgroundColor: ARCH_PALETTE.pinCream,
                borderColor: "#7E6C59",
                color: ARCH_PALETTE.inkDark,
              }}
              title="Reset Kamera ke Tampilan Penuh"
            >
              <RotateCcw size={11} />
              <span className="hidden sm:inline">Reset</span>
            </button>
            <button
              type="button"
              onClick={() => setShowZoneLabels((v) => !v)}
              className="px-2 h-7 rounded border flex items-center gap-1 text-[10px] font-semibold shadow-sm transition-colors cursor-pointer"
              style={{
                backgroundColor: showZoneLabels ? ARCH_PALETTE.emeraldAccent : ARCH_PALETTE.pinCream,
                borderColor: showZoneLabels ? ARCH_PALETTE.emeraldDark : "#7E6C59",
                color: showZoneLabels ? ARCH_PALETTE.pinCream : ARCH_PALETTE.inkDark,
              }}
              title="Tampilkan / Sembunyikan Label Nama Gedung"
            >
              <Tag size={11} />
              <span className="hidden sm:inline">Label</span>
            </button>
          </div>

          {/* Batang Skala Klasik (Schaal / Skala) */}
          <div className="pointer-events-none hidden sm:flex flex-col">
            <span
              className="text-[8.5px] font-serif font-semibold tracking-wider mb-0.5"
              style={{ color: ARCH_PALETTE.inkDark }}
            >
              schaal / skala · putar 360° &amp; klik pin untuk masuk
            </span>
            <div className="flex items-center border" style={{ borderColor: ARCH_PALETTE.inkDark, width: 120, height: 5 }}>
              <div className="flex-1 h-full" style={{ backgroundColor: ARCH_PALETTE.inkDark }} />
              <div className="flex-1 h-full" style={{ backgroundColor: ARCH_PALETTE.pinCream }} />
              <div className="flex-1 h-full" style={{ backgroundColor: ARCH_PALETTE.inkDark }} />
              <div className="flex-1 h-full" style={{ backgroundColor: ARCH_PALETTE.pinCream }} />
            </div>
          </div>
        </div>

        {/* Kompas Vintage Dinamis (Jarum Utara Mengikuti Orientasi Kamera 3D) */}
        <div
          className="pointer-events-none absolute bottom-11 md:bottom-4 right-4 z-20 flex flex-col items-center"
          title="Kompas Orientasi 3D"
        >
          <svg
            width="58"
            height="58"
            viewBox="0 0 80 80"
            className="drop-shadow-sm"
          >
            <circle cx="40" cy="40" r="35" fill="#FAF5E8" fillOpacity="0.92" stroke="#5E4E40" strokeWidth="1.6" />
            <circle cx="40" cy="40" r="29" fill="none" stroke="#8D7D6B" strokeWidth="0.8" strokeDasharray="2 2" />
            {/* Dial Berputar Mengikuti Kamera 3D */}
            <g transform="translate(40, 40)">
              <g ref={compassNeedleRef}>
                {/* Mata Angin Utama */}
                <line x1="0" y1="-25" x2="0" y2="25" stroke="#7E6C59" strokeWidth="1" />
                <line x1="-25" y1="0" x2="25" y2="0" stroke="#7E6C59" strokeWidth="1" />
                {/* Jarum Utara Royal Maroon & Cream */}
                <polygon points="0,-24 -5.5,-3 0,-7" fill="#7B1E26" />
                <polygon points="0,-24 5.5,-3 0,-7" fill="#A6343F" />
                {/* Jarum Selatan Deep Emerald */}
                <polygon points="0,24 -4.5,3 0,7" fill="#065F46" />
                <polygon points="0,24 4.5,3 0,7" fill="#2A6B4F" />
                <text
                  x="0"
                  y="-27"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="bold"
                  fill="#7B1E26"
                  fontFamily="serif"
                >
                  U
                </text>
              </g>
            </g>
            <circle cx="40" cy="40" r="3.2" fill="#2C241E" />
          </svg>
        </div>
      </div>

      {/* Panel Legenda Kanan (Desktop) & Bottom Drawer (Mobile) */}
      <VintageLegendPanel
        currentSceneId={currentSceneId}
        activeZone={activeZone}
        selectedStep={selectedStep}
        hoveredStep={hoveredStep}
        onSelectZone={handleSelectZone}
        onFocusCheckpoint={handleFocusCheckpoint}
        onHoverStep={handleHoverStep}
        onSelectScene={onSelectScene}
      />
    </div>
  );
}
