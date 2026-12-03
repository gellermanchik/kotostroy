"use client";

import { useState } from "react";
import Image from "next/image";
import { PAYMENT_AND_DELIVERY_PERKS, PRICE_BREAKDOWN } from "@/data/brand-content";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { cn } from "@/lib/cn";
import { formatRub } from "@/lib/format";

const HORIZONS = [
  { years: 1, label: "За 1 год", plushCount: 1, refills: 0 },
  { years: 3, label: "За 3 года", plushCount: 3, refills: 1 },
  { years: 5, label: "За 5 лет", plushCount: 5, refills: 2 },
] as const;

const PLUSH_UNIT_PRICE = 8900;
const SISAL_REFILL_PRICE = 1900;
const BASE_TOWER_PRICE = 21900;

const SEGMENT_TONES = ["#141311", "#B84426", "#6D675F", "#9E968B", "#C8C1B7"];

function formatPlushCaption(n: number): string {
  if (n === 1) return `1 плюшевый комплекс за год по ${formatRub(PLUSH_UNIT_PRICE)}.`;
  if (n >= 2 && n <= 4) {
    return `${n} плюшевых комплекса по ${formatRub(PLUSH_UNIT_PRICE)} и ${n} выноса к контейнеру.`;
  }
  return `${n} плюшевых комплексов по ${formatRub(PLUSH_UNIT_PRICE)} и ${n} выносов к контейнеру.`;
}

function pluralRefills(n: number): string {
  if (n === 0) return "Базовый блок сизаля без замен.";
  if (n === 1) return "«Дуплекс Д-2» + 1 сменная колонна сизаля.";
  return `«Дуплекс Д-2» + ${n} сменные колонны сизаля.`;
}

