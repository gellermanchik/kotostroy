"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, HeartHandshake } from "lucide-react";
import { PAYMENT_AND_DELIVERY_PERKS, PRICE_BREAKDOWN } from "@/data/brand-content";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { cn } from "@/lib/cn";
import { formatRub } from "@/lib/format";

const HORIZONS = [
  { years: 1, label: "1 год", plushCount: 1, refills: 0 },
  { years: 3, label: "3 года", plushCount: 3, refills: 1 },
  { years: 5, label: "5 лет", plushCount: 5, refills: 2 },
] as const;

const PLUSH_UNIT_PRICE = 8900;
const SISAL_REFILL_PRICE = 1900;
const BASE_TOWER_PRICE = 21900;

const SEGMENT_TONES = ["#181715", "#B84426", "#6D675F", "#9E968B", "#C8C1B7"];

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
    <section id="economics" className="scroll-mt-20 bg-[#FAF8F4] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5E5B55]">
            Экономика владения и мастерская D2C
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#181715]">
            Честная математика вместо 60% наценки зоосетей
          </h2>
        </div>

        {/* Clean 2-Column Bento: Left = Ownership TCO, Right = D2C Workshop & Price Breakdown */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Left: 1 / 3 / 5 Year Ownership Calculator */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#181715]/[0.08] bg-white p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="font-display text-xl font-extrabold text-[#181715]">
                  Стоимость за{" "}
                  <span className="whitespace-nowrap text-[#B84426]">{horizon.label}</span>
                </h3>

                <div
                  role="group"
                  aria-label="Горизонт расчёта владения"
                  className="inline-flex rounded-full bg-[#F2EEE7] p-1"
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
                          "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150",
                          active ? "bg-[#181715] text-white" : "text-[#5E5B55] hover:text-[#181715]"
                        )}
                      >
                        {h.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-[#5E5B55]">
                Магазинный столб из ДСП служит меньше года. В Котострое вы один раз покупаете
                фанерный каркас и меняете только колонну сизаля раз в полтора года.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-[#FAF8F4] p-5">
                  <span className="text-xs font-medium text-[#5E5B55]">Столбы из зоомагазина</span>
                  <NumberDisplay
                    value={plushTotal}
                    kind="rub"
                    className="mt-1.5 block font-display text-2xl font-extrabold text-[#181715]"
                  />
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5E5B55]">
                    {formatPlushCaption(horizon.plushCount)}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F2EEE7] p-5">
                  <span className="text-xs font-semibold text-[#181715]">
                    котострой. «Дуплекс Д-2»
                  </span>
                  <NumberDisplay
                    value={kotostroyTotal}
                    kind="rub"
                    className="mt-1.5 block font-display text-2xl font-extrabold text-[#181715]"
                  />
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5E5B55]">
                    {pluralRefills(horizon.refills)}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-2xl bg-[#181715] p-5 text-[#FAF8F4]">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-xs font-medium text-white/65">
                  {diff >= 0 ? "Экономия на дистанции" : "Стоимость комфорта в день"}
                </span>
                {diff >= 0 ? (
                  <NumberDisplay
                    value={diff}
                    kind="rub"
                    prefix="+"
                    className="font-display text-2xl font-extrabold text-white"
                  />
                ) : (
                  <NumberDisplay
                    value={perDay}
                    kind="rub"
                    suffix=" / день"
                    className="font-display text-2xl font-extrabold text-white"
                  />
                )}
              </div>
              <p className="mt-1.5 text-xs text-white/65">
                {diff >= 0
                  ? `Всего ${perDay} ₽ в день за целый диван, тишину и мебель, которая не стыдно стоит в гостиной.`
                  : "Уже к третьему году фанерный каркас полностью окупает покупку сменных столбов."}
              </p>
            </div>
          </div>

          {/* Right: Moscow Workshop + Transparent Price Breakdown + Progressive Disclosure */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#181715]/[0.08] bg-white p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-2xl bg-[#F2EEE7]">
                  <Image
                    src="/images/workshop-craft.jpg"
                    alt="Столяр мастерской Котострой в Москве шлифует кромку гнутой фанеры"
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-display text-lg font-extrabold text-[#181715]">
                    Собственный цех в Москве (D2C)
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5E5B55]">
                    Продаём напрямую без посредников: 38% цены идёт в берёзу сорта 1/1 и меринос, а
                    300 ₽ с каждой башни переводим в фонд «Лапа Помощи».
                  </p>
                </div>
              </div>

              {/* Transparent Price Breakdown Bar */}
              <div className="mt-6">
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#181715]">
                    Структура цены «Дуплекса Д-2» (21 900 ₽)
                  </span>
                  <span className="font-bold text-[#B84426]">
                    {activeSeg.pct}% · {activeSeg.rub}
                  </span>
                </div>

                <div
                  aria-hidden="true"
                  className="mt-2.5 flex h-3 w-full overflow-hidden rounded-full bg-[#F2EEE7]"
                >
                  {PRICE_BREAKDOWN.map((seg, idx) => (
                    <div
                      key={seg.label}
                      style={{
                        width: `${seg.pct}%`,
                        backgroundColor: SEGMENT_TONES[idx % SEGMENT_TONES.length],
                      }}
                      className={cn(
                        "h-full transition-opacity duration-150",
                        idx === activeSegIdx ? "opacity-100" : "opacity-45"
                      )}
                    />
                  ))}
                </div>

                <div
                  role="group"
                  aria-label="Статьи себестоимости"
                  className="mt-3 flex flex-wrap gap-1.5"
                >
                  {PRICE_BREAKDOWN.map((seg, idx) => {
                    const active = idx === activeSegIdx;
                    return (
                      <button
                        key={seg.label}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setActiveSegIdx(idx)}
                        className={cn(
                          "rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors duration-150",
                          active
                            ? "border-[#181715] bg-[#181715] text-white"
                            : "border-[#181715]/12 bg-[#FAF8F4] text-[#5E5B55] hover:text-[#181715]"
                        )}
                      >
                        {seg.pct}% · {seg.label.split(" ")[0].replace(/,$/, "")}
                      </button>
                    );
                  })}
                </div>

                <p className="mt-3 rounded-xl bg-[#FAF8F4] px-4 py-3 text-xs leading-relaxed text-[#5E5B55]">
                  <span className="font-semibold text-[#181715]">{activeSeg.label}: </span>
                  {activeSeg.note}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#181715]/10 pt-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5E5B55]">
                <HeartHandshake className="h-4 w-4 text-[#B84426]" />
                300 ₽ с каждой башни в приют
              </span>
              <button
                type="button"
                onClick={() => openModal({ type: "info", tab: "team" })}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#181715] transition-colors hover:text-[#B84426]"
              >
                Команда, партнёры и сертификаты
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Quiet 4-Column Logistics & Warranty Hairline Strip */}
        <div className="mt-8 grid gap-6 border-t border-[#181715]/10 pt-7 sm:grid-cols-2 lg:grid-cols-4">
          {PAYMENT_AND_DELIVERY_PERKS.map((perk) => (
            <div key={perk.title}>
              <h4 className="font-display text-sm font-bold text-[#181715]">{perk.title}</h4>
              <p className="mt-1 text-xs leading-relaxed text-[#5E5B55]">{perk.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
