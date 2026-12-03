"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Loader2,
  MapPin,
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
import { CERTIFICATES, INTERIOR_GALLERY } from "@/data/brand-content";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { cn } from "@/lib/cn";
import { formatRub } from "@/lib/format";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function InteractiveModals() {
  const activeModal = useKotostroyStore((s) => s.activeModal);
  const closeModal = useKotostroyStore((s) => s.closeModal);
  const openModal = useKotostroyStore((s) => s.openModal);
  const { setScrollLocked } = useSmoothScroll();

  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!activeModal) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    setScrollLocked(true);

    const raf = window.requestAnimationFrame(() => {
      const firstFocusable = dialogRef.current?.querySelector<HTMLElement>(FOCUSABLE);
      firstFocusable?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const nodes = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
        if (nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      } else if (activeModal.type === "lightbox") {
        if (e.key === "ArrowRight") {
          openModal({
            type: "lightbox",
            index: (activeModal.index + 1) % INTERIOR_GALLERY.length,
          });
        } else if (e.key === "ArrowLeft") {
          openModal({
            type: "lightbox",
            index: (activeModal.index - 1 + INTERIOR_GALLERY.length) % INTERIOR_GALLERY.length,
          });
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKeyDown);
      setScrollLocked(false);
      previouslyFocused?.focus();
    };
  }, [activeModal, closeModal, openModal, setScrollLocked]);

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
            transition={{ duration: 0.2 }}
            onClick={closeModal}
            className="absolute inset-0 bg-[#141A15]/62 backdrop-blur-xs"
          />

          <motion.div
            ref={dialogRef}
            data-lenis-prevent
            key={
              activeModal.type +
              ("productId" in activeModal
                ? activeModal.productId
                : "initialMode" in activeModal
                  ? activeModal.initialMode ?? ""
                  : "")
            }
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="relative z-10 max-h-[90dvh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-[32px] bg-[#FFFDF9] shadow-2xl"
          >
            {activeModal.type === "product" ? (
              <ProductQuickViewContent productId={activeModal.productId} />
            ) : activeModal.type === "quiz" ? (
              <CatQuizContent />
            ) : activeModal.type === "certificates" ? (
              <CertificatesContent />
            ) : activeModal.type === "showroom" ? (
              <ShowroomBookingContent initialMode={activeModal.initialMode ?? "showroom"} />
            ) : (
              <GalleryLightboxContent index={activeModal.index} />
            )}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

