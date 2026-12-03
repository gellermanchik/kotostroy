"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CheckCircle2, Loader2, RotateCcw } from "lucide-react";
import {
  BATCH_META,
  CATALOG_ADDONS,
  CATALOG_UNITS,
  computeConfigPrice,
  getFeltById,
  getUnitById,
  getWoodById,
} from "@/data/catalog";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import type { LeadRecord } from "@/lib/lead-schema";
import { cn } from "@/lib/cn";
import { formatRub } from "@/lib/format";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ContractSection() {
  const unitId = useKotostroyStore((s) => s.unitId);
  const woodFinish = useKotostroyStore((s) => s.woodFinish);
  const feltColor = useKotostroyStore((s) => s.feltColor);
  const addons = useKotostroyStore((s) => s.addons);
  const setUnitId = useKotostroyStore((s) => s.setUnitId);

  const [ownerName, setOwnerName] = useState("");
  const [catName, setCatName] = useState("");
  const [contact, setContact] = useState("");
  const [website, setWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedState, setConfirmedState] = useState<{
    lead: LeadRecord;
    selectionKey: string;
  } | null>(null);

  const currentSelectionKey = `${unitId}|${woodFinish}|${feltColor}|${[...addons].sort().join(",")}`;
  const activeConfirmation =
    confirmedState && confirmedState.selectionKey === currentSelectionKey
      ? confirmedState.lead
      : null;

  const unit = getUnitById(unitId);
  const wood = getWoodById(woodFinish);
  const felt = getFeltById(feltColor);
  const total = computeConfigPrice(unitId, addons);
  const selectedAddons = CATALOG_ADDONS.filter((a) => addons.includes(a.id));

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedOwner = ownerName.trim();
    const trimmedCat = catName.trim();
    const trimmedContact = contact.trim();

    if (trimmedOwner.length < 2) {
      setErrorMsg("Укажите, пожалуйста, как к вам обращаться.");
      return;
    }
    if (trimmedCat.length < 1) {
      setErrorMsg("Напишите кличку кота, чтобы мы знали, для кого готовим башню.");
      return;
    }
    if (trimmedContact.length < 4) {
      setErrorMsg("Укажите номер телефона или Telegram в формате @username.");
      return;
    }

    setSubmitting(true);
    try {
      const params = new URLSearchParams(window.location.search);
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ownerName: trimmedOwner,
          catName: trimmedCat,
          contact: trimmedContact,
          unitId,
          woodFinish,
          feltColor,
          addons,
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
    setOwnerName("");
    setCatName("");
    setContact("");
    setErrorMsg(null);
  };

  return (
    <section id="order" className="scroll-mt-24 bg-[#FFFDF9] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid overflow-hidden rounded-[36px] bg-[#F6F2EA] shadow-sm lg:grid-cols-12">
          {/* Left: Live configuration summary */}
          <div className="flex flex-col justify-between bg-[#19261C] p-7 text-[#FFFDF9] sm:p-10 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#F2B749]">
                Партия {BATCH_META.batchNumber} · отгрузка {BATCH_META.shipDay}
              </span>

              <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.025em]">
                Ваш выбранный дом для кота
              </h2>

              {/* Quick model switcher */}
              <div
                role="group"
                aria-label="Переключение модели башни"
                className="mt-6 flex flex-wrap gap-2"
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
                        "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                        active
                          ? "bg-[#FFFDF9] text-[#19261C]"
                          : "bg-white/10 text-white/75 hover:bg-white/18 hover:text-white"
                      )}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center gap-4 rounded-[24px] bg-white/[0.07] p-4">
                <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-2xl bg-[#243628]">
                  <Image
                    src={unit.image}
                    alt={unit.imageAlt}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-white">{unit.name}</p>
                  <p className="mt-0.5 text-xs text-white/72">
                    Высота {unit.heightCm} см · вес {unit.weightKg}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#F2B749]">{unit.deliveryMsk}</p>
                </div>
              </div>

              <div className="mt-6 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-white/68">Оттенок дерева</span>
                  <span className="inline-flex items-center gap-2 font-medium text-white">
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-white/40"
                      style={{ backgroundColor: wood.swatchHex }}
                    />
                    {wood.name}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-white/68">Мериносовый войлок</span>
                  <span className="inline-flex items-center gap-2 font-medium text-white">
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-white/40"
                      style={{ backgroundColor: felt.swatchHex }}
                    />
                    {felt.name}
                  </span>
                </div>
                {selectedAddons.length > 0 ? (
                  <div className="border-t border-white/10 pt-3">
                    <span className="text-xs text-white/65">Дополнения</span>
                    <ul className="mt-2 space-y-1.5">
                      {selectedAddons.map((addon) => (
                        <li key={addon.id} className="flex items-center justify-between text-xs">
                          <span className="text-white/90">{addon.shortName}</span>
                          <span className="font-semibold text-[#F2B749]">
                            +{formatRub(addon.price)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </div>

            <div className="mt-8 border-t border-white/15 pt-6">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm text-white/72">Итого к брони</span>
                <NumberDisplay
                  value={total}
                  kind="rub"
                  className="font-display text-3xl font-extrabold text-white"
                />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-white/65">
                Сейчас платить не нужно: бронь закрепляет башню из партии {BATCH_META.batchNumber}{" "}
                на 24 часа.
              </p>
            </div>
          </div>

          {/* Right: Clean Order Form or Warm Confirmation */}
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-7">
            <AnimatePresence mode="wait">
              {activeConfirmation ? (
                <motion.div
                  key="confirmed"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="rounded-[28px] bg-white p-7 sm:p-9"
                >
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#ECF1E6]">
                    <CheckCircle2 className="h-7 w-7 text-[#C6411E]" />
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-extrabold text-[#19231B] sm:text-3xl">
                    Башня для питомца «{activeConfirmation.catName}» забронирована
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#566258] sm:text-base">
                    {activeConfirmation.ownerName}, мы закрепили за вами «
                    {getUnitById(activeConfirmation.unitId).name}» (
                    {getWoodById(activeConfirmation.woodFinish).name.toLowerCase()},{" "}
                    {getFeltById(activeConfirmation.feltColor).name.toLowerCase()}). Напишем на{" "}
                    <span className="font-semibold text-[#19231B]">
                      {activeConfirmation.contact}
                    </span>{" "}
                    в течение 15 минут, чтобы согласовать доставку.
                  </p>

                  <div className="mt-6 grid gap-3 rounded-2xl bg-[#F6F2EA] p-5 sm:grid-cols-2">
                    <div>
                      <span className="block text-xs text-[#566258]">Номер брони</span>
                      <span className="mt-1 block font-display text-lg font-bold text-[#19231B]">
                        {activeConfirmation.contractNumber}
                      </span>
                    </div>
                    <div>
                      <span className="block text-xs text-[#566258]">Стоимость комплекта</span>
                      <span className="mt-1 block font-display text-lg font-bold text-[#19231B]">
                        {formatRub(activeConfirmation.totalPrice)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#19261C] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#243628]"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Оформить ещё одну башню
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div>
                    <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#19231B] sm:text-3xl">
                      Забронируйте башню без предоплаты
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#566258] sm:text-base">
                      Оставьте контакты, и менеджер свяжется с вами в Telegram или по телефону,
                      подтвердит оттенок шпона и согласует удобный день доставки.
                    </p>
                  </div>

                  {/* Honeypot field hidden from real users */}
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

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="owner-name"
                        className="block text-xs font-semibold text-[#19231B]"
                      >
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
                        className="mt-2 w-full rounded-2xl border border-black/12 bg-white px-4 py-3.5 text-sm text-[#19231B] placeholder:text-[#667068] focus:border-[#C6411E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6411E]/35"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="cat-name"
                        className="block text-xs font-semibold text-[#19231B]"
                      >
                        Кличка главного жильца
                      </label>
                      <input
                        id="cat-name"
                        name="catName"
                        type="text"
                        required
                        placeholder="Например, Аркадий"
                        value={catName}
                        onChange={(e) => setCatName(e.target.value)}
                        className="mt-2 w-full rounded-2xl border border-black/12 bg-white px-4 py-3.5 text-sm text-[#19231B] placeholder:text-[#667068] focus:border-[#C6411E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6411E]/35"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-field"
                      className="block text-xs font-semibold text-[#19231B]"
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
                      className="mt-2 w-full rounded-2xl border border-black/12 bg-white px-4 py-3.5 text-sm text-[#19231B] placeholder:text-[#667068] focus:border-[#C6411E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6411E]/35"
                    />
                  </div>

                  {errorMsg ? (
                    <div
                      role="alert"
                      className="rounded-2xl bg-[#FCECE7] px-4 py-3 text-sm font-medium text-[#9D2E13]"
                    >
                      {errorMsg}
                    </div>
                  ) : null}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#C6411E] px-7 py-4 text-sm font-semibold text-white transition-all hover:scale-[1.01] hover:bg-[#AA3516] disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Оформляем бронь...
                      </>
                    ) : (
                      <>
                        Забронировать «{unit.name}» без предоплаты
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs leading-relaxed text-[#566258]">
                    Оплата только после согласования деталей · Доставка по Москве и СДЭК по всей
                    России · Возврат 14 дней
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
