"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Loader2,
  Package,
  RotateCcw,
  ShoppingBag,
  X,
} from "lucide-react";
import {
  FELT_COLORS,
  getFeltById,
  getProductById,
  getWoodById,
  quoteName,
  WOOD_FINISHES,
  type FeltColorId,
  type ProductId,
  type WoodFinishId,
} from "@/data/catalog";
import { BRAND_PARTNERS, CERTIFICATES, TEAM_MEMBERS } from "@/data/brand-content";
import {
  buildCartItemKey,
  useKotostroyStore,
  type InfoModalTab,
} from "@/store/useKotostroyStore";
import { scheduleScrollToSection, useBodyScrollLock } from "@/lib/scroll";
import { cn } from "@/lib/cn";
import { formatRub } from "@/lib/format";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const FOCUSABLE =
  'a[href]:not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"]), input:not([disabled]):not([tabindex="-1"]), select:not([disabled]):not([tabindex="-1"]), textarea:not([disabled]):not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])';

export function InteractiveModals() {
  const activeModal = useKotostroyStore((s) => s.activeModal);
  const closeModal = useKotostroyStore((s) => s.closeModal);
  const dialogRef = useRef<HTMLDivElement>(null);
  const skipRestoreFocusRef = useRef(false);

  useBodyScrollLock(Boolean(activeModal));

  useEffect(() => {
    if (!activeModal) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const raf = window.requestAnimationFrame(() => {
      const nodes = dialogRef.current
        ? Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
            (el) => el.offsetParent !== null
          )
        : [];
      nodes[0]?.focus({ preventScroll: true });
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const nodes = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
          (el) => el.offsetParent !== null
        );
        if (nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (!dialogRef.current.contains(document.activeElement)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKeyDown);
      if (!skipRestoreFocusRef.current && !useKotostroyStore.getState().cartOpen) {
        previouslyFocused?.focus({ preventScroll: true });
      }
      skipRestoreFocusRef.current = false;
    };
  }, [activeModal, closeModal]);

  const handleJumpToSection = (selector: string) => {
    skipRestoreFocusRef.current = true;
    closeModal();
    scheduleScrollToSection(selector);
  };

  return (
    <AnimatePresence>
      {activeModal ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="kotostroy-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={closeModal}
            className="absolute inset-0 bg-[#141311]/65 backdrop-blur-xs"
          />

          <motion.div
            ref={dialogRef}
            key={
              activeModal.type +
              ("productId" in activeModal
                ? activeModal.productId
                : "tab" in activeModal
                  ? activeModal.tab
                  : "")
            }
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="relative z-10 max-h-[90dvh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-2xl border border-[#141311]/15 bg-[#F6F3EC] shadow-2xl"
          >
            {activeModal.type === "product" ? (
              <ProductQuickViewContent
                productId={activeModal.productId}
                onJumpToSection={handleJumpToSection}
              />
            ) : activeModal.type === "quiz" ? (
              <CatQuizContent />
            ) : (
              <StudioInfoModalContent initialTab={activeModal.tab} />
            )}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

/* 1. PRODUCT QUICK-VIEW MODAL */
function ProductQuickViewContent({
  productId,
  onJumpToSection,
}: {
  productId: ProductId;
  onJumpToSection: (selector: string) => void;
}) {
  const defaultWood = useKotostroyStore((s) => s.woodFinish);
  const defaultFelt = useKotostroyStore((s) => s.feltColor);
  const storeUnitId = useKotostroyStore((s) => s.unitId);
  const storeAddons = useKotostroyStore((s) => s.addons);
  const cartItems = useKotostroyStore((s) => s.cartItems);
  const addToCart = useKotostroyStore((s) => s.addToCart);
  const closeModal = useKotostroyStore((s) => s.closeModal);

  const [woodId, setWoodId] = useState<WoodFinishId>(defaultWood);
  const [feltId, setFeltId] = useState<FeltColorId>(defaultFelt);
  const [tab, setTab] = useState<"specs" | "box" | "whom">("specs");

  const product = getProductById(productId);
  const wood = getWoodById(woodId);
  const felt = getFeltById(feltId);
  const dolyami = Math.round(product.price / 4);

  return (
    <div className="p-6 sm:p-9">
      <div className="flex items-start justify-between gap-4 border-b border-[#141311]/12 pb-5">
        <div>
          <p className="text-xs font-medium text-[#5C5852]">
            {product.categoryLabel} · {product.sizeSummary} · {product.loadSummary}
          </p>
          <h2
            id="kotostroy-modal-title"
            className="mt-1 font-display text-2xl font-extrabold text-[#141311] sm:text-3xl"
          >
            {product.name}
          </h2>
        </div>

        <button
          type="button"
          onClick={closeModal}
          aria-label="Закрыть карточку товара"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#141311]/15 bg-white text-[#141311] hover:border-[#141311]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#ECE7DD]">
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 440px"
              className="object-cover"
            />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[#5C5852]">{product.longDescription}</p>
        </div>

        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-display text-3xl font-extrabold text-[#141311]">
                {formatRub(product.price)}
                {product.unitSuffix ?? ""}
              </span>
              {product.oldPrice ? (
                <span className="text-base text-[#5C5852] line-through">
                  {formatRub(product.oldPrice)}
                </span>
              ) : null}
            </div>
            <p className="mt-1 text-xs text-[#5C5852]">
              Долями 4 × {formatRub(dolyami)} · {product.deliverySummary}
            </p>

            {product.finishMode !== "none" ? (
              <div
                className={cn(
                  "mt-5 grid gap-5 border-y border-[#141311]/12 py-4",
                  product.finishMode === "both" ? "sm:grid-cols-2" : "grid-cols-1"
                )}
              >
                {product.finishMode === "both" ? (
                  <div>
                    <span className="block text-xs font-semibold text-[#141311]">
                      Дерево: <span className="font-normal text-[#5C5852]">{wood.name}</span>
                    </span>
                    <div className="mt-2.5 flex items-center gap-2.5">
                      {WOOD_FINISHES.map((w) => {
                        const active = w.id === woodId;
                        return (
                          <button
                            key={w.id}
                            type="button"
                            aria-pressed={active}
                            aria-label={w.name}
                            onClick={() => setWoodId(w.id)}
                            className={cn(
                              "flex h-8 w-11 items-center justify-center rounded-lg border transition-all",
                              active
                                ? "border-[#141311] ring-1 ring-[#141311] ring-offset-2 ring-offset-[#F6F3EC]"
                                : "border-[#141311]/20 hover:border-[#141311]"
                            )}
                            style={{ backgroundColor: w.swatchHex }}
                          >
                            {active ? (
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
                  </div>
                ) : null}

                <div>
                  <span className="block text-xs font-semibold text-[#141311]">
                    Войлок: <span className="font-normal text-[#5C5852]">{felt.name}</span>
                  </span>
                  <div className="mt-2.5 flex items-center gap-2.5">
                    {FELT_COLORS.map((f) => {
                      const active = f.id === feltId;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          aria-pressed={active}
                          aria-label={f.name}
                          onClick={() => setFeltId(f.id)}
                          className={cn(
                            "flex h-8 w-11 items-center justify-center rounded-lg border transition-all",
                            active
                              ? "border-[#141311] ring-1 ring-[#141311] ring-offset-2 ring-offset-[#F6F3EC]"
                              : "border-[#141311]/20 hover:border-[#141311]"
                          )}
                          style={{ backgroundColor: f.swatchHex }}
                        >
                          {active ? (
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
                </div>
              </div>
            ) : null}

            {/* Clean Underlined Architectural Tabs */}
            <div className="mt-5">
              <div
                role="group"
                aria-label="Разделы описания товара"
                className="flex gap-6 border-b border-[#141311]/12"
              >
                {[
                  { id: "specs", label: "Характеристики" },
                  { id: "box", label: "В коробке" },
                  { id: "whom", label: "Кому подойдёт" },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={tab === t.id}
                    onClick={() => setTab(t.id as "specs" | "box" | "whom")}
                    className={cn(
                      "-mb-px border-b-2 pb-2.5 text-xs font-semibold transition-colors",
                      tab === t.id
                        ? "border-[#141311] text-[#141311]"
                        : "border-transparent text-[#5C5852] hover:text-[#141311]"
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="mt-4">
                {tab === "specs" ? (
                  <dl className="divide-y divide-[#141311]/10 text-xs sm:text-sm">
                    {product.specs.map((row) => (
                      <div key={row.label} className="flex justify-between gap-4 py-2.5">
                        <dt className="text-[#5C5852]">{row.label}</dt>
                        <dd className="text-right font-medium text-[#141311]">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : tab === "box" ? (
                  <ul className="space-y-2.5 text-sm text-[#141311]">
                    {product.whatsInBox.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <Package className="mt-0.5 h-4 w-4 shrink-0 text-[#B84426]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className="space-y-2.5 text-sm text-[#141311]">
                    {product.forWhom.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#141311]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-[#141311]/12 pt-5">
            <button
              type="button"
              onClick={() => {
                closeModal();
                addToCart(product.id, { woodFinish: woodId, feltColor: feltId, openDrawer: true });
              }}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#B84426] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#9A351A]"
            >
              <ShoppingBag className="h-4 w-4" />
              Добавить в комплект
            </button>
            <button
              type="button"
              onClick={() => {
                const towerAddons =
                  product.category === "towers" && product.id === storeUnitId ? storeAddons : [];
                const targetKey = buildCartItemKey(product.id, woodId, feltId, towerAddons);
                if (!cartItems.some((item) => item.key === targetKey)) {
                  addToCart(product.id, {
                    woodFinish: woodId,
                    feltColor: feltId,
                    addons: towerAddons,
                    openDrawer: false,
                  });
                }
                onJumpToSection("#order");
              }}
              className="border-b border-[#141311] pb-0.5 text-sm font-semibold text-[#141311] transition-colors hover:border-[#B84426] hover:text-[#B84426]"
            >
              К брони
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2. 3-STEP INTERACTIVE CAT QUIZ */
function CatQuizContent() {
  const closeModal = useKotostroyStore((s) => s.closeModal);
  const addToCart = useKotostroyStore((s) => s.addToCart);

  const [step, setStep] = useState(0);
  const [weight, setWeight] = useState<"light" | "medium" | "heavy" | "duo" | null>(null);
  const [habit, setHabit] = useState<"window" | "hide" | "climb" | "sofa" | null>(null);
  const [space, setSpace] = useState<"wall" | "corner" | "spacious" | null>(null);

  const getRecommendation = (): { primaryId: ProductId; pairId: ProductId; reason: string } => {
    if (space === "wall") {
      return {
        primaryId: "wall-prospekt",
        pairId: "window-lounger",
        reason:
          "Когда пол занят мебелью и роботом-пылесосом, настенный маршрут «Проспект» переносит всю активность на стену, а шезлонг на подоконник даёт тёплый обзор.",
      };
    }
    if (weight === "heavy" || weight === "duo") {
      return {
        primaryId: "penthouse-p3",
        pairId: "floor-nisha",
        reason:
          "Для крупной породы или двух котов нужен максимальный запас устойчивости: «Пентхаус П-3» весит 18,6 кг и держит боковой прыжок 16 кг, а купол с полкой 154 см мирно делят этажи.",
      };
    }
    if (habit === "hide") {
      return {
        primaryId: "floor-nisha",
        pairId: "studio-m1",
        reason:
          "Ваш жилец ценит приватность и уют рядом с людьми. Бесшовная капсула «Ниша» с толстой мериносовой подушкой станет безопасным укрытием в первый вечер.",
      };
    }
    if (space === "corner" && weight === "light") {
      return {
        primaryId: "studio-m1",
        pairId: "window-lounger",
        reason:
          "Компактная «Студия М-1» займёт всего 0,24 м² в углу и даст полноценный столб сизаля 8 мм, а тёплый шезлонг на подоконник спасёт от холодного стекла.",
      };
    }
    return {
      primaryId: "duplex-d2",
      pairId: "care-subscription",
      reason:
        "«Дуплекс Д-2» попадает в 9 из 10 запросов: выносная консоль на уровне подоконника для контроля улицы, плотный сизаль для спасения дивана и устойчивая база 13,2 кг.",
    };
  };

  const result = step === 3 ? getRecommendation() : null;
  const primaryProduct = result ? getProductById(result.primaryId) : null;
  const pairProduct = result ? getProductById(result.pairId) : null;

  return (
    <div className="p-6 sm:p-9">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#5C5852]">
            {step < 3 ? `Подбор модели · шаг ${step + 1} из 3` : "Персональная рекомендация"}
          </p>
          <h2
            id="kotostroy-modal-title"
            className="mt-1.5 font-display text-2xl font-extrabold text-[#141311] sm:text-3xl"
          >
            {step === 0
              ? "Сколько весит главный жилец?"
              : step === 1
                ? "Какая любимая привычка у кота?"
                : step === 2
                  ? "Сколько места вы готовы выделить?"
                  : `Рекомендуем: ${primaryProduct?.name}`}
          </h2>
        </div>

        <button
          type="button"
          onClick={closeModal}
          aria-label="Закрыть тест подбора"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#141311]/15 bg-white text-[#141311] hover:border-[#141311]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-5 h-1 w-full overflow-hidden rounded-sm bg-[#141311]/12">
        <div
          className="h-full origin-left bg-[#B84426] transition-transform duration-200"
          style={{ transform: `scaleX(${Math.min(step + 1, 3) / 3})` }}
        />
      </div>

      {step === 0 ? (
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {[
            { id: "light", title: "До 4,5 кг", note: "Котёнок, сфинкс, абиссинец, миниатюрная кошка" },
            { id: "medium", title: "4,5-7,5 кг", note: "Британец, шотландец, бенгал или дворянин" },
            { id: "heavy", title: "8-14 кг", note: "Мейн-кун, сибиряк, рэгдолл или мощный босс" },
            { id: "duo", title: "У нас двое котов", note: "Нужно развести территории по этажам" },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              aria-pressed={weight === opt.id}
              onClick={() => {
                setWeight(opt.id as typeof weight);
                setStep(1);
              }}
              className={cn(
                "rounded-xl border p-5 text-left transition-colors duration-150",
                weight === opt.id
                  ? "border-[#141311] bg-[#ECE7DD]"
                  : "border-[#141311]/15 bg-white hover:border-[#141311]"
              )}
            >
              <span className="font-display text-base font-bold text-[#141311]">{opt.title}</span>
              <span className="mt-1 block text-xs text-[#5C5852]">{opt.note}</span>
            </button>
          ))}
        </div>
      ) : step === 1 ? (
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {[
            { id: "window", title: "Контролировать улицу", note: "Сидит на подоконнике часами" },
            { id: "hide", title: "Прятаться в уютной норке", note: "Любит коробки и закрытые домики" },
            { id: "climb", title: "Забираться под потолок", note: "Прыгает на шкафы и полки с разбега" },
            { id: "sofa", title: "Точить когти о диван", note: "Нужна высокая и жёсткая опора" },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              aria-pressed={habit === opt.id}
              onClick={() => {
                setHabit(opt.id as typeof habit);
                setStep(2);
              }}
              className={cn(
                "rounded-xl border p-5 text-left transition-colors duration-150",
                habit === opt.id
                  ? "border-[#141311] bg-[#ECE7DD]"
                  : "border-[#141311]/15 bg-white hover:border-[#141311]"
              )}
            >
              <span className="font-display text-base font-bold text-[#141311]">{opt.title}</span>
              <span className="mt-1 block text-xs text-[#5C5852]">{opt.note}</span>
            </button>
          ))}
        </div>
      ) : step === 2 ? (
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            { id: "wall", title: "Пол занят, свободна стена", note: "Воздушный маршрут на стену" },
            { id: "corner", title: "Компактный угол", note: "Примерно 55×55 см у окна" },
            { id: "spacious", title: "Просторная гостиная", note: "Башня как архитектурный акцент" },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              aria-pressed={space === opt.id}
              onClick={() => {
                setSpace(opt.id as typeof space);
                setStep(3);
              }}
              className={cn(
                "rounded-xl border p-5 text-left transition-colors duration-150",
                space === opt.id
                  ? "border-[#141311] bg-[#ECE7DD]"
                  : "border-[#141311]/15 bg-white hover:border-[#141311]"
              )}
            >
              <span className="font-display text-base font-bold text-[#141311]">{opt.title}</span>
              <span className="mt-1 block text-xs text-[#5C5852]">{opt.note}</span>
            </button>
          ))}
        </div>
      ) : primaryProduct && pairProduct && result ? (
        <div className="mt-6 grid gap-7 lg:grid-cols-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#ECE7DD] lg:col-span-5">
            <Image
              src={primaryProduct.image}
              alt={primaryProduct.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 360px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm leading-relaxed text-[#5C5852]">{result.reason}</p>
              <div className="mt-5 border-y border-[#141311]/12 py-4">
                <div className="flex items-baseline justify-between gap-3">
                  <div>
                    <span className="text-xs text-[#5C5852]">Основная модель</span>
                    <p className="font-display text-xl font-bold text-[#141311]">
                      {primaryProduct.name}
                    </p>
                  </div>
                  <span className="font-display text-2xl font-extrabold text-[#141311]">
                    {formatRub(primaryProduct.price)}
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#5C5852]">
                  В пару со скидкой 7% часто берут: {quoteName(pairProduct.name)} (
                  {formatRub(pairProduct.price)})
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  closeModal();
                  addToCart(primaryProduct.id, { openDrawer: true });
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#B84426] px-5 py-3.5 text-xs font-semibold text-white hover:bg-[#9A351A]"
              >
                Добавить {quoteName(primaryProduct.name)}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  addToCart(primaryProduct.id, { openDrawer: false });
                  closeModal();
                  addToCart(pairProduct.id, { openDrawer: true });
                }}
                className="rounded-xl border border-[#141311] px-5 py-3.5 text-xs font-semibold text-[#141311] transition-colors hover:bg-[#141311] hover:text-white"
              >
                Взять оба (-7%)
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {step > 0 ? (
        <div className="mt-6 flex items-center justify-between border-t border-[#141311]/12 pt-4">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C5852] hover:text-[#141311]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Назад
          </button>
          {step === 3 ? (
            <button
              type="button"
              onClick={() => {
                setStep(0);
                setWeight(null);
                setHabit(null);
                setSpace(null);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C5852] hover:text-[#141311]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Пройти заново
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

/* 3. UNIFIED TABBED STUDIO INFO MODAL */
function StudioInfoModalContent({ initialTab }: { initialTab: InfoModalTab }) {
  const closeModal = useKotostroyStore((s) => s.closeModal);
  const [tab, setTab] = useState<InfoModalTab>(initialTab);

  const [ownerName, setOwnerName] = useState("");
  const [contact, setContact] = useState("");
  const [comment, setComment] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [doneCode, setDoneCode] = useState<string | null>(null);

  const isBookingTab = tab === "showroom" || tab === "callback";

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    if (ownerName.trim().length < 2) {
      setErrorMsg("Укажите ваше имя.");
      return;
    }
    if (contact.trim().length < 4) {
      setErrorMsg("Укажите телефон или Telegram @username.");
      return;
    }
    setSubmitting(true);
    try {
      const params = new URLSearchParams(window.location.search);
      const reqType = tab === "callback" ? "callback" : "showroom";
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestType: reqType,
          ownerName: ownerName.trim(),
          catName: reqType === "callback" ? "Консультация" : "Визит в шоурум",
          contact: contact.trim(),
          deliveryMode: reqType === "callback" ? "moscow" : "showroom",
          comment: comment.trim(),
          utmSource: (params.get("utm_source") ?? "direct").slice(0, 64),
          utmMedium: (params.get("utm_medium") ?? "none").slice(0, 64),
          utmCampaign: (params.get("utm_campaign") ?? "party04").slice(0, 64),
          website,
        }),
      });
      const data = (await res.json()) as { lead?: { contractNumber: string }; error?: string };
      if (!res.ok || !data.lead) {
        setErrorMsg(data.error ?? "Проверьте формат телефона или Telegram.");
        return;
      }
      setDoneCode(data.lead.contractNumber);
    } catch {
      setErrorMsg("Не удалось отправить обращение. Попробуйте ещё раз.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-6 sm:p-9">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#5C5852]">
            Мастерская котострой. · Москва, Хлебозавод №9
          </p>
          <h2
            id="kotostroy-modal-title"
            className="mt-1 font-display text-2xl font-extrabold text-[#141311]"
          >
            {tab === "certificates"
              ? "Сертификаты и протокол стенда"
              : tab === "team"
                ? "Команда мастерской и партнёры"
                : "Шоурум и консультация"}
          </h2>
        </div>

        <button
          type="button"
          onClick={closeModal}
          aria-label="Закрыть окно мастерской"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#141311]/15 bg-white text-[#141311] hover:border-[#141311]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Clean Underlined Architectural Tabs (Single-Row Rail) */}
      <div
        role="group"
        aria-label="Разделы информации о мастерской"
        className="mt-6 flex gap-6 overflow-x-auto whitespace-nowrap border-b border-[#141311]/12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {[
          { id: "showroom", label: "Шоурум" },
          { id: "callback", label: "Консультация 10 мин" },
          { id: "certificates", label: "Сертификаты" },
          { id: "team", label: "Команда и партнёры" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={tab === item.id}
            onClick={() => {
              setTab(item.id as InfoModalTab);
              setDoneCode(null);
              setErrorMsg(null);
            }}
            className={cn(
              "shrink-0 border-b-2 pb-3 text-xs font-semibold transition-colors",
              tab === item.id
                ? "border-[#141311] text-[#141311]"
                : "border-transparent text-[#5C5852] hover:text-[#141311]"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {isBookingTab ? (
        doneCode ? (
          <div className="mt-6 rounded-xl border border-[#141311]/12 bg-white p-6">
            <CheckCircle2 className="h-7 w-7 text-[#B84426]" />
            <h3 className="mt-3 font-display text-xl font-bold text-[#141311]">
              Обращение {doneCode} принято
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5C5852]">
              Напишем вам на {contact} в течение 10 минут.{" "}
              {tab === "showroom"
                ? "Ждём на Хлебозаводе в павильоне 4 (можно прийти с котом)."
                : "Поможем с выбором оттенка шпона и подскажем по креплению."}
            </p>
            <button
              type="button"
              onClick={closeModal}
              className="mt-5 rounded-xl bg-[#141311] px-6 py-3 text-xs font-semibold text-white"
            >
              Вернуться на сайт
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <p className="text-sm leading-relaxed text-[#5C5852]">
              {tab === "showroom"
                ? "Ежедневно с 11:00 до 20:00 (ул. Новодмитровская, 1с23, 5 минут от м. Дмитровская). Можно потрогать все 3 оттенка шпона, войлок и проверить устойчивость."
                : "Подберём оттенок фанеры по фото вашего паркета и подскажем, встанет ли настенный маршрут на ваши стены."}
            </p>

            <div className="hidden" aria-hidden="true">
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="modal-owner" className="block text-xs font-semibold text-[#141311]">
                  Ваше имя
                </label>
                <input
                  id="modal-owner"
                  type="text"
                  required
                  maxLength={80}
                  placeholder="Например, Дмитрий"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#141311]/18 bg-white px-4 py-3 text-sm text-[#141311] placeholder:text-[#5C5852] focus:border-[#B84426] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#B84426]"
                />
              </div>
              <div>
                <label htmlFor="modal-contact" className="block text-xs font-semibold text-[#141311]">
                  Телефон или Telegram
                </label>
                <input
                  id="modal-contact"
                  type="text"
                  required
                  maxLength={80}
                  placeholder="+7 (999) 123-45-67 или @username"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#141311]/18 bg-white px-4 py-3 text-sm text-[#141311] placeholder:text-[#5C5852] focus:border-[#B84426] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#B84426]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="modal-comment" className="block text-xs font-semibold text-[#141311]">
                {tab === "showroom" ? "Удобный день и время" : "Ваш вопрос"}
              </label>
              <input
                id="modal-comment"
                type="text"
                maxLength={300}
                placeholder={
                  tab === "showroom"
                    ? "Например, суббота около 15:00"
                    : "Например, выдержит ли стена из гипсокартона полку?"
                }
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#141311]/18 bg-white px-4 py-3 text-sm text-[#141311] placeholder:text-[#5C5852] focus:border-[#B84426] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#B84426]"
              />
            </div>

            {errorMsg ? (
              <div role="alert" className="rounded-xl bg-[#FCECE7] px-4 py-2.5 text-sm font-medium text-[#9B2D12]">
                {errorMsg}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#B84426] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#9A351A] disabled:opacity-65"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Отправляем...
                </>
              ) : (
                <>
                  <Calendar className="h-4 w-4" />
                  {tab === "showroom" ? "Записаться в шоурум" : "Жду ответа в Telegram / по телефону"}
                </>
              )}
            </button>
          </form>
        )
      ) : tab === "certificates" ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {CERTIFICATES.map((cert) => (
            <article key={cert.code} className="border-t border-[#141311]/15 pt-4">
              <span className="text-xs font-semibold text-[#B84426]">{cert.code}</span>
              <h3 className="mt-1.5 font-display text-base font-bold text-[#141311]">
                {cert.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#141311]">{cert.standard}</p>
              <p className="mt-2 text-xs leading-relaxed text-[#5C5852]">{cert.summary}</p>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="mb-3 text-xs font-semibold text-[#5C5852]">Команда мастерской</h3>
            <div className="divide-y divide-[#141311]/12 border-t border-[#141311]/12">
              {TEAM_MEMBERS.map((member) => (
                <article key={member.name} className="flex gap-4 py-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#141311] font-display text-xs font-extrabold text-[#F6F3EC]">
                    {member.initials}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h4 className="font-display text-sm font-bold text-[#141311]">
                        {member.name}
                      </h4>
                      <span className="text-xs font-medium text-[#B84426]">{member.experience}</span>
                    </div>
                    <p className="text-xs text-[#5C5852]">{member.role}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#2C2A27]">{member.bio}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h3 className="mb-3 text-xs font-semibold text-[#5C5852]">
              Партнёры и благотворительность
            </h3>
            <div className="divide-y divide-[#141311]/12 border-t border-[#141311]/12">
              {BRAND_PARTNERS.map((partner) => (
                <article key={partner.name} className="py-4">
                  <span className="text-[11px] font-medium text-[#5C5852]">
                    {partner.category}
                  </span>
                  <h4 className="mt-0.5 font-display text-sm font-bold text-[#141311]">
                    {partner.name}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C5852]">{partner.note}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
