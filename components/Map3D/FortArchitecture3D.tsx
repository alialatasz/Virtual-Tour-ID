"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { Edges, Line } from "@react-three/drei";
import {
  ARCH_PALETTE,
  checkpoints3D,
  FortZoneKey,
  ROUTE_SEGMENTS_3D,
  to3DCoord,
} from "./fort3dConfig";

interface FortArchitecture3DProps {
  activeZone: FortZoneKey;
  hoveredZone: FortZoneKey | null;
  hoveredStep: number | null;
}

interface CutawayBoxProps {
  center: [number, number, number];
  size: [number, number, number]; // [width, wallHeight, depth]
  partitions?: number; // jumlah sekat ruangan di sumbu terpanjang
  partitionAxis?: "x" | "z";
  doorGapSide?: "N" | "S" | "E" | "W" | "NS" | "EW" | "none";
  roofAccent?: "terracotta-edge" | "joglo" | "none";
  highlighted?: boolean;
  dimmed?: boolean;
}

const WALL_THICKNESS = 0.22;
const CAP_THICKNESS = 0.09;

function CutawayWallSegment({
  position,
  size,
  highlighted,
  dimmed,
}: {
  position: [number, number, number];
  size: [number, number, number];
  highlighted?: boolean;
  dimmed?: boolean;
}) {
  const [w, h, d] = size;
  const wallColor = highlighted ? "#EBD4AE" : ARCH_PALETTE.limestoneLight;
  const opacity = dimmed ? 0.52 : 1;
  return (
    <group position={position}>
      {/* Badan dinding plester matte */}
      <mesh castShadow receiveShadow position={[0, h / 2, 0]}>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial
          color={wallColor}
          roughness={0.92}
          metalness={0}
          transparent={dimmed}
          opacity={opacity}
        />
        <Edges threshold={15} color={ARCH_PALETTE.inkEdge} />
      </mesh>
      {/* Potongan atas dinding (cutaway cap gelap arsitektural) */}
      <mesh castShadow position={[0, h + CAP_THICKNESS / 2, 0]}>
        <boxGeometry args={[w + 0.02, CAP_THICKNESS, d + 0.02]} />
        <meshStandardMaterial
          color={highlighted ? ARCH_PALETTE.crimsonActive : ARCH_PALETTE.cutawayCap}
          roughness={0.88}
          metalness={0}
          transparent={dimmed}
          opacity={opacity}
        />
        <Edges threshold={15} color={ARCH_PALETTE.inkEdge} />
      </mesh>
    </group>
  );
}

