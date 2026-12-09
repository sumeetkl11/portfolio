"use client";

import { useEffect, useRef, useState } from "react";
import { techMarqueeItems } from "@/lib/data";
import MorphingParticles from "@/components/ui/MorphingParticles";

export default function Skills() {
  const marqueeItems = [...techMarqueeItems, ...techMarqueeItems];
  const sectionRef = useRef<HTMLElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [isVisible, setIsVisible] = useState(true);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const pointerPosRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0, rootMargin: "100px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Dynamically track whichever word slides beneath a stationary cursor
  useEffect(() => {
    if (!isVisible) return;
    let rafId: number;

    const checkHover = () => {
      const pos = pointerPosRef.current;
      if (pos) {
        let found: number | null = null;
        for (let i = 0; i < wordRefs.current.length; i++) {
          const span = wordRefs.current[i];
          if (!span) continue;
          const rect = span.getBoundingClientRect();
          if (
            pos.x >= rect.left &&
            pos.x <= rect.right &&
            pos.y >= rect.top &&
            pos.y <= rect.bottom
          ) {
            found = i;
            break;
          }
        }
        setHoveredIdx((prev) => (prev === found ? prev : found));
      }
      rafId = requestAnimationFrame(checkHover);
    };

    rafId = requestAnimationFrame(checkHover);
    return () => cancelAnimationFrame(rafId);
  }, [isVisible]);

  return (
    <section
      ref={sectionRef}
      id="tech-stack"
      onPointerMove={(e) => {
        pointerPosRef.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerLeave={() => {
        pointerPosRef.current = null;
        setHoveredIdx(null);
      }}
      className="py-30 md:py-40 bg-[#0a0a0b] border-y border-white/5 relative overflow-hidden flex flex-col justify-center min-h-[40vh] select-none cursor-none"
    >
      <MorphingParticles />

      {/* Subtle center hairline divider */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
        <div className="w-[100vw] h-[1px] bg-gradient-to-r from-transparent via-white to-transparent" />
      </div>

      {/* Marquee Track with Edge Masking */}
      <div className="w-full relative z-10 flex overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_10%,black_90%,transparent_100%)]">
        <div
          ref={marqueeRef}
          className={`${isVisible ? "animate-marquee" : "animate-paused"} flex whitespace-nowrap pointer-events-auto`}
          style={{ animationPlayState: isVisible ? "running" : "paused" }}
        >
          {marqueeItems.map((item, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <div key={idx} className="flex items-center group">
                <span
                  ref={(el) => {
                    wordRefs.current[idx] = el;
                  }}
                  className={`mx-6 sm:mx-8 md:mx-10 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold uppercase tracking-widest transition-all duration-300 select-none ${
                    isHovered
                      ? "text-white drop-shadow-[0_0_40px_rgba(255,255,255,0.95)] brightness-125"
                      : "text-transparent"
                  }`}
                  style={{
                    WebkitTextStroke: isHovered
                      ? "1px rgba(255,255,255,0.9)"
                      : "1px rgba(255,255,255,0.22)",
                  }}
                >
                  {item}
                </span>
                <span
                  className={`font-mono text-xs sm:text-sm select-none transition-colors ${
                    isHovered ? "text-white" : "text-white/20"
                  }`}
                >
                  ✦
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Section Header */}
      <div className="absolute bottom-8 left-0 right-0 text-center pointer-events-none">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md">
          <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
            Tech Stack
          </span>
          <span className="w-1 h-1 rounded-full bg-[#adc6ff] animate-pulse" />
        </div>
      </div>
    </section>
  );
}
