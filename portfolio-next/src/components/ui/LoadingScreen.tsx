"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "@/components/layout/SmoothScroll";
import {
  runTier0PriorityPreload,
  startTier1BackgroundPreload,
} from "@/lib/assetPreloader";

const SESSION_KEY = "sk_portfolio_warmed_v1";

export default function LoadingScreen() {
  const lenis = useLenis();
  const [progress, setProgress] = useState(0);
  const [stageLabel, setStageLabel] = useState("PRIORITIZING CORE ASSETS...");
  const [isDone, setIsDone] = useState(false);
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alreadyWarmed = sessionStorage.getItem(SESSION_KEY) === "1";

    if (reducedMotion || alreadyWarmed) {
      startTier1BackgroundPreload();
      queueMicrotask(() => setShouldRender(false));
      return;
    }

    document.body.style.overflow = "hidden";
    lenis?.stop();

    let isCancelled = false;
    let settled = false;
    const finish = () => {
      if (isCancelled || settled) return;
      settled = true;
      sessionStorage.setItem(SESSION_KEY, "1");
      setProgress(100);
      setStageLabel("READY");
      setIsDone(true);
      startTier1BackgroundPreload();
    };

    const failSafeTimer = setTimeout(finish, 20000);

    Promise.all([
      document.fonts.ready,
      runTier0PriorityPreload((pct, label) => {
        if (!isCancelled && !settled) {
          setProgress(pct);
          setStageLabel(label);
        }
      }),
    ]).then(() => {
      if (isCancelled) return;
      clearTimeout(failSafeTimer);
      setTimeout(finish, 120);
    });

    return () => {
      isCancelled = true;
      clearTimeout(failSafeTimer);
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [lenis]);

  useEffect(() => {
    if (!isDone) return;

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
        lenis?.start();
        setShouldRender(false);
        ScrollTrigger.refresh();
      },
    });

    tl.to(".loading-bar-container", {
      opacity: 0,
      y: -8,
      duration: 0.25,
      ease: "power2.out",
    }).to(
      ".loading-screen",
      {
        opacity: 0,
        duration: 0.45,
        ease: "power3.inOut",
      },
      "-=0.05"
    );
  }, [isDone, lenis]);

  if (!shouldRender) return null;

  return (
    <div
      className="loading-screen fixed inset-0 z-[99999] bg-[#0a0a0b] flex flex-col items-center justify-center select-none"
      style={{ willChange: "opacity" }}
    >
      <div className="flex flex-col items-center mb-8">
        <div className="w-12 h-12 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md flex items-center justify-center shadow-[0_0_30px_rgba(173,198,255,0.15)] mb-4">
          <span className="font-mono font-bold text-lg text-white tracking-widest">SK</span>
        </div>

        <p className="text-xl md:text-2xl font-bold tracking-tight text-white uppercase flex items-center gap-1.5">
          <span>SUMEET</span>
          <span className="text-zinc-500 font-light">KANHIYA</span>
        </p>
        <p className="text-xs font-mono text-[#adc6ff] tracking-[0.25em] uppercase mt-1">
          Systems Architect
        </p>
      </div>

      <div className="loading-bar-container w-56 sm:w-72 flex flex-col items-center">
        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden relative">
          <div
            className="h-full bg-gradient-to-r from-[#adc6ff] via-[#d0bcff] to-[#adc6ff] transition-[width] duration-150 ease-out rounded-full shadow-[0_0_12px_rgba(173,198,255,0.8)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="w-full flex items-center justify-between mt-2.5 px-0.5 text-[10px] font-mono text-zinc-500">
          <span className="tracking-wider truncate max-w-[75%]">{stageLabel}</span>
          <span className="text-zinc-400 font-medium">{progress}%</span>
        </div>
      </div>
    </div>
  );
}
