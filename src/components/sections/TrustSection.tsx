"use client";

import { useState } from "react";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";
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
    <section
      id="reviews"
      className="scroll-mt-16 border-t border-[#141311]/10 bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Clean Editorial Reviews Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <h2 className="font-display text-[clamp(2rem,4vw,3.35rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#141311]">
              1 420 котов уже заселились
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#5C5852] sm:text-base">
              Средняя оценка 4,9 из 5 по 318 отзывам. В 94% квартир жильцы осваивают башню за первые
              три вечера.
            </p>
          </div>
        </div>

        {/* Clean Architectural Underlined Breed Filter (Single-Row Non-Wrapping Rail) */}
        <div
          role="group"
          aria-label="Фильтр отзывов по породе кота"
          className="mt-10 flex gap-x-7 overflow-x-auto whitespace-nowrap border-b border-[#141311]/12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                  "shrink-0 border-b-2 pb-3 text-xs font-semibold transition-colors duration-150 sm:text-sm",
                  active
                    ? "border-[#141311] text-[#141311]"
                    : "border-transparent text-[#5C5852] hover:text-[#141311]"
                )}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Clean Borderless Photographic Editorial Stories (ZERO Floating Pills over Cats) */}
        <div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {visibleReviews.map((review) => (
            <article key={review.id} className="flex flex-col justify-between">
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECE7DD]">
                  <Image
                    src={review.image}
                    alt={review.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>

                <div className="mt-5 flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-xl font-bold text-[#141311]">
                    {review.residentName}
                  </h3>
                  <span className="text-xs font-semibold text-[#B84426]">{review.unitLabel}</span>
                </div>
                <p className="mt-1 text-xs text-[#5C5852]">
                  {review.breedLabel} · {review.weight} · {review.finishLabel}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#2C2A27]">«{review.quote}»</p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-2 border-t border-[#141311]/12 pt-3.5 text-xs">
                <span className="text-[#5C5852]">{review.ownerLine}</span>
                <span className="font-semibold text-[#141311]">{review.verdict}</span>
              </div>
            </article>
          ))}
        </div>

        {activeFilter === "all" && filteredReviews.length > 3 ? (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllReviews((prev) => !prev)}
              className="border-b border-[#141311] pb-1 text-xs font-semibold text-[#141311] transition-colors hover:border-[#B84426] hover:text-[#B84426]"
            >
              {showAllReviews ? "Свернуть до 3 историй" : `Показать ещё ${hiddenCount} истории →`}
            </button>
          </div>
        ) : null}

        {/* Crisp 4-Step Settlement Rail */}
        <div className="mt-16 border-y border-[#141311]/12 py-12">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <h3 className="font-display text-2xl font-extrabold text-[#141311]">
              Как проходит переезд
            </h3>
            <span className="text-xs text-[#5C5852]">
              Четыре шага от брони без предоплаты до сборки за 7 минут
            </span>
          </div>

          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {SETTLEMENT_STEPS.map((step, index) => (
              <div key={step.code}>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-2xl font-extrabold text-[#B84426]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs font-medium text-[#5C5852]">{step.timing}</span>
                </div>
                <h4 className="mt-3 font-display text-sm font-bold text-[#141311]">{step.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-[#5C5852]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Witty "Cat in the Box" 14-Day Test Drive + Crisp Single-Level FAQ */}
        <div id="faq" className="mt-16 grid scroll-mt-20 items-start gap-12 lg:grid-cols-12">
          <div className="bg-[#141311] text-[#F6F3EC] lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src="/images/cat-in-box.jpg"
                alt="Британский кот спокойно сидит в картонной коробке от доставки на фоне новой деревянной башни Котострой"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <div className="p-7">
              <span className="text-xs font-semibold text-[#E07658]">
                Честный тест-драйв 14 дней
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold leading-snug">
                А если кот уйдёт жить в коробку?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Первые два дня коробка действительно побеждает в 7 случаях из 10. Потом картон
                надоедает, а тёплый меринос и обзор берут своё. Если за две недели кот останется при
                своём, заберём башню курьером и вернём 100% суммы.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="font-display text-2xl font-extrabold text-[#141311] sm:text-3xl">
              Частые вопросы перед заказом
            </h3>
            <p className="mt-2 text-sm text-[#5C5852]">
              Про устойчивость, стирку войлока, крепление на гипсокартон, доставку и возврат.
            </p>

            <div className="mt-6 divide-y divide-[#141311]/12 border-y border-[#141311]/12">
              {FAQ_ITEMS.map((item) => {
                const open = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenFaqId(open ? "" : item.id)}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left"
                    >
                      <span className="font-display text-[15px] font-bold leading-snug text-[#141311] sm:text-base">
                        {item.question}
                      </span>
                      {open ? (
                        <Minus className="h-4 w-4 shrink-0 text-[#B84426]" />
                      ) : (
                        <Plus className="h-4 w-4 shrink-0 text-[#5C5852]" />
                      )}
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
                        <p className="pb-5 text-sm leading-relaxed text-[#5C5852]">{item.answer}</p>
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
