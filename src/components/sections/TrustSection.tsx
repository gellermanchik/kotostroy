"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Minus, ShieldCheck, Truck, Wrench } from "lucide-react";
import { BREED_FILTERS, FAQ_ITEMS, RESIDENT_REVIEWS } from "@/data/specs-and-reviews";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { XRaySection } from "@/components/ui/XRaySection";
import { cn } from "@/lib/cn";

const GUARANTEES = [
  {
    icon: ShieldCheck,
    title: "14 дней честного тест-драйва",
    detail: "Если оттенок шпона не попадёт в паркет или кот объявит бойкот, вернём 100% оплаты.",
  },
  {
    icon: Truck,
    title: "СДЭК по РФ за 2-6 дней",
    detail: "Плоский усиленный короб проходит в любой лифт. По Москве от «Дуплекса» бесплатно.",
  },
  {
    icon: Wrench,
    title: "Запчасти всегда на складе",
    detail: "Сменный войлок 6 мм, блок сизаля 8 мм и запасной винт М6 отправляем отдельно в любой момент.",
  },
];

export function TrustSection() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof BREED_FILTERS)[number]["id"]>("all");
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const visibleReviews =
    activeFilter === "all"
      ? RESIDENT_REVIEWS
      : RESIDENT_REVIEWS.filter((r) => r.breedCategory === activeFilter);

  return (
    <XRaySection id="trust" xrayKey="trust" className="border-b border-[var(--color-grid)]">
      <div className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <SectionHeader
          sheetCode="ЛИСТ А-05 · АКТЫ ПРИЁМКИ И ГАРАНТИИ"
          axisMark="314 ЗАСЕЛЁННЫХ ОБЪЕКТОВ"
          title="Комиссия строгая, хвостатая, с претензиями к соседям."
          lead="Реальные сценарии заселения от владельцев разных пород и весовых категорий. Фильтруйте по комплекции вашего главного жильца."
        />

        {/* Breed filters */}
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Фильтр отзывов по породе">
          {BREED_FILTERS.map((filter) => {
            const active = filter.id === activeFilter;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(filter.id)}
                className={cn(
                  "border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors",
                  active
                    ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-white"
                    : "border-[var(--color-grid-strong)] bg-[var(--color-plaster-elevated)] text-[var(--color-ink-muted)] hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]"
                )}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Reviews architectural stream */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {visibleReviews.map((review, index) => {
            const isFeatured = activeFilter === "all" && index === 0;
            return (
              <article
                key={review.id}
                className={cn(
                  "grid border border-[var(--color-grid-strong)] bg-[var(--color-plaster-elevated)]",
                  isFeatured ? "md:col-span-2 md:grid-cols-12" : "sm:grid-cols-12"
                )}
              >
                <div
                  className={cn(
                    "relative aspect-square w-full overflow-hidden border-b border-[var(--color-grid)] bg-[var(--color-plaster-sunk)] sm:aspect-auto sm:border-b-0 sm:border-r",
                    isFeatured ? "md:col-span-4 md:min-h-[300px]" : "sm:col-span-5"
                  )}
                >
                  <Image
                    src={review.image}
                    alt={review.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 35vw"
                    className="object-cover object-center"
                  />
                  <span className="absolute bottom-3 left-3 bg-[var(--color-ink)]/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white">
                    {review.breedLabel} · {review.weight}
                  </span>
                </div>

                <div
                  className={cn(
                    "flex flex-col justify-between p-5 sm:p-6",
                    isFeatured ? "md:col-span-8 md:p-8" : "sm:col-span-7"
                  )}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-grid)] pb-3 font-mono text-[10px] uppercase tracking-[0.12em]">
                      <span className="font-semibold text-[var(--color-ink)]">
                        ЖИЛЕЦ: {review.residentName}
                      </span>
                      <span className="text-[var(--color-stamp)]">{review.verdict}</span>
                    </div>

                    <p className="mt-4 text-[14.5px] leading-[1.65] text-[var(--color-ink)]">
                      «{review.quote}»
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2 border-t border-[var(--color-grid)] pt-3.5 text-xs">
                    <span className="font-medium text-[var(--color-ink)]">{review.ownerLine}</span>
                    <span className="font-mono text-[11px] text-[var(--color-ink-muted)]">
                      {review.unitLabel} · {review.finishLabel}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Guarantees strip */}
        <div className="mt-10 grid border border-[var(--color-ink)] bg-[var(--color-plaster-sunk)] md:grid-cols-3 md:divide-x md:divide-[var(--color-grid-strong)]">
          {GUARANTEES.map((g) => {
            const Icon = g.icon;
            return (
              <div
                key={g.title}
                className="border-b border-[var(--color-grid-strong)] p-5 last:border-b-0 md:border-b-0 md:p-6"
              >
                <div className="flex items-center gap-2.5 text-[var(--color-ink)]">
                  <Icon className="h-4 w-4 shrink-0 text-[var(--color-stamp)]" />
                  <h3 className="text-sm font-semibold">{g.title}</h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                  {g.detail}
                </p>
              </div>
            );
          })}
        </div>

        {/* FAQ Accordion using CSS grid-template-rows */}
        <div id="faq" className="mt-14 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-stamp-hover)]">
              ВОПРОСЫ ДОЛЬЩИКОВ
            </span>
            <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-[var(--color-ink)]">
              Пять вопросов до подписания ДДУ.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
              Честно отвечаем про коробку от доставки, чистку мериносового войлока и возврат в
              течение 14 дней.
            </p>
          </div>

          <div className="divide-y divide-[var(--color-grid-strong)] border-y border-[var(--color-ink)] lg:col-span-8">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-stamp)]"
                  >
                    <span>{item.question}</span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-[var(--color-grid-strong)] text-[var(--color-ink)]">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  <div
                    aria-hidden={!isOpen}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="max-w-[68ch] pb-5 text-sm leading-[1.65] text-[var(--color-ink-muted)]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </XRaySection>
  );
}
