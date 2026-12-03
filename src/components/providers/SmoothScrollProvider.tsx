"use client";

import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useKotostroyStore } from "@/store/useKotostroyStore";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SmoothScrollContextValue {
  scrollTo: (target: string | HTMLElement | number, offset?: number) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => undefined,
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const defenseOpen = useKotostroyStore((s) => s.defenseOpen);
  const xrayEnabled = useKotostroyStore((s) => s.xrayEnabled);

  useEffect(() => {
    let cancelled = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    let refreshTimer: number | null = null;
    const scheduleRefresh = () => {
      if (refreshTimer !== null) window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        if (!cancelled) {
          lenisRef.current?.resize();
          ScrollTrigger.refresh();
        }
      }, 160);
    };

    const observer = new ResizeObserver(scheduleRefresh);
    observer.observe(document.body);

    document.fonts?.ready.then(() => {
      if (!cancelled) {
        lenisRef.current?.resize();
        ScrollTrigger.refresh();
      }
    });

    if (reduced || coarse) {
      return () => {
        cancelled = true;
        observer.disconnect();
        if (refreshTimer !== null) window.clearTimeout(refreshTimer);
      };
    }

    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.09,
      smoothWheel: true,
      syncTouch: false,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      cancelled = true;
      observer.disconnect();
      if (refreshTimer !== null) window.clearTimeout(refreshTimer);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const id = window.setTimeout(() => {
      lenisRef.current?.resize();
      ScrollTrigger.refresh();
    }, 60);
    return () => window.clearTimeout(id);
  }, [xrayEnabled]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (defenseOpen) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [defenseOpen]);

  const scrollTo = useCallback((target: string | HTMLElement | number, offset = -76) => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.resize();
      ScrollTrigger.refresh();
      lenis.scrollTo(target, { offset, duration: 1.05 });
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior: ScrollBehavior = reduced ? "auto" : "smooth";

    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior });
      return;
    }
    const el = typeof target === "string" ? document.querySelector(target) : target;
    if (el instanceof HTMLElement) {
      const top = el.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top, behavior });
    }
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
