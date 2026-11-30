"use client";

import { useEffect, useState, useRef } from "react";
import { SceneData } from "@/lib/tourData";
import { Loader2 } from "lucide-react";

declare global {
  interface Window {
    AFRAME?: any;
    __onTourSceneChange?: (sceneId: string) => void;
    __onTourInfoHotspotClick?: (dataId: string, tab: 'history' | 'current') => void;
  }
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}

interface Props {
  scene: SceneData;
  onSceneChange?: (sceneId: string) => void;
  onHotspotClick?: (id: string, tab: 'history'|'current') => void;
  isGyroEnabled?: boolean;
}

const getScenePlaceholder = (scene: SceneData) => {
  const map: Record<string, string> = {
    "r01-gerbang": "/gambar/thumb-r01-gerbang-1.jpg",
    "r01-gerbang-2": "/gambar/thumb-r01-gerbang-2.jpg",
    "r01-gerbang-3": "/gambar/thumb-r01-gerbang-3.jpg",
    "r01-gerbang-4": "/gambar/thumb-r01-gerbang-4.jpg",
    "r02-checker-gate": "/gambar/thumb-r02-checker-gate-1.jpg",
    "r02-checker-gate-2": "/gambar/thumb-r02-checker-gate-2.jpg",
    "r03-perempatan-pertama": "/gambar/thumb-r03-perempatan.jpg",
    "r03-lanjut-maju": "/gambar/thumb-r03-lanjut-maju.jpg",
    "r04-miniatur-denah": "/gambar/thumb-r04-miniatur.jpg",
    "r05-lanjut-dari-miniatur": "/gambar/thumb-r05-lanjut-miniatur.jpg",
    "r06-belok-kiri": "/gambar/thumb-r06-belok-kiri.jpg",
    "r07-menuju-pemakaman": "/gambar/thumb-r07-menuju-makam.jpg",
    "r08-pemakaman": "/gambar/thumb-r08-pemakaman.jpg",
    "r09-menuju-platter-cafe": "/gambar/thumb-r09-menuju-platter.jpg",
    "r10-platter-cafe": "/gambar/thumb-r10-platter.jpg",
    "r11-dalam-platter-cafe": "/gambar/thumb-r11-dalam-platter.jpg",
    "r12-menuju-bastion-timur-laut": "/gambar/thumb-r12-menuju-bastion.jpg",
    "r13-bastion-timur-laut": "/gambar/thumb-r13-bastion.jpg",
    "r14-isi-bastion-timur-laut": "/gambar/thumb-r14-isi-bastion.jpg",
    "r15-menuju-main-gate-sinema": "/gambar/thumb-r15-menuju-main-gate.jpg",
    "r16-menuju-main-gate-sinema2": "/gambar/thumb-r16-menuju-main-gate-2.jpg",
    "r17-menuju-main-gate-sinema3": "/gambar/thumb-r17-menuju-main-gate-3.jpg",
    "r18-main-gate-sinema": "/gambar/thumb-r18-main-gate-sinema.jpg",
    "r19-menuju-aviary": "/gambar/thumb-r19-menuju-aviary.jpg",
    "r20-loket-tiket-aviary": "/gambar/thumb-r20-loket-aviary.jpg",
    "r21-isi-aviary": "/gambar/thumb-r21-isi-aviary.jpg",
    "r22-isi-aviary2": "/gambar/thumb-r22-isi-aviary2.jpg",
    "r23-isi-aviary3": "/gambar/thumb-r23-isi-aviary3.jpg",
    "r24-isi-aviary-4": "/gambar/thumb-r24-isi-aviary4.jpg",
    "r25-isi-aviary5": "/gambar/thumb-r25-isi-aviary5.jpg",
    "r26-menuju-barak": "/gambar/thumb-r26-menuju-barak.jpg",
    "r27-isi-barak": "/gambar/thumb-r27-isi-barak.jpg",
    "r28-isi-barak2": "/gambar/thumb-r28-isi-barak2.jpg",
    "r29-isi-barak-hall-jembatan": "/gambar/thumb-r29-hall-jembatan.jpg",
    "r30-isi-barak-menuju-mushola": "/gambar/thumb-r30-menuju-mushola.jpg",
    "r31-mushola-bekas-dapur": "/gambar/thumb-r31-mushola.jpg",
    "r32-menuju-keluar-ke-sayap-benteng": "/gambar/thumb-r32-keluar-sayap.jpg",
    "r33-sayap-benteng": "/gambar/thumb-r33-sayap-benteng.jpg",
    "r34-menuju-rumah-perwira": "/gambar/thumb-r34-menuju-rumah-perwira.jpg",
    "r35-isi-rumah-perwira": "/gambar/thumb-r35-isi-rumah-perwira.jpg",
    "r36-isi-rumah-perwira2": "/gambar/thumb-r36-isi-rumah-perwira2.jpg",
    "r37-isi-rumah-perwira3": "/gambar/thumb-r37-isi-rumah-perwira3.jpg",
    "r38-dari-mushola-menuju-bastion-barat-laut": "/gambar/thumb-r38-menuju-bastion-bl.jpg",
    "r39-bastion-barat-laut": "/gambar/thumb-r39-bastion-bl.jpg",
    "r40-menuju-lantai2-barak": "/gambar/thumb-r40-menuju-lt2.jpg",
    "r41-isi-lantai2-barak": "/gambar/thumb-r41-isi-lt2.jpg",
    "r42-dari-sayap-benteng-menuju-kaponier": "/gambar/thumb-r42-menuju-kaponier.jpg",
    "r43-isi-kaponier": "/gambar/thumb-r43-isi-kaponier.jpg",
    "r44-isi-kaponier2": "/gambar/thumb-r44-isi-kaponier2.jpg",
    "lapangan-utama": "/gambar/thumb-r01-gerbang-1.jpg",
  };
  return map[scene.id] || scene.imgAfter || "/gambar/thumb-r01-gerbang-1.jpg";
};

