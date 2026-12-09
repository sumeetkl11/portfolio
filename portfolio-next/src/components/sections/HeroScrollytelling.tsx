"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  HERO_FRAME_COUNT,
  fetchFrameBlob,
  getCachedFrameBlob,
  getHeroFrameUrl,
} from "@/lib/assetPreloader";

gsap.registerPlugin(ScrollTrigger);

const PREFETCH_AHEAD = 14;
const PREFETCH_BEHIND = 6;
const ANCHOR_STEP = 12;

export default function HeroScrollytelling() {
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [frame0Ready, setFrame0Ready] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !trackRef.current) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const isMobileOrLowMem =
      window.innerWidth < 768 ||
      ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 4;
    const maxDecoded = isMobileOrLowMem ? 20 : 32;

    const bitmapCache = new Map<number, ImageBitmap>();
    const decodingSet = new Set<number>();
    let targetIndex = 0;
    let isDisposed = false;
    let lastW = 0;
    let lastH = 0;

    const isAnchor = (idx: number) =>
      idx === 0 || idx === HERO_FRAME_COUNT - 1 || idx % ANCHOR_STEP === 0;

    const evictIfNeeded = () => {
      while (bitmapCache.size > maxDecoded) {
        let evicted = false;
        for (const [key, bmp] of bitmapCache.entries()) {
          if (!isAnchor(key) && Math.abs(key - targetIndex) > PREFETCH_AHEAD) {
            bmp.close();
            bitmapCache.delete(key);
            evicted = true;
            break;
          }
        }
        if (!evicted) {
          const oldestKey = bitmapCache.keys().next().value;
          if (oldestKey === undefined || oldestKey === targetIndex) break;
          bitmapCache.get(oldestKey)?.close();
          bitmapCache.delete(oldestKey);
        }
      }
    };

    const drawBitmapCover = (bmp: ImageBitmap) => {
      const cw = canvas.width;
      const ch = canvas.height;
      const iw = bmp.width || 1920;
      const ih = bmp.height || 1080;

      const scale = Math.max(cw / iw, ch / ih);
      const nw = iw * scale;
      const nh = ih * scale;
      const nx = (cw - nw) / 2;
      const ny = (ch - nh) / 2;

      ctx.drawImage(bmp, nx, ny, nw, nh);
    };

    const render = () => {
      let bmp = bitmapCache.get(targetIndex);
      if (!bmp) {
        for (let delta = 1; delta < HERO_FRAME_COUNT; delta++) {
          const prev = targetIndex - delta;
          if (prev >= 0 && bitmapCache.has(prev)) {
            bmp = bitmapCache.get(prev);
            break;
          }
          const next = targetIndex + delta;
          if (next < HERO_FRAME_COUNT && bitmapCache.has(next)) {
            bmp = bitmapCache.get(next);
            break;
          }
        }
      }
      if (bmp) drawBitmapCover(bmp);
    };

    const decodeBlob = async (blob: Blob): Promise<ImageBitmap> => {
      if (isMobileOrLowMem) {
        try {
          return await createImageBitmap(blob, {
            resizeWidth: 1280,
            resizeHeight: 720,
            resizeQuality: "medium",
          });
        } catch {
          return createImageBitmap(blob);
        }
      }
      return createImageBitmap(blob);
    };

    const ensureFrameDecoded = async (idx: number, priority: "high" | "low") => {
      if (isDisposed || idx < 0 || idx >= HERO_FRAME_COUNT) return;
      if (bitmapCache.has(idx) || decodingSet.has(idx)) {
        // Refresh LRU position
        const existing = bitmapCache.get(idx);
        if (existing) {
          bitmapCache.delete(idx);
          bitmapCache.set(idx, existing);
        }
        return;
      }

      decodingSet.add(idx);
      try {
        const blob = getCachedFrameBlob(idx) ?? (await fetchFrameBlob(idx, priority));
        if (!blob || isDisposed) return;

        const bmp = await decodeBlob(blob);
        if (isDisposed) {
          bmp.close();
          return;
        }

        bitmapCache.set(idx, bmp);
        evictIfNeeded();

        if (idx === 0) setFrame0Ready(true);
        if (idx === targetIndex || Math.abs(targetIndex - idx) <= 2) {
          render();
        }
      } catch {
        // Ignore decode cancellations
      } finally {
        decodingSet.delete(idx);
      }
    };

    const warmWindow = () => {
      void ensureFrameDecoded(targetIndex, "high");
      for (let d = 1; d <= PREFETCH_AHEAD; d++) {
        void ensureFrameDecoded(targetIndex + d, d <= 6 ? "high" : "low");
      }
      for (let d = 1; d <= PREFETCH_BEHIND; d++) {
        void ensureFrameDecoded(targetIndex - d, "low");
      }
    };

    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      if (width === lastW && Math.abs(height - lastH) <= 100) return;
      lastW = width;
      lastH = height;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.min(1920, Math.round(width * dpr));
      canvas.height = Math.min(1080, Math.round(height * dpr));
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "low";
      render();
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    // Decode Frame 0 + initial sparse anchors immediately
    void ensureFrameDecoded(0, "high");
    for (let i = ANCHOR_STEP; i < HERO_FRAME_COUNT; i += ANCHOR_STEP) {
      void ensureFrameDecoded(i, "low");
    }
    warmWindow();

    // Driven directly by Lenis + gsap.ticker via ScrollTrigger (zero double-smoothing lag)
    const st = ScrollTrigger.create({
      trigger: trackRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const nextIdx = Math.min(
          HERO_FRAME_COUNT - 1,
          Math.max(0, Math.round(self.progress * (HERO_FRAME_COUNT - 1)))
        );
        if (nextIdx !== targetIndex) {
          targetIndex = nextIdx;
          render();
          warmWindow();
        }
      },
    });

    return () => {
      isDisposed = true;
      window.removeEventListener("resize", handleResize);
      st.kill();
      for (const bmp of bitmapCache.values()) {
        bmp.close();
      }
      bitmapCache.clear();
    };
  }, []);

  return (
    <div ref={trackRef} className="relative w-full" style={{ height: "400vh" }} id="top">
      <section className="sticky top-0 w-full h-screen bg-black overflow-hidden">
        {!frame0Ready && (
          <img
            src={getHeroFrameUrl(0)}
            alt="Sumeet Kanhiya"
            fetchPriority="high"
            decoding="sync"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
          />
        )}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover block"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)] pointer-events-none" />
      </section>
    </div>
  );
}
