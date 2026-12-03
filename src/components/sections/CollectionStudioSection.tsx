"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Check, ShoppingBag } from "lucide-react";
import {
  ALL_PRODUCTS,
  BATCH_META,
  CATALOG_ADDONS,
  CATALOG_UNITS,
  computeConfigPrice,
  FELT_COLORS,
  getFeltById,
  getUnitById,
  getWoodById,
  quoteName,
  STUDIO_FINISH_PRESETS,
  WOOD_FINISHES,
  type ProductCategoryId,
} from "@/data/catalog";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/cn";
import { formatRub } from "@/lib/format";

type CollectionTab = Exclude<ProductCategoryId, "all">;

const COLLECTION_TABS: { id: CollectionTab; label: string; count: string; note: string }[] = [
  {
    id: "towers",
    label: "Башни",
    count: "03",
    note: "Три высоты для любых квартир: от компактной студии 68 см до флагмана 154 см.",
  },
  {
    id: "wall",
    label: "Настенные маршруты",
    count: "03",
    note: "Занимают 0 м² на полу и выдерживают до 18 кг на бетоне или кирпиче.",
  },
  {
    id: "floor",
    label: "Капсулы и окна",
    count: "02",
    note: "Тёплые лежанки на подоконник и закрытая напольная капсула рядом с диваном.",
  },
  {
    id: "care",
    label: "Сменные блоки и уход",
    count: "03",
    note: "Меняйте только сизаль или войлок раз в полтора года вместо покупки нового столба.",
  },
];

