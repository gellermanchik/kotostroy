"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import { COMPARISON_ROWS, ENGINEERING_SPECS } from "@/data/specs-and-reviews";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { XRaySection } from "@/components/ui/XRaySection";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { cn } from "@/lib/cn";

const CRASH_TEST_CATS = [
  {
    id: "sphynx",
    label: "Сфинкс · 3,8 кг",
    massKg: 3.8,
    impulseKg: 5.2,
    reservePct: 63,
    comment: "Спокойный заход на полку 68 см. Башня даже не замечает присутствия жильца.",
  },
  {
    id: "british",
    label: "Британец · 6,4 кг",
    massKg: 6.4,
    impulseKg: 8.9,
    reservePct: 36,
    comment: "Боковой прыжок со шкафа на консоль. Пробковые опоры держат сцепление с паркетом.",
  },
  {
    id: "mainecoon",
    label: "Мейн-кун · 11,2 кг с разбега",
    massKg: 11.2,
    impulseKg: 13.6,
    reservePct: 100,
    comment: "Предельный вечерний тыгыдык на отметку +1.540. Люфт 0 мм, стакан воды внизу не шевелится.",
  },
] as const;

export function RealityCheckSection() {
  const [sliderPct, setSliderPct] = useState(50);
  const [selectedCat, setSelectedCat] = useState<(typeof CRASH_TEST_CATS)[number]["id"]>("mainecoon");
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setSliderPct(Math.max(4, Math.min(96, Math.round(ratio))));
  }, []);

  const activeTest =
    CRASH_TEST_CATS.find((c) => c.id === selectedCat) ?? CRASH_TEST_CATS[2];

  return (
    <XRaySection id="reality" xrayKey="reality" className="border-b border-[var(--color-grid)]">
      <div className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <SectionHeader
          sheetCode="ЛИСТ А-03 · ЭКСПЕРТИЗА ОБЪЕКТА"
          axisMark="ВТОРИЧКА ПРОТИВ НОВОСТРОЙКИ"
          title="Почему плюшевый столб за 4 500 ₽ обходится дороже."
          lead="Одна и та же московская гостиная, один и тот же свет из окна. Потяните разделитель, чтобы сравнить типовой столб из зоомагазина и монолит КОТОСТРОЙ."
        />

        {/* Pixel-aligned Before / After Drag Slider */}
        <div className="mt-10 border border-[var(--color-ink)] bg-[var(--color-plaster-elevated)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-grid)] px-4 py-3 font-mono text-[11px] uppercase tracking-wider">
            <span className="text-[var(--color-ink-muted)]">
              ИНТЕРАКТИВНОЕ СРАВНЕНИЕ В ИНТЕРЬЕРЕ (ТЯНИТЕ ИЛИ НАЖИМАЙТЕ СТРЕЛКИ)
            </span>
            <div className="flex items-center gap-1.5">
              {[
                { label: "ДО: Плюш", pct: 92 },
                { label: "50 / 50", pct: 50 },
                { label: "ПОСЛЕ: КОТОСТРОЙ", pct: 8 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setSliderPct(preset.pct)}
                  className={cn(
                    "border px-2.5 py-1 text-[10px] transition-colors",
                    Math.abs(sliderPct - preset.pct) <= 4
                      ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-white"
                      : "border-[var(--color-grid-strong)] text-[var(--color-ink-muted)] hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]"
                  )}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div
            ref={trackRef}
            role="slider"
            tabIndex={0}
            aria-label="Сравнение интерьера: слева плюшевый столб из зоомагазина, справа башня КОТОСТРОЙ"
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
            className="relative aspect-[16/9] w-full cursor-ew-resize select-none overflow-hidden touch-pan-y focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-stamp)]"
          >
            {/* Bottom layer: AFTER (КОТОСТРОЙ) */}
            <Image
              src="/images/after-kotostroy.jpg"
              alt="После: светлая гостиная с архитектурной башней КОТОСТРОЙ из гнутой фанеры и спокойным британским котом"
              fill
              sizes="(max-width: 1380px) 100vw, 1300px"
              className="pointer-events-none object-cover object-center"
            />

            {/* Top clipped layer: BEFORE (Plush) */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - sliderPct}% 0 0)` }}
            >
              <Image
                src="/images/before-plush.jpg"
                alt="До: та же гостиная, но со старым бежевым плюшевым столбом из зоомагазина"
                fill
                sizes="(max-width: 1380px) 100vw, 1300px"
                className="object-cover object-center"
              />
            </div>

            {/* Corner labels */}
            <span className="pointer-events-none absolute left-3 top-3 border border-[var(--color-ink)] bg-[var(--color-plaster-elevated)]/95 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--color-ink)] sm:left-5 sm:top-5">
              ДО · ЗООМАГАЗИН (4 500 ₽ / ГОД)
            </span>
            <span className="pointer-events-none absolute right-3 top-3 border border-[var(--color-stamp)] bg-[var(--color-stamp)] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white sm:right-5 sm:top-5">
              ПОСЛЕ · КОТОСТРОЙ (ОТ 5 ЛЕТ)
            </span>

            {/* Vertical divider + tactile handle */}
            <div
              className="pointer-events-none absolute inset-y-0 w-[2px] bg-[var(--color-ink)]"
              style={{ left: `${sliderPct}%` }}
            >
              <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-[var(--color-ink)] bg-[var(--color-plaster-elevated)] text-[var(--color-ink)]">
                <MoveHorizontal className="h-5 w-5" />
              </div>
            </div>
          </div>
        </div>

        {/* Comparison ledger table */}
        <div className="mt-10 overflow-x-auto border border-[var(--color-grid-strong)] bg-[var(--color-plaster-elevated)]">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-ink)] font-mono text-[11px] uppercase tracking-[0.12em]">
                <th className="w-[22%] p-4 text-[var(--color-ink-muted)]">Параметр экспертизы</th>
                <th className="w-[39%] border-l border-[var(--color-grid)] p-4 text-[var(--color-ink-muted)]">
                  Аварийный фонд · плюш за 4 500 ₽
                </th>
                <th className="w-[39%] border-l border-[var(--color-ink)] bg-[var(--color-ink)] p-4 text-[var(--color-plaster-elevated)]">
                  Монолит · КОТОСТРОЙ из фанеры 15 мм
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-grid)]">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.criterion}>
                  <td className="p-4 font-medium text-[var(--color-ink)]">{row.criterion}</td>
                  <td className="border-l border-[var(--color-grid)] p-4 text-[var(--color-ink-muted)]">
                    {row.petStore}
                  </td>
                  <td className="border-l border-[var(--color-grid-strong)] bg-[var(--color-plaster)]/60 p-4 font-medium text-[var(--color-ink)]">
                    {row.kotostroy}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Engineering dossier + Interactive 14kg Crash-test bench */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-ink-muted)]">
              ИНЖЕНЕРНОЕ ДОСЬЕ · 5 ПРИЧИН УСТОЙЧИВОСТИ
            </div>
            <div className="divide-y divide-[var(--color-grid)] border-y border-[var(--color-ink)]">
              {ENGINEERING_SPECS.map((spec) => (
                <div
                  key={spec.code}
                  className="grid gap-3 py-5 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-stamp-hover)] sm:col-span-2">
                    {spec.code}
                  </span>
                  <div className="sm:col-span-10">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-[var(--color-ink)]">
                        {spec.title}
                      </h3>
                      <span className="font-mono text-xs text-[var(--color-ink-muted)]">
                        {spec.metric}
                      </span>
                    </div>
                    <p className="mt-2 max-w-[64ch] text-sm leading-[1.6] text-[var(--color-ink-muted)]">
                      {spec.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Crash-Test Bench */}
          <div className="flex flex-col justify-between border border-[var(--color-ink)] bg-[var(--color-ink)] p-6 text-[var(--color-plaster-elevated)] sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-birch)]">
                <span>СТЕНД ИСПЫТАНИЙ ОТК</span>
                <span>ПРЕДЕЛ 14,0 КГ</span>
              </div>
              <h3 className="mt-3 font-display text-xl font-semibold leading-tight">
                Проверьте башню массой вашего жильца.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                Выберите сценарий посадки, чтобы посмотреть расчётный боковой импульс на стяжки М6 и
                основание из двойной фанеры.
              </p>

              <div className="mt-6 flex flex-col gap-2">
                {CRASH_TEST_CATS.map((cat) => {
                  const active = cat.id === selectedCat;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCat(cat.id)}
                      className={cn(
                        "flex items-center justify-between border px-4 py-3 text-left font-mono text-xs transition-colors",
                        active
                          ? "border-[var(--color-stamp)] bg-[var(--color-stamp)] text-white"
                          : "border-white/20 text-white/80 hover:border-white/50 hover:text-white"
                      )}
                    >
                      <span>{cat.label}</span>
                      <span>{active ? "АКТИВЕН" : "ТЕСТ"}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 border-t border-white/15 pt-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-white/60">
                    Динамический импульс
                  </span>
                  <NumberDisplay
                    value={activeTest.impulseKg}
                    kind="decimal"
                    digits={1}
                    suffix=" кг"
                    className="mt-1 block font-display text-2xl font-bold text-white"
                  />
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-white/60">
                    Отклонение корпуса
                  </span>
                  <span className="mt-1 block font-display text-2xl font-bold text-[var(--color-birch)]">
                    0,0 мм
                  </span>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex justify-between font-mono text-[10px] uppercase text-white/60">
                  <span>Загрузка предела 14 кг</span>
                  <span>{Math.round((activeTest.impulseKg / 14) * 100)}%</span>
                </div>
                <div className="mt-1.5 h-2 w-full bg-white/15">
                  <div
                    className="h-full bg-[var(--color-stamp)] transition-all duration-300"
                    style={{ width: `${Math.min(100, (activeTest.impulseKg / 14) * 100)}%` }}
                  />
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-white/80">{activeTest.comment}</p>
            </div>
          </div>
        </div>
      </div>
    </XRaySection>
  );
}
