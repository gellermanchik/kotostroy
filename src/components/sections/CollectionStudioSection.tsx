"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Check, Eye, Plus, ShoppingBag, Tag } from "lucide-react";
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
  WOOD_FINISHES,
  type ProductCategoryId,
} from "@/data/catalog";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/cn";
import { formatRub } from "@/lib/format";

type CollectionTab = Exclude<ProductCategoryId, "all">;

const COLLECTION_TABS: { id: CollectionTab; label: string; count: number; note: string }[] = [
  {
    id: "towers",
    label: "Башни",
    count: 3,
    note: "Три высоты для любых квартир: от компактной студии 68 см до флагмана 154 см.",
  },
  {
    id: "wall",
    label: "Настенные маршруты",
    count: 3,
    note: "Занимают 0 м² на полу и выдерживают до 18 кг на бетоне или кирпиче.",
  },
  {
    id: "floor",
    label: "Капсулы и окна",
    count: 2,
    note: "Тёплые лежанки на подоконник и закрытая напольная капсула рядом с диваном.",
  },
  {
    id: "care",
    label: "Сменные блоки и уход",
    count: 3,
    note: "Меняйте только сизаль или войлок раз в полтора года вместо покупки нового столба.",
  },
];

const TOWER_PHOTO_LABELS: Record<string, string> = {
  "studio-m1": "На фото: Натуральная берёза · Овсяный войлок",
  "duplex-d2": "На фото: Дымчатый орех · Графит",
  "penthouse-p3": "На фото: Белёный дуб · Терракота",
};

