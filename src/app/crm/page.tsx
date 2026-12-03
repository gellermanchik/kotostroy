"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowLeft, Download, RotateCcw, Search, Trash2 } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import {
  deleteClientLead,
  describeLeadComposition,
  exportLeadsCsv,
  getClientLeads,
  getServerLeadsSnapshot,
  resetDemoLeads,
  subscribeClientLeads,
  updateClientLeadStatus,
} from "@/lib/client-leads";
import type { LeadRecord, LeadStatus, RequestType } from "@/lib/lead-schema";
import { cn } from "@/lib/cn";
import { formatRub } from "@/lib/format";

const STATUS_OPTIONS: { id: LeadStatus; label: string; dotClass: string }[] = [
  { id: "new", label: "Новая", dotClass: "bg-[#B84426]" },
  { id: "confirmed", label: "Подтверждена", dotClass: "bg-[#C2872E]" },
  { id: "workshop", label: "В цеху", dotClass: "bg-[#2C5B7C]" },
  { id: "settled", label: "Заселён", dotClass: "bg-[#2D6A4F]" },
];

const TYPE_FILTERS: { id: "all" | RequestType; label: string }[] = [
  { id: "all", label: "Все обращения" },
  { id: "order", label: "Брони заказов" },
  { id: "showroom", label: "Шоурум" },
  { id: "callback", label: "Консультации" },
];

const TYPE_LABELS: Record<RequestType, string> = {
  order: "Заказ",
  showroom: "Шоурум",
  callback: "Консультация",
};

const DELIVERY_LABELS: Record<LeadRecord["deliveryMode"], string> = {
  moscow: "Курьер Москва",
  sdek: "СДЭК РФ",
  showroom: "Хлебозавод №9",
};

