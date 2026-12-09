"use client";

import { useRef, useState, useEffect, Suspense, useCallback } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import KatanaModel from "./KatanaModel";
import { Skill } from "@/types";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface KatanaSceneProps {
  skills: Skill[];
  activeIndex: number;
  onActiveChange: (index: number) => void;
}

function ActiveBladeLight({ color }: { color: string }) {
  const lightRef = useRef<THREE.PointLight>(null);
  const targetColor = useRef(new THREE.Color(color));

  useEffect(() => {
    targetColor.current.set(color);
  }, [color]);

  useFrame((_, delta) => {
    if (!lightRef.current) return;
    const t = 1 - Math.exp(-8 * Math.min(delta, 0.05));
    lightRef.current.color.lerp(targetColor.current, t);
  });

  return <pointLight ref={lightRef} position={[0.3, -0.3, 1.5]} distance={4.5} intensity={2.6} decay={2} />;
}

function CoverflowController({
  skills,
  targetOffsetRef,
  activeIndex,
  hoveredIndex,
  onHoverStart,
  onHoverEnd,
  onKatanaClick,
}: {
  skills: Skill[];
  targetOffsetRef: React.MutableRefObject<number>;
  activeIndex: number;
  hoveredIndex: number | null;
  onHoverStart: (index: number) => void;
  onHoverEnd: () => void;
  onKatanaClick: (index: number) => void;
}) {
  const smoothedOffsetRef = useRef(activeIndex);
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    invalidate();
  }, [invalidate]);

  useFrame((_state, delta) => {
    const lerpFactor = 1 - Math.exp(-9 * Math.min(delta, 0.05));
    smoothedOffsetRef.current = THREE.MathUtils.lerp(
      smoothedOffsetRef.current,
      targetOffsetRef.current,
      lerpFactor
    );
  });

  return (
    <>
      {skills.map((skill, index) => (
        <KatanaModel
          key={skill.id}
          skill={skill}
          index={index}
          smoothedOffsetRef={smoothedOffsetRef}
          isHovered={hoveredIndex === index}
          isCenter={index === activeIndex}
          onHoverStart={() => onHoverStart(index)}
          onHoverEnd={onHoverEnd}
          onClick={() => onKatanaClick(index)}
          tiltAngle={37}
        />
      ))}
    </>
  );
}