export function CollectionStudioSection() {
  const [activeTab, setActiveTab] = useState<CollectionTab>("towers");

  const unitId = useKotostroyStore((s) => s.unitId);
  const woodFinish = useKotostroyStore((s) => s.woodFinish);
  const feltColor = useKotostroyStore((s) => s.feltColor);
  const addons = useKotostroyStore((s) => s.addons);
  const catNameDraft = useKotostroyStore((s) => s.catNameDraft);
  const cartItems = useKotostroyStore((s) => s.cartItems);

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

  const activeTabMeta = COLLECTION_TABS.find((t) => t.id === activeTab) ?? COLLECTION_TABS[0];
  const categoryItems = ALL_PRODUCTS.filter((p) => p.category === activeTab);

  return (
    <section id="collection" className="scroll-mt-20 bg-[#F2EEE7] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Clean Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5E5B55]">
              Единый каталог и конфигуратор
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#181715]">
              Коллекция 2026
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5E5B55] sm:text-base">
              {activeTabMeta.note}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#181715]/10 bg-[#FAF8F4] px-4 py-2 text-xs font-semibold text-[#181715] lg:self-auto">
            <Tag className="h-3.5 w-3.5 text-[#B84426]" />
            <span>
              Скидка {BATCH_META.bundleDiscountPct}% при заказе от 2 предметов · Партия{" "}
              {BATCH_META.batchNumber} ({BATCH_META.availableLots} из {BATCH_META.totalLots})
            </span>
          </div>
        </div>

        {/* Structured 4-Category Architectural Switcher */}
        <div
          role="group"
          aria-label="Категории коллекции"
          className="mt-8 flex flex-wrap gap-2 border-b border-[#181715]/10 pb-6"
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
                  "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors duration-150 sm:text-sm",
                  active
                    ? "bg-[#181715] text-[#FAF8F4]"
                    : "border border-[#181715]/10 bg-white text-[#5E5B55] hover:border-[#181715]/30 hover:text-[#181715]"
                )}
              >
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "text-[11px]",
                    active ? "text-white/65" : "text-[#5E5B55]"
                  )}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: UNIFIED FLAGSHIP TOWER STUDIO (Eliminates 4x Duplication!) */}
        {activeTab === "towers" ? (
          <div className="mt-8">
            {/* 3 Flagship Tower Selector Strip */}
            <div
              role="group"
              aria-label="Выбор модели башни"
              className="grid gap-3 md:grid-cols-3"
            >
              {CATALOG_UNITS.map((item) => {
                const active = item.id === unitId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setUnitId(item.id)}
                    className={cn(
                      "rounded-2xl border p-5 text-left transition-all duration-150",
                      active
                        ? "border-[#181715] bg-[#181715] text-[#FAF8F4]"
                        : "border-[#181715]/10 bg-white text-[#181715] hover:border-[#181715]/35"
                    )}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-lg font-bold">{item.name}</span>
                      <span
                        className={cn(
                          "font-display text-base font-extrabold",
                          active ? "text-[#FAF8F4]" : "text-[#181715]"
                        )}
                      >
                        {formatRub(item.price)}
                      </span>
                    </div>
                    <p
                      className={cn(
                        "mt-1 text-xs",
                        active ? "text-white/70" : "text-[#5E5B55]"
                      )}
                    >
                      {item.heightCm} см · {item.weightKg} · тест {item.loadKg} кг
                      {item.badge ? ` · ${item.badge}` : ""}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Unified Studio Configurator Body */}
            <div className="mt-6 grid gap-8 rounded-3xl border border-[#181715]/[0.08] bg-white p-5 sm:p-8 lg:grid-cols-12">
              {/* Left: Real Room Photography + Core Specs */}
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F2EEE7]">
                    {CATALOG_UNITS.map((item) => {
                      const active = item.id === unit.id;
                      return (
                        <div
                          key={item.id}
                          aria-hidden={!active}
                          className={cn(
                            "absolute inset-0 transition-opacity duration-200 ease-out",
                            active ? "opacity-100" : "pointer-events-none opacity-0"
                          )}
                        >
                          <Image
                            src={item.image}
                            alt={item.imageAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 55vw"
                            className="object-cover"
                          />
                        </div>
                      );
                    })}

                    <span className="absolute bottom-3 left-3 rounded-full bg-[#181715]/82 px-3.5 py-1.5 text-[11px] font-medium text-[#FAF8F4] backdrop-blur-xs">
                      {TOWER_PHOTO_LABELS[unit.id]}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl font-extrabold text-[#181715]">
                        {unit.name}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#B84426]">{unit.tagline}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openModal({ type: "product", productId: unit.id })}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#181715]/14 px-3.5 py-2 text-xs font-semibold text-[#181715] transition-colors duration-150 hover:border-[#181715]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Все размеры и состав
                    </button>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#5E5B55]">{unit.description}</p>
                </div>

                {/* Clean Tabular Dimensions Strip (Baymard Spec Discipline) */}
                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[#181715]/10 pt-5 sm:grid-cols-4">
                  <div>
                    <dt className="text-[11px] text-[#5E5B55]">Высота</dt>
                    <dd className="mt-0.5 font-display text-base font-bold text-[#181715]">
                      {unit.heightCm} см
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-[#5E5B55]">Площадь пола</dt>
                    <dd className="mt-0.5 font-display text-base font-bold text-[#181715]">
                      {unit.footprintM2}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-[#5E5B55]">Масса / тест</dt>
                    <dd className="mt-0.5 font-display text-base font-bold text-[#181715]">
                      {unit.weightKg} · {unit.loadKg} кг
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-[#5E5B55]">Сборка</dt>
                    <dd className="mt-0.5 font-display text-base font-bold text-[#181715]">
                      7 минут
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Right: Honest Material Specimen Board + Live Brass Nameplate + Checkout */}
              <div className="flex flex-col justify-between rounded-2xl bg-[#FAF8F4] p-6 lg:col-span-5">
                <div className="space-y-5">
                  {/* Honest Tactile Specimen Pair Preview */}
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5E5B55]">
                        Образец отделки
                      </span>
                      <span className="text-xs font-medium text-[#181715]">
                        {wood.name} · {felt.name}
                      </span>
                    </div>

                    {/* Visual layered material specimen card (honest preview of chosen wood + felt) */}
                    <div className="mt-2.5 flex items-center gap-3 rounded-2xl border border-[#181715]/10 bg-white p-3">
                      <div className="relative h-14 w-24 shrink-0 overflow-hidden rounded-xl border border-[#181715]/12">
                        <div
                          className="absolute inset-0 transition-colors duration-200"
                          style={{
                            background: `repeating-linear-gradient(12deg, ${wood.swatchHex} 0px, ${wood.swatchHex} 6px, ${wood.strokeHex}22 7px, ${wood.swatchHex} 10px)`,
                          }}
                        />
                        <div
                          className="absolute bottom-0 right-0 h-9 w-14 rounded-tl-xl border-l border-t border-white/70 transition-colors duration-200"
                          style={{ backgroundColor: felt.swatchHex }}
                        />
                      </div>
                      <div className="min-w-0 flex-1 text-xs">
                        <p className="font-semibold text-[#181715]">{wood.name}</p>
                        <p className="mt-0.5 text-[#5E5B55]">Войлок: {felt.name}</p>
                        <button
                          type="button"
                          onClick={() => scrollToSection("#hero")}
                          className="mt-1 text-[11px] font-semibold text-[#B84426] hover:underline"
                        >
                          Смотреть на студийном фото ↑
                        </button>
                      </div>
                    </div>

                    {/* Wood & Felt tactile selectors */}
                    <div className="mt-4 grid grid-cols-2 gap-4">
                      <div>
                        <span className="block text-xs font-semibold text-[#181715]">Дерево</span>
                        <div className="mt-2 flex items-center gap-2">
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
                                  "flex h-9 w-9 items-center justify-center rounded-full border-2 transition-transform duration-150 hover:scale-105",
                                  selected ? "border-[#181715]" : "border-white shadow-xs"
                                )}
                                style={{ backgroundColor: w.swatchHex }}
                              >
                                {selected ? (
                                  <Check
                                    className={cn(
                                      "h-3.5 w-3.5",
                                      w.id === "walnut" ? "text-white" : "text-[#181715]"
                                    )}
                                  />
                                ) : null}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <span className="block text-xs font-semibold text-[#181715]">Войлок</span>
                        <div className="mt-2 flex items-center gap-2">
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
                                  "flex h-9 w-9 items-center justify-center rounded-full border-2 transition-transform duration-150 hover:scale-105",
                                  selected ? "border-[#181715]" : "border-white shadow-xs"
                                )}
                                style={{ backgroundColor: f.swatchHex }}
                              >
                                {selected ? (
                                  <Check
                                    className={cn(
                                      "h-3.5 w-3.5",
                                      f.id === "oat" ? "text-[#181715]" : "text-white"
                                    )}
                                  />
                                ) : null}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Optional Add-ons + Live Engraved Brass Nameplate */}
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5E5B55]">
                      Дополнения
                    </span>
                    <div className="mt-2.5 space-y-2">
                      {CATALOG_ADDONS.map((addon) => {
                        const checked = addons.includes(addon.id);
                        return (
                          <button
                            key={addon.id}
                            type="button"
                            aria-pressed={checked}
                            onClick={() => toggleAddon(addon.id)}
                            className={cn(
                              "flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors duration-150",
                              checked
                                ? "border-[#181715] bg-[#181715] text-white"
                                : "border-[#181715]/10 bg-white text-[#181715] hover:border-[#181715]/30"
                            )}
                          >
                            <span className="flex items-center gap-2.5">
                              <span
                                className={cn(
                                  "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border",
                                  checked
                                    ? "border-[#B84426] bg-[#B84426] text-white"
                                    : "border-[#181715]/25"
                                )}
                              >
                                {checked ? <Check className="h-2.5 w-2.5 stroke-[3]" /> : null}
                              </span>
                              <span className="text-xs font-medium">{addon.shortName}</span>
                            </span>
                            <span
                              className={cn(
                                "shrink-0 text-xs font-semibold",
                                checked ? "text-white/80" : "text-[#5E5B55]"
                              )}
                            >
                              +{formatRub(addon.price)}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Delightful Real-Time Brass Plate Engraving Preview */}
                    {hasBrassPlate ? (
                      <div className="mt-3 rounded-xl border border-[#181715]/12 bg-white p-3.5">
                        <label
                          htmlFor="brass-cat-input"
                          className="block text-[11px] font-semibold text-[#5E5B55]"
                        >
                          Надпись на латунной табличке (1,5 мм):
                        </label>
                        <input
                          id="brass-cat-input"
                          type="text"
                          maxLength={24}
                          placeholder="Например, Аркадий"
                          value={catNameDraft}
                          onChange={(e) => setCatNameDraft(e.target.value)}
                          className="mt-1.5 w-full rounded-lg border border-[#181715]/15 bg-[#FAF8F4] px-3 py-2 text-xs text-[#181715] placeholder:text-[#5E5B55] focus:border-[#B84426] focus:outline-none"
                        />
                        <div className="mt-2.5 flex items-center justify-between rounded-lg bg-gradient-to-r from-[#CBB078] via-[#DFC896] to-[#BFA164] px-4 py-2.5 text-[#2D2312] shadow-inner">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#6B5427]/60" />
                          <span className="font-display text-xs font-bold uppercase tracking-[0.16em]">
                            КВ. 1 · {(catNameDraft.trim() || "АРКАДИЙ").toUpperCase()}
                          </span>
                          <span className="h-1.5 w-1.5 rounded-full bg-[#6B5427]/60" />
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>

                {/* Live Total & Unified Action */}
                <div className="mt-6 border-t border-[#181715]/10 pt-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <div>
                      <span className="block text-xs font-medium text-[#5E5B55]">Итого</span>
                      <span className="text-[11px] text-[#5E5B55]">
                        Долями 4 × {formatRub(dolyami)}
                      </span>
                    </div>
                    <NumberDisplay
                      value={total}
                      kind="rub"
                      className="font-display text-3xl font-extrabold tracking-tight text-[#181715]"
                    />
                  </div>

                  <div className="mt-4 flex flex-col gap-2 sm:flex-row">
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
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#B84426] px-5 py-3.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#9B361C]"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      Добавить в комплект
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (cartItems.length > 0) {
                          addToCart(unitId, {
                            woodFinish,
                            feltColor,
                            addons,
                            openDrawer: false,
                          });
                        }
                        scrollToSection("#order");
                      }}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#181715]/16 bg-white px-4 py-3.5 text-xs font-semibold text-[#181715] transition-colors duration-150 hover:border-[#181715]"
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
          /* TABS 2, 3, 4: COMPACT 2-3 CARD ARCHITECTURAL GRID (ZERO 11-CARD WALL) */
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categoryItems.map((product) => {
              const itemDolyami = Math.round(product.price / 4);
              const imgFocusClass =
                product.id === "wall-viaduct" ? "object-right" : "object-center";

              return (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#181715]/[0.08] bg-white"
                >
                  <button
                    type="button"
                    onClick={() => openModal({ type: "product", productId: product.id })}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2EEE7] text-left"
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
                    {product.badge ? (
                      <span className="absolute left-3.5 top-3.5 rounded-full bg-[#181715] px-3 py-1 text-[11px] font-semibold text-[#FAF8F4]">
                        {product.badge}
                      </span>
                    ) : null}
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-xl font-bold text-[#181715]">
                          {product.name}
                        </h3>
                        <div className="shrink-0 text-right">
                          <span className="block font-display text-lg font-extrabold text-[#181715]">
                            {formatRub(product.price)}
                            {product.unitSuffix ?? ""}
                          </span>
                          {product.oldPrice ? (
                            <span className="block text-xs text-[#5E5B55] line-through">
                              {formatRub(product.oldPrice)}
                            </span>
                          ) : null}
                        </div>
                      </div>

                      <p className="mt-1 text-xs font-medium text-[#B84426]">
                        {product.sizeSummary} · {product.loadSummary}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#5E5B55]">
                        {product.shortNote}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-[#181715]/[0.08] pt-4">
                      <p className="text-[11px] text-[#5E5B55]">
                        Долями 4 × {formatRub(itemDolyami)} · {product.deliverySummary}
                      </p>
                      <div className="mt-3 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openModal({ type: "product", productId: product.id })}
                          className="flex-1 rounded-full border border-[#181715]/14 bg-white px-4 py-2.5 text-xs font-semibold text-[#181715] transition-colors duration-150 hover:border-[#181715]"
                        >
                          Подробнее
                        </button>
                        <button
                          type="button"
                          onClick={() => addToCart(product.id, { openDrawer: true })}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#B84426] px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#9B361C]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          В комплект
                        </button>
                      </div>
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