export default function CrmPage() {
  const leads = useSyncExternalStore(
    subscribeClientLeads,
    getClientLeads,
    getServerLeadsSnapshot
  );
  const [typeFilter, setTypeFilter] = useState<"all" | RequestType>("all");
  const [query, setQuery] = useState("");

  const filteredLeads = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leads.filter((lead) => {
      if (typeFilter !== "all" && lead.requestType !== typeFilter) return false;
      if (!q) return true;
      const haystack = [
        lead.contractNumber,
        lead.ownerName,
        lead.catName,
        lead.contact,
        lead.comment,
        lead.utmSource,
        lead.utmCampaign,
        describeLeadComposition(lead),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [leads, typeFilter, query]);

  const metrics = useMemo(() => {
    const totalCount = leads.length;
    const newCount = leads.filter((l) => l.status === "new").length;
    const totalRevenue = leads.reduce((sum, l) => sum + l.totalPrice, 0);
    const uniqueUtmSources = new Set(leads.map((l) => l.utmSource)).size;
    return { totalCount, newCount, totalRevenue, uniqueUtmSources };
  }, [leads]);

  const handleReset = () => {
    resetDemoLeads();
    setTypeFilter("all");
    setQuery("");
  };

  const handleExportCsv = () => {
    const csv = exportLeadsCsv(filteredLeads);
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `kotostroy-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#F6F3EC] text-[#141311]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#141311]/10 bg-[#F6F3EC]/96 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
          <div className="flex items-center gap-5">
            <Link href="/" className="transition-opacity hover:opacity-80">
              <BrandLogo variant="dark" />
            </Link>
            <span className="hidden border-l border-[#141311]/15 pl-5 text-xs font-semibold text-[#5C5852] sm:inline">
              Мини-CRM приёма лидов
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#141311]/18 bg-white px-3.5 py-2 text-xs font-semibold text-[#141311] transition-colors hover:border-[#141311]"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Экспорт CSV</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#141311]/18 bg-white px-3.5 py-2 text-xs font-semibold text-[#5C5852] transition-colors hover:border-[#141311] hover:text-[#141311]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Сбросить демо</span>
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#141311] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#B84426]"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">На лендинг</span>
              <span className="sm:hidden">На сайт</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-6 md:py-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold text-[#B84426]">
              Воронка заявок с лендинга · Партия #04
            </p>
            <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#141311] sm:text-4xl">
              Лиды и бронирования
            </h1>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#5C5852]">
            Каждая форма бронирования, записи в шоурум и консультации с главной страницы мгновенно
            попадает сюда вместе с UTM-метками.
          </p>
        </div>

        {/* 4 Editorial KPI Cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#141311]/10 bg-white p-6">
            <span className="text-xs font-medium text-[#5C5852]">Всего обращений</span>
            <NumberDisplay
              value={metrics.totalCount}
              kind="int"
              className="mt-2 block font-display text-3xl font-extrabold text-[#141311]"
            />
          </div>
          <div className="rounded-2xl border border-[#141311]/10 bg-white p-6">
            <span className="text-xs font-medium text-[#5C5852]">Новые (ждут ответа)</span>
            <NumberDisplay
              value={metrics.newCount}
              kind="int"
              className="mt-2 block font-display text-3xl font-extrabold text-[#B84426]"
            />
          </div>
          <div className="rounded-2xl bg-[#141311] p-6 text-[#F6F3EC]">
            <span className="text-xs font-medium text-white/65">Сумма броней в воронке</span>
            <NumberDisplay
              value={metrics.totalRevenue}
              kind="rub"
              className="mt-2 block font-display text-3xl font-extrabold text-white"
            />
          </div>
          <div className="rounded-2xl border border-[#141311]/10 bg-white p-6">
            <span className="text-xs font-medium text-[#5C5852]">Активных UTM-каналов</span>
            <NumberDisplay
              value={metrics.uniqueUtmSources}
              kind="int"
              className="mt-2 block font-display text-3xl font-extrabold text-[#141311]"
            />
          </div>
        </div>

        {/* Filters & Search */}
        <div className="mt-10 flex flex-col justify-between gap-4 border-b border-[#141311]/12 pb-4 md:flex-row md:items-center">
          <div
            role="group"
            aria-label="Фильтр по типу заявки"
            className="flex gap-6 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {TYPE_FILTERS.map((item) => {
              const active = typeFilter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTypeFilter(item.id)}
                  className={cn(
                    "shrink-0 border-b-2 pb-2 text-xs font-semibold transition-colors sm:text-sm",
                    active
                      ? "border-[#141311] text-[#141311]"
                      : "border-transparent text-[#5C5852] hover:text-[#141311]"
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C5852]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск по клиенту, коту, UTM..."
              aria-label="Поиск по заявкам"
              className="w-full rounded-xl border border-[#141311]/18 bg-white py-2.5 pl-10 pr-4 text-xs text-[#141311] placeholder:text-[#5C5852] focus:border-[#B84426] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#B84426]"
            />
          </div>
        </div>

        {/* Leads List */}
        {filteredLeads.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#141311]/10 bg-white p-10 text-center">
            <p className="font-display text-lg font-bold text-[#141311]">Заявки не найдены</p>
            <p className="mt-1.5 text-xs text-[#5C5852]">
              Попробуйте сбросить фильтр или оформите тестовую бронь на главной странице.
            </p>
            <Link
              href="/#order"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#B84426] px-5 py-3 text-xs font-semibold text-white hover:bg-[#9A351A]"
            >
              Перейти к форме бронирования
            </Link>
          </div>
        ) : (
          <div className="mt-6 space-y-3">
            {filteredLeads.map((lead) => {
              const statusMeta =
                STATUS_OPTIONS.find((s) => s.id === lead.status) ?? STATUS_OPTIONS[0];
              const createdLabel = new Date(lead.createdAt).toLocaleString("ru-RU", {
                day: "2-digit",
                month: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
              });

              return (
                <article
                  key={lead.id}
                  className="grid items-center gap-5 rounded-2xl border border-[#141311]/10 bg-white p-5 transition-colors hover:border-[#141311]/25 lg:grid-cols-12"
                >
                  {/* Number + Type + Date */}
                  <div className="lg:col-span-2">
                    <p className="font-display text-sm font-extrabold text-[#141311]">
                      {lead.contractNumber}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#B84426]">
                      {TYPE_LABELS[lead.requestType]}
                    </p>
                    <p className="mt-1 text-[11px] tabular-nums text-[#5C5852]">{createdLabel}</p>
                  </div>

                  {/* Client + Cat + Contact */}
                  <div className="lg:col-span-3">
                    <p className="text-sm font-bold text-[#141311]">
                      {lead.ownerName}{" "}
                      <span className="font-normal text-[#5C5852]">· {lead.catName}</span>
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#141311]">{lead.contact}</p>
                    {lead.comment ? (
                      <p className="mt-1 line-clamp-2 text-xs text-[#5C5852]">{lead.comment}</p>
                    ) : null}
                  </div>

                  {/* Product + UTM */}
                  <div className="lg:col-span-4">
                    <p className="text-xs font-semibold text-[#141311]">
                      {describeLeadComposition(lead)}
                    </p>
                    <p className="mt-1 text-xs text-[#5C5852]">
                      {DELIVERY_LABELS[lead.deliveryMode]}
                      {lead.discountRub > 0 ? ` · скидка -${formatRub(lead.discountRub)}` : ""}
                    </p>
                    <p className="mt-1.5 font-mono text-[11px] text-[#5C5852]">
                      utm: {lead.utmSource} / {lead.utmMedium} / {lead.utmCampaign}
                    </p>
                  </div>

                  {/* Total + Status Selector + Delete */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#141311]/10 pt-4 lg:col-span-3 lg:flex-col lg:items-end lg:justify-center lg:gap-2 lg:border-t-0 lg:pt-0">
                    <span className="font-display text-base font-extrabold tabular-nums text-[#141311]">
                      {lead.totalPrice > 0 ? formatRub(lead.totalPrice) : "Бесплатно"}
                    </span>

                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={cn("h-2 w-2 shrink-0 rounded-full", statusMeta.dotClass)}
                      />
                      <select
                        aria-label={`Статус заявки ${lead.contractNumber}`}
                        value={lead.status}
                        onChange={(e) =>
                          updateClientLeadStatus(lead.id, e.target.value as LeadStatus)
                        }
                        className="rounded-lg border border-[#141311]/18 bg-[#FAF8F4] px-2.5 py-1.5 text-xs font-semibold text-[#141311] focus:border-[#B84426] focus-visible:outline-2"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => deleteClientLead(lead.id)}
                        aria-label={`Удалить заявку ${lead.contractNumber}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-[#5C5852] transition-colors hover:border-[#141311]/15 hover:text-[#B84426]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
