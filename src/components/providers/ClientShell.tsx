"use client";

import { useEffect, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { MotionConfig } from "motion/react";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { useKotostroyStore } from "@/store/useKotostroyStore";

const DefenseDrawer = dynamic(
  () => import("@/components/defense/DefenseDrawer").then((mod) => mod.DefenseDrawer),
  { ssr: false }
);

function GlobalDefenseEffects() {
  const toggleDefense = useKotostroyStore((s) => s.toggleDefense);
  const setUtm = useKotostroyStore((s) => s.setUtm);
  const xrayEnabled = useKotostroyStore((s) => s.xrayEnabled);
  const toggleXray = useKotostroyStore((s) => s.toggleXray);
  const openDefense = useKotostroyStore((s) => s.openDefense);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const source = params.get("utm_source")?.replace(/[^a-zA-Z0-9._-]/g, "").slice(0, 64) || "direct";
    const medium = params.get("utm_medium")?.replace(/[^a-zA-Z0-9._-]/g, "").slice(0, 64) || "none";
    const campaign =
      params.get("utm_campaign")?.replace(/[^a-zA-Z0-9._-]/g, "").slice(0, 64) || "party04";
    setUtm({ source, medium, campaign });
  }, [setUtm]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target?.isContentEditable) {
        return;
      }
      if (event.repeat) return;
      if (event.repeat) return;
      if (event.shiftKey && !event.metaKey && !event.ctrlKey && !event.altKey && event.code === "KeyD") {
        event.preventDefault();
        toggleDefense();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggleDefense]);

  if (!xrayEnabled) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 z-40 flex flex-wrap items-center gap-3 border border-[var(--color-blueprint-line)] bg-[var(--color-blueprint-bg)] px-4 py-2.5 font-mono text-xs text-white"
    >
      <span className="inline-block h-2 w-2 bg-[var(--color-stamp)]" />
      <span>AIDA X-RAY АКТИВЕН</span>
      <button
        type="button"
        onClick={() => openDefense("xray")}
        className="border border-white/30 px-2.5 py-1 text-[11px] uppercase tracking-wider text-white transition-colors hover:border-white hover:bg-white/10"
      >
        Панель защиты
      </button>
      <button
        type="button"
        onClick={toggleXray}
        className="text-[11px] uppercase tracking-wider text-[var(--color-blueprint-line)] underline underline-offset-4 hover:text-white"
      >
        Скрыть
      </button>
    </div>
  );
}

export function ClientShell({ children }: { children: ReactNode }) {
  const defenseOpen = useKotostroyStore((s) => s.defenseOpen);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        {children}
        <GlobalDefenseEffects />
        {defenseOpen ? <DefenseDrawer /> : null}
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