export function HonestEconomicsSection() {
  const [years, setYears] = useState<(typeof HORIZONS)[number]["years"]>(3);
  const [activeSegIdx, setActiveSegIdx] = useState(0);
  const openModal = useKotostroyStore((s) => s.openModal);

  const horizon = HORIZONS.find((h) => h.years === years) ?? HORIZONS[1];
  const plushTotal = horizon.plushCount * PLUSH_UNIT_PRICE;
  const kotostroyTotal = BASE_TOWER_PRICE + horizon.refills * SISAL_REFILL_PRICE;
  const diff = plushTotal - kotostroyTotal;
  const perDay = Math.round(kotostroyTotal / (horizon.years * 365));
  const activeSeg = PRICE_BREAKDOWN[activeSegIdx] ?? PRICE_BREAKDOWN[0];

  return (
    <section id="economics" className="scroll-mt-16 bg-[#F6F3EC] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(2rem,4vw,3.35rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#141311]">
            Честная математика вместо 60% наценки зоосетей
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#5C5852] sm:text-base">
            Вы покупаете напрямую из нашего столярного цеха в Москве: один фанерный каркас служит от
            5 лет, а меняется только колонна сизаля.
          </p>
        </div>

        {/* Clean 2-Column Architectural Spread (ZERO Nested Cards, ZERO Pill Clouds) */}
        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left: 1 / 3 / 5 Year Ownership Ledger */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex flex-col gap-3 border-b border-[#141311]/15 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="pb-1 font-display text-xl font-extrabold text-[#141311] sm:pb-3">
                  Стоимость владения
                </h3>

                <div
                  role="group"
                  aria-label="Горизонт расчёта владения"
                  className="flex items-center gap-6 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {HORIZONS.map((h) => {
                    const active = h.years === years;
                    return (
                      <button
                        key={h.years}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setYears(h.years)}
                        className={cn(
                          "shrink-0 border-b-2 pb-3 text-xs font-semibold transition-colors duration-150",
                          active
                            ? "border-[#B84426] text-[#141311]"
                            : "border-transparent text-[#5C5852] hover:text-[#141311]"
                        )}
                      >
                        {h.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="divide-y divide-[#141311]/12 border-b border-[#141311]/12">
                <div className="flex items-baseline justify-between gap-4 py-6">
                  <div>
                    <p className="font-display text-base font-bold text-[#5C5852]">
                      Столбы из зоомагазина
                    </p>
                    <p className="mt-1 text-xs text-[#5C5852]">
                      {formatPlushCaption(horizon.plushCount)}
                    </p>
                  </div>
                  <NumberDisplay
                    value={plushTotal}
                    kind="rub"
                    className="shrink-0 font-display text-3xl font-extrabold text-[#5C5852]"
                  />
                </div>

                <div className="flex items-baseline justify-between gap-4 py-6">
                  <div>
                    <p className="font-display text-base font-bold text-[#141311]">
                      котострой. «Дуплекс Д-2»
                    </p>
                    <p className="mt-1 text-xs text-[#5C5852]">{pluralRefills(horizon.refills)}</p>
                  </div>
                  <NumberDisplay
                    value={kotostroyTotal}
                    kind="rub"
                    className="shrink-0 font-display text-3xl font-extrabold text-[#141311]"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 bg-[#141311] p-6 text-[#F6F3EC]">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <span className="text-xs font-medium text-white/65">
                  {diff >= 0 ? `Выгода ${horizon.label.toLowerCase()}` : "Стоимость комфорта в день"}
                </span>
                {diff >= 0 ? (
                  <NumberDisplay
                    value={diff}
                    kind="rub"
                    prefix="+"
                    className="font-display text-3xl font-extrabold text-white"
                  />
                ) : (
                  <NumberDisplay
                    value={perDay}
                    kind="rub"
                    suffix=" / день"
                    className="font-display text-3xl font-extrabold text-white"
                  />
                )}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-white/70">
                {diff >= 0
                  ? `Всего ${perDay} ₽ в день за целый диван, тишину и мебель, которую не стыдно показать гостям.`
                  : "Уже к третьему году фанерный каркас полностью окупает покупку сменных столбов."}
              </p>
            </div>
          </div>

          {/* Right: Moscow Workshop D2C + Interactive Architectural Price Table (ZERO 5-Pill Cloud!) */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex items-center gap-5 border-b border-[#141311]/15 pb-6">
                <div className="relative h-20 w-28 shrink-0 overflow-hidden bg-[#ECE7DD]">
                  <Image
                    src="/images/workshop-craft.jpg"
                    alt="Столяр мастерской Котострой в Москве шлифует кромку гнутой фанеры"
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-display text-lg font-extrabold text-[#141311]">
                    Собственный цех в Москве (D2C)
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C5852]">
                    38% цены идёт в карельскую берёзу сорта 1/1 и чистый меринос. Ещё 300 ₽ с
                    каждой башни ежемесячно переводим в приют «Лапа Помощи».
                  </p>
                </div>
              </div>

              {/* Clean Stacked Bar + Interactive 5-Row Architectural Price Ledger */}
              <div className="mt-6">
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#141311]">
                    Из чего складывается цена «Дуплекса Д-2» (21 900 ₽)
                  </span>
                  <span className="font-bold text-[#B84426]">
                    {activeSeg.pct}% · {activeSeg.rub}
                  </span>
                </div>

                <div aria-hidden="true" className="mt-3 flex h-2 w-full bg-[#ECE7DD]">
                  {PRICE_BREAKDOWN.map((seg, idx) => (
                    <div
                      key={seg.label}
                      style={{
                        width: `${seg.pct}%`,
                        backgroundColor: SEGMENT_TONES[idx % SEGMENT_TONES.length],
                      }}
                      className={cn(
                        "h-full transition-opacity duration-150",
                        idx === activeSegIdx ? "opacity-100" : "opacity-35"
                      )}
                    />
                  ))}
                </div>

                <div
                  role="group"
                  aria-label="Статьи себестоимости"
                  className="mt-4 divide-y divide-[#141311]/10 border-b border-[#141311]/12"
                >
                  {PRICE_BREAKDOWN.map((seg, idx) => {
                    const active = idx === activeSegIdx;
                    return (
                      <div key={seg.label} className="py-2.5">
                        <button
                          type="button"
                          aria-expanded={active}
                          onClick={() => setActiveSegIdx(idx)}
                          className="flex w-full items-baseline justify-between gap-4 text-left text-xs transition-colors sm:text-sm"
                        >
                          <span className="flex items-center gap-2.5">
                            <span
                              className="h-2.5 w-2.5 shrink-0"
                              style={{
                                backgroundColor: SEGMENT_TONES[idx % SEGMENT_TONES.length],
                              }}
                              aria-hidden="true"
                            />
                            <span
                              className={cn(
                                active
                                  ? "font-semibold text-[#141311]"
                                  : "text-[#5C5852] hover:text-[#141311]"
                              )}
                            >
                              {seg.label}
                            </span>
                          </span>
                          <span
                            className={cn(
                              "shrink-0 tabular-nums",
                              active ? "font-bold text-[#141311]" : "text-[#5C5852]"
                            )}
                          >
                            {seg.pct}% · {seg.rub}
                          </span>
                        </button>
                        {active ? (
                          <p className="mt-1.5 pl-5 text-xs leading-relaxed text-[#5C5852]">
                            {seg.note}
                          </p>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 pt-2">
              <span className="text-xs text-[#5C5852]">300 ₽ с каждой башни в фонд «Лапа Помощи»</span>
              <button
                type="button"
                onClick={() => openModal({ type: "info", tab: "team" })}
                className="border-b border-[#141311] pb-0.5 text-xs font-semibold text-[#141311] transition-colors hover:border-[#B84426] hover:text-[#B84426]"
              >
                Команда, партнёры и сертификаты →
              </button>
            </div>
          </div>
        </div>

        {/* Quiet 4-Column Logistics & Warranty Hairline Strip */}
        <div className="mt-16 grid gap-8 border-t border-[#141311]/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {PAYMENT_AND_DELIVERY_PERKS.map((perk) => (
            <div key={perk.title}>
              <h4 className="font-display text-sm font-bold text-[#141311]">{perk.title}</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5C5852]">{perk.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
