"use client";

import type { ReactNode } from "react";
import { XRAY_BLOCKS } from "@/data/aida-xray";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { cn } from "@/lib/cn";

interface XRaySectionProps {
  id: string;
  xrayKey: keyof typeof XRAY_BLOCKS;
  className?: string;
  children: ReactNode;
}

export function XRaySection({ id, xrayKey, className, children }: XRaySectionProps) {
  const xrayEnabled = useKotostroyStore((s) => s.xrayEnabled);
  const openDefense = useKotostroyStore((s) => s.openDefense);
  const meta = XRAY_BLOCKS[xrayKey];

  return (
    <section
      id={id}
      className={cn(
        "relative",
        xrayEnabled && "outline-2 -outline-offset-2 outline-[var(--color-stamp)]",
        className
      )}
    >
      {xrayEnabled && meta ? (
        <div className="border-b border-[var(--color-blueprint-line)]/40 bg-[var(--color-blueprint-bg)] px-4 py-3 text-white sm:px-6 lg:px-10">
          <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-[var(--color-stamp)] px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
                Блок {meta.blockNumber} · {meta.stageBadge}
              </span>
              <span className="font-mono text-xs text-white/95">{meta.title}</span>
              <span className="hidden font-mono text-[11px] text-[var(--color-blueprint-line)] xl:inline">
                [{meta.rubricRef}]
              </span>
            </div>
            <button
              type="button"
              onClick={() => openDefense("xray")}
              className="border border-[var(--color-blueprint-line)]/60 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--color-blueprint-line)] transition-colors hover:bg-white/10 hover:text-white"
            >
              Открыть разбор AIDA
            </button>
          </div>
          <div className="mx-auto mt-2 grid max-w-[1380px] gap-2 text-xs text-white/80 md:grid-cols-2">
            <p>
              <span className="font-mono text-[11px] uppercase text-[var(--color-blueprint-line)]">
                Триггер:{" "}
              </span>
              {meta.trigger}
            </p>
            <p>
              <span className="font-mono text-[11px] uppercase text-[var(--color-blueprint-line)]">
                Метрика:{" "}
              </span>
              {meta.metricFocus}
            </p>
          </div>
        </div>
      ) : null}
      {children}
    </section>
  );
}