export function CollectionStudioSection() {
  const [activeTab, setActiveTab] = useState<CollectionTab>("towers");

  const unitId = useKotostroyStore((s) => s.unitId);
  const woodFinish = useKotostroyStore((s) => s.woodFinish);
  const feltColor = useKotostroyStore((s) => s.feltColor);
  const addons = useKotostroyStore((s) => s.addons);
  const catNameDraft = useKotostroyStore((s) => s.catNameDraft);

  const setUnitId = useKotostroyStore((s) => s.setUnitId);
  const setWoodFinish = useKotostroyStore((s) => s.setWoodFinish);
  const setFeltColor = useKotostroyStore((s) => s.setFeltColor);
  const toggleAddon = useKotostroyStore((s) => s.toggleAddon);
  const setCatNameDraft = useKotostroyStore((s) => s.setCatNameDraft);
  const addToCart = useKotostroyStore((s) => s.addToCart);
  const openModal = useKotostroyStore((s) => s.openModal);

  const unit = getUnitById(unitId);
  const wood = getWoodById(woodFinish);
  const felt = getFeltById(feltColor);
  const total = computeConfigPrice(unitId, addons);
  const dolyami = Math.round(total / 4);
  const hasBrassPlate = addons.includes("brass-plate");

  const activeStudioPreset =
    STUDIO_FINISH_PRESETS.find((p) => p.woodFinish === woodFinish && p.feltColor === feltColor) ??
    STUDIO_FINISH_PRESETS.find((p) => p.woodFinish === woodFinish) ??
    STUDIO_FINISH_PRESETS[0];

  const activeTabMeta = COLLECTION_TABS.find((t) => t.id === activeTab) ?? COLLECTION_TABS[0];
  const categoryItems = ALL_PRODUCTS.filter((p) => p.category === activeTab);

  return (
    <section
      id="collection"
      className="scroll-mt-16 border-y border-[#141311]/10 bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Editorial Section Header (ZERO Pill Badges!) */}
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

        {/* Clean Architectural Underlined Category Tabs (Single-Row Scrollable Rail) */}
        <div
          role="group"
          aria-label="Категории коллекции"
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
                  "inline-flex shrink-0 items-baseline gap-2 border-b-2 pb-3.5 text-sm font-semibold transition-colors duration-150",
                  active
                    ? "border-[#141311] text-[#141311]"
                    : "border-transparent text-[#5C5852] hover:text-[#141311]"
                )}
              >
                <span>{tab.label}</span>
                <span className="text-[11px] font-medium tabular-nums text-[#5C5852]">
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: VITRA-STYLE 3-TOWER EDITORIAL LOOKBOOK + LIVE ATELIER BENCH */}
        {activeTab === "towers" ? (
          <div className="mt-10">
            {/* Clean 3-Model Editorial Lookbook (ZERO Floating Pills on Images) */}
            <div
              role="group"
              aria-label="Выбор модели башни"
              className="grid gap-8 md:grid-cols-3"
            >
              {CATALOG_UNITS.map((item) => {
                const active = item.id === unitId;
                return (
                  <article key={item.id} className="flex flex-col">
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => setUnitId(item.id)}
                      className="group text-left"
                    >
                      <div
                        className={cn(
                          "h-[2px] w-full transition-colors duration-150",
                          active ? "bg-[#B84426]" : "bg-[#141311]/12 group-hover:bg-[#141311]/40"
                        )}
                      />
                      <div className="relative mt-3 aspect-[4/3] w-full overflow-hidden bg-[#ECE7DD]">
                        <Image
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                        />
                      </div>

                      <div className="mt-4 flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-xl font-bold text-[#141311]">
                          {item.name}
                        </h3>
                        <span className="font-display text-lg font-extrabold tabular-nums text-[#141311]">
                          {formatRub(item.price)}
                        </span>
                      </div>

                      <p className="mt-1 text-sm text-[#5C5852]">{item.tagline}</p>
                      <p className="mt-2.5 text-xs font-medium text-[#141311]">
                        {item.heightCm} см · {item.weightKg} · тест {item.loadKg} кг
                        {item.badge ? (
                          <span className="ml-2 text-[#B84426]">· {item.badge}</span>
                        ) : null}
                      </p>
                    </button>

                    <div className="mt-3 flex items-center justify-between border-t border-[#141311]/10 pt-3 text-xs">
                      {active ? (
                        <span className="font-semibold text-[#B84426]">Выбрано для примерки ↓</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setUnitId(item.id)}
                          className="font-semibold text-[#5C5852] transition-colors hover:text-[#141311]"
                        >
                          Выбрать модель
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => openModal({ type: "product", productId: item.id })}
                        className="border-b border-[#141311]/30 pb-0.5 font-medium text-[#141311] transition-colors hover:border-[#141311]"
                      >
                        Размеры и состав →
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Clean Architectural Atelier Strip (Pixel-Aligned Real Finish Preview + Sharp Controls, ZERO Nested Cards) */}
            <div className="mt-16 grid items-start gap-10 border-t border-[#141311]/15 pt-14 lg:grid-cols-12 lg:gap-12">
              {/* Left: Live Crossfade Studio Photograph */}
              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECE7DD]">
                  {STUDIO_FINISH_PRESETS.map((preset) => {
                    const active = preset.id === activeStudioPreset.id;
                    return (
                      <div
                        key={preset.id}
                        aria-hidden={!active}
                        className={cn(
                          "absolute inset-0 transition-opacity duration-200 ease-out",
                          active ? "opacity-100" : "pointer-events-none opacity-0"
                        )}
                      >
                        <Image
                          src={preset.image}
                          alt={preset.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 48vw"
                          className="object-cover"
                        />
                      </div>
                    );
                  })}
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C5852]">
                  {feltColor === activeStudioPreset.feltColor ? (
                    <span>
                      Образец отделки:{" "}
                      <strong className="font-semibold text-[#141311]">{wood.name}</strong> ·{" "}
                      <strong className="font-semibold text-[#141311]">{felt.name}</strong>
                    </span>
                  ) : (
                    <span className="inline-flex flex-wrap items-center gap-1.5">
                      <span>
                        На фото шпон{" "}
                        <strong className="font-semibold text-[#141311]">{wood.name}</strong> · ваш
                        войлок:
                      </span>
                      <span
                        className="inline-block h-3 w-4 border border-[#141311]/25"
                        style={{ backgroundColor: felt.swatchHex }}
                        aria-hidden="true"
                      />
                      <strong className="font-semibold text-[#141311]">{felt.name}</strong>
                    </span>
                  )}
                  <span>Сборка 7 мин · шестигранник в коробке</span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#5C5852]">{unit.description}</p>
              </div>

              {/* Right: Calm Tactile Material & Addon Bench */}
              <div className="lg:col-span-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-2xl font-extrabold text-[#141311]">
                    Настройте {quoteName(unit.name)}
                  </h3>
                  <span className="text-xs font-medium text-[#5C5852]">
                    {unit.footprintM2} на полу
                  </span>
                </div>

                {/* Rectangular Architectural Wood & Felt Material Chips */}
                <div className="mt-7 grid gap-6 border-t border-[#141311]/12 pt-6 sm:grid-cols-2">
                  <div>
                    <span className="block text-xs font-semibold text-[#141311]">
                      Шпон дерева:{" "}
                      <span className="font-normal text-[#5C5852]">{wood.name}</span>
                    </span>
                    <div className="mt-3 flex items-center gap-3">
                      {WOOD_FINISHES.map((w) => {
                        const selected = w.id === woodFinish;
                        return (
                          <button
                            key={w.id}
                            type="button"
                            aria-pressed={selected}
                            aria-label={w.name}
                            onClick={() => setWoodFinish(w.id)}
                            className={cn(
                              "flex h-8 w-12 items-center justify-center border transition-all duration-150",
                              selected
                                ? "border-[#141311] ring-1 ring-[#141311] ring-offset-2"
                                : "border-[#141311]/20 hover:border-[#141311]"
                            )}
                            style={{ backgroundColor: w.swatchHex }}
                          >
                            {selected ? (
                              <Check
                                className={cn(
                                  "h-3.5 w-3.5",
                                  w.id === "walnut" ? "text-white" : "text-[#141311]"
                                )}
                              />
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-2.5 text-xs text-[#5C5852]">{wood.note}</p>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-[#141311]">
                      Войлок 6 мм:{" "}
                      <span className="font-normal text-[#5C5852]">{felt.name}</span>
                    </span>
                    <div className="mt-3 flex items-center gap-3">
                      {FELT_COLORS.map((f) => {
                        const selected = f.id === feltColor;
                        return (
                          <button
                            key={f.id}
                            type="button"
                            aria-pressed={selected}
                            aria-label={f.name}
                            onClick={() => setFeltColor(f.id)}
                            className={cn(
                              "flex h-8 w-12 items-center justify-center border transition-all duration-150",
                              selected
                                ? "border-[#141311] ring-1 ring-[#141311] ring-offset-2"
                                : "border-[#141311]/20 hover:border-[#141311]"
                            )}
                            style={{ backgroundColor: f.swatchHex }}
                          >
                            {selected ? (
                              <Check
                                className={cn(
                                  "h-3.5 w-3.5",
                                  f.id === "oat" ? "text-[#141311]" : "text-white"
                                )}
                              />
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-2.5 text-xs text-[#5C5852]">{felt.note}</p>
                  </div>
                </div>

                {/* Hairline Architectural Add-On Checklist */}
                <div className="mt-7 border-t border-[#141311]/12 pt-5">
                  <span className="block text-xs font-semibold text-[#141311]">Дополнения</span>
                  <div className="mt-2 divide-y divide-[#141311]/10">
                    {CATALOG_ADDONS.map((addon) => {
                      const checked = addons.includes(addon.id);
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          aria-pressed={checked}
                          onClick={() => toggleAddon(addon.id)}
                          className="group flex w-full items-center justify-between gap-4 py-3 text-left"
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className={cn(
                                "flex h-4 w-4 shrink-0 items-center justify-center border transition-colors",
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
                      );
                    })}
                  </div>

                  {/* Live Engraved Brass Nameplate Preview */}
                  {hasBrassPlate ? (
                    <div className="mt-3 border border-[#141311]/12 bg-[#F6F3EC] p-4">
                      <label
                        htmlFor="brass-cat-input"
                        className="block text-xs font-medium text-[#5C5852]"
                      >
                        Гравировка на латунной табличке (1,5 мм):
                      </label>
                      <input
                        id="brass-cat-input"
                        type="text"
                        maxLength={24}
                        placeholder="Например, Аркадий"
                        value={catNameDraft}
                        onChange={(e) => setCatNameDraft(e.target.value)}
                        className="mt-2 w-full border border-[#141311]/20 bg-white px-3.5 py-2.5 text-sm text-[#141311] placeholder:text-[#5C5852] focus:border-[#B84426] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#B84426]"
                      />
                      <div className="mt-3 flex items-center justify-between gap-3 bg-gradient-to-r from-[#CBB078] via-[#DFC896] to-[#BFA164] px-5 py-2.5 text-[#2D2312]">
                        <span className="h-1.5 w-1.5 shrink-0 bg-[#6B5427]/65" />
                        <span className="min-w-0 truncate font-display text-xs font-bold uppercase tracking-[0.18em]">
                          КВ. 1 · {(catNameDraft.trim() || "АРКАДИЙ").toUpperCase()}
                        </span>
                        <span className="h-1.5 w-1.5 shrink-0 bg-[#6B5427]/65" />
                      </div>
                    </div>
                  ) : null}
                </div>

                {/* Live Price & Single Confident Action */}
                <div className="mt-7 border-t border-[#141311] pt-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <span className="block text-xs font-medium text-[#5C5852]">
                        Итоговая стоимость
                      </span>
                      <span className="text-xs text-[#5C5852]">
                        Или Долями: 4 × {formatRub(dolyami)} без переплаты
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
                          woodFinish,
                          feltColor,
                          addons,
                          openDrawer: true,
                        })
                      }
                      className="inline-flex flex-1 items-center justify-center gap-2.5 bg-[#B84426] px-7 py-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#9A351A]"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      Добавить в комплект
                    </button>

                    <button
                      type="button"
                      onClick={() => scrollToSection("#order")}
                      className="inline-flex items-center gap-1.5 border-b border-[#141311] pb-1 text-sm font-semibold text-[#141311] transition-colors hover:border-[#B84426] hover:text-[#B84426]"
                    >
                      К брони
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* TABS 2, 3, 4: CLEAN BORDERLESS VITRA EDITORIAL GALLERY GRID */
          <div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {categoryItems.map((product) => {
              const itemDolyami = Math.round(product.price / 4);
              const imgFocusClass =
                product.id === "wall-viaduct" ? "object-right" : "object-center";

              return (
                <article key={product.id} className="group flex flex-col justify-between">
                  <div>
                    <button
                      type="button"
                      onClick={() => openModal({ type: "product", productId: product.id })}
                      className="relative block aspect-[4/3] w-full overflow-hidden bg-[#ECE7DD] text-left"
                    >
                      <Image
                        src={product.image}
                        alt={product.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className={cn(
                          "object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]",
                          imgFocusClass
                        )}
                      />
                    </button>

                    <div className="mt-5 flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-xl font-bold text-[#141311]">
                        {product.name}
                      </h3>
                      <div className="shrink-0 text-right">
                        <span className="font-display text-lg font-extrabold tabular-nums text-[#141311]">
                          {formatRub(product.price)}
                          {product.unitSuffix ?? ""}
                        </span>
                        {product.oldPrice ? (
                          <span className="ml-2 text-xs text-[#5C5852] line-through">
                            {formatRub(product.oldPrice)}
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <p className="mt-1 text-xs font-medium text-[#B84426]">
                      {product.sizeSummary} · {product.loadSummary}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#5C5852]">
                      {product.shortNote}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#141311]/12 pt-4">
                    <p className="text-xs text-[#5C5852]">
                      Долями 4 × {formatRub(itemDolyami)} · {product.deliverySummary}
                    </p>
                    <div className="mt-4 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => addToCart(product.id, { openDrawer: true })}
                        className="bg-[#141311] px-5 py-3 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#B84426]"
                      >
                        Добавить в комплект
                      </button>
                      <button
                        type="button"
                        onClick={() => openModal({ type: "product", productId: product.id })}
                        className="border-b border-[#141311]/35 pb-0.5 text-xs font-semibold text-[#141311] transition-colors hover:border-[#141311]"
                      >
                        Подробнее →
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
