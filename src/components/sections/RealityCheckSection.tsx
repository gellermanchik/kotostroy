"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { MoveHorizontal } from "lucide-react";
import { COMPARISON_ROWS } from "@/data/specs-and-reviews";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { cn } from "@/lib/cn";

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
    label: "Мейн-кун · 11,2 кг с разбега",
    impulse: 13.6,
    note: "Вечерний тыгыдык на высоту 154 см. Ноль шатания, стакан воды рядом даже не колышется.",
  },
] as const;

export function RealityCheckSection() {
  const [sliderPct, setSliderPct] = useState(50);
  const [catTestId, setCatTestId] = useState<(typeof JUMP_TESTS)[number]["id"]>("mainecoon");
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setSliderPct(Math.max(4, Math.min(96, Math.round(ratio))));
  }, []);

  const activeTest = JUMP_TESTS.find((t) => t.id === catTestId) ?? JUMP_TESTS[2];

  return (
    <section id="reality" className="scroll-mt-24 bg-[#FFFDF9] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(2rem,4.3vw,3.3rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#19231B]">
              Вы сделали красивый ремонт. Зачем кот живёт в хрущёвке?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#566258] md:text-lg">
              Одна и та же гостиная, один и тот же свет из окна. Потяните ползунок и сравните
              обычный столб из зоомагазина с башней из гнутой фанеры.
            </p>
          </div>

          <div
            role="group"
            aria-label="Быстрое переключение положения ползунка"
            className="inline-flex shrink-0 self-start rounded-full bg-[#F6F2EA] p-1 md:self-auto"
          >
            {[
              { label: "Плюш", pct: 90 },
              { label: "50 / 50", pct: 50 },
              { label: "Котострой", pct: 10 },
            ].map((preset) => {
              const active = Math.abs(sliderPct - preset.pct) <= 4;
              return (
                <button
                  key={preset.label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSliderPct(preset.pct)}
                  className={cn(
                    "rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                    active ? "bg-[#19261C] text-white" : "text-[#566258] hover:text-[#19231B]"
                  )}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pixel-aligned Before / After Slider */}
        <div
          ref={trackRef}
          role="slider"
          tabIndex={0}
          aria-label="Сравнение гостиной до и после установки башни Котострой"
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={sliderPct}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              setSliderPct((v) => Math.max(4, v - 5));
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              setSliderPct((v) => Math.min(96, v + 5));
            }
          }}
          onPointerDown={(e) => {
            draggingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (!draggingRef.current) return;
            updateFromClientX(e.clientX);
          }}
          onPointerUp={(e) => {
            draggingRef.current = false;
            if (e.currentTarget.hasPointerCapture(e.pointerId)) {
              e.currentTarget.releasePointerCapture(e.pointerId);
            }
          }}
          onPointerCancel={() => {
            draggingRef.current = false;
          }}
          onLostPointerCapture={() => {
            draggingRef.current = false;
          }}
          className="relative mt-10 aspect-[16/9] w-full cursor-ew-resize select-none overflow-hidden rounded-[32px] bg-[#ECE6DA] touch-pan-y focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6411E]"
        >
          <Image
            src="/images/after-kotostroy.jpg"
            alt="После: светлая гостиная с башней Котострой и британским котом"
            fill
            sizes="(max-width: 1200px) 100vw, 1152px"
            className="pointer-events-none object-cover"
          />

          <div
            className="pointer-events-none absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - sliderPct}% 0 0)` }}
          >
            <Image
              src="/images/before-plush.jpg"
              alt="До: та же гостиная со старым плюшевым столбом"
              fill
              sizes="(max-width: 1200px) 100vw, 1152px"
              className="object-cover"
            />
          </div>

          <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-white/92 px-4 py-1.5 text-xs font-semibold text-[#19231B] backdrop-blur-sm sm:left-6 sm:top-6">
            Плюш из зоомагазина · 8 900 ₽
          </span>
          <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-[#C6411E] px-4 py-1.5 text-xs font-semibold text-white sm:right-6 sm:top-6">
            Котострой · от 5 лет службы
          </span>

          <div
            className="pointer-events-none absolute inset-y-0 w-0.5 bg-white"
            style={{ left: `${sliderPct}%` }}
          >
            <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#19231B] shadow-lg">
              <MoveHorizontal className="h-5 w-5" />
            </div>
          </div>
        </div>

        {/* Clean visual comparison + interactive jump test */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="rounded-[32px] bg-[#F6F2EA] p-7 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-bold text-[#19231B]">
              Чем фанера 15 мм лучше столба из ДСП
            </h3>
            <div className="mt-6 divide-y divide-black/[0.08]">
              {COMPARISON_ROWS.map((row) => (
                <div key={row.criterion} className="grid gap-3 py-4 sm:grid-cols-2">
                  <div>
                    <span className="text-xs font-semibold text-[#635A50]">
                      {row.criterion} · зоомагазин
                    </span>
                    <p className="mt-1 text-sm leading-relaxed text-[#5C554E]">{row.petStore}</p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[#B53817]">Котострой</span>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-[#19231B]">
                      {row.kotostroy}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[32px] bg-[#19261C] p-7 text-[#FFFDF9] sm:p-8 lg:col-span-5">
            <div>
              <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#F2B749]">
                Испытание прыжком
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold leading-snug">
                Проверьте башню весом вашего кота
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                Нажмите на комплекцию питомца, чтобы увидеть боковую нагрузку на скрытые стяжки и
                двойное основание.
              </p>

              <div className="mt-6 flex flex-col gap-2.5">
                {JUMP_TESTS.map((item) => {
                  const active = item.id === catTestId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCatTestId(item.id)}
                      className={cn(
                        "flex items-center justify-between rounded-2xl px-4 py-3.5 text-left text-sm font-medium transition-colors",
                        active
                          ? "bg-[#C6411E] text-white"
                          : "bg-white/[0.08] text-white/80 hover:bg-white/[0.14] hover:text-white"
                      )}
                    >
                      <span>{item.label}</span>
                      <span className="text-xs opacity-80">{active ? "Выбран" : "Проверить"}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 border-t border-white/15 pt-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs text-white/60">Импульс прыжка</span>
                  <NumberDisplay
                    value={activeTest.impulse}
                    kind="decimal"
                    digits={1}
                    suffix=" кг"
                    className="mt-1 block font-display text-3xl font-extrabold text-white"
                  />
                </div>
                <div>
                  <span className="block text-xs text-white/60">Люфт башни</span>
                  <span className="mt-1 block font-display text-3xl font-extrabold text-[#F2B749]">
                    0 мм
                  </span>
                </div>
              </div>

              <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-white/15">
                <motion.div
                  animate={{ width: `${Math.min(100, (activeTest.impulse / 16) * 100)}%` }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-[#F2B749]"
                />
              </div>

              <p className="mt-4 text-xs leading-relaxed text-white/80">{activeTest.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