function CutawayRoomWing({
  center,
  size,
  partitions = 0,
  partitionAxis = "x",
  doorGapSide = "S",
  roofAccent = "none",
  highlighted = false,
  dimmed = false,
}: CutawayBoxProps) {
  const [cx, cy, cz] = center;
  const [w, h, d] = size;
  const gap = Math.min(1.1, (partitionAxis === "x" ? w : d) * 0.28);

  const renderSplitWall = (
    length: number,
    fixedPos: number,
    isHorizontal: boolean,
    hasGap: boolean
  ) => {
    if (!hasGap) {
      return (
        <CutawayWallSegment
          position={isHorizontal ? [0, 0, fixedPos] : [fixedPos, 0, 0]}
          size={isHorizontal ? [length, h, WALL_THICKNESS] : [WALL_THICKNESS, h, length]}
          highlighted={highlighted}
          dimmed={dimmed}
        />
      );
    }
    const segLen = Math.max(0.4, (length - gap) / 2);
    const offset = segLen / 2 + gap / 2;
    return (
      <>
        <CutawayWallSegment
          position={isHorizontal ? [-offset, 0, fixedPos] : [fixedPos, 0, -offset]}
          size={isHorizontal ? [segLen, h, WALL_THICKNESS] : [WALL_THICKNESS, h, segLen]}
          highlighted={highlighted}
          dimmed={dimmed}
        />
        <CutawayWallSegment
          position={isHorizontal ? [offset, 0, fixedPos] : [fixedPos, 0, offset]}
          size={isHorizontal ? [segLen, h, WALL_THICKNESS] : [WALL_THICKNESS, h, segLen]}
          highlighted={highlighted}
          dimmed={dimmed}
        />
      </>
    );
  };

  const partOffsets = useMemo(() => {
    if (partitions <= 0) return [];
    const span = partitionAxis === "x" ? w : d;
    const step = span / (partitions + 1);
    return Array.from({ length: partitions }, (_, i) => -span / 2 + step * (i + 1));
  }, [partitions, partitionAxis, w, d]);

  return (
    <group position={[cx, cy, cz]}>
      {/* Lantai ruangan matte (menyorot hangat saat hover/aktif) */}
      <mesh receiveShadow position={[0, 0.04, 0]}>
        <boxGeometry args={[w, 0.08, d]} />
        <meshStandardMaterial
          color={highlighted ? "#DFC394" : ARCH_PALETTE.limestoneMid}
          roughness={0.94}
          metalness={0}
          transparent={dimmed}
          opacity={dimmed ? 0.5 : 1}
        />
        <Edges threshold={15} color={ARCH_PALETTE.inkEdge} />
      </mesh>

      {/* Empat Dinding Cutaway */}
      {renderSplitWall(w, -d / 2, true, doorGapSide === "N" || doorGapSide === "NS")}
      {renderSplitWall(w, d / 2, true, doorGapSide === "S" || doorGapSide === "NS")}
      {renderSplitWall(d, -w / 2, false, doorGapSide === "W" || doorGapSide === "EW")}
      {renderSplitWall(d, w / 2, false, doorGapSide === "E" || doorGapSide === "EW")}

      {/* Sekat Partisi Ruang Dalam (Dollhouse Cells) */}
      {partOffsets.map((pos, idx) => {
        const innerLen = (partitionAxis === "x" ? d : w) * 0.68;
        const innerSize: [number, number, number] =
          partitionAxis === "x"
            ? [WALL_THICKNESS * 0.72, h * 0.86, innerLen]
            : [innerLen, h * 0.86, WALL_THICKNESS * 0.72];
        const innerPos: [number, number, number] =
          partitionAxis === "x" ? [pos, 0, -(d * 0.12)] : [-(w * 0.12), 0, pos];
        return (
          <CutawayWallSegment
            key={idx}
            position={innerPos}
            size={innerSize}
            highlighted={highlighted}
            dimmed={dimmed}
          />
        );
      })}

      {/* Aksen Potongan Atap Terakota */}
      {roofAccent === "terracotta-edge" && (
        <mesh castShadow position={[0, h + 0.16, -d / 2 + 0.42]} rotation={[0.35, 0, 0]}>
          <boxGeometry args={[w + 0.2, 0.14, 0.9]} />
          <meshStandardMaterial color={ARCH_PALETTE.terracottaRoof} roughness={0.9} metalness={0} />
          <Edges threshold={15} color={ARCH_PALETTE.inkEdge} />
        </mesh>
      )}

      {roofAccent === "joglo" && (
        <group position={[0, h + 0.05, 0]}>
          <mesh castShadow position={[0, 0.35, 0]} rotation={[0, Math.PI / 4, 0]}>
            <coneGeometry args={[Math.min(w, d) * 0.65, 0.85, 4]} />
            <meshStandardMaterial color={ARCH_PALETTE.terracottaRoof} roughness={0.92} metalness={0} />
            <Edges threshold={15} color={ARCH_PALETTE.inkEdge} />
          </mesh>
        </group>
      )}
    </group>
  );
}

// Bastion Sudut Poligonal dengan parapet bergaya Vauban
function BastionStructure({
  position,
  rotationY = 0,
  radius = 2.0,
  height = 1.25,
  highlighted = false,
  dimmed = false,
}: {
  position: [number, number, number];
  rotationY?: number;
  radius?: number;
  height?: number;
  highlighted?: boolean;
  dimmed?: boolean;
}) {
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, radius);
    s.lineTo(radius * 0.92, 0.15);
    s.lineTo(radius * 0.56, -radius * 0.82);
    s.lineTo(-radius * 0.56, -radius * 0.82);
    s.lineTo(-radius * 0.92, 0.15);
    s.closePath();
    return s;
  }, [radius]);

  const innerFloorShape = useMemo(() => {
    const s = new THREE.Shape();
    const r = radius * 0.72;
    s.moveTo(0, r);
    s.lineTo(r * 0.92, 0.12);
    s.lineTo(r * 0.56, -r * 0.82);
    s.lineTo(-r * 0.56, -r * 0.82);
    s.lineTo(-r * 0.92, 0.12);
    s.closePath();
    return s;
  }, [radius]);

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Dinding Bastion Utama */}
      <mesh castShadow receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
        <extrudeGeometry args={[shape, { depth: height, bevelEnabled: false }]} />
        <meshStandardMaterial
          color={highlighted ? "#E8CCA0" : ARCH_PALETTE.limestoneLight}
          roughness={0.92}
          metalness={0}
          transparent={dimmed}
          opacity={dimmed ? 0.5 : 1}
        />
        <Edges threshold={18} color={ARCH_PALETTE.inkEdge} />
      </mesh>
      {/* Cap Permukaan Cutaway / Dek Bastion */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, height + 0.06, 0]}>
        <extrudeGeometry args={[innerFloorShape, { depth: 0.08, bevelEnabled: false }]} />
        <meshStandardMaterial
          color={highlighted ? ARCH_PALETTE.crimsonActive : ARCH_PALETTE.cutawayCap}
          roughness={0.9}
          metalness={0}
        />
        <Edges threshold={18} color={ARCH_PALETTE.inkEdge} />
      </mesh>
    </group>
  );
}