export default function AFrameViewer({ scene, onSceneChange, onHotspotClick, isGyroEnabled = false }: Props) {
  const [isMounted, setIsMounted] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const onSceneChangeRef = useRef(onSceneChange);
  const onHotspotClickRef = useRef(onHotspotClick);
  const lastLoadedSceneIdRef = useRef<string>("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsMobile(window.innerWidth < 768);
      const handleResize = () => setIsMobile(window.innerWidth < 768);
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const cam = document.querySelector("a-camera");
      if (cam) {
        cam.setAttribute(
          "look-controls",
          `reverseMouseDrag: true; touchEnabled: true; mouseEnabled: true; magicWindowTrackingEnabled: ${isGyroEnabled ? "true" : "false"}`
        );
      }
    }
  }, [isGyroEnabled]);

  const placeholderSrc = getScenePlaceholder(scene);

  useEffect(() => {
    onSceneChangeRef.current = onSceneChange;
  }, [onSceneChange]);

  useEffect(() => {
    onHotspotClickRef.current = onHotspotClick;
  }, [onHotspotClick]);

  // Daftarkan global callback agar komponen A-Frame bisa memicu perpindahan scene & info hotspot React secara andal
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.__onTourSceneChange = (targetScene: string) => {
        if (onSceneChangeRef.current) {
          onSceneChangeRef.current(targetScene);
        }
      };
      window.__onTourInfoHotspotClick = (dataId: string, tab: 'history' | 'current') => {
        if (onHotspotClickRef.current) {
          onHotspotClickRef.current(dataId, tab);
        }
      };
    }
    return () => {
      if (typeof window !== "undefined") {
        delete window.__onTourSceneChange;
        delete window.__onTourInfoHotspotClick;
      }
    };
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      require("aframe");
      
      // Mendaftarkan komponen klik & sentuh khusus untuk hotspot dengan debounce
      if (typeof window.AFRAME !== 'undefined' && !window.AFRAME.components['cursor-listener']) {
        window.AFRAME.registerComponent('cursor-listener', {
          init: function () {
            const el = this.el;
            let lastClickTime = 0;

            const handleAction = (evt?: any) => {
              if (evt && evt.stopPropagation) evt.stopPropagation();
              const now = Date.now();
              if (now - lastClickTime < 500) return;
              lastClickTime = now;

              const infoId = el.getAttribute('data-info-id');
              if (infoId && typeof window !== 'undefined' && window.__onTourInfoHotspotClick) {
                window.__onTourInfoHotspotClick(infoId, 'history');
                return;
              }

              const target = el.getAttribute('data-target');
              if (target && typeof window !== 'undefined' && window.__onTourSceneChange) {
                // Efek Street View: Kamera meluncur maju ke depan
                const camera = document.querySelector('a-camera');
                if (camera) {
                  camera.setAttribute('animation__rush', 'property: position; to: 0 0 -2.5; dur: 350; easing: easeInQuad');
                }
                window.__onTourSceneChange(target);
              }
            };

            el.addEventListener('click', handleAction);
            el.addEventListener('touchend', (e: any) => {
              handleAction(e);
            });
            el.addEventListener('mouseenter', () => {
              document.body.style.cursor = 'pointer';
            });
            el.addEventListener('mouseleave', () => {
              document.body.style.cursor = 'default';
            });
          }
        });
      }

      // Mendaftarkan kontrol rotasi keyboard (panah kanan-kiri-atas-bawah)
      if (typeof window.AFRAME !== 'undefined' && !window.AFRAME.components['keyboard-rotate']) {
        window.AFRAME.registerComponent('keyboard-rotate', {
          init: function () {
            this.onKeyDown = (e: KeyboardEvent) => {
              if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
                e.preventDefault();
                const lookControls = (this as any).el.components['look-controls'];
                if (lookControls && lookControls.yawObject && lookControls.pitchObject) {
                  const rotSpeed = 0.06;
                  if (e.key === 'ArrowLeft') {
                    lookControls.yawObject.rotation.y += rotSpeed;
                  } else if (e.key === 'ArrowRight') {
                    lookControls.yawObject.rotation.y -= rotSpeed;
                  } else if (e.key === 'ArrowUp') {
                    lookControls.pitchObject.rotation.x = Math.min(lookControls.pitchObject.rotation.x + rotSpeed, Math.PI / 2.2);
                  } else if (e.key === 'ArrowDown') {
                    lookControls.pitchObject.rotation.x = Math.max(lookControls.pitchObject.rotation.x - rotSpeed, -Math.PI / 2.2);
                  }
                }
              }
            };
            window.addEventListener('keydown', this.onKeyDown);
          },
          remove: function () {
            if (this.onKeyDown) {
              window.removeEventListener('keydown', this.onKeyDown);
            }
          }
        });
      }

      // Patch look-controls agar di HP bisa geser bebas 360 derajat (atas, bawah, kanan, kiri)
      if (typeof window.AFRAME !== 'undefined' && window.AFRAME.components['look-controls']) {
        const lookControlsProto = window.AFRAME.components['look-controls'].Component.prototype;
        if (!lookControlsProto.__fullTouchPatched) {
          lookControlsProto.__fullTouchPatched = true;
          lookControlsProto.onTouchMove = function (evt: any) {
            var canvas = this.el.sceneEl && this.el.sceneEl.canvas;
            if (!this.touchStarted || !this.data.touchEnabled || !canvas) {
              return;
            }
            if (evt.touches && evt.touches.length > 0) {
              var touch = evt.touches[0];
              var deltaX = 2 * Math.PI * (touch.pageX - this.touchStart.x) / canvas.clientWidth;
              var deltaY = 2 * Math.PI * (touch.pageY - this.touchStart.y) / canvas.clientHeight;
              var direction = this.data.reverseTouchDrag ? 1 : -1;
              
              if (this.yawObject) {
                this.yawObject.rotation.y -= deltaX * 0.5 * direction;
              }
              if (this.pitchObject) {
                this.pitchObject.rotation.x -= deltaY * 0.5 * direction;
                var maxPitch = Math.PI / 2.15;
                this.pitchObject.rotation.x = Math.max(-maxPitch, Math.min(maxPitch, this.pitchObject.rotation.x));
              }
              
              this.touchStart = {
                x: touch.pageX,
                y: touch.pageY
              };
            }
          };
        }
      }

      setIsMounted(true);
    }
  }, []);

  const ensurePlay = () => {
    if (videoRef.current) {
      const vid = videoRef.current;
      vid.muted = true;
      (vid as any).defaultMuted = true;
      vid.setAttribute("muted", "");
      vid.setAttribute("playsinline", "");
      vid.setAttribute("webkit-playsinline", "true");
      if (vid.paused) {
        vid.play().then(() => {
          setIsVideoPlaying(true);
          setIsBuffering(false);
        }).catch(e => console.warn("Ensure play error:", e));
      }
    }
  };

  // Buka pemutaran video otomatis saat user menyentuh layar pertama kali di HP
  useEffect(() => {
    const handleTouchOrClick = () => {
      ensurePlay();
    };
    window.addEventListener("touchstart", handleTouchOrClick, { passive: true, once: true });
    window.addEventListener("click", handleTouchOrClick, { passive: true, once: true });
    return () => {
      window.removeEventListener("touchstart", handleTouchOrClick);
      window.removeEventListener("click", handleTouchOrClick);
    };
  }, []);

  // Manajemen Pergantian Video yang Handal saat Scene Berubah
  useEffect(() => {
    if (!isMounted || !videoRef.current) return;
    const vid = videoRef.current;

    vid.muted = true;
    (vid as any).defaultMuted = true;
    vid.setAttribute("muted", "");
    vid.setAttribute("playsinline", "");
    vid.setAttribute("webkit-playsinline", "true");

    const targetSrc = scene.mediaUrl || scene.panorama;

    // Deteksi jika scene berpindah ke scene baru
    if (lastLoadedSceneIdRef.current !== scene.id) {
      lastLoadedSceneIdRef.current = scene.id;
      setIsVideoPlaying(false);
      setIsBuffering(true);

      // Pastikan posisi kamera kembali netral di tengah bola 360 (0 0 0)
      const camera = document.querySelector('a-camera');
      if (camera) {
        camera.removeAttribute('animation__rush');
        camera.setAttribute('position', '0 0 0');
      }

      // Pasang target video baru secara eksplisit
      vid.pause();
      vid.src = targetSrc;
      vid.currentTime = 0;
      try {
        vid.load();
      } catch (err) {
        console.warn("Video load error:", err);
      }

      const updateVideosphereTexture = () => {
        const videosphere = document.querySelector('a-videosphere');
        if (videosphere) {
          const mesh = (videosphere as any).getObject3D('mesh');
          if (mesh && mesh.material && mesh.material.map) {
            mesh.material.map.needsUpdate = true;
          }
        }
      };

      const handleCanPlay = () => {
        vid.play().then(() => {
          setIsVideoPlaying(true);
          setIsBuffering(false);
        }).catch(e => console.warn("Autoplay notice:", e));
        updateVideosphereTexture();
      };

      const handlePlaying = () => {
        setIsVideoPlaying(true);
        setIsBuffering(false);
        updateVideosphereTexture();
      };

      const handleWaiting = () => {
        setIsBuffering(true);
      };

      const handleError = (e: any) => {
        console.warn("Video loading notice (fallback 360 photo active):", e);
        setIsBuffering(false);
      };

      vid.addEventListener("canplay", handleCanPlay, { once: true });
      vid.addEventListener("playing", handlePlaying);
      vid.addEventListener("waiting", handleWaiting);
      vid.addEventListener("error", handleError);

      return () => {
        vid.removeEventListener("canplay", handleCanPlay);
        vid.removeEventListener("playing", handlePlaying);
        vid.removeEventListener("waiting", handleWaiting);
        vid.removeEventListener("error", handleError);
      };
    } else {
      if (vid.paused) {
        vid.play().then(() => {
          setIsVideoPlaying(true);
          setIsBuffering(false);
        }).catch(e => console.warn(e));
      } else {
        setIsVideoPlaying(true);
        setIsBuffering(false);
      }
    }
  }, [isMounted, scene.id, scene.mediaUrl, scene.panorama]);

  // Reset posisi kamera setelah berpindah scene (Street View step completion)
  useEffect(() => {
    const camera = document.querySelector('a-camera');
    if (camera) {
      camera.removeAttribute('animation__rush');
      camera.setAttribute('position', '0 0 0');
    }
  }, [scene.id]);

  if (!isMounted) {
    return (
      <div className="w-full h-full bg-[#04100C] flex flex-col items-center justify-center">
        <Loader2 className="w-12 h-12 text-[#C85A64] animate-spin mb-4" />
        <p className="text-[#EADBC0] font-serif animate-pulse">Memuat Mesin 360...</p>
      </div>
    );
  }

  return (
    <div 
      className="w-full h-full absolute inset-0 z-0 bg-[#04100C]"
      onClick={ensurePlay}
      onTouchStart={ensurePlay}
    >
      {/* Badge Indikator Buffering Video 360° yang Halus */}
      {isBuffering && (
        <div className="absolute top-24 left-1/2 -translate-x-1/2 sm:top-24 sm:left-auto sm:right-24 z-50 pointer-events-none flex items-center gap-2 bg-[#061812]/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#F5EBD6]/20 text-[#FAF3E3] text-xs shadow-xl animate-pulse">
          <Loader2 size={13} className="text-[#C85A64] animate-spin" />
          <span>Memuat Aliran Video 360°...</span>
        </div>
      )}

      {/* @ts-ignore */}
      <a-scene 
        embedded 
        vr-mode-ui="enabled: false" 
        device-orientation-permission-ui="enabled: false"
        loading-screen="enabled: false" 
        cursor="rayOrigin: mouse" 
        raycaster="objects: .clickable"
      >
        
        {/* @ts-ignore */}
        <a-assets>
          <video 
            id="video360" 
            ref={videoRef}
            src={scene.mediaUrl || scene.panorama}
            crossOrigin="anonymous" 
            autoPlay 
            loop 
            muted 
            playsInline
            // @ts-ignore
            webkit-playsinline="true"
            preload="auto"
          />
          <img id="arrow-icon" src="/gambar/hotspot-nav.svg" crossOrigin="anonymous" alt="" />
          <img id="button-masuk-bg" src="/gambar/button-masuk-emerald.png" crossOrigin="anonymous" alt="" />
          <img id="info-icon" src="/gambar/hotspot-info.svg" crossOrigin="anonymous" alt="" />
          <img id="button-info-bg" src="/gambar/hotspot-info-bg.svg" crossOrigin="anonymous" alt="" />
        {/* @ts-ignore */}
        </a-assets>

        {/* Latar Belakang Foto 360° Equirectangular Instan (Hanya Aktif Saat Video Masih Buffering untuk Mencegah Z-Fighting & Garis-Garis) */}
        {/* @ts-ignore */}
        <a-sky 
          key={`sky-${scene.id}`}
          src={placeholderSrc} 
          rotation="0 -90 0"
          visible={!isVideoPlaying}
        ></a-sky>

        {/* Pemutar Video 360° Spherical (Aktif Penuh saat Video Sudah Berputar) */}
        {/* @ts-ignore */}
        <a-videosphere 
          src="#video360" 
          rotation="0 -90 0"
          segments-width="64"
          segments-height="64"
          visible={isVideoPlaying}
        ></a-videosphere>

        {/* Render Hotspots Navigasi & Informasi Secara Seragam dan Responsif */}
        {[
          ...(scene.sceneHotspots || []).map((spot, idx) => ({
            key: `${scene.id}-hotspot-${idx}`,
            kind: "scene" as const,
            pitch: spot.pitch,
            yaw: spot.yaw,
            label: spot.text,
            attrProps: { "data-target": spot.targetScene },
            iconSrc: "#arrow-icon",
            pillSrc: "#button-masuk-bg",
            textColor: "#FFFFFF",
            animDur: 1200,
          })),
          ...(scene.infoHotspots || []).map((spot, idx) => ({
            key: `${scene.id}-info-hotspot-${idx}`,
            kind: "info" as const,
            pitch: spot.pitch,
            yaw: spot.yaw,
            label: spot.title,
            attrProps: { "data-info-id": spot.dataId || scene.id },
            iconSrc: "#info-icon",
            pillSrc: "#button-info-bg",
            textColor: "#FCF4EA",
            animDur: 1400,
          })),
        ].map((item) => {
          const isLong = item.label.length > 14;
          const isMedium = item.label.length > 8;
          const isInfo = item.kind === "info";

          const btnWidth = isInfo
            ? (isMobile ? (isLong ? "1.45" : isMedium ? "1.15" : "0.95") : (isLong ? "1.75" : isMedium ? "1.35" : "1.10"))
            : (isMobile ? (isLong ? "1.55" : isMedium ? "1.25" : "1.00") : (isLong ? "1.90" : isMedium ? "1.50" : "1.20"));

          const btnHeight = isInfo ? (isMobile ? "0.31" : "0.36") : (isMobile ? "0.34" : "0.40");
          const textWidth = isInfo
            ? (isMobile ? (isLong ? "2.45" : "2.65") : (isLong ? "3.05" : "3.25"))
            : (isMobile ? (isLong ? "2.85" : "3.0") : (isLong ? "3.6" : "3.8"));

          const iconScale = isInfo
            ? (isMobile ? "0.38 0.38 0.38" : "0.46 0.46 0.46")
            : (isMobile ? "0.40 0.40 0.40" : "0.50 0.50 0.50");
          const iconPosY = isInfo ? (isMobile ? 0.08 : 0.11) : (isMobile ? 0.09 : 0.12);
          const iconAnimToY = isInfo ? (isMobile ? 0.15 : 0.19) : (isMobile ? 0.18 : 0.22);
          const pillPosY = isInfo ? (isMobile ? -0.22 : -0.26) : (isMobile ? -0.24 : -0.30);

          return (
            <a-entity key={item.key} rotation={`${item.pitch} ${item.yaw} 0`}>
              <a-image
                src={item.iconSrc}
                position={`0 ${iconPosY} -4.50`}
                scale={iconScale}
                class="clickable"
                cursor-listener
                {...item.attrProps}
                animation={`property: position; to: 0 ${iconAnimToY} -4.50; dir: alternate; dur: ${item.animDur}; easing: easeInOutSine; loop: true`}
              ></a-image>

              <a-image
                src={item.pillSrc}
                position={`0 ${pillPosY} -4.50`}
                width={btnWidth}
                height={btnHeight}
                transparent="true"
                class="clickable"
                cursor-listener
                {...item.attrProps}
              ></a-image>

              <a-text
                value={item.label}
                position={`0 ${pillPosY} -4.42`}
                align="center"
                color={item.textColor}
                width={textWidth}
                class="clickable"
                cursor-listener
                {...item.attrProps}
              ></a-text>
            </a-entity>
          );
        })}

        {/* @ts-ignore */}
        <a-camera 
          position="0 0 0" 
          look-controls={`reverseMouseDrag: true; touchEnabled: true; mouseEnabled: true; magicWindowTrackingEnabled: ${isGyroEnabled ? "true" : "false"}`} 
          wasd-controls="enabled: false" 
          keyboard-rotate
        ></a-camera>

      {/* @ts-ignore */}
      </a-scene>
    </div>
  );
}
