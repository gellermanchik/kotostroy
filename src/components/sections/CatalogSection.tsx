"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Compass, Eye, Plus, ShoppingBag, Tag } from "lucide-react";
import {
  ALL_PRODUCTS,
  BATCH_META,
  PRODUCT_CATEGORIES,
  type ProductCategoryId,
} from "@/data/catalog";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { cn } from "@/lib/cn";
import { formatRub } from "@/lib/format";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function CatalogSection() {
  const [category, setCategory] = useState<ProductCategoryId>("all");
  const openModal = useKotostroyStore((s) => s.openModal);
  const addToCart = useKotostroyStore((s) => s.addToCart);

  const visibleProducts =
    category === "all"
      ? ALL_PRODUCTS
      : ALL_PRODUCTS.filter((item) => item.category === category);

  return (
    <section id="catalog" className="scroll-mt-24 bg-[#FFFDF9] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(2rem,4.3vw,3.3rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#19231B]">
              Каталог мебели и модулей на любой метраж
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#566258] md:text-lg">
              От компактного шезлонга на подоконник до трёхуровневого пентхауса, настенных
              маршрутов и годовой подписки на свежий сизаль. Нажмите на любую карточку, чтобы
              открыть подробные размеры и комплектацию.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openModal({ type: "quiz" })}
            className="inline-flex shrink-0 items-center gap-2.5 self-start rounded-full bg-[#19261C] px-5 py-3.5 text-sm font-semibold text-white transition-all hover:scale-[1.02] hover:bg-[#243628] lg:self-auto"
          >
            <Compass className="h-4 w-4 text-[#F2B749]" />
            Подобрать по тесту за 30 сек
          </button>
        </div>

        {/* Category filter bar + bundle promo pill */}
        <div className="mt-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div
            role="group"
            aria-label="Категории каталога"
            className="flex flex-wrap gap-2"
          >
            {PRODUCT_CATEGORIES.map((cat) => {
              const active = cat.id === category;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(cat.id)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm",
                    active
                      ? "bg-[#19261C] text-white"
                      : "bg-[#F6F2EA] text-[#566258] hover:bg-[#ECF1E6] hover:text-[#19231B]"
                  )}
                >
                  <span>{cat.label}</span>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[11px]",
                      active ? "bg-white/15 text-[#F2B749]" : "bg-white text-[#566258]"
                    )}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full bg-[#FFF2D6] px-4 py-2 text-xs font-semibold text-[#7A4B00] lg:self-auto">
            <Tag className="h-3.5 w-3.5 shrink-0" />
            <span>Скидка {BATCH_META.bundleDiscountPct}% при заказе от 2 предметов</span>
          </div>
        </div>

        {/* Product grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product) => {
            const dolyami = Math.round(product.price / 4);
            return (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.36, ease: EASE }}
                className="group flex flex-col overflow-hidden rounded-[28px] bg-[#F6F2EA] transition-shadow hover:shadow-xl hover:shadow-black/[0.06]"
              >
                <button
                  type="button"
                  onClick={() => openModal({ type: "product", productId: product.id })}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE2D6] text-left"
                >
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />

                  <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-white/92 px-3 py-1 text-[11px] font-semibold text-[#19231B] backdrop-blur-sm">
                      {product.categoryLabel}
                    </span>
                    {product.badge ? (
                      <span className="rounded-full bg-[#19261C] px-3 py-1 text-[11px] font-semibold text-[#F2B749]">
                        {product.badge}
                      </span>
                    ) : null}
                  </div>

                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1.5 text-[11px] font-semibold text-[#19231B] opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                    <Eye className="h-3.5 w-3.5" />
                    Подробнее
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl font-bold leading-snug text-[#19231B]">
                        {product.name}
                      </h3>
                      <div className="shrink-0 text-right">
                        <span className="block font-display text-lg font-extrabold text-[#19231B]">
                          {formatRub(product.price)}
                          {product.unitSuffix ?? ""}
                        </span>
                        {product.oldPrice ? (
                          <span className="block text-xs text-[#667068] line-through">
                            {formatRub(product.oldPrice)}
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <p className="mt-1 text-xs font-medium text-[#B53817]">
                      {product.sizeSummary} · {product.loadSummary}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#566258]">
                      {product.shortNote}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-black/[0.07] pt-4">
                    <p className="text-[11px] text-[#566258]">
                      Долями 4 × {formatRub(dolyami)} · {product.deliverySummary}
                    </p>
                    <div className="mt-3 flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => openModal({ type: "product", productId: product.id })}
                        className="flex-1 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-[#19231B] transition-colors hover:bg-[#ECF1E6]"
                      >
                        Характеристики
                      </button>
                      <button
                        type="button"
                        onClick={() => addToCart(product.id, { openDrawer: true })}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#C6411E] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#AA3516]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        В комплект
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom quick-cart reminder */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[28px] bg-[#ECF1E6] p-6 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#19261C] text-[#F2B749]">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-base font-bold text-[#19231B]">
                Хотите собрать комплект под свою квартиру?
              </p>
              <p className="text-xs leading-relaxed text-[#566258] sm:text-sm">
                Соедините башню с настенным мостом, шезлонгом или запасным сизалем: скидка 7%
                применится автоматически.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => openModal({ type: "showroom", initialMode: "callback" })}
            className="shrink-0 rounded-full bg-[#19261C] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#243628]"
          >
            Подобрать цвет по фото комнаты
          </button>
        </div>
      </div>
    </section>
  );
}