// Pohon Ilustrasi Kartografi Matte (Nuansa Deep Emerald Museum)
function StylizedTree({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh castShadow position={[0, 0.28, 0]}>
        <cylinderGeometry args={[0.07, 0.11, 0.56, 6]} />
        <meshStandardMaterial color={ARCH_PALETTE.treeTrunk} roughness={0.95} />
      </mesh>
      <mesh castShadow position={[0, 0.72, 0]}>
        <icosahedronGeometry args={[0.42, 1]} />
        <meshStandardMaterial color={ARCH_PALETTE.treeLeafLight} roughness={0.92} metalness={0} flatShading />
        <Edges threshold={25} color={ARCH_PALETTE.inkEdge} />
      </mesh>
      <mesh castShadow position={[0.16, 0.58, 0.12]}>
        <icosahedronGeometry args={[0.28, 1]} />
        <meshStandardMaterial color={ARCH_PALETTE.treeLeafDark} roughness={0.92} metalness={0} flatShading />
        <Edges threshold={25} color={ARCH_PALETTE.inkEdge} />
      </mesh>
    </group>
  );
}

// Semak Pangkas & Pembatas Taman Emerald
function HeritageHedge({
  position,
  size = [2.2, 0.24, 0.42],
  rotationY = 0,
}: {
  position: [number, number, number];
  size?: [number, number, number];
  rotationY?: number;
}) {
  return (
    <mesh castShadow receiveShadow position={position} rotation={[0, rotationY, 0]}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={ARCH_PALETTE.emeraldHedge} roughness={0.94} metalness={0} />
      <Edges threshold={22} color={ARCH_PALETTE.inkEdge} />
    </mesh>
  );
}

// Miniatur Mobil Antik Koleksi Archaeological Park (#10 Rumah Perwira)
function VintageCarMiniature({
  position,
  rotationY = 0,
  bodyColor = "#7B1E26",
}: {
  position: [number, number, number];
  rotationY?: number;
  bodyColor?: string;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh castShadow position={[0, 0.12, 0]}>
        <boxGeometry args={[0.46, 0.16, 0.92]} />
        <meshStandardMaterial color={bodyColor} roughness={0.85} metalness={0.05} />
        <Edges threshold={20} color={ARCH_PALETTE.inkEdge} />
      </mesh>
      <mesh castShadow position={[0, 0.25, -0.05]}>
        <boxGeometry args={[0.38, 0.13, 0.52]} />
        <meshStandardMaterial color={ARCH_PALETTE.pinCream} roughness={0.88} />
        <Edges threshold={20} color={ARCH_PALETTE.inkEdge} />
      </mesh>
    </group>
  );
}

// Tiang Lampu Taman Klasik Kolonial
function LanternPost({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.42, 0]}>
        <cylinderGeometry args={[0.03, 0.045, 0.84, 6]} />
        <meshStandardMaterial color={ARCH_PALETTE.inkDark} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.88, 0]}>
        <octahedronGeometry args={[0.09, 0]} />
        <meshStandardMaterial color={ARCH_PALETTE.pinCream} roughness={0.7} />
      </mesh>
    </group>
  );
}

// Monumen Tiang Bendera Halaman Tengah Benteng
function CourtyardFlagpole({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh receiveShadow position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.36, 0.44, 0.16, 8]} />
        <meshStandardMaterial color={ARCH_PALETTE.cobblePlinth} roughness={0.92} />
        <Edges threshold={20} color={ARCH_PALETTE.inkEdge} />
      </mesh>
      <mesh castShadow position={[0, 1.35, 0]}>
        <cylinderGeometry args={[0.03, 0.045, 2.5, 8]} />
        <meshStandardMaterial color={ARCH_PALETTE.brassAccent} roughness={0.55} metalness={0.25} />
      </mesh>
      {/* Panji Dwiwarna Heritage (Maroon & Cream) */}
      <mesh castShadow position={[0.34, 2.38, 0]}>
        <boxGeometry args={[0.64, 0.16, 0.03]} />
        <meshStandardMaterial color={ARCH_PALETTE.maroonActive} roughness={0.85} />
      </mesh>
      <mesh castShadow position={[0.34, 2.22, 0]}>
        <boxGeometry args={[0.64, 0.16, 0.03]} />
        <meshStandardMaterial color={ARCH_PALETTE.pinCream} roughness={0.85} />
      </mesh>
    </group>
  );
}

