"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2, X } from "lucide-react";
import {
  BATCH_META,
  computeAddonsSum,
  computeBundleTotals,
  getAddonById,
  getFeltById,
  getProductById,
  getWoodById,
} from "@/data/catalog";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { formatRub } from "@/lib/format";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function CartDrawer() {
  const cartOpen = useKotostroyStore((s) => s.cartOpen);
  const cartItems = useKotostroyStore((s) => s.cartItems);
  const setCartOpen = useKotostroyStore((s) => s.setCartOpen);
  const setCheckoutSource = useKotostroyStore((s) => s.setCheckoutSource);
  const updateCartQuantity = useKotostroyStore((s) => s.updateCartQuantity);
  const removeFromCart = useKotostroyStore((s) => s.removeFromCart);
  const { scrollTo, setScrollLocked } = useSmoothScroll();

  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!cartOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    setScrollLocked(true);
    const raf = window.requestAnimationFrame(() => closeBtnRef.current?.focus());

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCartOpen(false);
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const nodes = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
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
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKeyDown);
      setScrollLocked(false);
      previouslyFocused?.focus();
    };
  }, [cartOpen, setCartOpen, setScrollLocked]);

  const totals = computeBundleTotals(cartItems);
  const needsOneMore = totals.totalItems === 1;
  const dolyamiPayment = Math.round(totals.finalTotal / 4);

  const handleProceedToOrder = () => {
    setCheckoutSource("cart");
    setCartOpen(false);
    scrollTo("#order", -76);
  };

  return (
    <AnimatePresence>
      {cartOpen ? (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setCartOpen(false)}
            className="absolute inset-0 bg-[#141A15]/55 backdrop-blur-xs"
          />

          <motion.div
            ref={panelRef}
            data-lenis-prevent
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.26, ease: EASE }}
            className="relative z-10 flex h-full w-full max-w-md flex-col overscroll-contain bg-[#FFFDF9] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-black/[0.08] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#19261C]" />
                <h2
                  id="cart-drawer-title"
                  className="font-display text-xl font-extrabold text-[#19231B]"
                >
                  Ваш комплект
                </h2>
                {totals.totalItems > 0 ? (
                  <span className="rounded-full bg-[#ECF1E6] px-2.5 py-0.5 text-xs font-bold text-[#19261C]">
                    {totals.totalItems}
                  </span>
                ) : null}
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Закрыть корзину"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F6F2EA] text-[#19231B] transition-colors hover:bg-[#ECF1E6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Bundle discount progress bar */}
            <div className="border-b border-black/[0.06] bg-[#ECF1E6] px-6 py-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#19261C]">
                <Tag className="h-3.5 w-3.5 shrink-0 text-[#C6411E]" />
                {totals.totalItems >= 2 ? (
                  <span>
                    Скидка {BATCH_META.bundleDiscountPct}% за комплект применена (выгода{" "}
                    {formatRub(totals.discountRub)})
                  </span>
                ) : needsOneMore ? (
                  <span>
                    Добавьте ещё 1 предмет (например, шезлонг или сизаль) для скидки{" "}
                    {BATCH_META.bundleDiscountPct}% на весь заказ
                  </span>
                ) : (
                  <span>
                    Закажите от 2 предметов и получите скидку {BATCH_META.bundleDiscountPct}% на
                    весь комплект
                  </span>
                )}
              </div>
            </div>

            {/* Items list */}
            <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain px-6 py-5">
              {cartItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F6F2EA] text-[#566258]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <p className="mt-4 font-display text-lg font-bold text-[#19231B]">
                    Комплект пока пуст
                  </p>
                  <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-[#566258]">
                    Добавьте башню, настенную полку, капсулу или сменный блок сизаля из каталога.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      scrollTo("#catalog", -76);
                    }}
                    className="mt-6 rounded-full bg-[#19261C] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#243628]"
                  >
                    Открыть каталог
                  </button>
                </div>
              ) : (
                <ul className="space-y-4">
                  {cartItems.map((item) => {
                    const product = getProductById(item.productId);
                    const wood = getWoodById(item.woodFinish);
                    const felt = getFeltById(item.feltColor);
                    const itemUnitPrice = product.price + computeAddonsSum(item.addons);
                    const finishCaption =
                      product.finishMode === "both"
                        ? `${wood.name} · ${felt.name}`
                        : product.finishMode === "felt"
                          ? felt.name
                          : product.categoryLabel;

                    return (
                      <li key={item.key} className="flex gap-4 rounded-[24px] bg-[#F6F2EA] p-4">
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-[#EAE2D6]">
                          <Image
                            src={product.image}
                            alt={product.imageAlt}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>

                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="font-display text-sm font-bold text-[#19231B]">
                                {product.name}
                              </h3>
                              <p className="mt-0.5 text-[11px] text-[#566258]">{finishCaption}</p>
                              {item.addons.length > 0 ? (
                                <p className="mt-1 text-[11px] font-medium text-[#B53817]">
                                  +{" "}
                                  {item.addons
                                    .map((id) => getAddonById(id)?.shortName)
                                    .filter(Boolean)
                                    .join(", ")}
                                </p>
                              ) : null}
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.key)}
                              aria-label={`Удалить ${product.name}`}
                              className="p-1 text-[#566258] transition-colors hover:text-[#C6411E]"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between gap-2">
                            <div className="inline-flex items-center gap-1 rounded-full bg-white px-1.5 py-1">
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(item.key, -1)}
                                aria-label="Уменьшить количество"
                                className="flex h-6 w-6 items-center justify-center rounded-full text-[#19231B] hover:bg-[#F6F2EA]"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="min-w-[20px] text-center text-xs font-bold text-[#19231B]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(item.key, 1)}
                                aria-label="Увеличить количество"
                                className="flex h-6 w-6 items-center justify-center rounded-full text-[#19231B] hover:bg-[#F6F2EA]"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <span className="font-display text-sm font-extrabold text-[#19231B]">
                              {formatRub(itemUnitPrice * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer totals */}
            {cartItems.length > 0 ? (
              <div className="border-t border-black/[0.08] bg-[#FFFDF9] px-6 py-5">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-[#566258]">
                    <span>Позиции ({totals.totalItems} шт.)</span>
                    <span>{formatRub(totals.subtotal)}</span>
                  </div>
                  {totals.discountRub > 0 ? (
                    <div className="flex justify-between font-semibold text-[#19261C]">
                      <span>Скидка {BATCH_META.bundleDiscountPct}% за комплект</span>
                      <span className="text-[#B53817]">-{formatRub(totals.discountRub)}</span>
                    </div>
                  ) : null}
                  <div className="flex items-baseline justify-between border-t border-black/[0.08] pt-3">
                    <span className="font-semibold text-[#19231B]">Итого (без доставки)</span>
                    <NumberDisplay
                      value={totals.finalTotal}
                      kind="rub"
                      className="font-display text-2xl font-extrabold text-[#19231B]"
                    />
                  </div>
                  <p className="text-xs text-[#566258]">
                    Или Долями: 4 платежа по {formatRub(dolyamiPayment)} без переплаты
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleProceedToOrder}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C6411E] px-6 py-4 text-sm font-semibold text-white transition-all hover:bg-[#AA3516]"
                >
                  Перейти к брони комплекта
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ) : null}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
