"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { Reveal } from "@/components/ui/Reveal";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { withBasePath } from "@/lib/asset-path";
import { cn } from "@/lib/cn";

const MACRO_HOTSPOTS = [
  {
    id: "plywood",
    num: "01",
    x: 24,
    y: 40,
    metric: "15 мм",
    title: "Гнутая берёзовая фанера сорта 1/1",
    summary:
      "ЧПУ-раскрой, ручная шлифовка кромок R4 до зерна P320 и покрытие детским маслом-воском EN 71-3 без запаха.",
  },
  {
    id: "hardware",
    num: "02",
    x: 32,
    y: 53,
    metric: "7 мин",
    title: "Скрытые стальные стяжки М6",
    summary:
      "Ни одного торчащего самореза или пластиковой заглушки. Собирается одним шестигранником из коробки и переживает переезды.",
  },
  {
    id: "sisal",
    num: "03",
    x: 43,
    y: 78,
    metric: "8 мм",
    title: "Плотный сизаль без клея",
    summary:
      "Станочная намотка с фиксацией в паз. Когти не вязнут в клее, а через полтора года колонна меняется на резьбе за 2 минуты.",
  },
  {
    id: "felt",
    num: "04",
    x: 74,
    y: 38,
    metric: "6 мм",
    title: "Мериносовый войлок на липучке",
    summary:
      "100% натуральная шерсть держит тепло, не бьётся током и снимается за 3 секунды для пылесоса или ручной стирки.",
  },
] as const;

const JUMP_TESTS = [
  {
    id: "sphynx",
    label: "Сфинкс · 3,8 кг",
    impulse: 5.2,
    note: "Мягкий заход на полку. Башня даже не замечает присутствия жильца.",
  },
  {
    id: "british",
    label: "Британец · 6,4 кг",
    impulse: 8.9,
    note: "Уверенный прыжок со шкафа на консоль. Пробковые опоры держат паркет намертво.",
  },
  {
    id: "mainecoon",
    label: "Мейн-кун · 11,2 кг",
    impulse: 13.6,
    note: "Вечерний тыгыдык с разбега на высоту 154 см. Ноль шатания, стакан воды рядом не колышется.",
  },
] as const;