export default function FortArchitecture3D({
  activeZone,
  hoveredZone,
  hoveredStep,
}: FortArchitecture3DProps) {
  const isZoneHighlighted = (zone: Exclude<FortZoneKey, "all">) =>
    hoveredZone === zone || activeZone === zone;

  const isZoneDimmed = (zone: Exclude<FortZoneKey, "all">) =>
    activeZone !== "all" && activeZone !== zone;

  // Rute 3D garis tinta klasik mengikuti 49 checkpoint
  const routeCurves = useMemo(() => {
    const byStep = new Map(checkpoints3D.map((cp) => [cp.step, cp]));
    return ROUTE_SEGMENTS_3D.map((seg) => ({
      elevate: seg.elevate,
      points: seg.steps
        .map((s) => {
          const cp = byStep.get(s);
          if (!cp) return null;
          return [cp.pos3D[0], cp.pos3D[1] - 0.12, cp.pos3D[2]] as [number, number, number];
        })
        .filter((p): p is [number, number, number] => p !== null),
    }));
  }, []);

  // Koordinat 3D struktur utama dipetakan akurat ke tourData.ts (1100 x 720)
  const posKaponier = to3DCoord(139, 149, 0.08);
  const posMakam = to3DCoord(415, 76, 0.08);
  const posChecker = to3DCoord(285, 434, 0.08);
  const posGerbang = to3DCoord(68, 636, 0.08);
  const posPerempatan = to3DCoord(430, 415, 0.06);
  const posMaket = to3DCoord(540, 253, 0.08);
  const posSayapBarat = to3DCoord(579, 375, 0.08);
  const posPaardenstal = to3DCoord(712, 82, 0.08);
  const posBastionTL = to3DCoord(996, 142, 0.08);
  const posBlok7 = to3DCoord(956, 246, 0.08);
  const posMainGate = to3DCoord(1019, 369, 0.08);
  const posAviaryEast = to3DCoord(994, 558, 0.08);
  const posAviarySouth = to3DCoord(892, 625, 0.08);
  const posBarakNorth = to3DCoord(755, 288, 0.08);
  const posHallJembatan = to3DCoord(725, 289, 0.08);
  const posRumahPerwira = to3DCoord(830, 452, 0.08);
  const posMushola = to3DCoord(636, 485, 0.08);
  const posBastionBL = to3DCoord(540, 565, 0.08);
  const posLt2Barak = to3DCoord(704, 422, 1.45);
  const posIntiCourtyard = to3DCoord(780, 385, 0.02);

  // Lokasi pohon artistik di taman luar & halaman (tidak menutupi pin angka)
  const treeCoords: [number, number, number, number][] = [
    [-19, 0, 12, 0.9], [-21, 0, 8, 1.0], [-14, 0, 6.5, 0.85], [-16, 0, 11.5, 0.78],
    [-9.5, 0, -10.5, 1.05], [-3.5, 0, -12.5, 0.95], [-9.2, 0, -14.2, 0.82],
    [-19.5, 0, -5.5, 0.92], [-15.2, 0, -11.5, 0.88], [3.5, 0, -13.5, 0.85],
    [13.5, 0, -13.0, 0.95], [22.8, 0, -5.5, 0.88], [22.5, 0, 5.5, 0.92],
    [-3.0, 0, 9.8, 0.9], [2.5, 0, 12.2, 0.82], [11.5, 0, 4.5, 0.75],
  ];

  // Garis penghubung Sayap Benteng (580,392) <-> Kaponier (180,152) sebagai jalan lurus keras
  const straightStart = to3DCoord(580, 392, 0.05);
  const straightEnd = to3DCoord(180, 152, 0.05);
  const straightMid: [number, number, number] = [
    (straightStart[0] + straightEnd[0]) / 2,
    0.05,
    (straightStart[2] + straightEnd[2]) / 2,
  ];
  const straightAngle = Math.atan2(
    straightStart[0] - straightEnd[0],
    straightStart[2] - straightEnd[2]
  );
  const straightLen = Math.hypot(
    straightStart[0] - straightEnd[0],
    straightStart[2] - straightEnd[2]
  );

  return (
    <group>
      {/* Alas Diorama Kayu Mahoni & Bingkai Kuningan Klasik Museum */}
      <group position={[0.6, -0.32, 0.2]}>
        <mesh receiveShadow position={[0, 0, 0]}>
          <boxGeometry args={[54, 0.42, 35.5]} />
          <meshStandardMaterial color={ARCH_PALETTE.dioramaWood} roughness={0.85} metalness={0.08} />
          <Edges threshold={15} color="#261611" />
        </mesh>
        {/* Lis Bingkai Kuningan Mewah di Bibir Alas Diorama */}
        <mesh position={[0, 0.22, 0]}>
          <boxGeometry args={[54.25, 0.05, 35.75]} />
          <meshStandardMaterial color={ARCH_PALETTE.brassAccent} roughness={0.62} metalness={0.28} />
        </mesh>
        {/* Plakat Kuningan Depan Maket */}
        <mesh position={[0, 0.04, 17.8]}>
          <boxGeometry args={[4.6, 0.22, 0.08]} />
          <meshStandardMaterial color={ARCH_PALETTE.brassAccent} roughness={0.5} metalness={0.35} />
        </mesh>
      </group>

      {/* Bidang Tanah Perkamen Utama */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
        <planeGeometry args={[120, 90]} />
        <meshStandardMaterial color={ARCH_PALETTE.parchmentBg} roughness={0.96} metalness={0} />
      </mesh>

      {/* Papan Dasar Perkamen Alas Kawasan di atas Mahoni */}
      <mesh receiveShadow position={[0.6, -0.04, 0.2]}>
        <boxGeometry args={[52.4, 0.08, 34.0]} />
        <meshStandardMaterial color={ARCH_PALETTE.parchmentPanel} roughness={0.94} metalness={0} />
        <Edges threshold={20} color="#968168" />
      </mesh>

      {/* Hamparan Rumput Kawasan Benteng & Jalan Batu Masuk */}
      <mesh receiveShadow position={[-11.5, 0.01, 5.5]}>
        <boxGeometry args={[17, 0.06, 13.5]} />
        <meshStandardMaterial color={ARCH_PALETTE.lawnOlive} roughness={0.95} metalness={0} />
        <Edges threshold={20} color="#8D8B6C" />
      </mesh>

      {/* Plaza Batu Masuk Gerbang Utama & Checker Gate */}
      <mesh receiveShadow position={[posGerbang[0], 0.03, posGerbang[2]]}>
        <boxGeometry args={[3.4, 0.06, 2.8]} />
        <meshStandardMaterial color={ARCH_PALETTE.cobblePlinth} roughness={0.94} />
        <Edges threshold={20} color="#7C6A55" />
      </mesh>
      <mesh receiveShadow position={[posChecker[0], 0.03, posChecker[2]]}>
        <boxGeometry args={[3.6, 0.06, 3.0]} />
        <meshStandardMaterial color={ARCH_PALETTE.cobblePlinth} roughness={0.94} />
        <Edges threshold={20} color="#7C6A55" />
      </mesh>

      {/* Taman Memorial & Pemakaman Utara */}
      <mesh receiveShadow position={to3DCoord(415, 95, 0.01)}>
        <boxGeometry args={[7.4, 0.07, 6.8]} />
        <meshStandardMaterial color={ARCH_PALETTE.lawnOlive} roughness={0.95} metalness={0} />
        <Edges threshold={20} color="#8D8B6C" />
      </mesh>

      {/* Undakan Talud Batu Klasik Menggantikan Sungai Parit (Bersih & Kering) */}
      <group position={posIntiCourtyard}>
        <mesh receiveShadow position={[0, -0.02, 0.6]}>
          <boxGeometry args={[21.4, 0.08, 24.0]} />
          <meshStandardMaterial color={ARCH_PALETTE.cobblePlinth} roughness={0.95} metalness={0} />
          <Edges threshold={20} color="#7D6B57" />
        </mesh>
      </group>

      {/* Plinth Lapangan & Halaman Inti Benteng */}
      <mesh receiveShadow position={posIntiCourtyard}>
        <boxGeometry args={[19.2, 0.14, 22.0]} />
        <meshStandardMaterial color={ARCH_PALETTE.courtyardStone} roughness={0.95} metalness={0} />
        <Edges threshold={15} color={ARCH_PALETTE.inkEdge} />
      </mesh>
      {/* Rumput Lapangan Tengah Dalam */}
      <mesh receiveShadow position={to3DCoord(775, 360, 0.06)}>
        <boxGeometry args={[9.4, 0.06, 9.6]} />
        <meshStandardMaterial color={ARCH_PALETTE.lawnOlive} roughness={0.95} metalness={0} />
        <Edges threshold={20} color="#8D8B6C" />
      </mesh>
      {/* Monumen Tiang Bendera Halaman Tengah + Panji Heritage */}
      <CourtyardFlagpole position={to3DCoord(775, 342, 0.1)} />

      {/* Koridor Jalan Lurus Sayap Benteng <-> Kaponier */}
      <mesh receiveShadow position={straightMid} rotation={[0, straightAngle, 0]}>
        <boxGeometry args={[1.1, 0.07, straightLen]} />
        <meshStandardMaterial color={ARCH_PALETTE.pathStone} roughness={0.95} />
        <Edges threshold={20} color="#8E7A61" />
      </mesh>

      {/* ========================================================== */}
      {/* ZONA 1: GERBANG LUAR, CHECKER GATE, PEREMPATAN & MAKAM      */}
      {/* ========================================================== */}
      <CutawayRoomWing
        center={posGerbang}
        size={[2.2, 0.72, 1.8]}
        partitions={1}
        doorGapSide="NS"
        highlighted={isZoneHighlighted("akses-makam") || hoveredStep === 1}
        dimmed={isZoneDimmed("akses-makam")}
      />
      <CutawayRoomWing
        center={posChecker}
        size={[2.4, 0.85, 2.0]}
        partitions={1}
        doorGapSide="EW"
        roofAccent="terracotta-edge"
        highlighted={isZoneHighlighted("akses-makam") || hoveredStep === 5}
        dimmed={isZoneDimmed("akses-makam")}
      />
      {/* Plaza Bundaran Perempatan Pertama */}
      <mesh receiveShadow position={posPerempatan}>
        <cylinderGeometry args={[1.05, 1.15, 0.12, 24]} />
        <meshStandardMaterial
          color={hoveredStep === 7 ? "#D8B584" : ARCH_PALETTE.pathStone}
          roughness={0.92}
        />
        <Edges threshold={20} color={ARCH_PALETTE.inkEdge} />
      </mesh>

      {/* Makam Ulama & Monumen Joglo (#4) */}
      <CutawayRoomWing
        center={posMakam}
        size={[3.8, 0.9, 2.8]}
        partitions={1}
        doorGapSide="S"
        roofAccent="joglo"
        highlighted={isZoneHighlighted("akses-makam") || hoveredStep === 13}
        dimmed={isZoneDimmed("akses-makam")}
      />

      {/* ========================================================== */}
      {/* ZONA 2: RUANG MAKET, SAYAP BENTENG & KAPONIER (#15 - #16)  */}
      {/* ========================================================== */}
      <CutawayRoomWing
        center={posMaket}
        size={[3.7, 0.95, 2.7]}
        partitions={1}
        doorGapSide="S"
        highlighted={isZoneHighlighted("sayap-kaponier") || hoveredStep === 9}
        dimmed={isZoneDimmed("sayap-kaponier")}
      />
      {/* Meja Miniatur Maket di tengah Ruang Literasi */}
      <mesh castShadow position={[posMaket[0], 0.35, posMaket[2]]}>
        <boxGeometry args={[1.2, 0.42, 0.9]} />
        <meshStandardMaterial color={ARCH_PALETTE.terracottaRoof} roughness={0.88} />
        <Edges threshold={15} color={ARCH_PALETTE.inkEdge} />
      </mesh>

      {/* Sayap Benteng (Fasad Barat & Terowongan) */}
      <CutawayRoomWing
        center={posSayapBarat}
        size={[2.6, 1.3, 3.4]}
        partitions={2}
        partitionAxis="z"
        doorGapSide="EW"
        roofAccent="terracotta-edge"
        highlighted={isZoneHighlighted("sayap-kaponier") || hoveredStep === 10 || hoveredStep === 38}
        dimmed={isZoneDimmed("sayap-kaponier")}
      />

      {/* Ruangan Kaponier — Makutoromo (#16) di Penjuru Utara */}
      <CutawayRoomWing
        center={posKaponier}
        size={[7.4, 1.08, 2.8]}
        partitions={5}
        partitionAxis="x"
        doorGapSide="S"
        roofAccent="terracotta-edge"
        highlighted={isZoneHighlighted("sayap-kaponier") || hoveredStep === 48 || hoveredStep === 49}
        dimmed={isZoneDimmed("sayap-kaponier")}
      />

      {/* ========================================================== */}
      {/* ZONA 3: LINGKAR UTARA - TIMUR (#5, #6, #7, #8)             */}
      {/* ========================================================== */}
      {/* Paardenstal / Platter Cafe (#5) */}
      <CutawayRoomWing
        center={posPaardenstal}
        size={[6.6, 1.05, 2.4]}
        partitions={4}
        partitionAxis="x"
        doorGapSide="EW"
        roofAccent="terracotta-edge"
        highlighted={isZoneHighlighted("lingkar-utara-timur") || hoveredStep === 15 || hoveredStep === 16}
        dimmed={isZoneDimmed("lingkar-utara-timur")}
      />

      {/* Bastion Timur Laut (#6) */}
      <BastionStructure
        position={posBastionTL}
        rotationY={-Math.PI / 4}
        radius={1.9}
        height={1.32}
        highlighted={isZoneHighlighted("lingkar-utara-timur") || hoveredStep === 18 || hoveredStep === 19}
        dimmed={isZoneDimmed("lingkar-utara-timur")}
      />

      {/* Blok Timur Penjara (#7 - Upcoming, warna netral pudar) */}
      <CutawayRoomWing
        center={posBlok7}
        size={[2.0, 0.85, 2.4]}
        partitions={2}
        partitionAxis="z"
        doorGapSide="E"
        dimmed={true}
      />

      {/* Main Gate Gerbang Utama Lama & Sinema (#8) */}
      <CutawayRoomWing
        center={posMainGate}
        size={[2.2, 1.35, 2.8]}
        partitions={1}
        partitionAxis="z"
        doorGapSide="EW"
        roofAccent="terracotta-edge"
        highlighted={isZoneHighlighted("lingkar-utara-timur") || hoveredStep === 23}
        dimmed={isZoneDimmed("lingkar-utara-timur")}
      />

      {/* ========================================================== */}
      {/* ZONA 4: SAYAP TENGGARA — AVIARY BEKAS PENJARA (#9)         */}
      {/* ========================================================== */}
      <CutawayRoomWing
        center={posAviaryEast}
        size={[2.7, 1.1, 7.6]}
        partitions={5}
        partitionAxis="z"
        doorGapSide="NS"
        highlighted={isZoneHighlighted("aviary") || (hoveredStep !== null && hoveredStep >= 25 && hoveredStep <= 27)}
        dimmed={isZoneDimmed("aviary")}
      />
      <CutawayRoomWing
        center={posAviarySouth}
        size={[8.2, 1.1, 3.2]}
        partitions={5}
        partitionAxis="x"
        doorGapSide="EW"
        highlighted={isZoneHighlighted("aviary") || (hoveredStep !== null && hoveredStep >= 28 && hoveredStep <= 30)}
        dimmed={isZoneDimmed("aviary")}
      />

      {/* ========================================================== */}
      {/* ZONA 5: KOMPLEKS INTI — BARAK, HALL, PERWIRA, MUSHOLA, BL   */}
      {/* ========================================================== */}
      {/* Lorong Barak Tamtama Kembar (#11) */}
      <CutawayRoomWing
        center={posBarakNorth}
        size={[9.2, 1.15, 2.5]}
        partitions={6}
        partitionAxis="x"
        doorGapSide="EW"
        highlighted={isZoneHighlighted("inti-barak-bastion") || hoveredStep === 32 || hoveredStep === 33}
        dimmed={isZoneDimmed("inti-barak-bastion")}
      />

      {/* Hall & Jembatan Penghubung (#12) di Lantai Atas */}
      <group position={posHallJembatan}>
        <mesh castShadow receiveShadow position={[0, 1.25, 0]}>
          <boxGeometry args={[1.6, 0.22, 3.6]} />
          <meshStandardMaterial
            color={isZoneHighlighted("inti-barak-bastion") ? ARCH_PALETTE.terracottaRoof : ARCH_PALETTE.cutawayCap}
            roughness={0.88}
          />
          <Edges threshold={15} color={ARCH_PALETTE.inkEdge} />
        </mesh>
        {/* Pagar Jembatan Layang */}
        <mesh position={[-0.75, 1.5, 0]}>
          <boxGeometry args={[0.08, 0.3, 3.5]} />
          <meshStandardMaterial color={ARCH_PALETTE.inkDark} roughness={0.9} />
        </mesh>
        <mesh position={[0.75, 1.5, 0]}>
          <boxGeometry args={[0.08, 0.3, 3.5]} />
          <meshStandardMaterial color={ARCH_PALETTE.inkDark} roughness={0.9} />
        </mesh>
      </group>

      {/* Lantai 2 Barak Cutaway Terbuka (Elevasi Tingkat 2: 45-46) */}
      <CutawayRoomWing
        center={posLt2Barak}
        size={[3.9, 0.85, 3.2]}
        partitions={3}
        partitionAxis="x"
        doorGapSide="N"
        highlighted={isZoneHighlighted("inti-barak-bastion") || hoveredStep === 45 || hoveredStep === 46}
        dimmed={isZoneDimmed("inti-barak-bastion")}
      />
      {/* Pilar penyangga dek Lantai 2 */}
      {[-1.5, 0, 1.5].map((px, i) => (
        <mesh key={i} castShadow position={[posLt2Barak[0] + px, 0.72, posLt2Barak[2]]}>
          <cylinderGeometry args={[0.1, 0.12, 1.4, 8]} />
          <meshStandardMaterial color={ARCH_PALETTE.cutawayCap} roughness={0.9} />
        </mesh>
      ))}

      {/* Rumah Perwira / Archaeological Park (#10) */}
      <CutawayRoomWing
        center={posRumahPerwira}
        size={[5.8, 0.82, 4.4]}
        partitions={3}
        partitionAxis="x"
        doorGapSide="N"
        highlighted={isZoneHighlighted("inti-barak-bastion") || (hoveredStep !== null && hoveredStep >= 39 && hoveredStep <= 42)}
        dimmed={isZoneDimmed("inti-barak-bastion")}
      />
      {/* Gazebo Segi Delapan, Koleksi Mobil Klasik & Sumur Kolonial di Archaeological Park */}
      <mesh castShadow position={[posRumahPerwira[0] + 0.8, 0.45, posRumahPerwira[2] + 0.4]}>
        <cylinderGeometry args={[0.55, 0.55, 0.5, 8]} />
        <meshStandardMaterial color={ARCH_PALETTE.terracottaRoof} roughness={0.9} />
        <Edges threshold={15} color={ARCH_PALETTE.inkEdge} />
      </mesh>
      <VintageCarMiniature
        position={[posRumahPerwira[0] - 1.55, 0.09, posRumahPerwira[2] + 0.65]}
        rotationY={0.22}
        bodyColor={ARCH_PALETTE.maroonActive}
      />
      <VintageCarMiniature
        position={[posRumahPerwira[0] - 1.45, 0.09, posRumahPerwira[2] - 0.72]}
        rotationY={-0.12}
        bodyColor={ARCH_PALETTE.emeraldDark}
      />
      <mesh castShadow position={[posRumahPerwira[0] + 1.65, 0.24, posRumahPerwira[2] - 0.85]}>
        <cylinderGeometry args={[0.28, 0.32, 0.34, 12]} />
        <meshStandardMaterial color={ARCH_PALETTE.cobblePlinth} roughness={0.9} />
        <Edges threshold={15} color={ARCH_PALETTE.inkEdge} />
      </mesh>

      {/* Mushola / Bekas Dapur (#13) + Cerobong Asap Bata + Anak Tangga ke Lt. 2 */}
      <CutawayRoomWing
        center={posMushola}
        size={[3.0, 1.05, 2.2]}
        partitions={2}
        partitionAxis="x"
        doorGapSide="EW"
        highlighted={isZoneHighlighted("inti-barak-bastion") || hoveredStep === 36}
        dimmed={isZoneDimmed("inti-barak-bastion")}
      />
      <mesh castShadow position={[posMushola[0] - 0.8, 1.15, posMushola[2] - 0.5]}>
        <boxGeometry args={[0.45, 2.1, 0.45]} />
        <meshStandardMaterial color={ARCH_PALETTE.terracottaRoof} roughness={0.9} />
        <Edges threshold={15} color={ARCH_PALETTE.inkEdge} />
      </mesh>
      {/* Anak Tangga Batu menuju Selasar Lantai 2 Barak */}
      {[0, 1, 2, 3].map((stepIdx) => (
        <mesh
          key={stepIdx}
          castShadow
          position={[posMushola[0] + 1.65 + stepIdx * 0.24, 0.22 + stepIdx * 0.24, posMushola[2] - 0.65]}
        >
          <boxGeometry args={[0.3, 0.22, 0.75]} />
          <meshStandardMaterial color={ARCH_PALETTE.cobblePlinth} roughness={0.92} />
          <Edges threshold={18} color={ARCH_PALETTE.inkEdge} />
        </mesh>
      ))}

      {/* Bastion Barat Laut (#14 - Gaya Vauban Zig-Zag) */}
      <BastionStructure
        position={posBastionBL}
        rotationY={(Math.PI * 3) / 4}
        radius={1.95}
        height={1.32}
        highlighted={isZoneHighlighted("inti-barak-bastion") || hoveredStep === 44}
        dimmed={isZoneDimmed("inti-barak-bastion")}
      />

      {/* Dekorasi Taman, Semak Pangkas Emerald & Lampu Kolonial */}
      <HeritageHedge position={[posIntiCourtyard[0] - 6.2, 0.16, posIntiCourtyard[2] - 11.4]} size={[5.2, 0.26, 0.48]} />
      <HeritageHedge position={[posIntiCourtyard[0] + 5.8, 0.16, posIntiCourtyard[2] - 11.4]} size={[5.2, 0.26, 0.48]} />
      <HeritageHedge position={[posIntiCourtyard[0] - 10.1, 0.16, posIntiCourtyard[2] - 5.2]} size={[0.48, 0.26, 4.6]} />
      <HeritageHedge position={[posIntiCourtyard[0] + 10.1, 0.16, posIntiCourtyard[2] - 5.2]} size={[0.48, 0.26, 4.6]} />
      <HeritageHedge position={[posMakam[0], 0.16, posMakam[2] + 2.4]} size={[3.6, 0.22, 0.42]} />
      <HeritageHedge position={[posPerempatan[0] - 1.7, 0.16, posPerempatan[2] - 0.8]} size={[0.5, 0.22, 1.4]} rotationY={0.4} />
      <HeritageHedge position={[posKaponier[0] + 0.5, 0.16, posKaponier[2] + 2.0]} size={[4.2, 0.22, 0.42]} />

      <LanternPost position={[posPerempatan[0] + 1.25, 0.06, posPerempatan[2] + 0.9]} />
      <LanternPost position={[posPerempatan[0] - 1.25, 0.06, posPerempatan[2] - 0.9]} />
      <LanternPost position={[posChecker[0] - 1.4, 0.06, posChecker[2] + 1.2]} />
      <LanternPost position={[posMakam[0] - 2.3, 0.06, posMakam[2] + 1.9]} />
      <LanternPost position={[posSayapBarat[0] - 1.7, 0.06, posSayapBarat[2] - 1.8]} />
      <LanternPost position={[posMainGate[0] + 1.6, 0.06, posMainGate[2] + 1.7]} />

      {/* ========================================================== */}
      {/* RUTE JALUR 3D & POHON KARTORGRAFI                           */}
      {/* ========================================================== */}
      {routeCurves.map((rc, idx) =>
        rc.points.length >= 2 ? (
          <Line
            key={idx}
            points={rc.points}
            color={rc.elevate ? ARCH_PALETTE.crimsonActive : "#5E4E40"}
            lineWidth={1.8}
            dashed
            dashSize={0.42}
            gapSize={0.28}
          />
        ) : null
      )}

      {treeCoords.map(([tx, ty, tz, sc], idx) => (
        <StylizedTree key={idx} position={[tx, ty, tz]} scale={sc} />
      ))}
    </group>
  );
}
