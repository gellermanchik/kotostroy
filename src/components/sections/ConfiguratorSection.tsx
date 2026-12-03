"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Compass, Camera } from "lucide-react";
import {
  CATALOG_ADDONS,
  CATALOG_UNITS,
  computeConfigPrice,
  FELT_COLORS,
  getFeltById,
  getUnitById,
  getWoodById,
  WOOD_FINISHES,
} from "@/data/catalog";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { XRaySection } from "@/components/ui/XRaySection";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { ArchitecturalBlueprintSvg } from "@/components/ui/ArchitecturalBlueprintSvg";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { cn } from "@/lib/cn";
import { formatRub } from "@/lib/format";

const EASE_ARCH: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ConfiguratorSection() {
  const unitId = useKotostroyStore((s) => s.unitId);
  const woodFinish = useKotostroyStore((s) => s.woodFinish);
  const feltColor = useKotostroyStore((s) => s.feltColor);
  const addons = useKotostroyStore((s) => s.addons);
  const viewMode = useKotostroyStore((s) => s.viewMode);

  const setUnitId = useKotostroyStore((s) => s.setUnitId);
  const setWoodFinish = useKotostroyStore((s) => s.setWoodFinish);
  const setFeltColor = useKotostroyStore((s) => s.setFeltColor);
  const toggleAddon = useKotostroyStore((s) => s.toggleAddon);
  const setViewMode = useKotostroyStore((s) => s.setViewMode);

  const { scrollTo } = useSmoothScroll();

  const unit = getUnitById(unitId);
  const wood = getWoodById(woodFinish);
  const felt = getFeltById(feltColor);
  const total = computeConfigPrice(unitId, addons);

  return (
    <XRaySection id="configurator" xrayKey="configurator" className="border-b border-[var(--color-grid)]">
      <div className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <SectionHeader
          sheetCode="ЛИСТ А-02 · ПЛАНИРОВКИ И КОРПУСА"
          axisMark="КОНФИГУРАТОР ПАРТИИ #04"
          title="Выберите квадратные метры под характер жильца."
          lead="Три типовых проекта с отделкой под ключ. Корпуса вырезаны на ЧПУ из берёзовой фанеры сорта 1/1 толщиной 15 мм и собраны на скрытом стальном крепеже."
        />

        {/* Unit selector tabs */}
        <div
          role="tablist"
          aria-label="Выбор корпуса КОТОСТРОЙ"
          onKeyDown={(e) => {
            const idx = CATALOG_UNITS.findIndex((u) => u.id === unitId);
            if (e.key === "ArrowRight") {
              e.preventDefault();
              setUnitId(CATALOG_UNITS[(idx + 1) % CATALOG_UNITS.length].id);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              setUnitId(CATALOG_UNITS[(idx - 1 + CATALOG_UNITS.length) % CATALOG_UNITS.length].id);
            }
          }}
          className="mt-8 grid border border-[var(--color-grid-strong)] bg-[var(--color-plaster-elevated)] md:grid-cols-3 md:divide-x md:divide-[var(--color-grid)]"
        >
          {CATALOG_UNITS.map((item) => {
            const active = item.id === unitId;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setUnitId(item.id)}
                className={cn(
                  "relative flex flex-col items-start p-5 text-left transition-colors sm:p-6",
                  active
                    ? "bg-[var(--color-ink)] text-[var(--color-plaster-elevated)]"
                    : "text-[var(--color-ink)] hover:bg-[var(--color-plaster-sunk)]/70"
                )}
              >
                <div className="flex w-full items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em]">
                  <span className={active ? "text-[var(--color-birch)]" : "text-[var(--color-ink-muted)]"}>
                    {item.code} · {item.heightCm} СМ
                  </span>
                  {item.badge ? (
                    <span
                      className={cn(
                        "px-2 py-0.5 text-[10px]",
                        active
                          ? "bg-[var(--color-stamp)] text-white"
                          : "border border-[var(--color-grid-strong)] text-[var(--color-ink-muted)]"
                      )}
                    >
                      {item.badge}
                    </span>
                  ) : null}
                </div>

                <div className="mt-3 flex w-full items-baseline justify-between gap-3">
                  <span className="font-display text-lg font-semibold tracking-tight">{item.name}</span>
                  <span className="font-mono text-sm font-semibold">{formatRub(item.price)}</span>
                </div>

                <p
                  className={cn(
                    "mt-2 text-xs leading-relaxed",
                    active ? "text-white/75" : "text-[var(--color-ink-muted)]"
                  )}
                >
                  {item.tagline}
                </p>

                {active ? (
                  <motion.span
                    layoutId="unit-active-bar"
                    transition={{ duration: 0.35, ease: EASE_ARCH }}
                    className="absolute inset-x-0 bottom-0 h-1 bg-[var(--color-stamp)]"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Main interactive configurator stage */}
        <div
          id="unit-configurator-panel"
          role="tabpanel"
          aria-labelledby={`unit-tab-${unitId}`}
          className="mt-8 grid gap-8 lg:grid-cols-12"
        >
          {/* Left: Photo <-> CAD stage */}
          <div className="flex flex-col border border-[var(--color-ink)] bg-[var(--color-plaster-elevated)] lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-grid)] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--color-ink-muted)]">
                <span className="text-[var(--color-ink)] font-semibold">{unit.name}</span>
                <span>·</span>
                <span>
                  {unit.widthCm}×{unit.depthCm}×{unit.heightCm} см
                </span>
                <span className="hidden sm:inline">·</span>
                <span className="hidden sm:inline">Вес {unit.weightKg}</span>
              </div>

              <div className="inline-flex border border-[var(--color-grid-strong)] bg-[var(--color-plaster)] p-0.5 font-mono text-[11px]">
                <button
                  type="button"
                  aria-pressed={viewMode === "photo"}
                  onClick={() => setViewMode("photo")}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1.5 uppercase tracking-wider transition-colors",
                    viewMode === "photo"
                      ? "bg-[var(--color-ink)] text-white"
                      : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                  )}
                >
                  <Camera className="h-3.5 w-3.5" />
                  Фото
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === "cad"}
                  onClick={() => setViewMode("cad")}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1.5 uppercase tracking-wider transition-colors",
                    viewMode === "cad"
                      ? "bg-[var(--color-blueprint-bg)] text-[#DCEBFA]"
                      : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                  )}
                >
                  <Compass className="h-3.5 w-3.5" />
                  Чертёж CAD
                </button>
              </div>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-plaster-sunk)]">
              <AnimatePresence mode="wait">
                {viewMode === "photo" ? (
                  <motion.div
                    key={`photo-${unit.id}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28, ease: EASE_ARCH }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={unit.image}
                      alt={unit.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      className="object-cover object-center"
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key={`cad-${unit.id}-${woodFinish}-${feltColor}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28, ease: EASE_ARCH }}
                    className="h-full w-full"
                  >
                    <ArchitecturalBlueprintSvg
                      unitId={unitId}
                      woodFinish={woodFinish}
                      feltColor={feltColor}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Active material spec footer */}
            <div className="grid gap-4 border-t border-[var(--color-grid)] p-5 sm:grid-cols-2">
              <div>
                <p className="text-sm leading-[1.6] text-[var(--color-ink)]">{unit.description}</p>
              </div>
              <div className="flex flex-col justify-between gap-3 border-t border-[var(--color-grid)] pt-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                <ul className="space-y-1.5 text-xs text-[var(--color-ink-muted)]">
                  {unit.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[var(--color-stamp)]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center gap-3 border-t border-[var(--color-grid)] pt-3 font-mono text-[10px] uppercase tracking-wider text-[var(--color-ink)]">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-3 w-3 border border-[var(--color-ink)]/30"
                      style={{ backgroundColor: wood.swatchHex }}
                    />
                    {wood.name}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-3 w-3 border border-[var(--color-ink)]/30"
                      style={{ backgroundColor: felt.swatchHex }}
                    />
                    {felt.name}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Finish & Add-ons controls */}
          <div className="flex flex-col justify-between border border-[var(--color-grid-strong)] bg-[var(--color-plaster-elevated)] p-5 sm:p-7 lg:col-span-5">
            <div className="space-y-7">
              {/* Wood finish */}
              <div>
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-ink)]">
                    Фасад · гнутая фанера 15 мм
                  </span>
                  <span className="font-mono text-[11px] text-[var(--color-ink-muted)]">
                    {wood.name}
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {WOOD_FINISHES.map((item) => {
                    const selected = item.id === woodFinish;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setWoodFinish(item.id)}
                        className={cn(
                          "flex flex-col items-start border p-3 text-left transition-colors",
                          selected
                            ? "border-[var(--color-ink)] bg-[var(--color-plaster)]"
                            : "border-[var(--color-grid)] hover:border-[var(--color-grid-strong)]"
                        )}
                      >
                        <span
                          className="h-6 w-full border border-[var(--color-ink)]/20"
                          style={{ backgroundColor: item.swatchHex }}
                        />
                        <span className="mt-2.5 text-xs font-medium leading-tight text-[var(--color-ink)]">
                          {item.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-xs text-[var(--color-ink-muted)]">{wood.note}</p>
              </div>

              {/* Merino felt */}
              <div>
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-ink)]">
                    Интерьер · мериносовый войлок 6 мм
                  </span>
                  <span className="font-mono text-[11px] text-[var(--color-ink-muted)]">
                    {felt.name}
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {FELT_COLORS.map((item) => {
                    const selected = item.id === feltColor;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setFeltColor(item.id)}
                        className={cn(
                          "flex flex-col items-start border p-3 text-left transition-colors",
                          selected
                            ? "border-[var(--color-ink)] bg-[var(--color-plaster)]"
                            : "border-[var(--color-grid)] hover:border-[var(--color-grid-strong)]"
                        )}
                      >
                        <span
                          className="h-6 w-full border border-[var(--color-ink)]/20"
                          style={{ backgroundColor: item.swatchHex }}
                        />
                        <span className="mt-2.5 text-xs font-medium leading-tight text-[var(--color-ink)]">
                          {item.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-xs text-[var(--color-ink-muted)]">{felt.note}</p>
              </div>

              {/* DDU Add-ons */}
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-ink)]">
                  Опции к ДДУ (по желанию)
                </span>
                <div className="mt-3 divide-y divide-[var(--color-grid)] border border-[var(--color-grid)]">
                  {CATALOG_ADDONS.map((addon) => {
                    const checked = addons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        aria-pressed={checked}
                        className={cn(
                          "flex w-full items-start gap-3 p-3.5 text-left transition-colors",
                          checked ? "bg-[var(--color-plaster)]" : "hover:bg-[var(--color-plaster)]/60"
                        )}
                      >
                        <span
                          className={cn(
                            "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border transition-colors",
                            checked
                              ? "border-[var(--color-stamp)] bg-[var(--color-stamp)] text-white"
                              : "border-[var(--color-grid-strong)] bg-white"
                          )}
                        >
                          {checked ? <Check className="h-3 w-3 stroke-[3]" /> : null}
                        </span>
                        <span className="flex-1">
                          <span className="flex items-baseline justify-between gap-2">
                            <span className="text-xs font-semibold text-[var(--color-ink)]">
                              {addon.name}
                            </span>
                            <span className="shrink-0 font-mono text-xs text-[var(--color-ink)]">
                              +{formatRub(addon.price)}
                            </span>
                          </span>
                          <span className="mt-1 block text-[12px] leading-snug text-[var(--color-ink-muted)]">
                            {addon.description}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Summary & CTA */}
            <div className="mt-8 border-t border-[var(--color-ink)] pt-5">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
                    Итого по комплектации
                  </span>
                  <span className="mt-0.5 block text-xs text-[var(--color-ink-muted)]">
                    {unit.deliveryMsk}
                  </span>
                </div>
                <NumberDisplay
                  value={total}
                  kind="rub"
                  className="font-display text-2xl font-bold tracking-tight text-[var(--color-ink)] sm:text-3xl"
                />
              </div>

              <button
                type="button"
                onClick={() => scrollTo("#contract", -76)}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 bg-[var(--color-stamp)] px-5 py-4 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[var(--color-stamp-hover)]"
              >
                Зафиксировать комплектацию и перейти к ДДУ
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="mt-2.5 text-center font-mono text-[10px] uppercase tracking-wider text-[var(--color-ink-muted)]">
                Бронь на 24 часа без списания · 14 дней тест-драйва дома
              </p>
            </div>
          </div>
        </div>
      </div>
    </XRaySection>
  );
}