export function CraftAndProofSection() {
  const [activePinId, setActivePinId] = useState<(typeof MACRO_HOTSPOTS)[number]["id"]>("plywood");
  const [catTestId, setCatTestId] = useState<(typeof JUMP_TESTS)[number]["id"]>("mainecoon");

  const openModal = useKotostroyStore((s) => s.openModal);
  const activeTest = JUMP_TESTS.find((t) => t.id === catTestId) ?? JUMP_TESTS[2];

  return (
    <section id="craft" className="scroll-mt-16 bg-[#141311] py-20 text-[#F6F3EC] md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Part 1: Materials Macro Anatomy */}
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#1E1C19]">
              <Image
                src={withBasePath("/images/materials-macro.jpg")}
                alt="Крупный план гнутой берёзовой фанеры 15 мм, шестигранника, сизаля 8 мм и мериносового войлока 6 мм"
                fill
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-cover"
              />

              {MACRO_HOTSPOTS.map((pin) => {
                const active = pin.id === activePinId;
                return (
                  <div
                    key={pin.id}
                    style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                  >
                    {active ? (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-2 animate-ping rounded-xl bg-[#B84426]/40"
                      />
                    ) : null}
                    <button
                      type="button"
                      aria-pressed={active}
                      aria-label={`${pin.title} (${pin.metric})`}
                      onClick={() => setActivePinId(pin.id)}
                      className={cn(
                        "relative flex h-9 w-9 items-center justify-center rounded-lg border text-xs font-bold transition-all duration-150",
                        active
                          ? "scale-110 border-[#B84426] bg-[#B84426] text-white shadow-lg"
                          : "border-white/75 bg-[#141311]/85 text-white hover:scale-105 hover:border-white"
                      )}
                    >
                      {pin.num}
                    </button>
                  </div>
                );
              })}
            </div>
            <p className="mt-3 text-xs text-white/55">
              Нажмите на номер на фото или на строку справа, чтобы рассмотреть узел конструкции.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#F6F3EC]">
              Из чего собран каркас на пять лет
            </h2>

            <div className="mt-7 divide-y divide-white/12 border-y border-white/12">
              {MACRO_HOTSPOTS.map((pin) => {
                const active = pin.id === activePinId;
                return (
                  <div key={pin.id} className="py-4">
                    <button
                      type="button"
                      aria-expanded={active}
                      onClick={() => setActivePinId(pin.id)}
                      className="flex w-full items-baseline justify-between gap-4 text-left transition-colors"
                    >
                      <span className="flex items-baseline gap-3">
                        <span
                          className={cn(
                            "font-display text-xs font-bold transition-colors",
                            active ? "text-[#F29A80]" : "text-white/55"
                          )}
                        >
                          {pin.num}
                        </span>
                        <span
                          className={cn(
                            "font-display text-base font-bold transition-colors",
                            active ? "text-white" : "text-white/80 hover:text-white"
                          )}
                        >
                          {pin.title}
                        </span>
                      </span>
                      <span className="shrink-0 font-display text-sm font-bold tabular-nums text-white/80">
                        {pin.metric}
                      </span>
                    </button>
                    <div
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-200 ease-out",
                        active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <p className="pt-2.5 pl-7 text-sm leading-relaxed text-white/75">
                          {pin.summary}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => openModal({ type: "info", tab: "certificates" })}
              className="mt-6 border-b border-white/35 pb-0.5 text-xs font-semibold text-white/85 transition-colors hover:border-[#E07658] hover:text-[#E07658]"
            >
              Сертификаты ГОСТ E0.5, масло EN 71-3 и протокол стенда →
            </button>
          </Reveal>
        </div>

        {/* Part 2: Precision Jump Impulse Telemetry */}
        <Reveal delay={0.1}>
          <div className="mt-16 grid items-end gap-10 border-t border-white/14 pt-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h3 className="font-display text-2xl font-extrabold leading-snug text-[#F6F3EC] sm:text-3xl">
                Проверьте устойчивость весом вашего кота
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/65">
                Выберите комплекцию жильца: расчёт бокового импульса на скрытые стяжки М6 и двойную
                плиту основания.
              </p>

              <div
                role="group"
                aria-label="Выбор веса кота для стендового теста"
                className="mt-6 flex gap-x-5 overflow-x-auto whitespace-nowrap border-b border-white/14 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {JUMP_TESTS.map((item) => {
                  const active = item.id === catTestId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCatTestId(item.id)}
                      className={cn(
                        "relative shrink-0 pb-3 text-xs font-semibold transition-colors duration-150 sm:text-sm",
                        active ? "text-white" : "text-white/65 hover:text-white"
                      )}
                    >
                      {item.label}
                      {active ? (
                        <motion.span
                          layoutId="jump-test-tab"
                          transition={{ type: "spring", stiffness: 420, damping: 36 }}
                          className="absolute inset-x-0 bottom-0 h-[2px] bg-[#F29A80]"
                        />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
                <div>
                  <span className="block text-xs text-white/55">Импульс прыжка</span>
                  <NumberDisplay
                    value={activeTest.impulse}
                    kind="decimal"
                    digits={1}
                    suffix=" кг"
                    className="mt-1.5 block font-display text-4xl font-extrabold tracking-tight text-white"
                  />
                </div>
                <div>
                  <span className="block text-xs text-white/55">Люфт корпуса</span>
                  <span className="mt-1.5 block font-display text-4xl font-extrabold tracking-tight text-[#F6F3EC]">
                    0 мм
                  </span>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <span className="block text-xs text-white/55">Запас стенда</span>
                  <span className="mt-1.5 block font-display text-4xl font-extrabold tracking-tight text-[#E07658]">
                    16 кг
                  </span>
                </div>
              </div>

              {/* Razor-Sharp GPU scaleX Telemetry Bar */}
              <div className="mt-6 h-[3px] w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full w-full origin-left bg-[#E07658] transition-transform duration-300 ease-out"
                  style={{ transform: `scaleX(${Math.min(1, activeTest.impulse / 16)})` }}
                />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-white/75">{activeTest.note}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
