"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, ChevronDown, Package, ShoppingBag } from "lucide-react";
import {
  ALL_PRODUCTS,
  BATCH_META,
  CATALOG_ADDONS,
  CATALOG_UNITS,
  computeConfigPrice,
  getProductById,
  getProductImage,
  getUnitById,
  quoteName,
  STUDIO_FINISH_PRESETS,
  type ProductCategoryId,
} from "@/data/catalog";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { Reveal } from "@/components/ui/Reveal";
import { withBasePath } from "@/lib/asset-path";
import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/cn";
import { formatRub } from "@/lib/format";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const COLLECTION_TABS: { id: ProductCategoryId; label: string; count: string; note: string }[] = [
  {
    id: "towers",
    label: "Башни",
    count: "03",
    note: "Выберите высоту и отделку: фотография каждой модели обновляется под выбранное дерево и войлок.",
  },
  {
    id: "spaces",
    label: "Полки и лежанки",
    count: "04",
    note: "Настенные маршруты, шезлонг на подоконник и напольная капсула рядом с диваном.",
  },
  {
    id: "care",
    label: "Сменные блоки и уход",
    count: "02",
    note: "Меняйте только сизаль и войлок раз в полтора года, чтобы каркас служил от 5 лет.",
  },
];

export function CollectionStudioSection() {
  const [activeTab, setActiveTab] = useState<ProductCategoryId>("towers");
  const [specsOpen, setSpecsOpen] = useState(false);

  const unitId = useKotostroyStore((s) => s.unitId);
  const woodFinish = useKotostroyStore((s) => s.woodFinish);
  const feltColor = useKotostroyStore((s) => s.feltColor);
  const addons = useKotostroyStore((s) => s.addons);
  const catNameDraft = useKotostroyStore((s) => s.catNameDraft);

  const setUnitId = useKotostroyStore((s) => s.setUnitId);
  const setFinishPair = useKotostroyStore((s) => s.setFinishPair);
  const toggleAddon = useKotostroyStore((s) => s.toggleAddon);
  const setCatNameDraft = useKotostroyStore((s) => s.setCatNameDraft);
  const addToCart = useKotostroyStore((s) => s.addToCart);
  const openModal = useKotostroyStore((s) => s.openModal);

  const unit = getUnitById(unitId);
  const unitProduct = getProductById(unitId);
  const total = computeConfigPrice(unitId, addons);
  const dolyami = Math.round(total / 4);

  const hasBrassPlate = addons.includes("brass-plate");
  const hasSisalRefill = addons.includes("sisal-refill");

  const activeStudioPreset =
    STUDIO_FINISH_PRESETS.find((p) => p.woodFinish === woodFinish && p.feltColor === feltColor) ??
    STUDIO_FINISH_PRESETS.find((p) => p.woodFinish === woodFinish) ??
    STUDIO_FINISH_PRESETS[0];

  const activeTabMeta = COLLECTION_TABS.find((t) => t.id === activeTab) ?? COLLECTION_TABS[0];
  const spaceProducts = ALL_PRODUCTS.filter((p) => p.category === "spaces");
  const sisalProduct = getProductById("care-sisal");
  const clubProduct = getProductById("care-subscription");

  return (
    <section
      id="collection"
      className="scroll-mt-16 border-y border-[#141311]/10 bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Clean Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <h2 className="font-display text-[clamp(2rem,4vw,3.35rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#141311]">
                Коллекция 2026
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#5C5852] sm:text-base">
                {activeTabMeta.note}
              </p>
            </div>

            <p className="text-xs font-medium text-[#5C5852]">
              Скидка{" "}
              <span className="font-semibold text-[#B84426]">{BATCH_META.bundleDiscountPct}%</span>{" "}
              при заказе от 2 предметов · Партия {BATCH_META.batchNumber} ({BATCH_META.availableLots}{" "}
              из {BATCH_META.totalLots})
            </p>
          </div>
        </Reveal>

        {/* 3 Distinct Collection Category Tabs with Sliding Motion Underline */}
        <div
          role="group"
          aria-label="Разделы коллекции"
          className="mt-10 flex gap-x-8 overflow-x-auto whitespace-nowrap border-b border-[#141311]/12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {COLLECTION_TABS.map((tab) => {
            const active = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "relative inline-flex shrink-0 items-baseline gap-2 pb-3.5 text-sm font-semibold transition-colors duration-150",
                  active ? "text-[#141311]" : "text-[#5C5852] hover:text-[#141311]"
                )}
              >
                <span>{tab.label}</span>
                <span className="text-[11px] font-medium tabular-nums text-[#5C5852]">
                  {tab.count}
                </span>
                {active ? (
                  <motion.span
                    layoutId="collection-tab-bar"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#141311]"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "towers" ? (
            <motion.div
              key="panel-towers"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE }}
              className="mt-10"
            >
              {/* Compact Model Switcher with Live Finish-Matched Thumbnails */}
              <div
                role="group"
                aria-label="Выбор модели башни"
                className="grid gap-3 md:grid-cols-3"
              >
                {CATALOG_UNITS.map((item) => {
                  const active = item.id === unitId;
                  const thumbSrc = withBasePath(
                    getProductImage(item.id, activeStudioPreset.woodFinish)
                  );
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setUnitId(item.id)}
                      className={cn(
                        "flex items-center gap-4 rounded-2xl border p-3.5 text-left transition-all duration-150",
                        active
                          ? "border-[#141311] bg-[#141311] text-[#F6F3EC] shadow-sm"
                          : "border-[#141311]/12 bg-[#FAF8F4] text-[#141311] hover:-translate-y-0.5 hover:border-[#141311]/40"
                      )}
                    >
                      <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-[#ECE7DD]">
                        <Image
                          src={thumbSrc}
                          alt={item.imageAlt}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="truncate font-display text-base font-bold">
                            {item.name}
                          </span>
                          <span className="shrink-0 font-display text-sm font-extrabold tabular-nums">
                            {formatRub(item.price)}
                          </span>
                        </div>
                        <p
                          className={cn(
                            "mt-1 text-xs",
                            active ? "text-white/75" : "text-[#5C5852]"
                          )}
                        >
                          {item.heightCm} см · {item.weightKg} · до {item.loadKg} кг
                        </p>
                        {item.badge ? (
                          <span
                            className={cn(
                              "mt-1 inline-block text-[11px] font-semibold",
                              active ? "text-[#F29A80]" : "text-[#B84426]"
                            )}
                          >
                            {item.badge}
                          </span>
                        ) : null}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Single Unified Interactive Stage: Real Model Photo × Real Finish + Live Add-On Visuals */}
              <div className="mt-8 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
                {/* Left (7 cols): Exact Model × Exact Finish Crossfade Stage + Inline Specs */}
                <div className="lg:col-span-7">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#ECE7DD]">
                    {STUDIO_FINISH_PRESETS.map((preset) => {
                      const active = preset.id === activeStudioPreset.id;
                      const src = withBasePath(unit.finishImages[preset.woodFinish]);
                      return (
                        <div
                          key={`${unit.id}-${preset.id}`}
                          aria-hidden={!active}
                          className={cn(
                            "absolute inset-0 transition-all duration-300 ease-out",
                            active
                              ? "scale-100 opacity-100"
                              : "pointer-events-none scale-[1.018] opacity-0"
                          )}
                        >
                          <Image
                            src={src}
                            alt={`${unit.name} в отделке ${preset.label}`}
                            fill
                            sizes="(max-width: 1024px) 100vw, 56vw"
                            className="object-cover"
                          />
                        </div>
                      );
                    })}

                    {/* Live Engraved Brass Nameplate Preview on Photo */}
                    <AnimatePresence>
                      {hasBrassPlate ? (
                        <motion.div
                          key="stage-brass-plate"
                          initial={{ opacity: 0, y: 10, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.96 }}
                          transition={{ duration: 0.22, ease: EASE }}
                          className="absolute bottom-4 left-4 flex max-w-[240px] items-center justify-between gap-3 rounded-lg border border-[#7C602A]/45 bg-gradient-to-r from-[#CBB078] via-[#E8D3A3] to-[#BFA164] px-4 py-2 text-[#2D2312] shadow-lg"
                        >
                          <span className="h-1.5 w-1.5 shrink-0 rounded-sm bg-[#5C451C]/70" />
                          <span className="min-w-0 truncate font-display text-xs font-bold uppercase tracking-[0.18em]">
                            {(catNameDraft.trim() || "АРКАДИЙ").toUpperCase()}
                          </span>
                          <span className="h-1.5 w-1.5 shrink-0 rounded-sm bg-[#5C451C]/70" />
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>

                  {/* Live Companion Visual for Spare Sisal Column */}
                  <AnimatePresence initial={false}>
                    {hasSisalRefill ? (
                      <motion.div
                        key="sisal-addon-preview"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.2 }}
                        className="mt-4 flex items-center gap-4 rounded-2xl border border-[#141311]/12 bg-[#FAF8F4] p-3.5"
                      >
                        <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-xl bg-[#ECE7DD]">
                          <Image
                            src={withBasePath("/images/refill-kit.jpg")}
                            alt="Запасная колонна сизаля 8 мм"
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-[#141311]">
                            + Запасная колонна сизаля 8 мм добавлена к {quoteName(unit.name)}
                          </p>
                          <p className="mt-0.5 text-xs text-[#5C5852]">
                            Меняется руками на резьбе за 2 минуты и продлевает ресурс башни ещё на
                            1,5 года.
                          </p>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>

                  {/* Clean Tabular Dimensions Strip + Inline Collapsible Full Specs */}
                  <div className="mt-6 rounded-2xl border border-[#141311]/10 bg-[#FAF8F4] p-5">
                    <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                      <div>
                        <dt className="text-xs text-[#5C5852]">Высота</dt>
                        <dd className="mt-0.5 font-display text-base font-bold text-[#141311]">
                          {unit.heightCm} см
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#5C5852]">Площадь пола</dt>
                        <dd className="mt-0.5 font-display text-base font-bold text-[#141311]">
                          {unit.footprintM2}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#5C5852]">Вес / нагрузка</dt>
                        <dd className="mt-0.5 font-display text-base font-bold text-[#141311]">
                          {unit.weightKg} · {unit.loadKg} кг
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#5C5852]">Сборка</dt>
                        <dd className="mt-0.5 font-display text-base font-bold text-[#141311]">
                          {unitProduct.specs.find((s) => s.label === "Сборка")?.value.split(",")[0] ??
                            "7 минут"}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-4 border-t border-[#141311]/10 pt-3.5">
                      <button
                        type="button"
                        aria-expanded={specsOpen}
                        onClick={() => setSpecsOpen((prev) => !prev)}
                        className="flex w-full items-center justify-between text-xs font-semibold text-[#141311] transition-colors hover:text-[#B84426]"
                      >
                        <span>Размеры, состав коробки и для каких пород подойдёт</span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 shrink-0 text-[#5C5852] transition-transform duration-200",
                            specsOpen ? "rotate-180 text-[#B84426]" : ""
                          )}
                        />
                      </button>

                      <div
                        className={cn(
                          "grid transition-[grid-template-rows,opacity] duration-200 ease-out",
                          specsOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        )}
                      >
                        <div className="min-h-0 overflow-hidden">
                          <div className="mt-4 grid gap-6 border-t border-[#141311]/10 pt-4 sm:grid-cols-2">
                            <div>
                              <p className="text-xs font-bold text-[#141311]">В коробке</p>
                              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#5C5852]">
                                {unitProduct.whatsInBox.map((line) => (
                                  <li key={line} className="flex items-start gap-2">
                                    <Package className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B84426]" />
                                    <span>{line}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <p className="text-xs font-bold text-[#141311]">Габариты и тест</p>
                              <dl className="mt-2 divide-y divide-[#141311]/8 text-xs">
                                {unitProduct.specs.map((row) => (
                                  <div key={row.label} className="flex justify-between gap-3 py-1.5">
                                    <dt className="text-[#5C5852]">{row.label}</dt>
                                    <dd className="text-right font-medium text-[#141311]">
                                      {row.value}
                                    </dd>
                                  </div>
                                ))}
                              </dl>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right (5 cols): Calm Focused Selection Panel */}
                <div className="lg:col-span-5">
                  <h3 className="font-display text-2xl font-extrabold text-[#141311] sm:text-3xl">
                    {unit.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5852]">{unit.description}</p>

                  {/* 3 Real Model-Matched Finish Editions */}
                  <div className="mt-7">
                    <span className="block text-xs font-semibold text-[#141311]">
                      Отделка шпона и войлока
                    </span>
                    <div
                      role="group"
                      aria-label="Выбор отделки башни"
                      className="mt-3 space-y-2.5"
                    >
                      {STUDIO_FINISH_PRESETS.map((preset) => {
                        const selected = preset.id === activeStudioPreset.id;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setFinishPair(preset.woodFinish, preset.feltColor)}
                            className={cn(
                              "flex w-full items-center gap-3.5 rounded-xl border p-3.5 text-left transition-all duration-150",
                              selected
                                ? "border-[#141311] bg-[#F6F3EC] shadow-xs"
                                : "border-[#141311]/12 bg-white hover:border-[#141311]/40"
                            )}
                          >
                            <span className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                              <span
                                className="h-8 w-8 rounded-lg border border-[#141311]/15"
                                style={{ backgroundColor: preset.woodHex }}
                              />
                              <span
                                className="h-8 w-8 rounded-lg border border-[#141311]/15"
                                style={{ backgroundColor: preset.feltHex }}
                              />
                            </span>

                            <span className="min-w-0 flex-1">
                              <span className="block text-sm font-bold text-[#141311]">
                                {preset.label}
                              </span>
                              <span className="mt-0.5 block text-xs text-[#5C5852]">
                                {preset.note}
                              </span>
                            </span>

                            <span
                              className={cn(
                                "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors",
                                selected
                                  ? "border-[#B84426] bg-[#B84426] text-white"
                                  : "border-[#141311]/20"
                              )}
                            >
                              {selected ? <Check className="h-3 w-3 stroke-[3]" /> : null}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Only 2 Genuine, Useful Add-Ons */}
                  <div className="mt-7 border-t border-[#141311]/12 pt-5">
                    <span className="block text-xs font-semibold text-[#141311]">
                      Полезные дополнения
                    </span>
                    <div className="mt-2 divide-y divide-[#141311]/10">
                      {CATALOG_ADDONS.map((addon) => {
                        const checked = addons.includes(addon.id);
                        return (
                          <div key={addon.id} className="py-3">
                            <button
                              type="button"
                              aria-pressed={checked}
                              onClick={() => toggleAddon(addon.id)}
                              className="group flex w-full items-center justify-between gap-4 text-left"
                            >
                              <span className="flex items-center gap-3">
                                <span
                                  className={cn(
                                    "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors",
                                    checked
                                      ? "border-[#141311] bg-[#141311] text-white"
                                      : "border-[#141311]/30 bg-white group-hover:border-[#141311]"
                                  )}
                                >
                                  {checked ? <Check className="h-3 w-3 stroke-[3]" /> : null}
                                </span>
                                <span className="text-sm font-medium text-[#141311] transition-colors group-hover:text-[#B84426]">
                                  {addon.name}
                                </span>
                              </span>
                              <span className="shrink-0 text-xs font-semibold tabular-nums text-[#5C5852]">
                                +{formatRub(addon.price)}
                              </span>
                            </button>

                            {addon.id === "brass-plate" && checked ? (
                              <div className="mt-3 pl-8">
                                <label
                                  htmlFor="brass-cat-input"
                                  className="block text-xs font-medium text-[#5C5852]"
                                >
                                  Кличка для таблички (появится на фото слева):
                                </label>
                                <input
                                  id="brass-cat-input"
                                  type="text"
                                  maxLength={24}
                                  placeholder="Например, Аркадий"
                                  value={catNameDraft}
                                  onChange={(e) => setCatNameDraft(e.target.value)}
                                  className="mt-1.5 w-full rounded-xl border border-[#141311]/18 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#141311] placeholder:text-[#5C5852] focus:border-[#B84426] focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#B84426]"
                                />
                              </div>
                            ) : null}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Live Price & Primary Action */}
                  <div className="mt-6 border-t border-[#141311]/15 pt-6">
                    <div className="flex items-baseline justify-between gap-4">
                      <div>
                        <span className="block text-xs font-medium text-[#5C5852]">
                          Итоговая стоимость
                        </span>
                        <span className="text-xs text-[#5C5852]">
                          Долями: 4 × {formatRub(dolyami)} без переплаты
                        </span>
                      </div>
                      <NumberDisplay
                        value={total}
                        kind="rub"
                        className="font-display text-3xl font-extrabold tracking-tight text-[#141311]"
                      />
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-6">
                      <button
                        type="button"
                        onClick={() =>
                          addToCart(unitId, {
                            woodFinish: activeStudioPreset.woodFinish,
                            feltColor: activeStudioPreset.feltColor,
                            addons,
                            openDrawer: true,
                          })
                        }
                        className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-xl bg-[#B84426] px-6 py-4 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#9A351A] active:scale-[0.99]"
                      >
                        <ShoppingBag className="h-4 w-4" />
                        Добавить в комплект
                      </button>

                      <button
                        type="button"
                        onClick={() => scrollToSection("#order")}
                        className="group inline-flex items-center gap-1.5 border-b border-[#141311] pb-1 text-sm font-semibold text-[#141311] transition-colors hover:border-[#B84426] hover:text-[#B84426]"
                      >
                        К брони
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : activeTab === "spaces" ? (
            /* INTERFACE 2: DEDICATED 2×2 ARCHITECTURAL INTERIOR GALLERY FOR WALL & WINDOW MODULES */
            <motion.div
              key="panel-spaces"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE }}
              className="mt-10 grid gap-8 md:grid-cols-2"
            >
              {spaceProducts.map((product) => {
                const itemDolyami = Math.round(product.price / 4);

                return (
                  <article
                    key={product.id}
                    className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#141311]/10 bg-[#FAF8F4] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#141311]/25 hover:shadow-md"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => openModal({ type: "product", productId: product.id })}
                        className="relative block aspect-[16/10] w-full overflow-hidden bg-[#ECE7DD] text-left"
                      >
                        <Image
                          src={withBasePath(product.image)}
                          alt={product.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 48vw"
                          className="object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        />
                      </button>

                      <div className="p-6 pb-0">
                        <div className="flex items-baseline justify-between gap-3">
                          <h3 className="font-display text-xl font-bold text-[#141311]">
                            {product.name}
                          </h3>
                          <span className="shrink-0 font-display text-xl font-extrabold tabular-nums text-[#141311]">
                            {formatRub(product.price)}
                          </span>
                        </div>
                        <p className="mt-1 text-xs font-medium text-[#B84426]">
                          {product.sizeSummary} · {product.loadSummary}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-[#5C5852]">
                          {product.shortNote}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-5">
                      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#141311]/10 pt-4">
                        <div className="text-xs text-[#5C5852]">
                          Долями 4 × {formatRub(itemDolyami)}
                        </div>
                        <div className="flex items-center gap-5">
                          <button
                            type="button"
                            onClick={() => openModal({ type: "product", productId: product.id })}
                            className="border-b border-[#141311]/35 pb-0.5 text-xs font-semibold text-[#141311] transition-colors hover:border-[#141311]"
                          >
                            Характеристики
                          </button>
                          <button
                            type="button"
                            onClick={() => addToCart(product.id, { openDrawer: true })}
                            className="rounded-xl bg-[#141311] px-5 py-2.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#B84426]"
                          >
                            В комплект
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          ) : (
            /* INTERFACE 3: DEDICATED 2-COLUMN MAINTENANCE & ANNUAL CLUB PANEL */
            <motion.div
              key="panel-care"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE }}
              className="mt-10 grid gap-8 lg:grid-cols-12"
            >
              {/* Left: Single Spare Sisal Column */}
              <article className="flex flex-col justify-between rounded-2xl border border-[#141311]/10 bg-[#FAF8F4] p-7 lg:col-span-6">
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#ECE7DD]">
                    <Image
                      src={withBasePath(sisalProduct.image)}
                      alt={sisalProduct.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="mt-6 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl font-bold text-[#141311]">
                      {sisalProduct.name}
                    </h3>
                    <span className="shrink-0 font-display text-2xl font-extrabold text-[#141311]">
                      {formatRub(sisalProduct.price)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5852]">
                    {sisalProduct.longDescription}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#141311]/10 pt-5">
                  <span className="text-xs text-[#5C5852]">Подходит ко всем башням Котострой</span>
                  <button
                    type="button"
                    onClick={() => addToCart(sisalProduct.id, { openDrawer: true })}
                    className="rounded-xl bg-[#141311] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#B84426]"
                  >
                    Добавить в комплект
                  </button>
                </div>
              </article>

              {/* Right: Annual Care Membership Card */}
              <article className="flex flex-col justify-between rounded-2xl bg-[#141311] p-7 text-[#F6F3EC] sm:p-9 lg:col-span-6">
                <div>
                  <span className="text-xs font-semibold text-[#F29A80]">
                    Годовое обслуживание · выгода 22%
                  </span>
                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl font-extrabold sm:text-3xl">
                      {clubProduct.name}
                    </h3>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-2xl font-extrabold text-white">
                        {formatRub(clubProduct.price)} / год
                      </span>
                      {clubProduct.oldPrice ? (
                        <span className="text-sm text-white/50 line-through">
                          {formatRub(clubProduct.oldPrice)}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-white/75">
                    {clubProduct.longDescription}
                  </p>

                  <ul className="mt-7 space-y-3 border-t border-white/15 pt-6 text-sm text-white/90">
                    {clubProduct.whatsInBox.map((line) => (
                      <li key={line} className="flex items-start gap-3">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F29A80]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-white/15 pt-6">
                  <button
                    type="button"
                    onClick={() => addToCart(clubProduct.id, { openDrawer: true })}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#B84426] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#9A351A]"
                  >
                    Оформить годовой набор (доставка по РФ 0 ₽)
                    <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                  <p className="mt-3 text-center text-xs text-white/55">
                    Пауза или отмена в одно сообщение в Telegram · скидка 10% на новые модели
                  </p>
                </div>
              </article>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
