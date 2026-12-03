"use client";

import { useCallback, useEffect, useState } from "react";
import { Download, RefreshCw } from "lucide-react";
import { getAddonById, getFeltById, getUnitById, getWoodById } from "@/data/catalog";
import {
  LEAD_STATUS_LABELS,
  LEAD_STATUSES,
  type LeadRecord,
  type LeadsSummary,
  type LeadStatus,
} from "@/lib/lead-schema";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { formatRub, formatTimestampRu } from "@/lib/format";
import { cn } from "@/lib/cn";

function escapeCsvCell(raw: string): string {
  const cleaned = raw.replace(/[\r\n\x00-\x08\x0B\x0C\x0E-\x1F\x7F]+/g, " ");
  const safe = /^[\s\uFEFF]*[=+\-@|]/.test(cleaned) ? `'${cleaned}` : cleaned;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function LiveCrmTab() {
  const crmRefreshNonce = useKotostroyStore((s) => s.crmRefreshNonce);
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [summary, setSummary] = useState<LeadsSummary>({
    totalCount: 0,
    totalRevenue: 0,
    byStatus: { new: 0, confirmed: 0, workshop: 0, settled: 0 },
  });
  const [storageMode, setStorageMode] = useState<"file" | "memory">("file");
  const [refreshing, setRefreshing] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [autoPoll, setAutoPoll] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchLeads = useCallback(async () => {
    try {
      const res = await fetch("/api/leads", { cache: "no-store" });
      if (!res.ok) {
        setErrorMsg("Не удалось загрузить заявки из CRM. Попробуйте обновить.");
        return;
      }
      const data = (await res.json()) as {
        leads: LeadRecord[];
        summary: LeadsSummary;
        storageMode: "file" | "memory";
      };
      setLeads(data.leads);
      setSummary(data.summary);
      setStorageMode(data.storageMode);
      setErrorMsg(null);
    } catch {
      setErrorMsg("Нет связи с API /api/leads. Проверьте запущенный сервер.");
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void fetchLeads();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [fetchLeads, crmRefreshNonce]);

  useEffect(() => {
    if (!autoPoll) return;
    const timer = window.setInterval(() => {
      void fetchLeads();
    }, 5000);
    return () => window.clearInterval(timer);
  }, [autoPoll, fetchLeads]);

  const handleManualRefresh = () => {
    setRefreshing(true);
    void fetchLeads();
  };

  const handleStatusChange = async (id: string, status: LeadStatus) => {
    setUpdatingId(id);
    setErrorMsg(null);
    try {
      const res = await fetch(`/api/leads/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) {
        setErrorMsg("Не удалось сохранить новый статус заявки.");
        return;
      }
      await fetchLeads();
    } catch {
      setErrorMsg("Ошибка сети при обновлении статуса заявки.");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      "Договор",
      "Лот",
      "Время МСК",
      "Представитель",
      "Кличка жильца",
      "Контакт",
      "Корпус",
      "Отделка",
      "Опции",
      "Сумма ₽",
      "Статус",
      "UTM Source",
    ];
    const rows = leads.map((lead) => {
      const addonList = lead.addons
        .map((id) => getAddonById(id)?.shortName)
        .filter((v): v is string => Boolean(v))
        .join(", ");

      return [
        lead.contractNumber,
        lead.lotCode,
        formatTimestampRu(lead.createdAt),
        lead.ownerName,
        lead.catName,
        lead.contact,
        getUnitById(lead.unitId).name,
        `${getWoodById(lead.woodFinish).name} / ${getFeltById(lead.feltColor).name}`,
        addonList || "Базовый пакет",
        String(lead.totalPrice),
        LEAD_STATUS_LABELS[lead.status],
        lead.utmSource,
      ];
    });
    const csvBody = [headers, ...rows]
      .map((line) => line.map(escapeCsvCell).join(";"))
      .join("\r\n");

    const blob = new Blob(["\uFEFF" + csvBody], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "kotostroy-crm-leads.csv";
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="space-y-6">
      {errorMsg ? (
        <div
          role="alert"
          className="border border-[var(--color-stamp-hover)] bg-[var(--color-stamp)]/10 px-4 py-3 text-xs font-semibold text-[var(--color-stamp-hover)]"
        >
          {errorMsg}
        </div>
      ) : null}

      {/* KPI Strip */}
      <div className="grid gap-3 sm:grid-cols-4">
        <div className="border border-[var(--color-grid-strong)] bg-white p-4">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-ink-muted)]">
            Заявок в CRM
          </span>
          <NumberDisplay
            value={summary.totalCount}
            kind="int"
            className="mt-1 block font-display text-2xl font-bold text-[var(--color-ink)]"
          />
        </div>
        <div className="border border-[var(--color-grid-strong)] bg-white p-4">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-ink-muted)]">
            Сумма воронки
          </span>
          <NumberDisplay
            value={summary.totalRevenue}
            kind="rub"
            className="mt-1 block font-display text-2xl font-bold text-[var(--color-stamp-hover)]"
          />
        </div>
        <div className="border border-[var(--color-grid-strong)] bg-white p-4">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-ink-muted)]">
            Новых / В цеху
          </span>
          <span className="mt-1 block font-display text-2xl font-bold text-[var(--color-ink)]">
            {summary.byStatus.new} / {summary.byStatus.workshop}
          </span>
        </div>
        <div className="border border-[var(--color-grid-strong)] bg-white p-4">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-ink-muted)]">
            Хранилище лидов
          </span>
          <span className="mt-1.5 block font-mono text-xs font-semibold text-[var(--color-ink)]">
            {storageMode === "file" ? "JSON (.data/leads.json)" : "RAM (serverless demo)"}
          </span>
          <span className="mt-0.5 block font-mono text-[10px] text-[var(--color-ink-muted)]">
            API /api/leads · Zod v4
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleManualRefresh}
            className="inline-flex items-center gap-1.5 border border-[var(--color-ink)] bg-[var(--color-ink)] px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-white hover:border-[var(--color-stamp)] hover:bg-[var(--color-stamp)]"
          >
            <RefreshCw className={cn("h-3.5 w-3.5", refreshing && "animate-spin")} />
            Обновить
          </button>
          <button
            type="button"
            aria-pressed={autoPoll}
            onClick={() => setAutoPoll((v) => !v)}
            className={cn(
              "border px-3 py-2 font-mono text-[11px] font-medium uppercase tracking-wider",
              autoPoll
                ? "border-[var(--color-stamp-hover)] bg-[var(--color-stamp)]/10 text-[var(--color-stamp-hover)]"
                : "border-[var(--color-grid-strong)] text-[var(--color-ink-muted)]"
            )}
          >
            Автоприём (5 сек): {autoPoll ? "ВКЛ" : "ВЫКЛ"}
          </button>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center gap-1.5 border border-[var(--color-grid-strong)] bg-white px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-[var(--color-ink)] hover:border-[var(--color-ink)]"
        >
          <Download className="h-3.5 w-3.5" />
          Экспорт CSV (Excel UTF-8)
        </button>
      </div>

      {/* Leads table */}
      <div className="overflow-x-auto border border-[var(--color-grid-strong)] bg-white">
        <table className="w-full min-w-[780px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[var(--color-ink)] bg-[var(--color-plaster)] font-mono text-[10px] uppercase tracking-wider text-[var(--color-ink-muted)]">
              <th className="p-3">Лот / Время</th>
              <th className="p-3">Жилец и представитель</th>
              <th className="p-3">Контакт</th>
              <th className="p-3">Комплектация и опции</th>
              <th className="p-3 text-right">Сумма</th>
              <th className="p-3">UTM</th>
              <th className="p-3">Статус CRM</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-grid)]">
            {leads.map((lead) => {
              const addonNames = lead.addons
                .map((id) => getAddonById(id)?.shortName)
                .filter((v): v is string => Boolean(v));
              return (
                <tr key={lead.id} className="hover:bg-[var(--color-plaster)]/40">
                  <td className="p-3 font-mono">
                    <span className="block font-semibold text-[var(--color-ink)]">
                      {lead.lotCode}
                    </span>
                    <span className="text-[10px] text-[var(--color-ink-muted)]">
                      {formatTimestampRu(lead.createdAt)}
                    </span>
                  </td>
                  <td className="p-3">
                    <span className="block font-semibold text-[var(--color-stamp-hover)]">
                      {lead.catName}
                    </span>
                    <span className="text-[11px] text-[var(--color-ink-muted)]">
                      {lead.ownerName}
                    </span>
                  </td>
                  <td className="p-3 font-mono text-[11px] text-[var(--color-ink)]">
                    {lead.contact}
                  </td>
                  <td className="p-3">
                    <span className="block font-medium text-[var(--color-ink)]">
                      {getUnitById(lead.unitId).name}
                    </span>
                    <span className="block text-[11px] text-[var(--color-ink-muted)]">
                      {getWoodById(lead.woodFinish).name} · {getFeltById(lead.feltColor).name}
                    </span>
                    {addonNames.length > 0 ? (
                      <span className="mt-0.5 block font-mono text-[10px] text-[var(--color-stamp-hover)]">
                        + {addonNames.join(", ")}
                      </span>
                    ) : null}
                  </td>
                  <td className="p-3 text-right font-mono font-semibold text-[var(--color-ink)]">
                    {formatRub(lead.totalPrice)}
                  </td>
                  <td className="p-3">
                    <span className="inline-block border border-[var(--color-grid-strong)] bg-[var(--color-plaster)] px-2 py-0.5 font-mono text-[10px] text-[var(--color-ink-muted)]">
                      {lead.utmSource}
                    </span>
                  </td>
                  <td className="p-3">
                    <select
                      aria-label={`Статус заявки ${lead.lotCode}`}
                      value={lead.status}
                      disabled={updatingId === lead.id}
                      onChange={(e) => void handleStatusChange(lead.id, e.target.value as LeadStatus)}
                      className="border border-[var(--color-grid-strong)] bg-white px-2 py-1 font-mono text-[11px] text-[var(--color-ink)] focus:border-[var(--color-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-stamp)]"
                    >
                      {LEAD_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {LEAD_STATUS_LABELS[st]}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
