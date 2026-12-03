"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, ShoppingBag } from "lucide-react";
import {
  ALL_PRODUCTS,
  BATCH_META,
  CATALOG_ADDONS,
  CATALOG_UNITS,
  computeConfigPrice,
  getUnitById,
  quoteName,
  STUDIO_FINISH_PRESETS,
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

const FINISH_PAIR_NOTES: Record<string, string> = {
  "birch-oat": "Тёплый светлый шпон и молочный войлок под светлый паркет",
  "walnut-graphite": "Глубокий тёмный орех и антрацит, не видны следы лап",
  "oak-terracotta": "Выбеленный дуб и тёплый терракотовый акцент",
};

export function CollectionStudioSection() {
  const [activeTab, setActiveTab] = useState<CollectionTab>("towers");
  const [aptLabel, setAptLabel] = useState("КВ. 14 · ЭТАЖ 7");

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
  const total = computeConfigPrice(unitId, addons);
  const dolyami = Math.round(total / 4);

  const hasBrassPlate = addons.includes("brass-plate");
  const hasSisalRefill = addons.includes("sisal-refill");
  const hasAptEngraving = addons.includes("apt-engraving");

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
        {/* Clean Section Header */}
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

        {/* Clean Single-Row Underlined Category Tabs */}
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

        {/* TAB 1: 3-TOWER LOOKBOOK + 100% LIVE VISUAL ATELIER STAGE */}
        {activeTab === "towers" ? (
          <div className="mt-10">
            {/* 3-Model Lookbook with Soft Curved Photography */}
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
                          "relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#ECE7DD] transition-all duration-200",
                          active
                            ? "ring-2 ring-[#B84426] ring-offset-4 ring-offset-white"
                            : "ring-1 ring-[#141311]/10 group-hover:ring-[#141311]/35"
                        )}
                      >
                        <Image
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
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

                    <div className="mt-3.5 flex items-center justify-between border-t border-[#141311]/10 pt-3 text-xs">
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

            {/* Live Visual Atelier Stage: Every Finish & Every Add-On Updates Visually */}
            <div className="mt-16 grid items-start gap-10 border-t border-[#141311]/12 pt-14 lg:grid-cols-12 lg:gap-12">
              {/* Left: Live Crossfade Finish Studio + Live Add-On Modules */}
              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#ECE7DD]">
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

                  {/* Visual Live Brass Plaque Overlay on Studio Frame when Toggled */}
                  <AnimatePresence>
                    {hasBrassPlate ? (
                      <motion.div
                        key="stage-brass-plate"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute bottom-4 left-4 flex max-w-[260px] items-center justify-between gap-3 rounded-lg border border-[#7C602A]/40 bg-gradient-to-r from-[#CBB078] via-[#E5CF9E] to-[#BFA164] px-4 py-2 text-[#2D2312] shadow-lg"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-sm bg-[#5C451C]/70" />
                        <span className="min-w-0 truncate font-display text-[11px] font-bold uppercase tracking-[0.16em]">
                          КВ. 1 · {(catNameDraft.trim() || "АРКАДИЙ").toUpperCase()}
                        </span>
                        <span className="h-1.5 w-1.5 shrink-0 rounded-sm bg-[#5C451C]/70" />
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>

                {/* Live Visual Add-On Companion Tray Below Photo */}
                <div className="mt-4 space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#5C5852]">
                    <span>
                      На фото:{" "}
                      <strong className="font-semibold text-[#141311]">
                        {activeStudioPreset.label}
                      </strong>
                    </span>
                    <span>Сборка 7 мин · шестигранник в коробке</span>
                  </div>

                  <AnimatePresence initial={false}>
                    {hasSisalRefill || hasAptEngraving ? (
                      <motion.div
                        key="stage-addon-tray"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.2 }}
                        className="grid gap-3 pt-1 sm:grid-cols-2"
                      >
                        {hasSisalRefill ? (
                          <div className="flex items-center gap-3 rounded-xl border border-[#141311]/12 bg-[#F6F3EC] p-3">
                            <div className="relative h-12 w-14 shrink-0 overflow-hidden rounded-lg bg-[#ECE7DD]">
                              <Image
                                src="/images/refill-kit.jpg"
                                alt="Запасной блок сизаля 8 мм"
                                fill
                                sizes="56px"
                                className="object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#141311]">Запасной сизаль 8 мм</p>
                              <p className="mt-0.5 text-[11px] text-[#5C5852]">
                                Включён в комплект (+1,5 года службы)
                              </p>
                            </div>
                          </div>
                        ) : null}

                        {hasAptEngraving ? (
                          <div className="flex flex-col justify-center rounded-xl border border-[#141311]/12 bg-[#EFE6D6] px-4 py-3">
                            <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A6648]">
                              Лазерная гравировка на кромке
                            </span>
                            <span className="mt-1 truncate font-display text-sm font-bold tracking-[0.12em] text-[#3B2F1E]">
                              {(aptLabel.trim() || "КВ. 14 · ЭТАЖ 7").toUpperCase()}
                            </span>
                          </div>
                        ) : null}
                      </motion.div>
                    ) : null}
                  </AnimatePresence>

                  <p className="pt-1 text-sm leading-relaxed text-[#5C5852]">{unit.description}</p>
                </div>
              </div>

              {/* Right: Clean Curated Finish Pairings & Interactive Add-Ons */}
              <div className="lg:col-span-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-2xl font-extrabold text-[#141311]">
                    Настройте {quoteName(unit.name)}
                  </h3>
                  <span className="text-xs font-medium text-[#5C5852]">
                    {unit.footprintM2} на полу
                  </span>
                </div>

                {/* 3 Curated Studio-Photographed Editions (Every Click Swaps the Real Photo!) */}
                <div className="mt-6">
                  <span className="block text-xs font-semibold text-[#141311]">
                    Отделка дерева и мериносового войлока
                  </span>
                  <div
                    role="group"
                    aria-label="Выбор сочетания дерева и войлока"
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
                            "flex w-full items-center gap-4 rounded-xl border p-3.5 text-left transition-all duration-150",
                            selected
                              ? "border-[#141311] bg-[#F6F3EC]"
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
                              {FINISH_PAIR_NOTES[preset.id]}
                            </span>
                          </span>

                          <span
                            className={cn(
                              "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border",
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

                {/* Add-On Checklist with Live Stage Sync */}
                <div className="mt-7 border-t border-[#141311]/12 pt-5">
                  <span className="block text-xs font-semibold text-[#141311]">
                    Дополнения (сразу появятся на предпросмотре)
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
                                Кличка для таблички (отображается на фото слева):
                              </label>
                              <input
                                id="brass-cat-input"
                                type="text"
                                maxLength={24}
                                placeholder="Например, Аркадий"
                                value={catNameDraft}
                                onChange={(e) => setCatNameDraft(e.target.value)}
                                className="mt-1.5 w-full rounded-xl border border-[#141311]/20 bg-[#F6F3EC] px-3.5 py-2.5 text-sm text-[#141311] placeholder:text-[#5C5852] focus:border-[#B84426] focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#B84426]"
                              />
                            </div>
                          ) : null}

                          {addon.id === "apt-engraving" && checked ? (
                            <div className="mt-3 pl-8">
                              <label
                                htmlFor="apt-engraving-input"
                                className="block text-xs font-medium text-[#5C5852]"
                              >
                                Текст гравировки на боковой кромке:
                              </label>
                              <input
                                id="apt-engraving-input"
                                type="text"
                                maxLength={24}
                                placeholder="Например, КВ. 14 · ЭТАЖ 7"
                                value={aptLabel}
                                onChange={(e) => setAptLabel(e.target.value)}
                                className="mt-1.5 w-full rounded-xl border border-[#141311]/20 bg-[#F6F3EC] px-3.5 py-2.5 text-sm text-[#141311] placeholder:text-[#5C5852] focus:border-[#B84426] focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#B84426]"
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
                          woodFinish: activeStudioPreset.woodFinish,
                          feltColor: activeStudioPreset.feltColor,
                          addons,
                          openDrawer: true,
                        })
                      }
                      className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-xl bg-[#B84426] px-7 py-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#9A351A]"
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
          /* TABS 2, 3, 4: CLEAN CURVED GALLERY GRID */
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
                      className="relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#ECE7DD] text-left"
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
                        className="rounded-xl bg-[#141311] px-5 py-3 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#B84426]"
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