/* 1. PRODUCT QUICK-VIEW MODAL */
function ProductQuickViewContent({ productId }: { productId: ProductId }) {
  const defaultWood = useKotostroyStore((s) => s.woodFinish);
  const defaultFelt = useKotostroyStore((s) => s.feltColor);
  const addToCart = useKotostroyStore((s) => s.addToCart);
  const setCheckoutSource = useKotostroyStore((s) => s.setCheckoutSource);
  const closeModal = useKotostroyStore((s) => s.closeModal);
  const { scrollTo } = useSmoothScroll();

  const [woodId, setWoodId] = useState<WoodFinishId>(defaultWood);
  const [feltId, setFeltId] = useState<FeltColorId>(defaultFelt);
  const [tab, setTab] = useState<"specs" | "box" | "whom">("specs");

  const product = getProductById(productId);
  const wood = getWoodById(woodId);
  const felt = getFeltById(feltId);
  const dolyami = Math.round(product.price / 4);

  return (
    <div className="p-5 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#ECF1E6] px-3 py-1 text-xs font-semibold text-[#19261C]">
              {product.categoryLabel}
            </span>
            {product.badge ? (
              <span className="rounded-full bg-[#FFF2D6] px-3 py-1 text-xs font-semibold text-[#8A5400]">
                {product.badge}
              </span>
            ) : null}
          </div>
          <h2
            id="kotostroy-modal-title"
            className="mt-3 font-display text-2xl font-extrabold text-[#19231B] sm:text-3xl"
          >
            {product.name}
          </h2>
        </div>

        <button
          type="button"
          onClick={closeModal}
          aria-label="Закрыть карточку товара"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F6F2EA] text-[#19231B] transition-colors hover:bg-[#ECF1E6]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Photo & description */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-[#F1ECE2]">
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 440px"
              className="object-cover"
            />
            <div className="absolute bottom-3 left-3 flex flex-wrap gap-2">
              <span className="rounded-full bg-white/92 px-3 py-1 text-xs font-semibold text-[#19231B] backdrop-blur-sm">
                {product.sizeSummary}
              </span>
              <span className="rounded-full bg-[#19261C]/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                {product.loadSummary}
              </span>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#566258]">{product.longDescription}</p>
        </div>

        {/* Controls, finish swatches & detailed tabs */}
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-display text-3xl font-extrabold text-[#19231B]">
                {formatRub(product.price)}
                {product.unitSuffix ?? ""}
              </span>
              {product.oldPrice ? (
                <span className="text-base text-[#667068] line-through">
                  {formatRub(product.oldPrice)}
                </span>
              ) : null}
            </div>
            <p className="mt-1 text-xs font-medium text-[#566258]">
              Долями: 4 платежа по {formatRub(dolyami)} · {product.deliverySummary}
            </p>

            {product.finishMode !== "none" ? (
              <div
                className={cn(
                  "mt-5 grid gap-4 rounded-[24px] bg-[#F6F2EA] p-4",
                  product.finishMode === "both" ? "sm:grid-cols-2" : "grid-cols-1"
                )}
              >
                {product.finishMode === "both" ? (
                  <div>
                    <span className="block text-xs font-semibold text-[#19231B]">
                      Дерево: <span className="font-normal text-[#566258]">{wood.name}</span>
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
                              "flex h-9 w-9 items-center justify-center rounded-full border-2 transition-transform hover:scale-105",
                              active ? "border-[#19231B]" : "border-white"
                            )}
                            style={{ backgroundColor: w.swatchHex }}
                          >
                            {active ? (
                              <Check
                                className={cn(
                                  "h-3.5 w-3.5",
                                  w.id === "walnut" ? "text-white" : "text-[#19231B]"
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
                  <span className="block text-xs font-semibold text-[#19231B]">
                    Войлок: <span className="font-normal text-[#566258]">{felt.name}</span>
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
                            "flex h-9 w-9 items-center justify-center rounded-full border-2 transition-transform hover:scale-105",
                            active ? "border-[#19231B]" : "border-white"
                          )}
                          style={{ backgroundColor: f.swatchHex }}
                        >
                          {active ? (
                            <Check
                              className={cn(
                                "h-3.5 w-3.5",
                                f.id === "oat" ? "text-[#19231B]" : "text-white"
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

            {/* Info tabs */}
            <div className="mt-5">
              <div
                role="group"
                aria-label="Разделы описания товара"
                className="inline-flex rounded-full bg-[#F6F2EA] p-1"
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
                      "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                      tab === t.id ? "bg-[#19261C] text-white" : "text-[#566258] hover:text-[#19231B]"
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="mt-4">
                {tab === "specs" ? (
                  <dl className="divide-y divide-black/[0.06] text-xs sm:text-sm">
                    {product.specs.map((row) => (
                      <div key={row.label} className="flex justify-between gap-4 py-2">
                        <dt className="text-[#566258]">{row.label}</dt>
                        <dd className="text-right font-medium text-[#19231B]">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : tab === "box" ? (
                  <ul className="space-y-2 text-sm text-[#19231B]">
                    {product.whatsInBox.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <Package className="mt-0.5 h-4 w-4 shrink-0 text-[#C6411E]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className="space-y-2 text-sm text-[#19231B]">
                    {product.forWhom.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#19261C]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-black/[0.08] pt-5">
            <button
              type="button"
              onClick={() => {
                closeModal();
                addToCart(product.id, {
                  woodFinish: woodId,
                  feltColor: feltId,
                  openDrawer: true,
                });
              }}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#C6411E] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#AA3516]"
            >
              <ShoppingBag className="h-4 w-4" />
              Добавить в комплект
            </button>
            <button
              type="button"
              onClick={() => {
                addToCart(product.id, {
                  woodFinish: woodId,
                  feltColor: feltId,
                  openDrawer: false,
                });
                setCheckoutSource("cart");
                closeModal();
                scrollTo("#order", -76);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#19261C] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#243628]"
            >
              Оформить сразу
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2. 3-STEP INTERACTIVE CAT HOME QUIZ */
function CatQuizContent() {
  const closeModal = useKotostroyStore((s) => s.closeModal);
  const addToCart = useKotostroyStore((s) => s.addToCart);

  const [step, setStep] = useState(0);
  const [weight, setWeight] = useState<"light" | "medium" | "heavy" | "duo" | null>(null);
  const [habit, setHabit] = useState<"window" | "hide" | "climb" | "sofa" | null>(null);
  const [space, setSpace] = useState<"wall" | "corner" | "spacious" | null>(null);

  const getRecommendation = (): {
    primaryId: ProductId;
    pairId: ProductId;
    reason: string;
  } => {
    if (space === "wall") {
      return {
        primaryId: "wall-prospekt",
        pairId: "window-lounger",
        reason:
          "Когда пол занят мебелью и роботом-пылесосом, настенная трасса «Проспект» забирает всю активность кота вверх и освобождает комнату. А шезлонг на подоконник даст тёплую точку обзора.",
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
          "Ваш жилец ценит приватность и уют рядом с людьми. Бесшовная капсула «Ниша» с толстой мериносовой подушкой станет безопасным укрытием в первый же вечер.",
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
          <span className="inline-block rounded-full bg-[#ECF1E6] px-3.5 py-1 text-xs font-semibold text-[#19261C]">
            {step < 3 ? `Подбор дома · вопрос ${step + 1} из 3` : "Персональная рекомендация"}
          </span>
          <h2
            id="kotostroy-modal-title"
            className="mt-3 font-display text-2xl font-extrabold text-[#19231B] sm:text-3xl"
          >
            {step === 0
              ? "Сколько весит главный жилец?"
              : step === 1
                ? "Какая любимая привычка у кота?"
                : step === 2
                  ? "Сколько места вы готовы выделить?"
                  : `Идеальный вариант: ${primaryProduct?.name}`}
          </h2>
        </div>

        <button
          type="button"
          onClick={closeModal}
          aria-label="Закрыть тест подбора"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F6F2EA] text-[#19231B] hover:bg-[#ECF1E6]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Progress bar */}
      <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-[#F6F2EA]">
        <div
          className="h-full rounded-full bg-[#C6411E] transition-all duration-300"
          style={{ width: `${(Math.min(step + 1, 3) / 3) * 100}%` }}
        />
      </div>

      {step === 0 ? (
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {[
            { id: "light", title: "До 4,5 кг", note: "Котёнок, сфинкс, абиссинец, миниатюрная кошка" },
            { id: "medium", title: "4,5-7,5 кг", note: "Британец, шотландец, бенгал или любимый дворянин" },
            { id: "heavy", title: "8-14 кг", note: "Мейн-кун, сибиряк, рэгдолл или мощный босс" },
            { id: "duo", title: "У нас двое котов", note: "Нужно развести территории по этажам без споров" },
          ].map((opt) => {
            const selected = weight === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setWeight(opt.id as typeof weight);
                  setStep(1);
                }}
                className={cn(
                  "rounded-[24px] border p-5 text-left transition-all",
                  selected
                    ? "border-[#19261C] bg-[#ECF1E6]"
                    : "border-black/[0.08] bg-[#F6F2EA] hover:border-[#19261C] hover:bg-[#ECF1E6]"
                )}
              >
                <span className="font-display text-lg font-bold text-[#19231B]">{opt.title}</span>
                <span className="mt-1.5 block text-sm text-[#566258]">{opt.note}</span>
              </button>
            );
          })}
        </div>
      ) : step === 1 ? (
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {[
            { id: "window", title: "Контролировать улицу", note: "Сидит на подоконнике часами и комментирует птиц" },
            { id: "hide", title: "Прятаться в уютной норке", note: "Любит коробки, домики и тихий сон без сквозняков" },
            { id: "climb", title: "Забираться под потолок", note: "Прыгает на шкафы, двери и полки с разбега" },
            { id: "sofa", title: "Точить когти о диван", note: "Нужна высокая и жёсткая опора с сизалем" },
          ].map((opt) => {
            const selected = habit === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setHabit(opt.id as typeof habit);
                  setStep(2);
                }}
                className={cn(
                  "rounded-[24px] border p-5 text-left transition-all",
                  selected
                    ? "border-[#19261C] bg-[#ECF1E6]"
                    : "border-black/[0.08] bg-[#F6F2EA] hover:border-[#19261C] hover:bg-[#ECF1E6]"
                )}
              >
                <span className="font-display text-lg font-bold text-[#19231B]">{opt.title}</span>
                <span className="mt-1.5 block text-sm text-[#566258]">{opt.note}</span>
              </button>
            );
          })}
        </div>
      ) : step === 2 ? (
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            { id: "wall", title: "Пол занят, свободна стена", note: "Лучше повесить воздушный маршрут на стену" },
            { id: "corner", title: "Компактный угол", note: "Есть примерно 55×55 см у окна или стола" },
            { id: "spacious", title: "Просторная гостиная", note: "Можно поставить скульптурную башню как акцент" },
          ].map((opt) => {
            const selected = space === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setSpace(opt.id as typeof space);
                  setStep(3);
                }}
                className={cn(
                  "rounded-[24px] border p-5 text-left transition-all",
                  selected
                    ? "border-[#19261C] bg-[#ECF1E6]"
                    : "border-black/[0.08] bg-[#F6F2EA] hover:border-[#19261C] hover:bg-[#ECF1E6]"
                )}
              >
                <span className="font-display text-lg font-bold text-[#19231B]">{opt.title}</span>
                <span className="mt-1.5 block text-sm text-[#566258]">{opt.note}</span>
              </button>
            );
          })}
        </div>
      ) : primaryProduct && pairProduct && result ? (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-[#F1ECE2] lg:col-span-5">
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
              <p className="text-sm leading-relaxed text-[#566258] sm:text-base">{result.reason}</p>

              <div className="mt-5 rounded-[24px] bg-[#F6F2EA] p-4">
                <div className="flex items-baseline justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold text-[#566258]">Основная модель</span>
                    <p className="font-display text-xl font-bold text-[#19231B]">
                      {primaryProduct.name}
                    </p>
                  </div>
                  <span className="font-display text-2xl font-extrabold text-[#19231B]">
                    {formatRub(primaryProduct.price)}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[#566258]">
                  В пару со скидкой 7% часто берут: {quoteName(pairProduct.name)} (
                  {formatRub(pairProduct.price)})
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  closeModal();
                  addToCart(primaryProduct.id, { openDrawer: true });
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#C6411E] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#AA3516]"
              >
                Добавить {quoteName(primaryProduct.name)} в комплект
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  addToCart(primaryProduct.id, { openDrawer: false });
                  closeModal();
                  addToCart(pairProduct.id, { openDrawer: true });
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#19261C] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#243628]"
              >
                Взять оба со скидкой 7%
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {step > 0 ? (
        <div className="mt-6 flex items-center justify-between border-t border-black/[0.06] pt-4">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#566258] hover:text-[#19231B]"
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
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#566258] hover:text-[#19231B]"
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

/* 3. CERTIFICATES & LAB PROTOCOL MODAL */
function CertificatesContent() {
  const closeModal = useKotostroyStore((s) => s.closeModal);

  return (
    <div className="p-6 sm:p-9">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECF1E6] px-3.5 py-1 text-xs font-semibold text-[#19261C]">
            <Award className="h-3.5 w-3.5 text-[#C6411E]" />
            Стандарты качества и испытания
          </span>
          <h2
            id="kotostroy-modal-title"
            className="mt-3 font-display text-2xl font-extrabold text-[#19231B] sm:text-3xl"
          >
            Сертификаты материалов и протокол стенда
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#566258]">
            Каждая партия проходит входной контроль фанеры, войлока и мебельного масла. Оригиналы
            сертификатов поставщиков доступны в нашем шоуруме на Хлебозаводе.
          </p>
        </div>

        <button
          type="button"
          onClick={closeModal}
          aria-label="Закрыть окно сертификатов"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F6F2EA] text-[#19231B] hover:bg-[#ECF1E6]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        {CERTIFICATES.map((cert) => (
          <article key={cert.code} className="rounded-[24px] bg-[#F6F2EA] p-6">
            <span className="inline-block rounded-full bg-[#19261C] px-3 py-1 text-[11px] font-semibold text-[#F2B749]">
              {cert.code}
            </span>
            <h3 className="mt-3.5 font-display text-lg font-bold text-[#19231B]">{cert.title}</h3>
            <p className="mt-1 text-xs font-semibold text-[#B53817]">{cert.standard}</p>
            <p className="mt-3 text-sm leading-relaxed text-[#566258]">{cert.summary}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

/* 4. SHOWROOM VISIT & CALLBACK MODAL */
function ShowroomBookingContent({
  initialMode,
}: {
  initialMode: "showroom" | "callback";
}) {
  const closeModal = useKotostroyStore((s) => s.closeModal);

  const [mode, setMode] = useState<"showroom" | "callback">(initialMode);
  const [ownerName, setOwnerName] = useState("");
  const [contact, setContact] = useState("");
  const [comment, setComment] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [doneCode, setDoneCode] = useState<string | null>(null);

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
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestType: mode,
          ownerName: ownerName.trim(),
          catName: mode === "callback" ? "Консультация по подбору" : "Визит в шоурум",
          contact: contact.trim(),
          deliveryMode: mode === "callback" ? "moscow" : "showroom",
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
      setErrorMsg("Не удалось отправить заявку. Попробуйте ещё раз.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-6 sm:p-9">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECF1E6] px-3.5 py-1 text-xs font-semibold text-[#19261C]">
            <MapPin className="h-3.5 w-3.5 text-[#C6411E]" />
            Москва · Хлебозавод №9, павильон 4
          </span>
          <h2
            id="kotostroy-modal-title"
            className="mt-3 font-display text-2xl font-extrabold text-[#19231B] sm:text-3xl"
          >
            Шоурум и живая консультация
          </h2>
        </div>

        <button
          type="button"
          onClick={closeModal}
          aria-label="Закрыть окно записи"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F6F2EA] text-[#19231B] hover:bg-[#ECF1E6]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {doneCode ? (
        <div className="mt-6 rounded-[24px] bg-[#ECF1E6] p-7">
          <CheckCircle2 className="h-8 w-8 text-[#C6411E]" />
          <h3 className="mt-3 font-display text-xl font-bold text-[#19231B]">
            Обращение {doneCode} принято
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#566258]">
            Напишем вам на {contact} в ближайшие 10 минут.{" "}
            {mode === "showroom"
              ? "Если собираетесь прийти в шоурум с котом, приготовим тихую переговорную и все образцы войлока."
              : "Подберём оттенок дерева по фото комнаты и ответим на вопросы по монтажу."}
          </p>
          <button
            type="button"
            onClick={closeModal}
            className="mt-5 rounded-full bg-[#19261C] px-6 py-3 text-sm font-semibold text-white"
          >
            Вернуться на сайт
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div
            role="group"
            aria-label="Тип обращения"
            className="inline-flex rounded-full bg-[#F6F2EA] p-1"
          >
            <button
              type="button"
              aria-pressed={mode === "showroom"}
              onClick={() => setMode("showroom")}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                mode === "showroom" ? "bg-[#19261C] text-white" : "text-[#566258]"
              )}
            >
              Запись в шоурум
            </button>
            <button
              type="button"
              aria-pressed={mode === "callback"}
              onClick={() => setMode("callback")}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                mode === "callback" ? "bg-[#19261C] text-white" : "text-[#566258]"
              )}
            >
              Консультация за 10 мин
            </button>
          </div>

          <p className="text-sm leading-relaxed text-[#566258]">
            {mode === "showroom"
              ? "Ежедневно с 11:00 до 20:00 (5 минут пешком от м. Дмитровская). Можно потрогать все 3 оттенка шпона, войлок и проверить устойчивость лично."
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
              <label htmlFor="modal-owner" className="block text-xs font-semibold text-[#19231B]">
                Ваше имя
              </label>
              <input
                id="modal-owner"
                type="text"
                required
                placeholder="Например, Дмитрий"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                className="mt-1.5 w-full rounded-2xl border border-black/12 bg-white px-4 py-3 text-sm text-[#19231B] placeholder:text-[#667068] focus:border-[#C6411E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6411E]/35"
              />
            </div>
            <div>
              <label htmlFor="modal-contact" className="block text-xs font-semibold text-[#19231B]">
                Телефон или Telegram
              </label>
              <input
                id="modal-contact"
                type="text"
                required
                placeholder="+7 (999) 123-45-67 или @username"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className="mt-1.5 w-full rounded-2xl border border-black/12 bg-white px-4 py-3 text-sm text-[#19231B] placeholder:text-[#667068] focus:border-[#C6411E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6411E]/35"
              />
            </div>
          </div>

          <div>
            <label htmlFor="modal-comment" className="block text-xs font-semibold text-[#19231B]">
              {mode === "showroom" ? "Удобный день и время (необязательно)" : "Ваш вопрос"}
            </label>
            <input
              id="modal-comment"
              type="text"
              placeholder={
                mode === "showroom"
                  ? "Например, суббота около 15:00"
                  : "Например, выдержит ли стена из гипсокартона полку Виадук?"
              }
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="mt-1.5 w-full rounded-2xl border border-black/12 bg-white px-4 py-3 text-sm text-[#19231B] placeholder:text-[#667068] focus:border-[#C6411E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6411E]/35"
            />
          </div>

          {errorMsg ? (
            <div
              role="alert"
              className="rounded-2xl bg-[#FCECE7] px-4 py-2.5 text-sm font-medium text-[#9D2E13]"
            >
              {errorMsg}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C6411E] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#AA3516] disabled:opacity-65"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Отправляем...
              </>
            ) : (
              <>
                <Calendar className="h-4 w-4" />
                {mode === "showroom"
                  ? "Записаться на примерку"
                  : "Жду ответа в Telegram / по телефону"}
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}

/* 5. INTERIOR GALLERY LIGHTBOX */
function GalleryLightboxContent({ index }: { index: number }) {
  const openModal = useKotostroyStore((s) => s.openModal);
  const closeModal = useKotostroyStore((s) => s.closeModal);

  const safeIndex =
    ((index % INTERIOR_GALLERY.length) + INTERIOR_GALLERY.length) % INTERIOR_GALLERY.length;
  const item = INTERIOR_GALLERY[safeIndex];

  return (
    <div className="p-5 sm:p-7">
      <div className="flex items-center justify-between gap-4">
        <span className="rounded-full bg-[#ECF1E6] px-3.5 py-1 text-xs font-semibold text-[#19261C]">
          {item.cityAndArea} · {safeIndex + 1} / {INTERIOR_GALLERY.length}
        </span>
        <button
          type="button"
          onClick={closeModal}
          aria-label="Закрыть просмотр фото"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F6F2EA] text-[#19231B] hover:bg-[#ECF1E6]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="relative mt-4 aspect-[16/9] max-h-[50vh] w-full overflow-hidden rounded-[24px] bg-[#EAE2D6]">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 820px"
          className="object-cover"
        />

        <button
          type="button"
          onClick={() =>
            openModal({
              type: "lightbox",
              index: (safeIndex - 1 + INTERIOR_GALLERY.length) % INTERIOR_GALLERY.length,
            })
          }
          aria-label="Предыдущее фото"
          className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#19231B] shadow-md backdrop-blur-sm hover:bg-white"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() =>
            openModal({
              type: "lightbox",
              index: (safeIndex + 1) % INTERIOR_GALLERY.length,
            })
          }
          aria-label="Следующее фото"
          className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#19231B] shadow-md backdrop-blur-sm hover:bg-white"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-xl">
          <h2 id="kotostroy-modal-title" className="font-display text-xl font-bold text-[#19231B]">
            {item.title}
          </h2>
          <p className="mt-1 text-xs font-semibold text-[#B53817]">
            {item.modelName} · {item.finishSummary}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#566258]">{item.caption}</p>
        </div>

        <button
          type="button"
          onClick={() => openModal({ type: "product", productId: item.productId })}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#19261C] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#243628]"
        >
          Смотреть эту модель
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
