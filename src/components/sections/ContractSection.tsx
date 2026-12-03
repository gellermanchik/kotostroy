"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Loader2, RotateCcw } from "lucide-react";
import { motion } from "motion/react";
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
  getProductImage,
  getUnitById,
  getWoodById,
  isFreeDeliveryCart,
  quoteName,
  type DeliveryMode,
} from "@/data/catalog";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { Reveal } from "@/components/ui/Reveal";
import type { LeadRecord } from "@/lib/lead-schema";
import { submitClientLead } from "@/lib/client-leads";
import { withBasePath } from "@/lib/asset-path";
import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/cn";
import { formatRub } from "@/lib/format";

const ORDER_STEPS = [
  {
    num: "01",
    title: "Бронь без предоплаты",
    note: "Оставляете контакт ниже. Фиксируем место в партии #04 на 24 часа без списания денег.",
    timing: "2 минуты",
  },
  {
    num: "02",
    title: "Сверка оттенка в Telegram",
    note: "Менеджер пришлёт живое фото шпона и войлока при дневном свете и согласует доставку.",
    timing: "15 минут",
  },
  {
    num: "03",
    title: "Доставка в плоском коробе",
    note: "Курьером по Москве за 1-2 дня или СДЭК по всей России. Внутри ключ и весь крепёж.",
    timing: "1-6 дней",
  },
  {
    num: "04",
    title: "Сборка и 14 дней дома",
    note: "Сборка занимает 7 минут. Если кот выберет коробку, заберём башню и вернём 100%.",
    timing: "14 дней теста",
  },
];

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
  const [invalidField, setInvalidField] = useState<string | null>(null);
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

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    setInvalidField(null);

    const trimmedOwner = ownerName.trim();
    const trimmedCat = catNameDraft.trim();
    const trimmedContact = contact.trim();

    if (trimmedOwner.length < 2) {
      setInvalidField("ownerName");
      setErrorMsg("Укажите, пожалуйста, как к вам обращаться.");
      return;
    }
    if (trimmedCat.length < 1) {
      setInvalidField("catName");
      setErrorMsg("Напишите кличку кота, чтобы мы знали, для кого готовим заказ.");
      return;
    }
    if (trimmedContact.length < 4) {
      setInvalidField("contact");
      setErrorMsg("Укажите номер телефона или Telegram в формате @username.");
      return;
    }

    setSubmitting(true);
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

    const result = submitClientLead({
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
    });

    setSubmitting(false);

    if (!result.ok) {
      setInvalidField(result.field);
      setErrorMsg(result.error);
      return;
    }

    setConfirmedState({ lead: result.lead, selectionKey: currentSelectionKey });
  };

  const resetForm = () => {
    setConfirmedState(null);
    if (useCartBundle) clearCart();
    setOwnerName("");
    setCatNameDraft("");
    setContact("");
    setComment("");
    setErrorMsg(null);
    setInvalidField(null);
  };

  return (
    <section
      id="order"
      className="scroll-mt-16 border-t border-[#141311]/10 bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* AIDA Block 6: Clean 4-Step Order Process Timeline */}
        <Reveal>
          <div className="mb-14">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold text-[#B84426]">Как проходит заказ</p>
                <h2 className="mt-1.5 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#141311]">
                  Четыре шага от брони до новоселья
                </h2>
              </div>
              <p className="text-xs text-[#5C5852]">
                Без звонков спамом и навязанных допов · всё подтверждаем в Telegram
              </p>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {ORDER_STEPS.map((step, idx) => (
                <Reveal
                  key={step.num}
                  delay={idx * 0.06}
                  className="flex flex-col justify-between border-t border-[#141311]/16 pt-5"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-xs font-bold text-[#B84426]">
                        {step.num}
                      </span>
                      <span className="text-[11px] font-medium text-[#5C5852]">{step.timing}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-base font-bold text-[#141311]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#5C5852] sm:text-[13px]">
                      {step.note}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="grid overflow-hidden rounded-2xl border border-[#141311]/12 bg-[#FAF8F4] lg:grid-cols-12">
            {/* Left: Obsidian Architectural Receipt */}
            <div className="flex flex-col justify-between bg-[#141311] p-7 text-[#F6F3EC] sm:p-10 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-4 text-xs">
                  <span className="text-white/60">
                    Партия {BATCH_META.batchNumber} · отгрузка {BATCH_META.shipDay}
                  </span>
                  {useCartBundle ? (
                    <button
                      type="button"
                      onClick={() => setCartOpen(true)}
                      className="border-b border-white/40 pb-0.5 font-semibold text-white hover:border-[#E07658] hover:text-[#E07658]"
                    >
                      Изменить ({bundleTotals.totalItems})
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => scrollToSection("#collection")}
                      className="border-b border-white/40 pb-0.5 font-semibold text-white hover:border-[#E07658] hover:text-[#E07658]"
                    >
                      Изменить модель
                    </button>
                  )}
                </div>

                <h3 className="mt-6 font-display text-2xl font-extrabold leading-tight sm:text-3xl">
                  {useCartBundle ? "Ваш комплект к брони" : "Выбранная модель"}
                </h3>

                {useCartBundle ? (
                  <div className="mt-6 divide-y divide-white/12">
                    {cartItems.map((item) => {
                      const product = getProductById(item.productId);
                      const w = getWoodById(item.woodFinish);
                      const f = getFeltById(item.feltColor);
                      const unitWithAddons = product.price + computeAddonsSum(item.addons);
                      const finishCaption =
                        product.finishMode === "both"
                          ? `${w.name} · ${f.name}`
                          : product.categoryLabel;

                      return (
                        <div key={item.key} className="flex items-center gap-4 py-4 first:pt-0">
                          <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-xl bg-[#1E1C19]">
                            <Image
                              src={withBasePath(getProductImage(item.productId, item.woodFinish))}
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
                            <p className="mt-0.5 truncate text-xs text-white/60">{finishCaption}</p>
                            {item.addons.length > 0 ? (
                              <p className="mt-0.5 truncate text-xs text-[#E07658]">
                                +{" "}
                                {item.addons
                                  .map((id) => getAddonById(id)?.shortName)
                                  .filter(Boolean)
                                  .join(", ")}
                              </p>
                            ) : null}
                          </div>
                          <span className="shrink-0 text-xs font-bold tabular-nums text-white">
                            {formatRub(unitWithAddons * item.quantity)}
                          </span>
                        </div>
                      );
                    })}

                    {bundleTotals.discountRub > 0 ? (
                      <div className="flex items-center justify-between pt-4 text-xs">
                        <span className="text-white/75">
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
                    <div className="mt-6 flex items-center gap-4 border-b border-white/12 pb-5">
                      <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-[#1E1C19]">
                        <Image
                          src={withBasePath(getProductImage(unit.id, woodFinish))}
                          alt={unit.imageAlt}
                          fill
                          sizes="80px"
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
                            className="h-3.5 w-4 rounded-sm border border-white/30"
                            style={{ backgroundColor: wood.swatchHex }}
                          />
                          {wood.name}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-white/60">Войлок</span>
                        <span className="inline-flex items-center gap-2 font-medium text-white">
                          <span
                            className="h-3.5 w-4 rounded-sm border border-white/30"
                            style={{ backgroundColor: felt.swatchHex }}
                          />
                          {felt.name}
                        </span>
                      </div>
                      {selectedAddons.length > 0 ? (
                        <div className="border-t border-white/12 pt-2.5">
                          {selectedAddons.map((addon) => (
                            <div
                              key={addon.id}
                              className="flex items-center justify-between py-0.5 text-xs"
                            >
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

              <div className="mt-10 border-t border-white/15 pt-5">
                <div className="mb-3 flex items-center justify-between gap-3 text-xs text-white/70">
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
                <p className="mt-1.5 text-xs text-white/60">
                  Долями: 4 платежа по {formatRub(dolyami)} · 300 ₽ в приют
                </p>
              </div>
            </div>

            {/* Right: Clean No-Prepayment Reservation Form */}
            <div className="flex flex-col justify-center p-7 sm:p-11 lg:col-span-7">
              {activeConfirmation ? (
                <div>
                  <CheckCircle2 className="h-8 w-8 text-[#B84426]" />
                  <h3 className="mt-4 font-display text-2xl font-extrabold text-[#141311] sm:text-3xl">
                    Заказ для питомца {quoteName(activeConfirmation.catName)} забронирован
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C5852]">
                    {activeConfirmation.ownerName}, мы зафиксировали{" "}
                    {activeConfirmation.items.length > 0
                      ? `ваш комплект (${activeConfirmation.items.reduce((s, i) => s + i.quantity, 0)} шт.)`
                      : `${quoteName(getUnitById(activeConfirmation.unitId).name)} (${getWoodById(activeConfirmation.woodFinish).name.toLowerCase()}, ${getFeltById(activeConfirmation.feltColor).name.toLowerCase()})`}
                    . Напишем на{" "}
                    <span className="font-semibold text-[#141311]">
                      {activeConfirmation.contact}
                    </span>{" "}
                    в течение 15 минут, чтобы согласовать доставку.
                  </p>

                  <div className="mt-6 grid gap-4 border-y border-[#141311]/12 py-5 sm:grid-cols-2">
                    <div>
                      <span className="block text-xs text-[#5C5852]">Номер брони</span>
                      <span className="mt-1 block font-display text-xl font-bold text-[#141311]">
                        {activeConfirmation.contractNumber}
                      </span>
                    </div>
                    <div>
                      <span className="block text-xs text-[#5C5852]">Итого с доставкой</span>
                      <span className="mt-1 block font-display text-xl font-bold text-[#141311]">
                        {formatRub(activeConfirmation.totalPrice)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#141311] px-6 py-3.5 text-xs font-semibold text-white hover:bg-[#2A2825]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Оформить ещё одну бронь
                    </button>

                    <Link
                      href="/crm"
                      className="inline-flex items-center gap-1.5 border-b border-[#B84426] pb-0.5 text-xs font-semibold text-[#B84426] transition-colors hover:text-[#141311]"
                    >
                      Посмотреть заявку в мини-CRM
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h3 className="font-display text-2xl font-extrabold text-[#141311] sm:text-3xl">
                      Забронируйте без предоплаты
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C5852]">
                      Бронь удерживает место в партии {BATCH_META.batchNumber} на 24 часа без
                      списания денег. Менеджер сверит оттенок шпона под ваш паркет и пришлёт ссылку
                      на оплату или Долями.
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

                  {/* Clean Underlined Architectural Delivery Selector */}
                  <div>
                    <span className="block text-xs font-semibold text-[#141311]">
                      Способ получения
                    </span>
                    <div
                      role="group"
                      aria-label="Способ получения заказа"
                      className="mt-2.5 flex gap-x-7 overflow-x-auto whitespace-nowrap border-b border-[#141311]/12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                              "relative shrink-0 pb-3 text-xs font-semibold transition-colors duration-150 sm:text-sm",
                              active ? "text-[#141311]" : "text-[#5C5852] hover:text-[#141311]"
                            )}
                          >
                            {opt.label}
                            {active ? (
                              <motion.span
                                layoutId="delivery-mode-underline"
                                transition={{ type: "spring", stiffness: 420, damping: 36 }}
                                className="absolute inset-x-0 bottom-0 h-[2px] bg-[#141311]"
                              />
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="owner-name"
                        className="block text-xs font-semibold text-[#141311]"
                      >
                        Ваше имя
                      </label>
                      <input
                        id="owner-name"
                        name="ownerName"
                        type="text"
                        required
                        maxLength={80}
                        autoComplete="name"
                        aria-invalid={invalidField === "ownerName"}
                        placeholder="Например, Алина"
                        value={ownerName}
                        onChange={(e) => setOwnerName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#141311]/18 bg-white px-4 py-3 text-sm text-[#141311] placeholder:text-[#5C5852] focus:border-[#B84426] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#B84426]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="cat-name"
                        className="block text-xs font-semibold text-[#141311]"
                      >
                        Кличка главного жильца
                      </label>
                      <input
                        id="cat-name"
                        name="catName"
                        type="text"
                        required
                        maxLength={60}
                        aria-invalid={invalidField === "catName"}
                        placeholder="Например, Аркадий"
                        value={catNameDraft}
                        onChange={(e) => setCatNameDraft(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#141311]/18 bg-white px-4 py-3 text-sm text-[#141311] placeholder:text-[#5C5852] focus:border-[#B84426] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#B84426]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-field"
                        className="block text-xs font-semibold text-[#141311]"
                      >
                        Телефон или Telegram
                      </label>
                      <input
                        id="contact-field"
                        name="contact"
                        type="text"
                        required
                        maxLength={80}
                        autoComplete="tel"
                        aria-invalid={invalidField === "contact"}
                        placeholder="+7 (999) 123-45-67 или @username"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#141311]/18 bg-white px-4 py-3 text-sm text-[#141311] placeholder:text-[#5C5852] focus:border-[#B84426] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#B84426]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="comment-field"
                        className="block text-xs font-semibold text-[#141311]"
                      >
                        Город или пожелание (необязательно)
                      </label>
                      <input
                        id="comment-field"
                        name="comment"
                        type="text"
                        maxLength={300}
                        placeholder="Например, Казань, этаж 7"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#141311]/18 bg-white px-4 py-3 text-sm text-[#141311] placeholder:text-[#5C5852] focus:border-[#B84426] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#B84426]"
                      />
                    </div>
                  </div>

                  {errorMsg ? (
                    <div
                      role="alert"
                      className="rounded-xl bg-[#FCECE7] px-4 py-3 text-sm font-medium text-[#9B2D12]"
                    >
                      {errorMsg}
                    </div>
                  ) : null}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#B84426] px-7 py-4 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#9A351A] active:scale-[0.99] disabled:opacity-65"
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
                        <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>

                  <p className="text-xs text-[#5C5852]">
                    Бронь держится 24 часа без оплаты · 14 дней тест-драйва дома · Гарантия 24
                    месяца
                  </p>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
