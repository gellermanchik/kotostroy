"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { BATCH_META, CATALOG_UNITS, type UnitId } from "@/data/catalog";
import { PAYMENT_AND_DELIVERY_PERKS } from "@/data/brand-content";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { cn } from "@/lib/cn";
import { formatRub } from "@/lib/format";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HORIZONS = [
  { years: 1, label: "1 год", plushCount: 1, refills: 0 },
  { years: 3, label: "3 года", plushCount: 3, refills: 1 },
  { years: 5, label: "5 лет", plushCount: 5, refills: 2 },
] as const;

const PLUSH_UNIT_PRICE = 8900;
const SISAL_REFILL_PRICE = 1900;
const BASE_TOWER_PRICE = 21900;

function formatPlushCaption(n: number): string {
  if (n === 1) return `1 плюшевый комплекс за год по ${formatRub(PLUSH_UNIT_PRICE)}.`;
  if (n >= 2 && n <= 4) {
    return `${n} плюшевых комплекса и ${n} выноса к контейнеру по ${formatRub(PLUSH_UNIT_PRICE)}.`;
  }
  return `${n} плюшевых комплексов и ${n} выносов к контейнеру по ${formatRub(PLUSH_UNIT_PRICE)}.`;
}

function pluralRefills(n: number): string {
  if (n === 0) return "Базовый блок сизаля без замен";
  if (n === 1) return "Дуплекс Д-2 + 1 сменная колонна сизаля";
  return `Дуплекс Д-2 + ${n} сменные колонны сизаля`;
}

