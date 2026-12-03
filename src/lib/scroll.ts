"use client";

import { useEffect } from "react";

let activeLockCount = 0;
let savedHtmlOverflow = "";

export function scrollToSection(target: string): void {
  if (typeof window === "undefined") return;
  const el = document.querySelector(target);
  if (!(el instanceof HTMLElement)) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
}

export function scheduleScrollToSection(target: string): void {
  if (typeof window === "undefined") return;
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      scrollToSection(target);
    });
  });
}

export function useBodyScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;
    if (activeLockCount === 0) {
      savedHtmlOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = "hidden";
    }
    activeLockCount += 1;
    return () => {
      activeLockCount = Math.max(0, activeLockCount - 1);
      if (activeLockCount === 0) {
        document.documentElement.style.overflow = savedHtmlOverflow;
      }
    };
  }, [locked]);
}
