"use client";

import { ArrowUpRight, CheckCircle2, Eye } from "lucide-react";
import { RUBRIC_11_CHECKLIST, XRAY_BLOCKS } from "@/data/aida-xray";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { cn } from "@/lib/cn";

export function XRayOverviewTab() {
  const xrayEnabled = useKotostroyStore((s) => s.xrayEnabled);
  const setXrayEnabled = useKotostroyStore((s) => s.setXrayEnabled);
  const closeDefense = useKotostroyStore((s) => s.closeDefense);
  const setDefenseTab = useKotostroyStore((s) => s.setDefenseTab);
  const { scrollTo } = useSmoothScroll();

  const jumpToBlock = (sectionId: string) => {
    setXrayEnabled(true);
    closeDefense();
    setTimeout(() => {
      scrollTo(`#${sectionId}`, -76);
    }, 120);
  };

  return (
    <div className="space-y-8">
      {/* Global X-Ray Switch */}
      <div className="flex flex-wrap items-center justify-between gap-4 border border-[var(--color-blueprint-line)]/40 bg-[var(--color-blueprint-bg)] p-5 text-white">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-blueprint-line)]">
            ИНТЕРАКТИВНЫЙ ОВЕРЛЕЙ НА ЖИВОЙ СТРАНИЦЕ
          </span>
          <h3 className="mt-1 font-display text-base font-semibold">
            AIDA X-Ray разметка всех 8 функциональных блоков
          </h3>
          <p className="mt-1 max-w-[60ch] text-xs text-white/75">
            Включите оверлей и закройте панель, чтобы листать живой сайт перед преподавателем с
            подсветкой этапов Attention, Interest, Desire, Action и ссылками на слайды методички.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setXrayEnabled(!xrayEnabled)}
          className={cn(
            "inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors",
            xrayEnabled
              ? "bg-[var(--color-stamp)] text-white"
              : "border border-white/40 text-white hover:bg-white hover:text-[var(--color-blueprint-bg)]"
          )}
        >
          <Eye className="h-4 w-4" />
          {xrayEnabled ? "X-Ray включён (выкл)" : "Включить AIDA X-Ray"}
        </button>
      </div>

      {/* 8 AIDA Blocks */}
      <div>
        <h4 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-ink-muted)]">
          КАРТА ВОРОНКИ AIDA (КЛИКНИТЕ, ЧТОБЫ ПЕРЕЙТИ К БЛОКУ НА САЙТЕ)
        </h4>
        <div className="grid gap-3 md:grid-cols-2">
          {Object.values(XRAY_BLOCKS).map((block) => (
            <button
              key={block.sectionId}
              type="button"
              onClick={() => jumpToBlock(block.sectionId)}
              className="group flex flex-col items-start border border-[var(--color-grid-strong)] bg-white p-4 text-left transition-colors hover:border-[var(--color-ink)]"
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="bg-[var(--color-ink)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white group-hover:bg-[var(--color-stamp)]">
                  Блок {block.blockNumber} · {block.stageBadge}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[var(--color-ink-muted)] group-hover:text-[var(--color-stamp)]" />
              </div>
              <p className="mt-2.5 text-sm font-semibold text-[var(--color-ink)]">{block.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                {block.trigger}
              </p>
              <span className="mt-2.5 font-mono text-[10px] text-[var(--color-ink-muted)]">
                {block.rubricRef}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 11-item professor rubric checklist */}
      <div>
        <h4 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-ink-muted)]">
          СООТВЕТСТВИЕ ВСЕМ 11 ПУНКТАМ МЕТОДИЧКИ (СЛАЙД 2)
        </h4>
        <div className="divide-y divide-[var(--color-grid)] border border-[var(--color-grid-strong)] bg-white">
          {RUBRIC_11_CHECKLIST.map((item) => (
            <div
              key={item.num}
              className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-stamp)]" />
                <div>
                  <p className="font-medium text-[var(--color-ink)]">
                    {item.num}. {item.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--color-ink-muted)]">{item.where}</p>
                </div>
              </div>

              {item.targetTab ? (
                <button
                  type="button"
                  onClick={() => setDefenseTab(item.targetTab!)}
                  className="border border-[var(--color-grid-strong)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--color-ink)] hover:border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-white"
                >
                  Открыть вкладку
                </button>
              ) : item.sectionId ? (
                <button
                  type="button"
                  onClick={() => jumpToBlock(item.sectionId!)}
                  className="border border-[var(--color-grid-strong)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--color-ink)] hover:border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-white"
                >
                  К блоку
                </button>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
