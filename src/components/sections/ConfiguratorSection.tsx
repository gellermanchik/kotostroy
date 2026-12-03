"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, ShoppingBag } from "lucide-react";
import {
  CATALOG_ADDONS,
  computeConfigPrice,
  FELT_COLORS,
  getFeltById,
  getUnitById,
  getWoodById,
  WOOD_FINISHES,
  type UnitId,
} from "@/data/catalog";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { cn } from "@/lib/cn";
import { formatRub } from "@/lib/format";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const PERSONALITY_CARDS: { id: UnitId; personality: string; modelShort: string }[] = [
  { id: "studio-m1", personality: "Интроверт на удалёнке", modelShort: "Студия М-1 · 68 см" },
  { id: "duplex-d2", personality: "Контролёр подоконника", modelShort: "Дуплекс Д-2 · 112 см" },
  { id: "penthouse-p3", personality: "Босс весом до 14 кг", modelShort: "Пентхаус П-3 · 154 см" },
];

export function ConfiguratorSection() {
  const unitId = useKotostroyStore((s) => s.unitId);
  const woodFinish = useKotostroyStore((s) => s.woodFinish);
  const feltColor = useKotostroyStore((s) => s.feltColor);
  const addons = useKotostroyStore((s) => s.addons);

  const setUnitId = useKotostroyStore((s) => s.setUnitId);
  const setWoodFinish = useKotostroyStore((s) => s.setWoodFinish);
  const setFeltColor = useKotostroyStore((s) => s.setFeltColor);
  const toggleAddon = useKotostroyStore((s) => s.toggleAddon);
  const addToCart = useKotostroyStore((s) => s.addToCart);
  const setCheckoutSource = useKotostroyStore((s) => s.setCheckoutSource);

  const { scrollTo } = useSmoothScroll();

  const unit = getUnitById(unitId);
  const wood = getWoodById(woodFinish);
  const felt = getFeltById(feltColor);
  const total = computeConfigPrice(unitId, addons);
  const dolyami = Math.round(total / 4);

  return (
    <section id="configurator" className="scroll-mt-24 bg-[#F6F2EA] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(2rem,4.3vw,3.3rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#19231B]">
            Кто живёт у вас дома?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#566258] md:text-lg">
            Выберите характер кота, подберите оттенок шпона и войлока под свой интерьер, и мы сразу
            посчитаем точную стоимость.
          </p>
        </div>

        {/* Personality pill group with silky Motion layoutId */}
        <div
          role="group"
          aria-label="Выбор модели по характеру кота"
          className="mt-8 grid gap-3 sm:grid-cols-3"
        >
          {PERSONALITY_CARDS.map((item) => {
            const active = item.id === unitId;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setUnitId(item.id)}
                className={cn(
                  "relative overflow-hidden rounded-[24px] px-6 py-4 text-left transition-colors",
                  active ? "text-white" : "bg-white text-[#19231B] hover:bg-[#ECF1E6]"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="personality-active-bg"
                    transition={{ duration: 0.36, ease: EASE }}
                    className="absolute inset-0 rounded-[24px] bg-[#19261C]"
                  />
                ) : null}
                <span className="relative z-10 block font-display text-base font-bold">
                  {item.personality}
                </span>
                <span
                  className={cn(
                    "relative z-10 mt-1 block text-xs font-medium",
                    active ? "text-[#F2B749]" : "text-[#566258]"
                  )}
                >
                  {item.modelShort}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main airy showcase stage */}
        <div className="mt-8 grid items-stretch gap-8 rounded-[36px] bg-white p-5 sm:p-8 lg:grid-cols-12 lg:p-10">
          {/* Left: Big sculpted photograph */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-[#F1ECE2]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={unit.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={unit.image}
                    alt={unit.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute right-4 top-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${wood.id}-${felt.id}`}
                    initial={{ opacity: 0, y: -6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.96 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className="inline-flex items-center gap-2 rounded-full bg-white/92 px-3.5 py-1.5 text-xs font-semibold text-[#19231B] shadow-xs backdrop-blur-sm"
                  >
                    <span className="flex items-center -space-x-1">
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-white"
                        style={{ backgroundColor: wood.swatchHex }}
                      />
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-white"
                        style={{ backgroundColor: felt.swatchHex }}
                      />
                    </span>
                    <span>
                      {wood.name} · {felt.name}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-white/92 px-3.5 py-1.5 text-xs font-semibold text-[#19231B] backdrop-blur-sm">
                  Высота {unit.heightCm} см
                </span>
                <span className="rounded-full bg-[#19261C]/90 px-3.5 py-1.5 text-xs font-semibold text-[#FFFDF9] backdrop-blur-sm">
                  Вес {unit.weightKg} · тест {unit.loadKg} кг
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#19231B]">
                  {unit.name}
                </h3>
                <p className="mt-1 text-base font-medium text-[#B53817]">{unit.tagline}</p>
              </div>
              <span className="rounded-full bg-[#FFF2D6] px-4 py-1.5 text-xs font-semibold text-[#8A5400]">
                {unit.deliveryMsk}
              </span>
            </div>

            <p className="mt-3 text-[15px] leading-relaxed text-[#566258]">{unit.description}</p>
          </div>

          {/* Right: Tactile swatches & add-ons */}
          <div className="flex flex-col justify-between rounded-[28px] bg-[#F6F2EA] p-6 lg:col-span-5">
            <div className="space-y-6">
              {/* Wood finish */}
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold text-[#19231B]">Оттенок дерева</span>
                  <span className="text-xs font-medium text-[#566258]">{wood.name}</span>
                </div>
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
                          "group relative flex h-11 w-11 items-center justify-center rounded-full border-2 transition-transform hover:scale-105",
                          selected ? "border-[#19231B] scale-105" : "border-white"
                        )}
                        style={{ backgroundColor: w.swatchHex }}
                      >
                        {selected ? (
                          <Check
                            className={cn(
                              "h-4 w-4 drop-shadow-sm",
                              w.id === "walnut" ? "text-white" : "text-[#19231B]"
                            )}
                          />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-xs text-[#566258]">{wood.note}</p>
              </div>

              {/* Merino felt */}
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold text-[#19231B]">Мериносовый войлок</span>
                  <span className="text-xs font-medium text-[#566258]">{felt.name}</span>
                </div>
                <div className="mt-3 flex items-center gap-3">
                  {FELT_COLORS.map((f) => {
                    const selected = f.id === feltColor;
                    const darkSwatch = f.id !== "oat";
                    return (
                      <button
                        key={f.id}
                        type="button"
                        aria-pressed={selected}
                        aria-label={f.name}
                        onClick={() => setFeltColor(f.id)}
                        className={cn(
                          "flex h-11 w-11 items-center justify-center rounded-full border-2 transition-transform hover:scale-105",
                          selected ? "border-[#19231B] scale-105" : "border-white"
                        )}
                        style={{ backgroundColor: f.swatchHex }}
                      >
                        {selected ? (
                          <Check
                            className={cn("h-4 w-4", darkSwatch ? "text-white" : "text-[#19231B]")}
                          />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-xs text-[#566258]">{felt.note}</p>
              </div>

              {/* Optional fun extras */}
              <div>
                <span className="text-sm font-semibold text-[#19231B]">Приятные дополнения</span>
                <div className="mt-3 space-y-2">
                  {CATALOG_ADDONS.map((addon) => {
                    const checked = addons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        aria-pressed={checked}
                        onClick={() => toggleAddon(addon.id)}
                        className={cn(
                          "flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left transition-colors",
                          checked
                            ? "bg-[#19261C] text-white"
                            : "bg-white text-[#19231B] hover:bg-[#ECF1E6]"
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={cn(
                              "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                              checked
                                ? "border-[#C6411E] bg-[#C6411E] text-white"
                                : "border-[#B8C2B9] bg-transparent"
                            )}
                          >
                            {checked ? <Check className="h-3 w-3 stroke-[3]" /> : null}
                          </span>
                          <span className="text-xs font-medium leading-snug">{addon.shortName}</span>
                        </span>
                        <span
                          className={cn(
                            "shrink-0 text-xs font-semibold",
                            checked ? "text-[#F2B749]" : "text-[#566258]"
                          )}
                        >
                          +{formatRub(addon.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-7 border-t border-black/10 pt-5">
              <div className="flex items-baseline justify-between gap-3">
                <div>
                  <span className="block text-sm text-[#566258]">Итого</span>
                  <span className="text-[11px] text-[#566258]">
                    Долями 4 × {formatRub(dolyami)}
                  </span>
                </div>
                <NumberDisplay
                  value={total}
                  kind="rub"
                  className="font-display text-3xl font-extrabold tracking-tight text-[#19231B]"
                />
              </div>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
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
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#19261C] px-5 py-3.5 text-xs font-semibold text-white transition-all hover:bg-[#243628]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  В комплект (-7%)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCheckoutSource("configurator");
                    scrollTo("#order", -76);
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C6411E] px-5 py-3.5 text-xs font-semibold text-white transition-all hover:scale-[1.02] hover:bg-[#AA3516]"
                >
                  Забронировать
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2.5 text-center text-xs text-[#566258]">
                Без предоплаты сейчас · 14 дней тест-драйва дома
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
