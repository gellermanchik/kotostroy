"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ChevronDown, ShieldCheck } from "lucide-react";
import { BREED_FILTERS, FAQ_ITEMS, RESIDENT_REVIEWS } from "@/data/specs-and-reviews";
import { cn } from "@/lib/cn";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const CARD_TILTS = [-1.4, 1.1, -0.9, 1.3, -1.0];

export function TrustSection() {
  const [activeFilter, setActiveFilter] = useState<(typeof BREED_FILTERS)[number]["id"]>("all");
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[2].id);

  const visibleReviews =
    activeFilter === "all"
      ? RESIDENT_REVIEWS
      : RESIDENT_REVIEWS.filter((r) => r.breedCategory === activeFilter);

  return (
    <section id="trust" className="scroll-mt-24 bg-[#FFFDF9] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-[#ECF1E6] px-4 py-1.5 text-xs font-semibold text-[#19261C]">
              <span>Рейтинг 4,9 из 5 по 318 отзывам</span>
              <span>·</span>
              <span>94% котов заселяются в первые 3 дня</span>
            </div>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.3vw,3.3rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#19231B]">
              Жильцы, которые уже приняли свои башни
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#566258] md:text-lg">
              От трёхкилограммовых сфинксов до одиннадцатикилограммовых мейн-кунов, которые
              раньше складывали столбы пополам.
            </p>
          </div>

          <div
            role="group"
            aria-label="Фильтр отзывов по породе кота"
            className="flex flex-wrap gap-2"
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
                    "rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                    active
                      ? "bg-[#19261C] text-white"
                      : "bg-[#F6F2EA] text-[#566258] hover:bg-[#ECF1E6] hover:text-[#19231B]"
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Playful slightly tilted photo cards using animate (never stuck at opacity 0 on filter change) */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleReviews.map((review, index) => {
            const tilt = CARD_TILTS[index % CARD_TILTS.length];
            return (
              <motion.article
                key={review.id}
                layout
                initial={{ opacity: 0, y: 16, rotate: tilt }}
                animate={{ opacity: 1, y: 0, rotate: tilt }}
                whileHover={{ rotate: 0, y: -8, transition: { duration: 0.24, ease: EASE } }}
                transition={{ duration: 0.42, ease: EASE }}
                className="flex flex-col overflow-hidden rounded-[28px] bg-[#F6F2EA] shadow-sm transition-shadow hover:shadow-xl hover:shadow-black/[0.06]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE2D6]">
                  <Image
                    src={review.image}
                    alt={review.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-white/92 px-3 py-1 text-xs font-semibold text-[#19231B] backdrop-blur-sm">
                      {review.breedLabel} · {review.weight}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-bold text-[#19231B]">
                        {review.residentName}
                      </h3>
                      <span className="text-xs font-semibold text-[#B53817]">
                        {review.unitLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#566258]">{review.finishLabel}</p>

                    <p className="mt-4 text-sm leading-relaxed text-[#2C362E]">
                      «{review.quote}»
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-black/[0.08] pt-4">
                    <span className="text-xs text-[#566258]">{review.ownerLine}</span>
                    <span className="shrink-0 rounded-full bg-[#ECF1E6] px-3 py-1 text-[11px] font-semibold text-[#19261C]">
                      {review.verdict}
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Witty "Cat in the cardboard box" editorial story + FAQ Accordion */}
        <div id="faq" className="mt-20 grid scroll-mt-24 items-start gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="overflow-hidden rounded-[32px] bg-[#19261C] text-[#FFFDF9] lg:col-span-5"
          >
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
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#F2B749]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Честный тест-драйв 14 дней
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold leading-snug">
                А если кот уйдёт жить в коробку?
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/78">
                В первые два дня коробка действительно побеждает в 7 случаях из 10. Потом картон
                надоедает, а тёплый меринос и обзор на 154 см берут своё. Если за две недели кот
                так и останется при своём, мы заберём башню обратно и вернём 100% оплаты.
              </p>
            </div>
          </motion.div>

          <div className="lg:col-span-7">
            <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#19231B] sm:text-3xl">
              Частые вопросы перед заселением
            </h3>
            <p className="mt-2 text-sm text-[#566258] sm:text-base">
              Всё про устойчивость, стирку войлока, доставку СДЭК и возврат.
            </p>

            <div className="mt-6 space-y-3">
              {FAQ_ITEMS.map((item) => {
                const open = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className={cn(
                      "rounded-[24px] transition-colors",
                      open ? "bg-[#F6F2EA]" : "bg-[#F6F2EA]/65 hover:bg-[#F6F2EA]"
                    )}
                  >
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenFaqId(open ? "" : item.id)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="font-display text-base font-bold leading-snug text-[#19231B] sm:text-lg">
                        {item.question}
                      </span>
                      <span
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-300",
                          open
                            ? "rotate-180 bg-[#19261C] text-white"
                            : "bg-white text-[#19231B]"
                        )}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>

                    <div
                      id={`faq-panel-${item.id}`}
                      aria-hidden={!open}
                      className={cn(
                        "grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out",
                        open
                          ? "visible grid-rows-[1fr] opacity-100"
                          : "invisible grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <p className="px-6 pb-6 text-sm leading-relaxed text-[#566258] sm:text-[15px]">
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
      </div>
    </section>
  );
}
