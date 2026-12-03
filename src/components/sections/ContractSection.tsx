"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Loader2, RotateCcw, ShoppingBag } from "lucide-react";
import {
  BATCH_META,
  CATALOG_ADDONS,
  computeAddonsSum,
  computeBundleTotals,
  computeConfigPrice,
  computeDeliveryCost,
  describeDeliveryLine,
  getAddonById,
  getFeltById,
  getProductById,
  getUnitById,
  getWoodById,
  isFreeDeliveryCart,
  quoteName,
  type DeliveryMode,
} from "@/data/catalog";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import type { LeadRecord } from "@/lib/lead-schema";
import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/cn";
import { formatRub } from "@/lib/format";

const DELIVERY_OPTIONS: { id: DeliveryMode; label: string }[] = [
  { id: "moscow", label: "Курьер Москва и МО" },
  { id: "sdek", label: "СДЭК по России" },
  { id: "showroom", label: "Самовывоз Хлебозавод" },
];

export function ContractSection() {
  const unitId = useKotostroyStore((s) => s.unitId);
  const woodFinish = useKotostroyStore((s) => s.woodFinish);
  const feltColor = useKotostroyStore((s) => s.feltColor);
  const addons = useKotostroyStore((s) => s.addons);
  const catNameDraft = useKotostroyStore((s) => s.catNameDraft);
  const cartItems = useKotostroyStore((s) => s.cartItems);
  const setCartOpen = useKotostroyStore((s) => s.setCartOpen);
  const clearCart = useKotostroyStore((s) => s.clearCart);
  const setCatNameDraft = useKotostroyStore((s) => s.setCatNameDraft);

  const [ownerName, setOwnerName] = useState("");
  const [contact, setContact] = useState("");
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>("moscow");
  const [comment, setComment] = useState("");
  const [website, setWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedState, setConfirmedState] = useState<{
    lead: LeadRecord;
    selectionKey: string;
  } | null>(null);

  const useCartBundle = cartItems.length > 0;
  const bundleTotals = computeBundleTotals(cartItems);

  const unit = getUnitById(unitId);
  const wood = getWoodById(woodFinish);
  const felt = getFeltById(feltColor);
  const singleSubtotal = computeConfigPrice(unitId, addons);
  const selectedAddons = CATALOG_ADDONS.filter((a) => addons.includes(a.id));

  const itemsSubtotal = useCartBundle ? bundleTotals.finalTotal : singleSubtotal;
  const freeDelivery = useCartBundle && isFreeDeliveryCart(cartItems);
  const deliveryCostRub = computeDeliveryCost(deliveryMode, itemsSubtotal, freeDelivery);
  const displayTotal = itemsSubtotal + deliveryCostRub;
  const deliverySummaryLine = describeDeliveryLine(deliveryMode, itemsSubtotal, freeDelivery);
  const dolyami = Math.round(displayTotal / 4);

  const currentSelectionKey = useCartBundle
    ? `cart:${cartItems.map((c) => `${c.key}:${c.quantity}`).join(",")}|${deliveryMode}`
    : `unit:${unitId}|${woodFinish}|${feltColor}|${[...addons].sort().join(",")}|${deliveryMode}`;

  const activeConfirmation =
    confirmedState && confirmedState.selectionKey === currentSelectionKey
      ? confirmedState.lead
      : null;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedOwner = ownerName.trim();
    const trimmedCat = catNameDraft.trim();
    const trimmedContact = contact.trim();

    if (trimmedOwner.length < 2) {
      setErrorMsg("Укажите, пожалуйста, как к вам обращаться.");
      return;
    }
    if (trimmedCat.length < 1) {
      setErrorMsg("Напишите кличку кота, чтобы мы знали, для кого готовим заказ.");
      return;
    }
    if (trimmedContact.length < 4) {
      setErrorMsg("Укажите номер телефона или Telegram в формате @username.");
      return;
    }

    setSubmitting(true);
    try {
      const params = new URLSearchParams(window.location.search);
      const payloadItems = useCartBundle
        ? cartItems.map((item) => ({
            productId: item.productId,
            woodFinish: item.woodFinish,
            feltColor: item.feltColor,
            addons: item.addons,
            quantity: item.quantity,
          }))
        : [];

      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestType: "order",
          ownerName: trimmedOwner,
          catName: trimmedCat,
          contact: trimmedContact,
          deliveryMode,
          comment: comment.trim(),
          unitId,
          woodFinish,
          feltColor,
          addons: useCartBundle ? [] : addons,
          items: payloadItems,
          utmSource: (params.get("utm_source") ?? "direct").slice(0, 64),
          utmMedium: (params.get("utm_medium") ?? "none").slice(0, 64),
          utmCampaign: (params.get("utm_campaign") ?? "party04").slice(0, 64),
          website,
        }),
      });

      const data = (await res.json()) as { lead?: LeadRecord; error?: string };
      if (!res.ok || !data.lead) {
        setErrorMsg(data.error ?? "Не удалось отправить заявку. Проверьте контакт и попробуйте снова.");
        return;
      }

      setConfirmedState({ lead: data.lead, selectionKey: currentSelectionKey });
    } catch {
      setErrorMsg("Ошибка соединения. Попробуйте отправить заявку ещё раз.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setConfirmedState(null);
    if (useCartBundle) clearCart();
    setOwnerName("");
    setCatNameDraft("");
    setContact("");
    setComment("");
    setErrorMsg(null);
  };

  return (
    <section id="order" className="scroll-mt-20 bg-[#FAF8F4] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid overflow-hidden rounded-3xl border border-[#181715]/[0.08] bg-white lg:grid-cols-12">
          {/* Left: Unified Architectural Receipt (Syncs Automatically With Cart or Studio) */}
          <div className="flex flex-col justify-between bg-[#181715] p-7 text-[#FAF8F4] sm:p-9 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/60">
                  Партия {BATCH_META.batchNumber} · отгрузка {BATCH_META.shipDay}
                </span>
                {useCartBundle ? (
                  <button
                    type="button"
                    onClick={() => setCartOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-[11px] font-semibold text-white/85 hover:border-white/40 hover:text-white"
                  >
                    <ShoppingBag className="h-3 w-3" />
                    Изменить ({bundleTotals.totalItems})
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => scrollToSection("#collection")}
                    className="text-[11px] font-semibold text-white/75 underline-offset-4 hover:text-white hover:underline"
                  >
                    Изменить модель
                  </button>
                )}
              </div>

              <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight sm:text-3xl">
                {useCartBundle ? "Ваш комплект к брони" : "Выбранная башня"}
              </h2>

              {useCartBundle ? (
                <div className="mt-6 space-y-3">
                  {cartItems.map((item) => {
                    const product = getProductById(item.productId);
                    const w = getWoodById(item.woodFinish);
                    const f = getFeltById(item.feltColor);
                    const unitWithAddons = product.price + computeAddonsSum(item.addons);
                    const finishCaption =
                      product.finishMode === "both"
                        ? `${w.name} · ${f.name}`
                        : product.finishMode === "felt"
                          ? f.name
                          : product.categoryLabel;

                    return (
                      <div
                        key={item.key}
                        className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#242220] p-3.5"
                      >
                        <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-xl bg-[#181715]">
                          <Image
                            src={product.image}
                            alt={product.imageAlt}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-display text-sm font-bold text-white">
                            {product.name} {item.quantity > 1 ? `× ${item.quantity}` : ""}
                          </p>
                          <p className="mt-0.5 truncate text-[11px] text-white/65">
                            {finishCaption}
                          </p>
                          {item.addons.length > 0 ? (
                            <p className="mt-0.5 truncate text-[11px] text-[#E07658]">
                              +{" "}
                              {item.addons
                                .map((id) => getAddonById(id)?.shortName)
                                .filter(Boolean)
                                .join(", ")}
                            </p>
                          ) : null}
                        </div>
                        <span className="shrink-0 text-xs font-bold text-white">
                          {formatRub(unitWithAddons * item.quantity)}
                        </span>
                      </div>
                    );
                  })}

                  {bundleTotals.discountRub > 0 ? (
                    <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#242220] px-4 py-2.5 text-xs">
                      <span className="text-white/80">
                        Скидка {BATCH_META.bundleDiscountPct}% за комплект
                      </span>
                      <span className="font-bold text-[#E07658]">
                        -{formatRub(bundleTotals.discountRub)}
                      </span>
                    </div>
                  ) : null}
                </div>
              ) : (
                <>
                  <div className="mt-6 flex items-center gap-4 rounded-2xl border border-white/10 bg-[#242220] p-4">
                    <div className="relative h-18 w-22 shrink-0 overflow-hidden rounded-xl bg-[#181715]">
                      <Image
                        src={unit.image}
                        alt={unit.imageAlt}
                        fill
                        sizes="88px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-display text-base font-bold text-white">{unit.name}</p>
                      <p className="mt-0.5 text-xs text-white/65">
                        Высота {unit.heightCm} см · вес {unit.weightKg} · тест {unit.loadKg} кг
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-2.5 text-sm">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-white/60">Дерево</span>
                      <span className="inline-flex items-center gap-2 font-medium text-white">
                        <span
                          className="h-3 w-3 rounded-full border border-white/40"
                          style={{ backgroundColor: wood.swatchHex }}
                        />
                        {wood.name}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-white/60">Войлок</span>
                      <span className="inline-flex items-center gap-2 font-medium text-white">
                        <span
                          className="h-3 w-3 rounded-full border border-white/40"
                          style={{ backgroundColor: felt.swatchHex }}
                        />
                        {felt.name}
                      </span>
                    </div>
                    {selectedAddons.length > 0 ? (
                      <div className="border-t border-white/10 pt-2.5">
                        {selectedAddons.map((addon) => (
                          <div key={addon.id} className="flex items-center justify-between text-xs py-0.5">
                            <span className="text-white/80">{addon.shortName}</span>
                            <span className="font-semibold text-white">
                              +{formatRub(addon.price)}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </>
              )}
            </div>

            <div className="mt-8 border-t border-white/12 pt-5">
              <div className="mb-2.5 flex items-center justify-between gap-3 text-xs text-white/70">
                <span>{deliverySummaryLine}</span>
                <span className="font-semibold text-white">
                  {deliveryCostRub === 0 ? "0 ₽" : `+${formatRub(deliveryCostRub)}`}
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm text-white/70">Итого с доставкой</span>
                <NumberDisplay
                  value={displayTotal}
                  kind="rub"
                  className="font-display text-3xl font-extrabold text-white"
                />
              </div>
              <p className="mt-1.5 text-xs text-white/70">
                Долями: 4 платежа по {formatRub(dolyami)} · 300 ₽ в приют
              </p>
            </div>
          </div>

          {/* Right: Clean No-Prepayment Reservation Form */}
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-7">
            {activeConfirmation ? (
              <div className="rounded-2xl bg-[#FAF8F4] p-7 sm:p-8">
                <CheckCircle2 className="h-8 w-8 text-[#B84426]" />
                <h3 className="mt-4 font-display text-2xl font-extrabold text-[#181715]">
                  Заказ для питомца {quoteName(activeConfirmation.catName)} забронирован
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5E5B55]">
                  {activeConfirmation.ownerName}, мы зафиксировали{" "}
                  {activeConfirmation.items.length > 0
                    ? `ваш комплект (${activeConfirmation.items.reduce((s, i) => s + i.quantity, 0)} шт.)`
                    : `${quoteName(getUnitById(activeConfirmation.unitId).name)} (${getWoodById(activeConfirmation.woodFinish).name.toLowerCase()}, ${getFeltById(activeConfirmation.feltColor).name.toLowerCase()})`}
                  . Напишем на{" "}
                  <span className="font-semibold text-[#181715]">
                    {activeConfirmation.contact}
                  </span>{" "}
                  в течение 15 минут, чтобы согласовать доставку.
                </p>

                <div className="mt-5 grid gap-3 rounded-xl border border-[#181715]/10 bg-white p-4 sm:grid-cols-2">
                  <div>
                    <span className="block text-[11px] text-[#5E5B55]">Номер брони</span>
                    <span className="mt-0.5 block font-display text-lg font-bold text-[#181715]">
                      {activeConfirmation.contractNumber}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] text-[#5E5B55]">Итого с доставкой</span>
                    <span className="mt-0.5 block font-display text-lg font-bold text-[#181715]">
                      {formatRub(activeConfirmation.totalPrice)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#181715] px-5 py-3 text-xs font-semibold text-white hover:bg-[#2F2D2A]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Оформить ещё одну бронь
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-[#181715] sm:text-3xl">
                    Забронируйте без предоплаты
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5E5B55]">
                    Оставьте контакты: менеджер свяжется в течение 15 минут, сверит оттенок шпона
                    под ваш интерьер и пришлёт ссылку на оплату или Долями.
                  </p>
                </div>

                <div className="hidden" aria-hidden="true">
                  <label htmlFor="order-website">Ваш сайт</label>
                  <input
                    id="order-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#181715]">
                    Способ получения
                  </span>
                  <div
                    role="group"
                    aria-label="Способ получения заказа"
                    className="mt-2 flex flex-wrap gap-2"
                  >
                    {DELIVERY_OPTIONS.map((opt) => {
                      const active = opt.id === deliveryMode;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setDeliveryMode(opt.id)}
                          className={cn(
                            "rounded-full border px-4 py-2 text-xs font-semibold transition-colors duration-150",
                            active
                              ? "border-[#181715] bg-[#181715] text-white"
                              : "border-[#181715]/12 bg-[#FAF8F4] text-[#5E5B55] hover:border-[#181715]/35 hover:text-[#181715]"
                          )}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="owner-name" className="block text-xs font-semibold text-[#181715]">
                      Ваше имя
                    </label>
                    <input
                      id="owner-name"
                      name="ownerName"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Например, Алина"
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#181715]/15 bg-[#FAF8F4] px-4 py-3 text-sm text-[#181715] placeholder:text-[#5E5B55] focus:border-[#B84426] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84426]/30"
                    />
                  </div>

                  <div>
                    <label htmlFor="cat-name" className="block text-xs font-semibold text-[#181715]">
                      Кличка главного жильца
                    </label>
                    <input
                      id="cat-name"
                      name="catName"
                      type="text"
                      required
                      placeholder="Например, Аркадий"
                      value={catNameDraft}
                      onChange={(e) => setCatNameDraft(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#181715]/15 bg-[#FAF8F4] px-4 py-3 text-sm text-[#181715] placeholder:text-[#5E5B55] focus:border-[#B84426] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84426]/30"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-field"
                      className="block text-xs font-semibold text-[#181715]"
                    >
                      Телефон или Telegram
                    </label>
                    <input
                      id="contact-field"
                      name="contact"
                      type="text"
                      required
                      autoComplete="tel"
                      placeholder="+7 (999) 123-45-67 или @username"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#181715]/15 bg-[#FAF8F4] px-4 py-3 text-sm text-[#181715] placeholder:text-[#5E5B55] focus:border-[#B84426] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84426]/30"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="comment-field"
                      className="block text-xs font-semibold text-[#181715]"
                    >
                      Город или пожелание (необязательно)
                    </label>
                    <input
                      id="comment-field"
                      name="comment"
                      type="text"
                      placeholder="Например, Казань, этаж 7"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#181715]/15 bg-[#FAF8F4] px-4 py-3 text-sm text-[#181715] placeholder:text-[#5E5B55] focus:border-[#B84426] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84426]/30"
                    />
                  </div>
                </div>

                {errorMsg ? (
                  <div
                    role="alert"
                    className="rounded-xl bg-[#FCECE7] px-4 py-2.5 text-sm font-medium text-[#9B2D12]"
                  >
                    {errorMsg}
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#B84426] px-7 py-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#9B361C] disabled:opacity-65"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Оформляем бронь...
                    </>
                  ) : (
                    <>
                      {useCartBundle
                        ? `Забронировать комплект (${formatRub(displayTotal)})`
                        : `Забронировать ${quoteName(unit.name)} (${formatRub(displayTotal)})`}
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-[#5E5B55]">
                  Бронь держится 24 часа без оплаты · 14 дней тест-драйва · Гарантия 24 месяца
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
