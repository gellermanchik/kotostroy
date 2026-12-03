"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, ShieldCheck } from "lucide-react";
import {
  BREED_FILTERS,
  FAQ_ITEMS,
  RESIDENT_REVIEWS,
  SETTLEMENT_STEPS,
} from "@/data/specs-and-reviews";
import { cn } from "@/lib/cn";

export function TrustSection() {
  const [activeFilter, setActiveFilter] = useState<(typeof BREED_FILTERS)[number]["id"]>("all");
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[2].id);

  const filteredReviews =
    activeFilter === "all"
      ? RESIDENT_REVIEWS
      : RESIDENT_REVIEWS.filter((r) => r.breedCategory === activeFilter);
  const visibleReviews =
    activeFilter === "all" && !showAllReviews ? filteredReviews.slice(0, 3) : filteredReviews;
  const hiddenCount = filteredReviews.length - visibleReviews.length;

  return (
    <section id="reviews" className="scroll-mt-20 bg-[#F2EEE7] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Reviews Header + Breed Filter */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5E5B55]">
              Рейтинг 4,9 из 5 · 318 отзывов · 94% заселяются за 3 дня
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#181715]">
              Жильцы, которые уже приняли свои башни
            </h2>
          </div>

          <div
            role="group"
            aria-label="Фильтр отзывов по породе кота"
            className="flex flex-wrap gap-1.5"
          >
            {BREED_FILTERS.map((filter) => {
              const active = filter.id === activeFilter;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveFilter(filter.id)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150",
                    active
                      ? "border-[#181715] bg-[#181715] text-white"
                      : "border-[#181715]/10 bg-white text-[#5E5B55] hover:border-[#181715]/30 hover:text-[#181715]"
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Flat Architectural Review Cards (Zero Tilted Scrapbook Noise) */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-[#181715]/[0.08] bg-white"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE4DA]">
                <Image
                  src={review.image}
                  alt={review.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-[#FAF8F4]/92 px-3 py-1 text-[11px] font-semibold text-[#181715] backdrop-blur-xs">
                  {review.breedLabel} · {review.weight}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-[#181715]">
                      {review.residentName}
                    </h3>
                    <span className="text-xs font-semibold text-[#B84426]">{review.unitLabel}</span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#5E5B55]">{review.finishLabel}</p>
                  <p className="mt-3.5 text-sm leading-relaxed text-[#2C2A27]">«{review.quote}»</p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#181715]/[0.08] pt-3.5 text-[11px]">
                  <span className="text-[#5E5B55]">{review.ownerLine}</span>
                  <span className="font-semibold text-[#181715]">{review.verdict}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {activeFilter === "all" && filteredReviews.length > 3 ? (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllReviews((prev) => !prev)}
              className="rounded-full border border-[#181715]/14 bg-white px-5 py-2.5 text-xs font-semibold text-[#181715] transition-colors duration-150 hover:border-[#181715]"
            >
              {showAllReviews ? "Свернуть до 3 отзывов" : `Показать ещё ${hiddenCount} отзыва`}
            </button>
          </div>
        ) : null}

        {/* Compact 4-Step Settlement Rail (Replaces Oversized Process Section) */}
        <div className="mt-14 border-y border-[#181715]/10 py-10">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <h3 className="font-display text-xl font-extrabold text-[#181715]">
              Как проходит переезд
            </h3>
            <span className="text-xs text-[#5E5B55]">
              Четыре простых шага от брони без предоплаты до сборки за 7 минут
            </span>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SETTLEMENT_STEPS.map((step, index) => (
              <div key={step.code}>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-2xl font-extrabold text-[#B84426]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs font-semibold text-[#5E5B55]">{step.timing}</span>
                </div>
                <h4 className="mt-2.5 font-display text-sm font-bold text-[#181715]">
                  {step.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5E5B55]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Witty "Cat in the Box" 14-Day Refund Split + Clean Single-Level FAQ */}
        <div id="faq" className="mt-14 grid scroll-mt-24 items-start gap-8 lg:grid-cols-12">
          <div className="overflow-hidden rounded-3xl bg-[#181715] text-[#FAF8F4] lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src="/images/cat-in-box.jpg"
                alt="Британский кот спокойно сидит в картонной коробке от доставки на фоне новой деревянной башни Котострой"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <div className="p-6 sm:p-7">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E07658]">
                <ShieldCheck className="h-4 w-4" />
                Честный тест-драйв 14 дней
              </span>
              <h3 className="mt-2.5 font-display text-xl font-bold leading-snug">
                А если кот уйдёт жить в коробку?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/72">
                Первые два дня коробка действительно побеждает в 7 случаях из 10. Потом картон
                надоедает, а тёплый меринос и обзор берут своё. Если за две недели кот останется
                при своём, заберём башню курьером и вернём 100% суммы.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="font-display text-2xl font-extrabold text-[#181715]">
              Частые вопросы перед заказом
            </h3>
            <p className="mt-1.5 text-sm text-[#5E5B55]">
              Про устойчивость, стирку войлока, крепление на гипсокартон, доставку и возврат.
            </p>

            <div className="mt-5 divide-y divide-[#181715]/10 border-y border-[#181715]/10">
              {FAQ_ITEMS.map((item) => {
                const open = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenFaqId(open ? "" : item.id)}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left"
                    >
                      <span className="font-display text-[15px] font-bold leading-snug text-[#181715] sm:text-base">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 shrink-0 text-[#5E5B55] transition-transform duration-200",
                          open ? "rotate-180 text-[#181715]" : ""
                        )}
                      />
                    </button>

                    <div
                      id={`faq-panel-${item.id}`}
                      aria-hidden={!open}
                      className={cn(
                        "grid transition-[grid-template-rows,opacity,visibility] duration-200 ease-out",
                        open
                          ? "visible grid-rows-[1fr] opacity-100"
                          : "invisible grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <p className="pb-4 text-sm leading-relaxed text-[#5E5B55]">{item.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
