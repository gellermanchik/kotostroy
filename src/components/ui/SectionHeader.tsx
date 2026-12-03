import { cn } from "@/lib/cn";

interface SectionHeaderProps {
  sheetCode: string;
  axisMark: string;
  title: string;
  lead?: string;
  className?: string;
}

export function SectionHeader({
  sheetCode,
  axisMark,
  title,
  lead,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("border-b border-[var(--color-grid)] pb-8", className)}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-ink-muted)]">
        <span className="inline-flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 bg-[var(--color-stamp)]" />
          {sheetCode}
        </span>
        <span>{axisMark}</span>
      </div>
      <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
        <h2 className="font-display text-[clamp(1.65rem,3.4vw,2.85rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[var(--color-ink)] lg:col-span-7">
          {title}
        </h2>
        {lead ? (
          <p className="max-w-[58ch] text-[15px] leading-[1.6] text-[var(--color-ink-muted)] lg:col-span-5 lg:justify-self-end">
            {lead}
          </p>
        ) : null}
      </div>
    </div>
  );
}
