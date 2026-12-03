"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { BATCH_META } from "@/data/catalog";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

const NAV_ITEMS = [
  { href: "#configurator", label: "Планировки" },
  { href: "#reality", label: "ТТХ и сравнение" },
  { href: "#pricing", label: "Экономика" },
  { href: "#trust", label: "Акты приёмки" },
  { href: "#process", label: "Заселение" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();

  const handleNav = (href: string) => {
    setMobileOpen(false);
    scrollTo(href, -76);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--color-grid)] bg-[var(--color-plaster)]">
      <div className="mx-auto flex h-[68px] max-w-[1380px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNav("#hero");
          }}
          className="group flex items-center gap-3"
        >
          <span
            aria-hidden="true"
            className="grid h-8 w-8 grid-cols-2 grid-rows-2 border border-[var(--color-ink)] p-1 transition-colors group-hover:border-[var(--color-stamp)]"
          >
            <span className="bg-[var(--color-ink)]" />
            <span className="border-b border-l border-[var(--color-ink)]" />
            <span className="border-r border-t border-[var(--color-ink)]" />
            <span className="bg-[var(--color-stamp)]" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-[0.06em] text-[var(--color-ink)]">
              КОТОСТРОЙ
            </span>
            <span className="mt-1 hidden font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)] xl:block">
              ЖК бизнес-класса для кота
            </span>
          </span>
        </a>

        <nav aria-label="Основная навигация" className="hidden items-center gap-5 xl:gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNav(item.href);
              }}
              className="whitespace-nowrap text-sm font-medium text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-ink)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-4">
          <div className="hidden flex-col items-end whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--color-ink-muted)] xl:flex">
            <span className="text-[var(--color-ink)]">
              Партия {BATCH_META.batchNumber} · {BATCH_META.availableLots}/{BATCH_META.totalLots} лотов
            </span>
            <a
              href="https://t.me/kotostroy_dom"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--color-stamp)]"
            >
              @kotostroy_dom · Хлебозавод
            </a>
          </div>

          <button
            type="button"
            onClick={() => handleNav("#contract")}
            className="hidden whitespace-nowrap bg-[var(--color-ink)] px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--color-plaster-elevated)] transition-colors hover:bg-[var(--color-stamp)] sm:inline-flex"
          >
            Забронировать лот
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center border border-[var(--color-grid-strong)] text-[var(--color-ink)] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-[var(--color-grid)] bg-[var(--color-plaster-elevated)] px-4 py-5 lg:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.href);
                }}
                className="border-b border-[var(--color-grid)] pb-3 text-base font-medium text-[var(--color-ink)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-ink-muted)]">
              Партия {BATCH_META.batchNumber} · свободно {BATCH_META.availableLots} из {BATCH_META.totalLots} лотов
            </span>
            <button
              type="button"
              onClick={() => handleNav("#contract")}
              className="w-full bg-[var(--color-stamp)] px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-white"
            >
              Забронировать лот
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
