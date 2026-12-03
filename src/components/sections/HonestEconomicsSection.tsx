"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Minus } from "lucide-react";
import { motion } from "motion/react";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { Reveal } from "@/components/ui/Reveal";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { withBasePath } from "@/lib/asset-path";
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

export function HonestEconomicsSection() {
  const [years, setYears] = useState<(typeof HORIZONS)[number]["years"]>(3);
  const openModal = useKotostroyStore((s) => s.openModal);

  const horizon = HORIZONS.find((h) => h.years === years) ?? HORIZONS[1];
  const plushTotal = horizon.plushCount * PLUSH_UNIT_PRICE;
  const kotostroyTotal = BASE_TOWER_PRICE + horizon.refills * SISAL_REFILL_PRICE;
  const diff = plushTotal - kotostroyTotal;
  const perDay = Math.round(kotostroyTotal / (horizon.years * 365));

  return (
    <section id="economics" className="scroll-mt-16 bg-[#F6F3EC] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Clean Header + Single Simple Horizon Switcher */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <h2 className="font-display text-[clamp(2rem,4vw,3.35rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-[#141311]">
                Почему фанера выгоднее плюша
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#5C5852] sm:text-base">
                Магазинный столб живёт меньше года. В «котострое» вы покупаете каркас один раз и
                меняете только колонну сизаля за 1 900 ₽.
              </p>
            </div>

            <div
              role="group"
              aria-label="Срок расчёта стоимости"
              className="flex shrink-0 gap-7 overflow-x-auto whitespace-nowrap border-b border-[#141311]/15 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                      "relative shrink-0 pb-3 text-sm font-semibold transition-colors duration-150",
                      active ? "text-[#141311]" : "text-[#5C5852] hover:text-[#141311]"
                    )}
                  >
                    {h.label}
                    {active ? (
                      <motion.span
                        layoutId="economics-horizon-tab"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[#B84426]"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Clean 2-Card Side-by-Side Comparison */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Pet Store Column */}
          <Reveal className="flex flex-col justify-between rounded-2xl border border-[#141311]/10 bg-white p-7 sm:p-9">
            <div>
              <p className="text-sm font-semibold text-[#5C5852]">
                Обычные когтеточки из зоомагазина
              </p>
              <NumberDisplay
                value={plushTotal}
                kind="rub"
                className="mt-3 block font-display text-4xl font-extrabold tracking-tight text-[#5C5852] sm:text-5xl"
              />
              <p className="mt-2 text-sm text-[#5C5852]">
                {horizon.plushCount === 1
                  ? `1 плюшевый комплекс за ${formatRub(PLUSH_UNIT_PRICE)}`
                  : horizon.plushCount >= 2 && horizon.plushCount <= 4
                    ? `${horizon.plushCount} комплекса по ${formatRub(PLUSH_UNIT_PRICE)} с ежегодной заменой`
                    : `${horizon.plushCount} комплексов по ${formatRub(PLUSH_UNIT_PRICE)} с ежегодной заменой`}
              </p>

              <ul className="mt-7 space-y-3 border-t border-[#141311]/10 pt-6 text-sm text-[#5C5852]">
                <li className="flex items-start gap-2.5">
                  <Minus className="mt-0.5 h-4 w-4 shrink-0 text-[#5C5852]" />
                  <span>Картонная трубка и один саморез начинают шататься через 4 месяца</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Minus className="mt-0.5 h-4 w-4 shrink-0 text-[#5C5852]" />
                  <span>Синтетический плюш не снимается, копит пыль и бьётся током</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Minus className="mt-0.5 h-4 w-4 shrink-0 text-[#5C5852]" />
                  <span>В цену заложена наценка зоосетей 45-60%</span>
                </li>
              </ul>
            </div>
          </Reveal>

          {/* Kotostroy Column */}
          <Reveal
            delay={0.08}
            className="flex flex-col justify-between rounded-2xl bg-[#141311] p-7 text-[#F6F3EC] sm:p-9"
          >
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <p className="text-sm font-semibold text-[#F29A80]">котострой. «Дуплекс Д-2»</p>
                <span className="text-xs font-semibold text-white/75">
                  {diff >= 0
                    ? `Экономия +${formatRub(diff)}`
                    : `Всего ${formatRub(perDay)} в день`}
                </span>
              </div>

              <NumberDisplay
                value={kotostroyTotal}
                kind="rub"
                className="mt-3 block font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl"
              />
              <p className="mt-2 text-sm text-white/70">
                {horizon.refills === 0
                  ? "Башня из берёзы 15 мм с базовым блоком сизаля"
                  : horizon.refills === 1
                    ? "Башня + 1 сменная колонна сизаля через полтора года"
                    : `Башня + ${horizon.refills} сменные колонны сизаля за 5 лет`}
              </p>

              <ul className="mt-7 space-y-3 border-t border-white/15 pt-6 text-sm text-white/85">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F29A80]" />
                  <span>Каркас из гнутой берёзы 15 мм служит от 5 лет без люфта</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F29A80]" />
                  <span>Мериносовый войлок 6 мм снимается с липучки за 3 секунды</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F29A80]" />
                  <span>Оплата Долями на 4 части без переплаты и гарантия 24 месяца</span>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Single Calm D2C Workshop Strip */}
        <Reveal delay={0.12}>
          <div className="mt-6 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#141311]/10 bg-[#ECE7DD]/70 p-6 sm:flex-row sm:items-center sm:p-7">
            <div className="flex items-center gap-5">
              <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-[#ECE7DD]">
                <Image
                  src={withBasePath("/images/workshop-craft.jpg")}
                  alt="Столяр мастерской Котострой в Москве шлифует кромку гнутой фанеры"
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#141311]">
                  Собственный цех в Москве без посредников
                </h3>
                <p className="mt-1 max-w-xl text-xs leading-relaxed text-[#5C5852] sm:text-sm">
                  Не платим 60% зоосетям, поэтому вкладываем в берёзу сорта 1/1 и чистый меринос. С
                  каждой проданной башни переводим 300 ₽ в приют «Лапа Помощи».
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openModal({ type: "info", tab: "team" })}
              className="shrink-0 border-b border-[#141311] pb-0.5 text-xs font-semibold text-[#141311] transition-colors hover:border-[#B84426] hover:text-[#B84426]"
            >
              Команда и сертификаты →
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
