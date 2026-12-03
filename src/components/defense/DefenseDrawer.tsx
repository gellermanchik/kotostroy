"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { BarChart3, Database, Eye, Layers, X } from "lucide-react";
import { useKotostroyStore, type DefenseTab } from "@/store/useKotostroyStore";
import { XRayOverviewTab } from "./XRayOverviewTab";
import { LiveCrmTab } from "./LiveCrmTab";
import { MediaplanTab } from "./MediaplanTab";
import { cn } from "@/lib/cn";

const TABS: { id: DefenseTab; label: string; icon: typeof Layers }[] = [
  { id: "xray", label: "AIDA X-Ray и 11 пунктов", icon: Layers },
  { id: "crm", label: "Живая CRM лидов", icon: Database },
  { id: "mediaplan", label: "Медиаплан Директа 2026", icon: BarChart3 },
];

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function DefenseDrawer() {
  const defenseTab = useKotostroyStore((s) => s.defenseTab);
  const setDefenseTab = useKotostroyStore((s) => s.setDefenseTab);
  const closeDefense = useKotostroyStore((s) => s.closeDefense);
  const xrayEnabled = useKotostroyStore((s) => s.xrayEnabled);
  const toggleXray = useKotostroyStore((s) => s.toggleXray);

  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeDefense();
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [closeDefense]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="defense-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[var(--color-ink)]/60"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeDefense();
      }}
    >
      <motion.div
        ref={panelRef}
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        data-lenis-prevent
        className="flex h-full w-full max-w-[1080px] flex-col border-l border-[var(--color-ink)] bg-[var(--color-plaster)]"
      >
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-ink)] bg-[var(--color-ink)] px-5 py-4 text-white sm:px-7">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-birch)]">
              РЕЖИМ ЗАЩИТЫ · ОСНОВЫ ЦИФРОВОЙ ЭКОНОМИКИ · SHIFT+D
            </span>
            <h2 id="defense-drawer-title" className="mt-0.5 font-display text-lg font-semibold">
              Панель проекта «КОТОСТРОЙ»
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-pressed={xrayEnabled}
              onClick={toggleXray}
              className={cn(
                "inline-flex items-center gap-1.5 border px-3 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-birch)]",
                xrayEnabled
                  ? "border-[var(--color-stamp)] bg-[var(--color-stamp)] text-white"
                  : "border-white/30 text-white/85 hover:border-white"
              )}
            >
              <Eye className="h-3.5 w-3.5" />
              X-Ray: {xrayEnabled ? "ВКЛ" : "ВЫКЛ"}
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeDefense}
              aria-label="Закрыть панель защиты"
              className="inline-flex h-9 w-9 items-center justify-center border border-white/30 text-white hover:border-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-birch)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Tab strip */}
        <div
          role="tablist"
          aria-label="Разделы режима защиты"
          className="flex flex-wrap border-b border-[var(--color-grid-strong)] bg-[var(--color-plaster-elevated)] px-5 sm:px-7"
        >
          {TABS.map((tab, idx) => {
            const Icon = tab.icon;
            const active = defenseTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`defense-tab-${tab.id}`}
                role="tab"
                type="button"
                aria-selected={active}
                aria-controls="defense-tabpanel"
                onClick={() => setDefenseTab(tab.id)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") {
                    e.preventDefault();
                    const next = TABS[(idx + 1) % TABS.length];
                    setDefenseTab(next.id);
                    document.getElementById(`defense-tab-${next.id}`)?.focus();
                  } else if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    const prev = TABS[(idx - 1 + TABS.length) % TABS.length];
                    setDefenseTab(prev.id);
                    document.getElementById(`defense-tab-${prev.id}`)?.focus();
                  }
                }}
                className={cn(
                  "inline-flex items-center gap-2 border-b-2 px-4 py-3.5 font-mono text-xs uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-stamp)]",
                  active
                    ? "border-[var(--color-stamp)] font-semibold text-[var(--color-ink)]"
                    : "border-transparent text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Scrollable body */}
        <div
          id="defense-tabpanel"
          role="tabpanel"
          aria-labelledby={`defense-tab-${defenseTab}`}
          className="flex-1 overflow-y-auto p-5 sm:p-7"
        >
          {defenseTab === "xray" ? <XRayOverviewTab /> : null}
          {defenseTab === "crm" ? <LiveCrmTab /> : null}
          {defenseTab === "mediaplan" ? <MediaplanTab /> : null}
        </div>
      </motion.div>
    </div>
  );
}