export default function KatanaScene({
  skills,
  activeIndex,
  onActiveChange,
}: KatanaSceneProps) {
  const targetOffsetRef = useRef(activeIndex);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [inView, setInView] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const isDraggingRef = useRef(false);
  const dragMovedRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const isPointerInsideRef = useRef(false);
  const activeIndexRef = useRef(activeIndex);
  const wheelAccumRef = useRef(0);
  const lastWheelStepRef = useRef(0);

  const N = skills.length;
  const activeColor = skills[activeIndex]?.color || "#adc6ff";

  useEffect(() => {
    targetOffsetRef.current = activeIndex;
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const handleWheel = useCallback(
    (e: WheelEvent) => {
      if (!isPointerInsideRef.current) return;

      const el = containerRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const visibleHeight = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
        if (visibleHeight / Math.max(rect.height, 1) < 0.45) return;
      }

      const rawDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(rawDelta) < 2) return;

      const dir = Math.sign(rawDelta);
      const current = activeIndexRef.current;

      // Consume scroll only while advancing/retreating inside [0, N - 1]; release cleanly at ends
      if ((dir > 0 && current < N - 1) || (dir < 0 && current > 0)) {
        e.preventDefault();
        e.stopPropagation();

        const now = performance.now();
        if (now - lastWheelStepRef.current < 160) return;

        wheelAccumRef.current += rawDelta;
        if (Math.abs(wheelAccumRef.current) >= 35) {
          const stepDir = Math.sign(wheelAccumRef.current);
          const next = Math.max(0, Math.min(N - 1, current + stepDir));
          wheelAccumRef.current = 0;
          if (next !== current) {
            lastWheelStepRef.current = now;
            activeIndexRef.current = next;
            targetOffsetRef.current = next;
            onActiveChange(next);
          }
        }
      } else {
        wheelAccumRef.current = 0;
      }
    },
    [N, onActiveChange]
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [handleWheel]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0, rootMargin: "600px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement | null)?.closest("button")) return;
    isDraggingRef.current = true;
    dragMovedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = targetOffsetRef.current;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events without pointerId
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const diff = dragStartXRef.current - e.clientX;
    if (Math.abs(diff) > 6) {
      dragMovedRef.current = true;
    }
    const offsetDelta = diff / 160;
    targetOffsetRef.current = Math.max(0, Math.min(N - 1, dragStartOffsetRef.current + offsetDelta));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore
    }
    const snapped = Math.max(0, Math.min(N - 1, Math.round(targetOffsetRef.current)));
    targetOffsetRef.current = snapped;
    onActiveChange(snapped);
  };

  const handleKatanaClick = (clickedIndex: number) => {
    if (dragMovedRef.current) {
      dragMovedRef.current = false;
      return;
    }
    const clamped = Math.max(0, Math.min(N - 1, clickedIndex));
    targetOffsetRef.current = clamped;
    onActiveChange(clamped);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = Math.min(N - 1, activeIndex + 1);
      targetOffsetRef.current = next;
      onActiveChange(next);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = Math.max(0, activeIndex - 1);
      targetOffsetRef.current = prev;
      onActiveChange(prev);
    }
  };

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      role="region"
      aria-label="Interactive 3D Katana Skills Showcase"
      onKeyDown={handleKeyDown}
      onPointerEnter={() => {
        isPointerInsideRef.current = true;
      }}
      className="relative w-full h-full select-none cursor-none touch-pan-y focus:outline-none"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={() => {
        isPointerInsideRef.current = false;
        wheelAccumRef.current = 0;
      }}
      onPointerCancel={handlePointerUp}
    >
      <Canvas
        frameloop={inView ? "always" : "demand"}
        camera={{ position: [0, 0.05, 7.6], fov: 36 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
      >
        {/* Crisp studio lighting + broad camera-facing softbox so polished steel shines brightly */}
        <ambientLight intensity={0.28} color="#d6d2f0" />
        <directionalLight position={[2, 6, 8]} intensity={3.4} color="#ffffff" />
        <directionalLight position={[-6, 6, -4]} intensity={2.6} color="#9bb8ff" />
        <ActiveBladeLight color={activeColor} />

        <Environment resolution={256} frames={1}>
          {/* Front-upper softbox catching the 37-degree angled blade mirror flats */}
          <Lightformer
            form="rect"
            intensity={4.2}
            color="#f8fbff"
            position={[0, 3.5, 6.5]}
            rotation={[Math.PI / 6, 0, 0]}
            scale={[9, 2.6, 1]}
          />
          <Lightformer
            form="rect"
            intensity={5.8}
            color="#ffffff"
            position={[-6.5, 3.5, 1.5]}
            rotation={[0, Math.PI / 2.4, -0.64]}
            scale={[0.8, 10, 1]}
          />
          <Lightformer
            form="rect"
            intensity={3.0}
            color="#c4d9ff"
            position={[6.5, 2.5, 3.0]}
            rotation={[0, -Math.PI / 2.4, -0.64]}
            scale={[1.2, 9, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.5}
            color="#e8c258"
            position={[0, -5, 3.5]}
            rotation={[-Math.PI / 2.4, 0, 0]}
            scale={[4, 1.0, 1]}
          />
        </Environment>

        <Suspense fallback={null}>
          <CoverflowController
            skills={skills}
            targetOffsetRef={targetOffsetRef}
            activeIndex={activeIndex}
            hoveredIndex={hoveredIndex}
            onHoverStart={(idx) => setHoveredIndex(idx)}
            onHoverEnd={() => setHoveredIndex(null)}
            onKatanaClick={handleKatanaClick}
          />
        </Suspense>
      </Canvas>

      {/* Carousel Navigation Controls */}
      <div className="absolute inset-x-4 md:inset-x-8 top-[58%] -translate-y-1/2 flex justify-between pointer-events-none z-30">
        <button
          type="button"
          disabled={activeIndex === 0}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            e.currentTarget.blur();
            if (activeIndex > 0) {
              dragMovedRef.current = false;
              handleKatanaClick(activeIndex - 1);
            }
          }}
          className={`pointer-events-auto w-11 h-11 md:w-13 md:h-13 rounded-full border border-white/10 bg-black/40 backdrop-blur-md flex items-center justify-center text-white/70 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all duration-200 ${
            activeIndex === 0 ? "opacity-30 cursor-not-allowed" : "cursor-pointer"
          }`}
          aria-label="Previous Mastery"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          disabled={activeIndex === N - 1}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            e.currentTarget.blur();
            if (activeIndex < N - 1) {
              dragMovedRef.current = false;
              handleKatanaClick(activeIndex + 1);
            }
          }}
          className={`pointer-events-auto w-11 h-11 md:w-13 md:h-13 rounded-full border border-white/10 bg-black/40 backdrop-blur-md flex items-center justify-center text-white/70 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all duration-200 ${
            activeIndex === N - 1 ? "opacity-30 cursor-not-allowed" : "cursor-pointer"
          }`}
          aria-label="Next Mastery"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Carousel Pagination Indicators */}
      <div className="absolute bottom-7 inset-x-0 flex justify-center items-center gap-1.5 md:gap-2 pointer-events-auto z-30">
        {skills.map((skill, index) => {
          const isActive = activeIndex === index;
          return (
            <button
              key={skill.id}
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                e.currentTarget.blur();
                dragMovedRef.current = false;
                handleKatanaClick(index);
              }}
              className="group py-2 px-0.5 md:px-1 focus:outline-none cursor-pointer"
              aria-label={`Select ${skill.name}`}
            >
              <div
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-6 md:w-8 shadow-[0_0_10px_rgba(255,255,255,0.8)]"
                    : "w-2 md:w-2.5 bg-white/20 group-hover:bg-white/40"
                }`}
                style={
                  isActive
                    ? { backgroundColor: skill.color, boxShadow: `0 0 12px ${skill.color}` }
                    : undefined
                }
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
