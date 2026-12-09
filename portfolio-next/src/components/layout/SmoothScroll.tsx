"use client";

import { useEffect, useState, createContext, useContext } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const MAX_SCROLL_DELTA = 110;

const LenisContext = createContext<Lenis | null>(null);

export function useLenis() {
  return useContext(LenisContext);
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const instance = new Lenis({
      duration: 1.35,
      lerp: 0.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.85,
      syncTouch: true,
      syncTouchLerp: 0.08,
      touchMultiplier: 1.0,
      virtualScroll: (data) => {
        data.deltaY = Math.max(-MAX_SCROLL_DELTA, Math.min(MAX_SCROLL_DELTA, data.deltaY));
        data.deltaX = Math.max(-MAX_SCROLL_DELTA, Math.min(MAX_SCROLL_DELTA, data.deltaX));
        return true;
      },
    });

    queueMicrotask(() => setLenis(instance));

    instance.on("scroll", ScrollTrigger.update);

    const tickerFn = (time: number) => {
      instance.raf(time * 1000);
    };

    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    // Support cross-route hash navigation (e.g. /resume -> /#contact)
    if (window.location.hash) {
      const targetId = window.location.hash.slice(1);
      requestAnimationFrame(() => {
        const target = document.getElementById(targetId);
        if (target) {
          instance.scrollTo(target, { duration: 0.9 });
        }
      });
    }

    return () => {
      gsap.ticker.remove(tickerFn);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return (
    <LenisContext.Provider value={lenis}>
      {children}
    </LenisContext.Provider>
  );
}
