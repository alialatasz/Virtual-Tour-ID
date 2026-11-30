"use client";

import { ComponentRef, useEffect, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

export interface CameraActionRef {
  zoomIn: () => void;
  zoomOut: () => void;
  resetView: () => void;
}

interface CameraRig3DProps {
  flyToTarget: [number, number, number] | null;
  flyToTrigger: number;
  compassNeedleRef: React.RefObject<SVGGElement>;
  actionRef: React.MutableRefObject<CameraActionRef | null>;
}

const DEFAULT_CAMERA_POS = new THREE.Vector3(-1.5, 34, 34);
const DEFAULT_TARGET = new THREE.Vector3(-1.5, 0, 1);

export default function CameraRig3D({
  flyToTarget,
  flyToTrigger,
  compassNeedleRef,
  actionRef,
}: CameraRig3DProps) {
  const controlsRef = useRef<ComponentRef<typeof OrbitControls> | null>(null);
  const { camera } = useThree();

  const desiredTargetRef = useRef<THREE.Vector3>(DEFAULT_TARGET.clone());
  const desiredCameraRef = useRef<THREE.Vector3>(DEFAULT_CAMERA_POS.clone());
  const isAnimatingRef = useRef<boolean>(false);

  // Tangani fly-to saat user memilih ruangan/zona dari legenda
  useEffect(() => {
    if (!flyToTarget || flyToTrigger === 0) return;
    const [tx, ty, tz] = flyToTarget;
    desiredTargetRef.current.set(tx, ty, tz);
    desiredCameraRef.current.set(tx + 4, Math.max(13, ty + 14), tz + 14);
    isAnimatingRef.current = true;
  }, [flyToTarget, flyToTrigger]);

  // Ekspose tombol kontrol pojok (+, -, Reset) ke UI kartografi
  useEffect(() => {
    actionRef.current = {
      zoomIn: () => {
        if (!controlsRef.current) return;
        const offset = camera.position.clone().sub(controlsRef.current.target);
        const len = offset.length();
        const nextLen = Math.max(11, len * 0.78);
        offset.setLength(nextLen);
        desiredCameraRef.current.copy(controlsRef.current.target).add(offset);
        desiredTargetRef.current.copy(controlsRef.current.target);
        isAnimatingRef.current = true;
      },
      zoomOut: () => {
        if (!controlsRef.current) return;
        const offset = camera.position.clone().sub(controlsRef.current.target);
        const len = offset.length();
        const nextLen = Math.min(62, len * 1.25);
        offset.setLength(nextLen);
        desiredCameraRef.current.copy(controlsRef.current.target).add(offset);
        desiredTargetRef.current.copy(controlsRef.current.target);
        isAnimatingRef.current = true;
      },
      resetView: () => {
        desiredTargetRef.current.copy(DEFAULT_TARGET);
        desiredCameraRef.current.copy(DEFAULT_CAMERA_POS);
        isAnimatingRef.current = true;
      },
    };
  }, [actionRef, camera]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;

    // Animasi perpindahan kamera mulus & hentikan saat mendekat
    if (isAnimatingRef.current) {
      const alpha = 1 - Math.exp(-5.5 * delta);
      controls.target.lerp(desiredTargetRef.current, alpha);
      camera.position.lerp(desiredCameraRef.current, alpha);
      if (
        camera.position.distanceTo(desiredCameraRef.current) < 0.08 &&
        controls.target.distanceTo(desiredTargetRef.current) < 0.08
      ) {
        isAnimatingRef.current = false;
      }
      controls.update();
    }

    // Sinkronkan jarum kompas vintage secara real-time langsung via DOM transform (0 re-render)
    if (compassNeedleRef.current) {
      const dx = camera.position.x - controls.target.x;
      const dz = camera.position.z - controls.target.z;
      const azimuthRad = Math.atan2(dx, dz);
      const deg = -(azimuthRad * 180) / Math.PI;
      compassNeedleRef.current.setAttribute("transform", `rotate(${deg.toFixed(1)})`);
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      target={[-1.5, 0, 1]}
      enableDamping
      dampingFactor={0.07}
      minPolarAngle={0.18}
      maxPolarAngle={Math.PI / 2.38}
      minDistance={11}
      maxDistance={62}
      onStart={() => {
        isAnimatingRef.current = false;
      }}
    />
  );
}
