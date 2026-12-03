"use client";

import { useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { ArrowRight, CheckCircle2, Database, Download, Loader2, RotateCcw } from "lucide-react";
import {
  BATCH_META,
  CATALOG_UNITS,
  computeConfigPrice,
  getAddonById,
  getFeltById,
  getUnitById,
  getWoodById,
} from "@/data/catalog";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import type { LeadRecord } from "@/lib/lead-schema";
import { downloadContractPng } from "@/lib/render-contract-png";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { XRaySection } from "@/components/ui/XRaySection";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { formatRub, formatTimestampRu } from "@/lib/format";
import { cn } from "@/lib/cn";

export function ContractSection() {
  const unitId = useKotostroyStore((s) => s.unitId);
  const woodFinish = useKotostroyStore((s) => s.woodFinish);
  const feltColor = useKotostroyStore((s) => s.feltColor);
  const addons = useKotostroyStore((s) => s.addons);
  const utm = useKotostroyStore((s) => s.utm);
  const lastCreatedLead = useKotostroyStore((s) => s.lastCreatedLead);

  const setUnitId = useKotostroyStore((s) => s.setUnitId);
  const setLastCreatedLead = useKotostroyStore((s) => s.setLastCreatedLead);
  const bumpCrmRefresh = useKotostroyStore((s) => s.bumpCrmRefresh);
  const openDefense = useKotostroyStore((s) => s.openDefense);

  const [ownerName, setOwnerName] = useState("");
  const [catName, setCatName] = useState("");
  const [contact, setContact] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [printKey, setPrintKey] = useState(0);

  const qrWrapperRef = useRef<HTMLDivElement>(null);

  const unit = getUnitById(unitId);
  const wood = getWoodById(woodFinish);
  const felt = getFeltById(feltColor);
  const total = computeConfigPrice(unitId, addons);

  const activeLead: LeadRecord | null = lastCreatedLead;

  const displayCat = activeLead?.catName || catName.trim() || "Барсик Олегович";
  const displayOwner = activeLead?.ownerName || ownerName.trim() || "Представитель жильца";
  const displayUnit = activeLead ? getUnitById(activeLead.unitId) : unit;
  const displayWood = activeLead ? getWoodById(activeLead.woodFinish) : wood;
  const displayFelt = activeLead ? getFeltById(activeLead.feltColor) : felt;
  const displayAddons = (activeLead ? activeLead.addons : addons)
    .map((id) => getAddonById(id)?.shortName)
    .filter((v): v is string => Boolean(v));
  const displayTotal = activeLead ? activeLead.totalPrice : total;

  const clearLeadIfDrafting = () => {
    if (lastCreatedLead) setLastCreatedLead(null);
    if (errorMsg) setErrorMsg(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (activeLead || submitting) return;
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ownerName,
          catName,
          contact,
          unitId,
          woodFinish,
          feltColor,
          addons,
          utmSource: utm.source,
          utmMedium: utm.medium,
          utmCampaign: utm.campaign,
          website,
        }),
      });

      const data = (await response.json()) as { lead?: LeadRecord; error?: string };
      if (!response.ok || !data.lead) {
        setErrorMsg(data.error ?? "Не удалось оформить бронь. Проверьте поля формы.");
        return;
      }

      setLastCreatedLead(data.lead);
      setPrintKey((k) => k + 1);
      bumpCrmRefresh();
    } catch {
      setErrorMsg("Ошибка соединения с сервером. Попробуйте ещё раз.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownloadPng = async () => {
    if (!activeLead) return;
    const svg = qrWrapperRef.current?.querySelector("svg") ?? null;
    await downloadContractPng(activeLead, svg);
  };

  return (
    <XRaySection id="contract" xrayKey="contract" className="border-b border-[var(--color-grid)]">
      <div className="drafting-grid">
        <div className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
          <SectionHeader
            sheetCode="ЛИСТ А-07 · БРОНИРОВАНИЕ ЛОТА И ДДУ"
            axisMark={`ПАРТИЯ ${BATCH_META.batchNumber} · СВОБОДНО ${BATCH_META.availableLots}`}
            title="Забронируйте корпус, пока свободны 11 лотов."
            lead="Оставьте контакты и кличку жильца. Закрепим цену партии #04 на 24 часа без списания денег и сразу напечатаем ваш ДДУ."
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left: Lead Form */}
            <div className="border border-[var(--color-ink)] bg-[var(--color-plaster-elevated)] p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-grid)] pb-4">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-ink)]">
                  ВАША КОМПЛЕКТАЦИЯ
                </span>
                <NumberDisplay
                  value={total}
                  kind="rub"
                  className="font-display text-xl font-bold text-[var(--color-ink)]"
                />
              </div>

              {/* Quick model toggle right inside checkout */}
              <div className="mt-4 grid grid-cols-3 gap-2">
                {CATALOG_UNITS.map((u) => {
                  const active = u.id === unitId;
                  return (
                    <button
                      key={u.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setUnitId(u.id)}
                      className={cn(
                        "border px-3 py-2.5 text-left font-mono text-[11px] transition-colors",
                        active
                          ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-white"
                          : "border-[var(--color-grid-strong)] bg-[var(--color-plaster)] text-[var(--color-ink-muted)] hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]"
                      )}
                    >
                      <span className="block font-semibold">{u.name}</span>
                      <span className="mt-0.5 block text-[10px] opacity-80">{formatRub(u.price)}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 bg-[var(--color-plaster)] px-3.5 py-2.5 font-mono text-[11px] text-[var(--color-ink-muted)]">
                <span>Шпон: {wood.name}</span>
                <span>·</span>
                <span>Войлок: {felt.name}</span>
                {addons.length > 0 ? (
                  <>
                    <span>·</span>
                    <span>
                      Опции:{" "}
                      {addons
                        .map((id) => getAddonById(id)?.shortName)
                        .filter(Boolean)
                        .join(", ")}
                    </span>
                  </>
                ) : null}
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                {/* Honeypot */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="sr-only"
                  aria-hidden="true"
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="owner-name"
                      className="block font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--color-ink)]"
                    >
                      Имя представителя жильца *
                    </label>
                    <input
                      id="owner-name"
                      type="text"
                      required
                      value={ownerName}
                      onChange={(e) => {
                        clearLeadIfDrafting();
                        setOwnerName(e.target.value);
                      }}
                      placeholder="Михаил"
                      className="mt-2 w-full rounded-[2px] border border-[var(--color-grid-strong)] bg-white px-4 py-3 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/85 focus:border-[var(--color-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-stamp)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cat-name"
                      className="block font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--color-ink)]"
                    >
                      Кличка главного жильца *
                    </label>
                    <input
                      id="cat-name"
                      type="text"
                      required
                      value={catName}
                      onChange={(e) => {
                        clearLeadIfDrafting();
                        setCatName(e.target.value);
                      }}
                      placeholder="Барсик Олегович"
                      className="mt-2 w-full rounded-[2px] border border-[var(--color-grid-strong)] bg-white px-4 py-3 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/85 focus:border-[var(--color-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-stamp)]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-field"
                    className="block font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--color-ink)]"
                  >
                    Телефон или Telegram (@username) *
                  </label>
                  <input
                    id="contact-field"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => {
                      clearLeadIfDrafting();
                      setContact(e.target.value);
                    }}
                    placeholder="+7 (999) 000-00-00 или @username"
                    className="mt-2 w-full rounded-[2px] border border-[var(--color-grid-strong)] bg-white px-4 py-3 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/85 focus:border-[var(--color-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-stamp)]"
                  />
                </div>

                {errorMsg ? (
                  <div
                    role="alert"
                    className="border border-[var(--color-stamp-hover)] bg-[var(--color-stamp)]/10 px-4 py-3 text-xs font-semibold text-[var(--color-stamp-hover)]"
                  >
                    {errorMsg}
                  </div>
                ) : null}

                {activeLead ? (
                  <div
                    role="status"
                    className="border border-[var(--color-ink)] bg-[var(--color-plaster)] p-4 text-xs"
                  >
                    <div className="flex items-center gap-2 font-semibold text-[var(--color-ink)]">
                      <CheckCircle2 className="h-4 w-4 text-[var(--color-stamp-hover)]" />
                      <span>
                        Лот {activeLead.lotCode} забронирован на 24 часа и передан в CRM КОТОСТРОЙ.
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => openDefense("crm")}
                        className="inline-flex items-center gap-1.5 border border-[var(--color-ink)] bg-[var(--color-ink)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white hover:border-[var(--color-stamp)] hover:bg-[var(--color-stamp)]"
                      >
                        <Database className="h-3.5 w-3.5" />
                        Посмотреть лид в живой CRM
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setLastCreatedLead(null);
                          setOwnerName("");
                          setCatName("");
                          setContact("");
                        }}
                        className="inline-flex items-center gap-1.5 border border-[var(--color-grid-strong)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--color-ink)] hover:border-[var(--color-ink)]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Оформить ещё один лот
                      </button>
                    </div>
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={submitting || Boolean(activeLead)}
                  className="inline-flex w-full items-center justify-center gap-2.5 bg-[var(--color-stamp)] px-6 py-4 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[var(--color-stamp-hover)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Регистрируем ДДУ в партии #04...
                    </>
                  ) : activeLead ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      ДДУ {activeLead.contractNumber} оформлен
                    </>
                  ) : (
                    <>
                      Забронировать лот и оформить ДДУ
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>

                <p className="text-xs leading-relaxed text-[var(--color-ink-muted)]">
                  Денег на этом шаге не списываем. Бронь действует 24 часа. 14 дней честного
                  тест-драйва дома: если корпус не впишется в интерьер или кот откажется от
                  переезда, вернём всю сумму.
                </p>
              </form>
            </div>

            {/* Right: Tactile Thermal Contract Receipt */}
            <div className="lg:col-span-5">
              <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-ink-muted)]">
                <span>
                  {activeLead ? "ПЕЧАТНЫЙ ДОГОВОР ВЫПУЩЕН" : "ПРЕДПРОСМОТР ТЕРМОЧЕКА ДДУ"}
                </span>
                <span>{activeLead ? activeLead.contractNumber : "ЧЕРНОВИК ПАРТИИ #04"}</span>
              </div>

              {/* Printer slot lip */}
              <div className="h-3 w-full bg-[var(--color-ink)]" />

              <div
                key={printKey}
                className={cn(
                  "relative border-x border-b border-[var(--color-grid-strong)] bg-[var(--color-plaster-elevated)] p-6 font-mono text-xs text-[var(--color-ink)]",
                  activeLead && "animate-thermal-print"
                )}
              >
                <div className="border-b border-dashed border-[var(--color-grid-strong)] pb-4 text-center">
                  <p className="font-display text-sm font-bold tracking-[0.06em]">
                    ООО «КОТОСТРОЙ»
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
                    Договор долевого кошачьего участия (ДДУ)
                  </p>
                </div>

                <dl className="mt-4 space-y-1.5 text-[11px]">
                  <div className="flex justify-between gap-2">
                    <dt className="text-[var(--color-ink-muted)]">ДОГОВОР №</dt>
                    <dd className="font-semibold">
                      {activeLead ? activeLead.contractNumber : "ДДУ-2026-04XX"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[var(--color-ink-muted)]">ЛОТ ПАРТИИ</dt>
                    <dd>{activeLead ? activeLead.lotCode : "КС-04-XX (предпросмотр)"}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[var(--color-ink-muted)]">ГЛАВНЫЙ ЖИЛЕЦ</dt>
                    <dd className="font-semibold text-[var(--color-stamp-hover)]">{displayCat}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[var(--color-ink-muted)]">ПРЕДСТАВИТЕЛЬ</dt>
                    <dd>{displayOwner}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[var(--color-ink-muted)]">КОРПУС</dt>
                    <dd>
                      {displayUnit.name} ({displayUnit.heightCm} см)
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[var(--color-ink-muted)]">ОТДЕЛКА</dt>
                    <dd className="text-right">
                      {displayWood.name} / {displayFelt.name}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[var(--color-ink-muted)]">ОПЦИИ</dt>
                    <dd className="text-right">
                      {displayAddons.length > 0 ? displayAddons.join(", ") : "Базовый пакет"}
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 border-y border-dashed border-[var(--color-grid-strong)] py-3.5 text-[11px] leading-[1.55] text-[var(--color-ink-muted)]">
                  <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-ink)]">
                    2. Права и обязанности сторон
                  </p>
                  <p>2.1. Главный Жилец вправе осматривать владения сверху вниз с 04:30 утра.</p>
                  <p className="mt-1">
                    2.2. Робот-пылесос не имеет допуска на этажи выше нулевой отметки.
                  </p>
                  <p className="mt-1">
                    2.3. Гофрокороб от доставки остаётся у Жильца как гостевой флигель.
                  </p>
                  <p className="mt-1">
                    2.4. Представитель обязуется больше не покупать бежевый плюш.
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <div>
                    <span className="block text-[10px] uppercase text-[var(--color-ink-muted)]">
                      Итого по партии #04
                    </span>
                    <span className="font-display text-xl font-bold text-[var(--color-ink)]">
                      {formatRub(displayTotal)}
                    </span>
                    <span className="mt-0.5 block text-[10px] text-[var(--color-ink-muted)]">
                      {activeLead
                        ? `Зафиксировано ${formatTimestampRu(activeLead.createdAt)} МСК`
                        : "Статус: ожидает подписи"}
                    </span>
                  </div>

                  <div
                    ref={qrWrapperRef}
                    className="border border-[var(--color-grid)] bg-white p-1.5"
                  >
                    <QRCodeSVG
                      value={`KOTOSTROY:${activeLead?.contractNumber ?? "DRAFT"}:${displayCat}:${displayTotal}`}
                      size={68}
                      bgColor="#FFFFFF"
                      fgColor="#17181A"
                      level="M"
                    />
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--color-grid)] pt-3">
                  <span className="-rotate-2 border-2 border-[var(--color-stamp-hover)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--color-stamp-hover)]">
                    {activeLead ? "ШТАМП ОТК #04 · ПРИНЯТО" : "ПРОЕКТ ДДУ #04"}
                  </span>
                  <span className="text-[10px] text-[var(--color-ink-muted)]">
                    Подпись: [ лапа ]
                  </span>
                </div>

                {activeLead ? (
                  <button
                    type="button"
                    onClick={handleDownloadPng}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 border border-[var(--color-ink)] bg-[var(--color-ink)] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-white transition-colors hover:border-[var(--color-stamp)] hover:bg-[var(--color-stamp)]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Скачать ДДУ в PNG (2x Retina)
                  </button>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </XRaySection>
  );
}