export function PricingSection() {
  const unitId = useKotostroyStore((s) => s.unitId);
  const setUnitId = useKotostroyStore((s) => s.setUnitId);
  const setCheckoutSource = useKotostroyStore((s) => s.setCheckoutSource);
  const openModal = useKotostroyStore((s) => s.openModal);
  const { scrollTo } = useSmoothScroll();
  const [years, setYears] = useState<(typeof HORIZONS)[number]["years"]>(3);

  const horizon = HORIZONS.find((h) => h.years === years) ?? HORIZONS[1];
  const plushTotal = horizon.plushCount * PLUSH_UNIT_PRICE;
  const kotostroyTotal = BASE_TOWER_PRICE + horizon.refills * SISAL_REFILL_PRICE;
  const diff = plushTotal - kotostroyTotal;
  const perDay = Math.round(kotostroyTotal / (horizon.years * 365));

  const handleSelectModel = (id: UnitId) => {
    setUnitId(id);
    setCheckoutSource("configurator");
    scrollTo("#order", -76);
  };

  return (
    <section id="pricing" className="scroll-mt-24 bg-[#ECF1E6] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(2rem,4.3vw,3.3rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#19231B]">
              Три флагманские башни и честная экономика
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#566258] md:text-lg">
              Без скрытых доплат за упаковку и сборку: шестигранник, скрытые стяжки М6, 24 месяца
              гарантии и 14 дней тест-драйва дома уже включены в цену.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 self-start rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-[#19231B] shadow-xs md:self-auto">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#C6411E]" aria-hidden="true" />
            <span>
              Партия {BATCH_META.batchNumber}: свободно {BATCH_META.availableLots} из{" "}
              {BATCH_META.totalLots} башен, отгрузка {BATCH_META.shipDay}
            </span>
          </div>
        </div>

        {/* 3 sculpted pricing cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {CATALOG_UNITS.map((unit, idx) => {
            const featured = unit.id === "duplex-d2";
            const selected = unit.id === unitId;
            const dolyami = Math.round(unit.price / 4);

            return (
              <motion.article
                key={unit.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, delay: idx * 0.08, ease: EASE },
                }}
                viewport={{ once: true, margin: "-60px" }}
                whileHover={{ y: -6, transition: { duration: 0.22, delay: 0, ease: EASE } }}
                className={cn(
                  "flex flex-col justify-between rounded-[32px] p-7 transition-shadow sm:p-8",
                  featured
                    ? "bg-[#19261C] text-[#FFFDF9] shadow-xl shadow-[#19261C]/15"
                    : "bg-white text-[#19231B] shadow-sm",
                  selected && !featured ? "ring-2 ring-[#19261C]" : ""
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={cn(
                        "text-xs font-semibold",
                        featured ? "text-[#F2B749]" : "text-[#566258]"
                      )}
                    >
                      {unit.floors === 1
                        ? "1 уровень"
                        : unit.floors === 2
                          ? "2 уровня"
                          : "3 уровня"}{" "}
                      · {unit.heightCm} см
                    </span>
                    {unit.badge ? (
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
                          featured
                            ? "bg-[#F2B749] text-[#19261C]"
                            : "bg-[#FFF2D6] text-[#8A5400]"
                        )}
                      >
                        {unit.badge}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight">
                    {unit.name}
                  </h3>
                  <p
                    className={cn(
                      "mt-1.5 text-sm leading-relaxed",
                      featured ? "text-white/75" : "text-[#566258]"
                    )}
                  >
                    {unit.tagline}
                  </p>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="font-display text-4xl font-extrabold tracking-tight">
                      {formatRub(unit.price)}
                    </span>
                  </div>
                  <p
                    className={cn(
                      "mt-1.5 text-xs font-medium",
                      featured ? "text-white/70" : "text-[#566258]"
                    )}
                  >
                    Долями 4 × {formatRub(dolyami)} · {unit.deliveryMsk}
                  </p>

                  <ul className="mt-7 space-y-3 border-t border-current/10 pt-6">
                    {unit.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-snug">
                        <span
                          className={cn(
                            "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                            featured
                              ? "bg-white/12 text-[#F2B749]"
                              : "bg-[#ECF1E6] text-[#19261C]"
                          )}
                        >
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                        <span className={featured ? "text-white/88" : "text-[#19231B]"}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => handleSelectModel(unit.id)}
                    className={cn(
                      "inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-semibold transition-all hover:scale-[1.02]",
                      featured
                        ? "bg-[#C6411E] text-white hover:bg-[#AA3516]"
                        : "bg-[#19261C] text-white hover:bg-[#243628]"
                    )}
                  >
                    {selected ? "Выбрано · перейти к брони" : `Выбрать «${unit.name}»`}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openModal({ type: "product", productId: unit.id })}
                    className={cn(
                      "w-full rounded-full px-4 py-2.5 text-xs font-semibold transition-colors",
                      featured
                        ? "text-white/80 hover:bg-white/10 hover:text-white"
                        : "text-[#566258] hover:bg-[#F6F2EA] hover:text-[#19231B]"
                    )}
                  >
                    Все размеры и комплектация
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Interactive Ownership Savings Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mt-10 rounded-[32px] bg-white p-7 sm:p-10"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#19231B]">
                Честный расчёт: сколько стоит владение за{" "}
                <span className="whitespace-nowrap text-[#C6411E]">{horizon.label}</span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#566258] sm:text-base">
                Обычный высокий столб из ДСП служит меньше года и уезжает на помойку. В Котострое
                вы один раз ставите фанерный каркас и просто меняете колонну сизаля раз в полтора
                года.
              </p>
            </div>

            <div
              role="group"
              aria-label="Горизонт расчёта владения"
              className="inline-flex self-start rounded-full bg-[#F6F2EA] p-1 lg:self-auto"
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
                      "rounded-full px-5 py-2.5 text-sm font-semibold transition-colors",
                      active ? "bg-[#19261C] text-white" : "text-[#566258] hover:text-[#19231B]"
                    )}
                  >
                    {h.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-[24px] bg-[#F6F2EA] p-6">
              <span className="text-xs font-semibold text-[#5C554E]">Столбы из зоомагазина</span>
              <NumberDisplay
                value={plushTotal}
                kind="rub"
                className="mt-2 block font-display text-3xl font-extrabold text-[#19231B]"
              />
              <p className="mt-2 text-xs leading-relaxed text-[#566258]">
                {formatPlushCaption(horizon.plushCount)}
              </p>
            </div>

            <div className="rounded-[24px] bg-[#ECF1E6] p-6">
              <span className="text-xs font-semibold text-[#19261C]">Котострой «Дуплекс Д-2»</span>
              <NumberDisplay
                value={kotostroyTotal}
                kind="rub"
                className="mt-2 block font-display text-3xl font-extrabold text-[#19231B]"
              />
              <p className="mt-2 text-xs leading-relaxed text-[#566258]">
                {pluralRefills(horizon.refills)}.
              </p>
            </div>

            <div className="rounded-[24px] bg-[#19261C] p-6 text-[#FFFDF9]">
              <span className="text-xs font-semibold text-[#F2B749]">
                {diff >= 0 ? "Выгода на дистанции" : "Стоимость комфорта в день"}
              </span>
              {diff >= 0 ? (
                <>
                  <NumberDisplay
                    value={diff}
                    kind="rub"
                    prefix="+"
                    className="mt-2 block font-display text-3xl font-extrabold text-white"
                  />
                  <p className="mt-2 text-xs leading-relaxed text-white/75">
                    Всего {perDay} ₽ в день за живой интерьер, целый диван и счастливого кота.
                  </p>
                </>
              ) : (
                <>
                  <NumberDisplay
                    value={perDay}
                    kind="rub"
                    suffix=" / день"
                    className="mt-2 block font-display text-3xl font-extrabold text-white"
                  />
                  <p className="mt-2 text-xs leading-relaxed text-white/75">
                    Уже к третьему году башня полностью окупает покупку новых плюшевых столбов.
                  </p>
                </>
              )}
            </div>
          </div>
        </motion.div>

        {/* Payment, Delivery & Guarantee detail strip */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PAYMENT_AND_DELIVERY_PERKS.map((perk) => (
            <div key={perk.title} className="rounded-[24px] bg-white/85 p-5">
              <h4 className="font-display text-sm font-bold text-[#19231B]">{perk.title}</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#566258]">{perk.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
