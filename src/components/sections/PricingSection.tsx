"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { BATCH_META, CATALOG_UNITS, type UnitId } from "@/data/catalog";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { XRaySection } from "@/components/ui/XRaySection";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { cn } from "@/lib/cn";
import { formatRub } from "@/lib/format";

const HORIZONS = [
  {
    years: 1,
    months: 12,
    label: "1 год",
    plushReplacements: 1,
    plushDisposalText: "1 вынос на помойку",
    sisalRefills: 0,
    sisalText: "базовый сизаль",
  },
  {
    years: 3,
    months: 36,
    label: "3 года",
    plushReplacements: 3,
    plushDisposalText: "3 выноса на помойку",
    sisalRefills: 1,
    sisalText: "+1 сменный сизаль",
  },
  {
    years: 5,
    months: 60,
    label: "5 лет",
    plushReplacements: 5,
    plushDisposalText: "5 выносов на помойку",
    sisalRefills: 2,
    sisalText: "+2 сменных сизаля",
  },
] as const;

export function PricingSection() {
  const [horizonIndex, setHorizonIndex] = useState(1);
  const selectedUnitId = useKotostroyStore((s) => s.unitId);
  const setUnitId = useKotostroyStore((s) => s.setUnitId);
  const { scrollTo } = useSmoothScroll();

  const horizon = HORIZONS[horizonIndex] ?? HORIZONS[1];
  const plushTotal = horizon.plushReplacements * 4500;
  const studioTotal = 11900 + horizon.sisalRefills * 1400;
  const duplexTotal = 16900 + horizon.sisalRefills * 1400;
  const duplexPerMonth = Math.round(duplexTotal / horizon.months);

  const handleSelectLot = (id: UnitId) => {
    setUnitId(id);
    scrollTo("#contract", -76);
  };

  return (
    <XRaySection id="pricing" xrayKey="pricing" className="border-b border-[var(--color-grid)]">
      <div className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <SectionHeader
          sheetCode="ЛИСТ А-04 · ТАРИФЫ И СТАТУС СТРОЙКИ"
          axisMark={`ПАРТИЯ ${BATCH_META.batchNumber} · 48 ЛОТОВ`}
          title="Честная экономика владения без фейковых скидок."
          lead="Мы не держим склад на тысячу коробок и не вешаем фейковые таймеры обратного отсчёта. За один цикл ЧПУ-раскроя цех выпускает ровно 48 башен."
        />

        {/* Real operational batch scarcity bar */}
        <div className="mt-8 border border-[var(--color-grid-strong)] bg-[var(--color-plaster-elevated)] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider">
              <span className="bg-[var(--color-stamp)] px-2.5 py-1 font-semibold text-white">
                ПАРТИЯ {BATCH_META.batchNumber}
              </span>
              <span className="font-semibold text-[var(--color-ink)]">
                Свободно {BATCH_META.availableLots} из {BATCH_META.totalLots} корпусов
              </span>
            </div>
            <span className="font-mono text-xs text-[var(--color-ink-muted)]">
              Отгрузка {BATCH_META.shipDay} · запись в партию #05 через {BATCH_META.nextBatchWeeks} недели
            </span>
          </div>
          <div className="mt-4 h-2.5 w-full bg-[var(--color-plaster-sunk)]">
            <div
              className="h-full bg-[var(--color-ink)]"
              style={{ width: `${(BATCH_META.reservedLots / BATCH_META.totalLots) * 100}%` }}
            />
          </div>
          <p className="mt-3 max-w-[74ch] text-sm text-[var(--color-ink-muted)]">
            Оставшиеся {BATCH_META.availableLots} корпусов уходят в финишную покраску маслом в
            понедельник, отгрузка в СДЭК и самовывоз с Хлебозавода открываются во вторник.
          </p>
        </div>

        {/* 3 Lot pricing columns */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {CATALOG_UNITS.map((unit) => {
            const isPopular = unit.id === "duplex-d2";
            const isSelected = unit.id === selectedUnitId;
            return (
              <div
                key={unit.id}
                className={cn(
                  "flex flex-col justify-between border bg-[var(--color-plaster-elevated)] p-6 sm:p-7",
                  isPopular
                    ? "border-2 border-[var(--color-ink)]"
                    : "border-[var(--color-grid-strong)]"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em]">
                    <span className="text-[var(--color-ink-muted)]">{unit.code}</span>
                    {unit.badge ? (
                      <span
                        className={cn(
                          "px-2 py-0.5 text-[10px]",
                          isPopular
                            ? "bg-[var(--color-stamp)] text-white"
                            : "bg-[var(--color-ink)] text-white"
                        )}
                      >
                        {unit.badge}
                      </span>
                    ) : (
                      <span className="text-[10px] text-[var(--color-ink-muted)]">В НАЛИЧИИ</span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[var(--color-ink)]">
                    {unit.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--color-ink-muted)]">{unit.tagline}</p>

                  <div className="mt-6 border-y border-[var(--color-grid)] py-4">
                    <span className="font-display text-3xl font-bold tracking-tight text-[var(--color-ink)]">
                      {formatRub(unit.price)}
                    </span>
                    <span className="mt-1 block font-mono text-[11px] text-[var(--color-ink-muted)]">
                      {unit.deliveryMsk}
                    </span>
                  </div>

                  <dl className="mt-5 space-y-2.5 text-sm">
                    <div className="flex justify-between gap-2">
                      <dt className="text-[var(--color-ink-muted)]">Этажность</dt>
                      <dd className="font-mono text-xs font-medium text-[var(--color-ink)]">
                        {unit.floors} ур. · {unit.heightCm} см
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[var(--color-ink-muted)]">Площадь пола</dt>
                      <dd className="font-mono text-xs font-medium text-[var(--color-ink)]">
                        {unit.footprintM2} · {unit.weightKg}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[var(--color-ink-muted)]">Тест нагрузки</dt>
                      <dd className="font-mono text-xs font-medium text-[var(--color-ink)]">
                        до {unit.loadKg} кг с разбега
                      </dd>
                    </div>
                  </dl>

                  <ul className="mt-5 space-y-2 border-t border-[var(--color-grid)] pt-5 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                    {unit.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[var(--color-stamp)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectLot(unit.id)}
                  className={cn(
                    "mt-8 inline-flex w-full items-center justify-center gap-2 px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] transition-colors",
                    isPopular
                      ? "bg-[var(--color-stamp)] text-white hover:bg-[var(--color-stamp-hover)]"
                      : isSelected
                        ? "bg-[var(--color-ink)] text-white hover:bg-[var(--color-stamp)]"
                        : "border border-[var(--color-ink)] text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-white"
                  )}
                >
                  {isSelected ? "Выбран · оформить ДДУ" : `Выбрать ${unit.name}`}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Interactive Ownership TCO Calculator */}
        <div className="mt-10 border border-[var(--color-ink)] bg-[var(--color-plaster-sunk)] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-grid-strong)] pb-5">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-stamp-hover)]">
                КАЛЬКУЛЯЦИЯ ВЛАДЕНИЯ
              </span>
              <h3 className="mt-1 font-display text-xl font-semibold text-[var(--color-ink)]">
                Сколько вы тратите на когтеточки за {horizon.label}
              </h3>
            </div>
            <div className="inline-flex border border-[var(--color-ink)] bg-[var(--color-plaster-elevated)] p-0.5 font-mono text-xs">
              {HORIZONS.map((h, idx) => (
                <button
                  key={h.label}
                  type="button"
                  aria-pressed={idx === horizonIndex}
                  onClick={() => setHorizonIndex(idx)}
                  className={cn(
                    "px-4 py-2 uppercase tracking-wider transition-colors",
                    idx === horizonIndex
                      ? "bg-[var(--color-ink)] text-white"
                      : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                  )}
                >
                  {h.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="border border-[var(--color-grid-strong)] bg-[var(--color-plaster-elevated)] p-5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-ink-muted)]">
                Зоомагазин ({horizon.plushReplacements} шт. по 4 500 ₽)
              </span>
              <NumberDisplay
                value={plushTotal}
                kind="rub"
                className="mt-2 block font-display text-2xl font-bold text-[var(--color-ink-muted)]"
              />
              <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                {horizon.plushDisposalText}, расшатанный картон и регулярная борьба за угол дивана.
              </p>
            </div>

            <div className="border border-[var(--color-grid-strong)] bg-[var(--color-plaster-elevated)] p-5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-ink)]">
                Студия М-1 ({horizon.sisalText})
              </span>
              <NumberDisplay
                value={studioTotal}
                kind="rub"
                className="mt-2 block font-display text-2xl font-bold text-[var(--color-ink)]"
              />
              <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                {horizon.years >= 3
                  ? "Дешевле покупки плюшевых столбов на дистанции, а корпус остаётся в идеальном виде."
                  : "Один раз поставили и забыли про шатающийся картон и статический плюш."}
              </p>
            </div>

            <div className="border border-[var(--color-ink)] bg-[var(--color-ink)] p-5 text-[var(--color-plaster-elevated)]">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-birch)]">
                Дуплекс Д-2 ({horizon.sisalText})
              </span>
              <div className="mt-2 flex items-baseline gap-3">
                <NumberDisplay
                  value={duplexTotal}
                  kind="rub"
                  className="font-display text-2xl font-bold text-white"
                />
                <span className="font-mono text-xs text-[var(--color-birch)]">
                  · <NumberDisplay value={duplexPerMonth} kind="rub" /> / мес
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-white/75">
                Дешевле одного латте в неделю за целый диван, порядок в гостиной и 112 см личной
                башни.
              </p>
            </div>
          </div>
        </div>
      </div>
    </XRaySection>
  );
}
