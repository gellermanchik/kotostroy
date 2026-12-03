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
import { scheduleScrollToSection, useBodyScrollLock } from "@/lib/scroll";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { formatRub } from "@/lib/format";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const FOCUSABLE =
  'a[href]:not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"]), input:not([disabled]):not([tabindex="-1"]), select:not([disabled]):not([tabindex="-1"]), textarea:not([disabled]):not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])';

export function CartDrawer() {
  const cartOpen = useKotostroyStore((s) => s.cartOpen);
  const cartItems = useKotostroyStore((s) => s.cartItems);
  const setCartOpen = useKotostroyStore((s) => s.setCartOpen);
  const updateCartQuantity = useKotostroyStore((s) => s.updateCartQuantity);
  const removeFromCart = useKotostroyStore((s) => s.removeFromCart);

  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const skipRestoreFocusRef = useRef(false);

  useBodyScrollLock(cartOpen);

  useEffect(() => {
    if (!cartOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const raf = window.requestAnimationFrame(() =>
      closeBtnRef.current?.focus({ preventScroll: true })
    );

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCartOpen(false);
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const nodes = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
          (el) => el.offsetParent !== null
        );
        if (nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (!panelRef.current.contains(document.activeElement)) {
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
      if (!skipRestoreFocusRef.current) {
        previouslyFocused?.focus({ preventScroll: true });
      }
      skipRestoreFocusRef.current = false;
    };
  }, [cartOpen, setCartOpen]);

  const totals = computeBundleTotals(cartItems);
  const dolyamiPayment = Math.round(totals.finalTotal / 4);

  const handleJump = (selector: string) => {
    skipRestoreFocusRef.current = true;
    setCartOpen(false);
    scheduleScrollToSection(selector);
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
            transition={{ duration: 0.18 }}
            onClick={() => setCartOpen(false)}
            className="absolute inset-0 bg-[#181715]/55 backdrop-blur-xs"
          />

          <motion.div
            ref={panelRef}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.24, ease: EASE }}
            className="relative z-10 flex h-full w-full max-w-md flex-col overscroll-contain bg-[#FAF8F4] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#181715]/10 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-[#181715]" />
                <h2
                  id="cart-drawer-title"
                  className="font-display text-lg font-extrabold text-[#181715]"
                >
                  Ваш комплект
                </h2>
                {totals.totalItems > 0 ? (
                  <span className="rounded-full bg-[#181715] px-2 py-0.5 text-[11px] font-bold text-white">
                    {totals.totalItems}
                  </span>
                ) : null}
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Закрыть корзину"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#181715]/12 bg-white text-[#181715] hover:border-[#181715]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Bundle discount indicator */}
            <div className="border-b border-[#181715]/[0.08] bg-[#F2EEE7] px-6 py-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#181715]">
                <Tag className="h-3.5 w-3.5 shrink-0 text-[#B84426]" />
                {totals.totalItems >= 2 ? (
                  <span>
                    Скидка {BATCH_META.bundleDiscountPct}% за комплект применена (выгода{" "}
                    {formatRub(totals.discountRub)})
                  </span>
                ) : (
                  <span>
                    Добавьте от 2 предметов и получите скидку {BATCH_META.bundleDiscountPct}% на
                    весь комплект
                  </span>
                )}
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-5">
              {cartItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F2EEE7] text-[#5E5B55]">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <p className="mt-4 font-display text-base font-bold text-[#181715]">
                    Комплект пока пуст
                  </p>
                  <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#5E5B55]">
                    Выберите башню, настенный мост, капсулу или сменный блок сизаля в коллекции.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleJump("#collection")}
                    className="mt-5 rounded-full bg-[#181715] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#2F2D2A]"
                  >
                    Открыть коллекцию
                  </button>
                </div>
              ) : (
                <ul className="space-y-3.5">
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
                      <li
                        key={item.key}
                        className="flex gap-3.5 rounded-2xl border border-[#181715]/[0.08] bg-white p-3.5"
                      >
                        <div className="relative h-18 w-18 shrink-0 overflow-hidden rounded-xl bg-[#F2EEE7]">
                          <Image
                            src={product.image}
                            alt={product.imageAlt}
                            fill
                            sizes="72px"
                            className="object-cover"
                          />
                        </div>

                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="font-display text-sm font-bold text-[#181715]">
                                {product.name}
                              </h3>
                              <p className="mt-0.5 text-[11px] text-[#5E5B55]">{finishCaption}</p>
                              {item.addons.length > 0 ? (
                                <p className="mt-1 text-[11px] font-medium text-[#B84426]">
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
                              className="p-1 text-[#5E5B55] transition-colors hover:text-[#B84426]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between gap-2">
                            <div className="inline-flex items-center gap-1 rounded-full bg-[#F2EEE7] px-1.5 py-0.5">
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(item.key, -1)}
                                aria-label="Уменьшить количество"
                                className="flex h-6 w-6 items-center justify-center rounded-full text-[#181715] hover:bg-white"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-[20px] text-center text-xs font-bold text-[#181715]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(item.key, 1)}
                                aria-label="Увеличить количество"
                                className="flex h-6 w-6 items-center justify-center rounded-full text-[#181715] hover:bg-white"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <span className="font-display text-sm font-extrabold text-[#181715]">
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
              <div className="border-t border-[#181715]/10 bg-white px-6 py-5">
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-[#5E5B55]">
                    <span>Позиции ({totals.totalItems} шт.)</span>
                    <span>{formatRub(totals.subtotal)}</span>
                  </div>
                  {totals.discountRub > 0 ? (
                    <div className="flex justify-between font-semibold text-[#181715]">
                      <span>Скидка {BATCH_META.bundleDiscountPct}% за комплект</span>
                      <span className="text-[#B84426]">-{formatRub(totals.discountRub)}</span>
                    </div>
                  ) : null}
                  <div className="flex items-baseline justify-between border-t border-[#181715]/10 pt-3">
                    <span className="text-sm font-semibold text-[#181715]">
                      Итого (без доставки)
                    </span>
                    <NumberDisplay
                      value={totals.finalTotal}
                      kind="rub"
                      className="font-display text-2xl font-extrabold text-[#181715]"
                    />
                  </div>
                  <p className="text-[#5E5B55]">
                    Или Долями: 4 платежа по {formatRub(dolyamiPayment)} без переплаты
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleJump("#order")}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#B84426] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#9B361C]"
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
