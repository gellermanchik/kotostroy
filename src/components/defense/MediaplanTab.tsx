"use client";

import { useState } from "react";
import {
  AD_CREATIVES,
  COMPLIANCE_NOTES_2026,
  MINUS_WORDS,
  UNIT_ECONOMICS,
  WORDSTAT_KEYWORDS,
  type ScenarioKey,
} from "@/data/mediaplan";
import { calculateMediaplan } from "@/lib/mediaplan-calc";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { formatDecimal, formatInt, formatPct, formatRub, formatSignedPct } from "@/lib/format";
import { cn } from "@/lib/cn";

const SCENARIOS: { key: ScenarioKey; label: string }[] = [
  { key: "pessimistic", label: "Пессимистичный" },
  { key: "base", label: "Базовый (план)" },
  { key: "optimistic", label: "Оптимистичный" },
];

export function MediaplanTab() {
  const [budgetGross, setBudgetGross] = useState<number>(UNIT_ECONOMICS.defaultBudgetGross);
  const [scenario, setScenario] = useState<ScenarioKey>("base");
  const [subView, setSubView] = useState<"forecast" | "wordstat" | "creatives">("forecast");

  const model = calculateMediaplan(budgetGross, scenario);
  const { totals } = model;

  return (
    <div className="space-y-6">
      {/* Interactive Budget & Scenario Bar */}
      <div className="border border-[var(--color-ink)] bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-stamp)]">
              ИНТЕРАКТИВНЫЙ МЕДИАПЛАН РФ 2026 (30 ДНЕЙ)
            </span>
            <div className="mt-1 flex flex-wrap items-baseline gap-3">
              <NumberDisplay
                value={budgetGross}
                kind="rub"
                className="font-display text-2xl font-bold text-[var(--color-ink)]"
              />
              <span className="font-mono text-xs text-[var(--color-ink-muted)]">
                Gross (вкл. НДС 22% и сборы {formatRub(totals.taxesAndFees)} · Net{" "}
                {formatRub(totals.budgetNet)})
              </span>
            </div>
          </div>

          <div className="inline-flex border border-[var(--color-ink)] p-0.5 font-mono text-[11px]">
            {SCENARIOS.map((sc) => (
              <button
                key={sc.key}
                type="button"
                onClick={() => setScenario(sc.key)}
                className={cn(
                  "px-3 py-1.5 uppercase tracking-wider transition-colors",
                  scenario === sc.key
                    ? "bg-[var(--color-ink)] text-white"
                    : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                )}
              >
                {sc.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4">
          <label htmlFor="budget-slider" className="sr-only">
            Рекламный бюджет Gross в рублях
          </label>
          <input
            id="budget-slider"
            type="range"
            min={UNIT_ECONOMICS.minBudgetGross}
            max={UNIT_ECONOMICS.maxBudgetGross}
            step={5000}
            value={budgetGross}
            onChange={(e) => setBudgetGross(Number(e.target.value))}
            className="w-full accent-[var(--color-stamp)]"
          />
          <div className="mt-1 flex justify-between font-mono text-[10px] text-[var(--color-ink-muted)]">
            <span>30 000 ₽ (MVP)</span>
            <span>60 000 ₽ (Базовый тест)</span>
            <span>100 000 ₽ (A/B)</span>
            <span>150 000 ₽ (Масштаб)</span>
          </div>
        </div>

        {/* Top KPI Cards */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border border-[var(--color-grid)] bg-[var(--color-plaster)] p-3.5">
            <span className="font-mono text-[10px] uppercase text-[var(--color-ink-muted)]">
              Выручка (AOV {formatRub(UNIT_ECONOMICS.aov)})
            </span>
            <NumberDisplay
              value={totals.revenue}
              kind="rub"
              className="mt-1 block font-display text-xl font-bold text-[var(--color-ink)]"
            />
            <span className="font-mono text-[10px] text-[var(--color-ink-muted)]">
              {totals.sales} продаж из {totals.leads} лидов
            </span>
          </div>

          <div className="border border-[var(--color-grid)] bg-[var(--color-plaster)] p-3.5">
            <span className="font-mono text-[10px] uppercase text-[var(--color-ink-muted)]">
              Прибыль после рекламы
            </span>
            <NumberDisplay
              value={totals.contributionAfterAds}
              kind="rub"
              prefix={totals.contributionAfterAds >= 0 ? "+" : ""}
              className="mt-1 block font-display text-xl font-bold text-[var(--color-ink)]"
            />
            <span className="font-mono text-[10px] text-[var(--color-ink-muted)]">
              Вал. маржа {formatRub(UNIT_ECONOMICS.grossMargin)} (55%)
            </span>
          </div>

          <div className="border border-[var(--color-grid)] bg-[var(--color-plaster)] p-3.5">
            <span className="font-mono text-[10px] uppercase text-[var(--color-ink-muted)]">
              CPO (цена заказа Gross)
            </span>
            <NumberDisplay
              value={totals.cpoGross}
              kind="rub"
              className="mt-1 block font-display text-xl font-bold text-[var(--color-ink)]"
            />
            <span className="font-mono text-[10px] text-[var(--color-ink-muted)]">
              Безубыточность до {formatRub(UNIT_ECONOMICS.breakEvenCpo)}
            </span>
          </div>

          <div className="border border-[var(--color-ink)] bg-[var(--color-ink)] p-3.5 text-white">
            <span className="font-mono text-[10px] uppercase text-[var(--color-birch)]">
              ROMI · ROAS · ДРР
            </span>
            <NumberDisplay
              value={totals.romiPct}
              kind="pct"
              prefix={totals.romiPct > 0 ? "+" : ""}
              digits={1}
              className="mt-1 block font-display text-xl font-bold text-white"
            />
            <span className="font-mono text-[10px] text-white/75">
              ROAS {formatDecimal(totals.roas, 2)}x · ДРР {formatPct(totals.drrPct, 1)}
            </span>
          </div>
        </div>
      </div>

      {/* 2026 Regulatory badges */}
      <div className="grid gap-3 md:grid-cols-3">
        {COMPLIANCE_NOTES_2026.map((item) => (
          <div
            key={item.code}
            className="border border-[var(--color-grid-strong)] bg-white p-4 text-xs"
          >
            <span className="inline-block bg-[var(--color-blueprint-bg)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-white">
              {item.code}
            </span>
            <p className="mt-2 font-semibold text-[var(--color-ink)]">{item.title}</p>
            <p className="mt-1 leading-relaxed text-[var(--color-ink-muted)]">{item.detail}</p>
          </div>
        ))}
      </div>

      {/* Sub-view switcher */}
      <div className="flex flex-wrap gap-2 border-b border-[var(--color-grid-strong)] pb-3 font-mono text-[11px] uppercase tracking-wider">
        {[
          { id: "forecast", label: "Воронка и каналы (CTR / CPC / ROMI)" },
          { id: "wordstat", label: "Семантика Wordstat + VCG + минус-слова" },
          { id: "creatives", label: "Креативы (Поиск, РСЯ, Telegram, VK Клип)" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubView(tab.id as typeof subView)}
            className={cn(
              "border px-3.5 py-2 transition-colors",
              subView === tab.id
                ? "border-[var(--color-stamp)] bg-[var(--color-stamp)] text-white"
                : "border-[var(--color-grid-strong)] bg-white text-[var(--color-ink-muted)] hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {subView === "forecast" ? (
        <div className="overflow-x-auto border border-[var(--color-grid-strong)] bg-white">
          <table className="w-full min-w-[920px] border-collapse text-right font-mono text-[11px]">
            <thead>
              <tr className="border-b border-[var(--color-ink)] bg-[var(--color-plaster)] text-[10px] uppercase text-[var(--color-ink-muted)]">
                <th className="p-3 text-left">Канал (налог 2026)</th>
                <th className="p-3">Gross</th>
                <th className="p-3">Net</th>
                <th className="p-3">Показы</th>
                <th className="p-3">CTR</th>
                <th className="p-3">Клики</th>
                <th className="p-3">CPC Net/Gr</th>
                <th className="p-3">Лиды (CR1)</th>
                <th className="p-3">CPL</th>
                <th className="p-3">Продажи</th>
                <th className="p-3">CPO</th>
                <th className="p-3">ДРР</th>
                <th className="p-3">ROMI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-grid)]">
              {model.channels.map((ch) => (
                <tr key={ch.id}>
                  <td className="p-3 text-left font-sans">
                    <span className="block font-semibold text-[var(--color-ink)]">
                      {ch.shortName}
                    </span>
                    <span className="font-mono text-[10px] text-[var(--color-ink-muted)]">
                      {ch.taxLabel}
                    </span>
                  </td>
                  <td className="p-3">{formatRub(ch.budgetGross)}</td>
                  <td className="p-3 text-[var(--color-ink-muted)]">{formatRub(ch.budgetNet)}</td>
                  <td className="p-3">{formatInt(ch.impressions)}</td>
                  <td className="p-3">{formatPct(ch.ctrPct, 2)}</td>
                  <td className="p-3">{formatInt(ch.clicks)}</td>
                  <td className="p-3">
                    {formatDecimal(ch.cpcNet, 1)} / {formatDecimal(ch.cpcGross, 1)}
                  </td>
                  <td className="p-3">
                    {ch.leads} ({formatPct(ch.cr1Pct, 1)})
                  </td>
                  <td className="p-3">{formatRub(ch.cplGross)}</td>
                  <td className="p-3 font-semibold">{ch.sales}</td>
                  <td className="p-3">{formatRub(ch.cpoGross)}</td>
                  <td className="p-3">{formatPct(ch.drrPct, 1)}</td>
                  <td
                    className={cn(
                      "p-3 font-semibold",
                      ch.romiPct >= 0 ? "text-[var(--color-ink)]" : "text-[var(--color-stamp)]"
                    )}
                  >
                    {formatSignedPct(ch.romiPct, 1)}
                  </td>
                </tr>
              ))}
              <tr className="border-t-2 border-[var(--color-ink)] bg-[var(--color-plaster)] font-semibold">
                <td className="p-3 text-left font-sans text-[var(--color-ink)]">ИТОГО (30 ДНЕЙ)</td>
                <td className="p-3">{formatRub(totals.budgetGross)}</td>
                <td className="p-3">{formatRub(totals.budgetNet)}</td>
                <td className="p-3">{formatInt(totals.impressions)}</td>
                <td className="p-3">{formatPct(totals.ctrPct, 2)}</td>
                <td className="p-3">{formatInt(totals.clicks)}</td>
                <td className="p-3">
                  {formatDecimal(totals.cpcNet, 1)} / {formatDecimal(totals.cpcGross, 1)}
                </td>
                <td className="p-3">
                  {totals.leads} ({formatPct(totals.cr1Pct, 2)})
                </td>
                <td className="p-3">{formatRub(totals.cplGross)}</td>
                <td className="p-3">{totals.sales}</td>
                <td className="p-3">{formatRub(totals.cpoGross)}</td>
                <td className="p-3">{formatPct(totals.drrPct, 1)}</td>
                <td className="p-3 text-[var(--color-stamp)]">
                  {formatSignedPct(totals.romiPct, 1)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      ) : null}

      {subView === "wordstat" ? (
        <div className="space-y-4">
          <div className="overflow-x-auto border border-[var(--color-grid-strong)] bg-white">
            <table className="w-full min-w-[740px] border-collapse text-right font-mono text-[11px]">
              <thead>
                <tr className="border-b border-[var(--color-ink)] bg-[var(--color-plaster)] text-[10px] uppercase text-[var(--color-ink-muted)]">
                  <th className="p-3 text-left">Поисковая фраза (Москва + РФ)</th>
                  <th className="p-3">Wordstat/мес</th>
                  <th className="p-3">Объём VCG</th>
                  <th className="p-3">Показы</th>
                  <th className="p-3">CTR</th>
                  <th className="p-3">Клики</th>
                  <th className="p-3">CPC без НДС</th>
                  <th className="p-3">Бюджет Net</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-grid)]">
                {WORDSTAT_KEYWORDS.map((kw) => (
                  <tr key={kw.id}>
                    <td className="p-3 text-left font-sans text-xs text-[var(--color-ink)]">
                      {kw.query}
                    </td>
                    <td className="p-3">{formatInt(kw.monthlyFreq)}</td>
                    <td className="p-3">{kw.vcgVolume}</td>
                    <td className="p-3">{formatInt(kw.plannedImpressions)}</td>
                    <td className="p-3">{formatPct(kw.ctrPct, 1)}</td>
                    <td className="p-3">{kw.clicks}</td>
                    <td className="p-3">{formatRub(kw.cpcNet)}</td>
                    <td className="p-3">{formatRub(kw.budgetNet)}</td>
                  </tr>
                ))}
                <tr className="border-t-2 border-[var(--color-ink)] bg-[var(--color-plaster)] font-semibold">
                  <td className="p-3 text-left font-sans">ИТОГО ПО ПОИСКУ (БАЗА 20 000 ₽ NET)</td>
                  <td className="p-3">5 840</td>
                  <td className="p-3">77</td>
                  <td className="p-3">4 000</td>
                  <td className="p-3">10,0%</td>
                  <td className="p-3">400</td>
                  <td className="p-3">50 ₽</td>
                  <td className="p-3">20 000 ₽</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="border border-[var(--color-grid-strong)] bg-white p-4">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--color-stamp-hover)]">
              МИНУС-СЛОВА НА УРОВНЕ КАМПАНИИ (ОТСЕЧЕНИЕ НЕРЕЛЕВАНТА)
            </span>
            <p className="mt-2 font-mono text-[11px] leading-relaxed text-[var(--color-ink-muted)]">
              {MINUS_WORDS}
            </p>
          </div>
        </div>
      ) : null}

      {subView === "creatives" ? (
        <div className="grid gap-4 md:grid-cols-2">
          {AD_CREATIVES.map((ad) => (
            <div
              key={ad.id}
              className="flex flex-col justify-between border border-[var(--color-grid-strong)] bg-white p-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-grid)] pb-2.5 font-mono text-[10px] uppercase tracking-wider">
                  <span className="font-semibold text-[var(--color-ink)]">{ad.channel}</span>
                  <span className="text-[var(--color-stamp)]">{ad.formatBadge}</span>
                </div>

                <p className="mt-3 text-sm font-semibold text-[#1A4B8C]">
                  {ad.title1}
                  {ad.title2 ? ` · ${ad.title2}` : ""}
                </p>
                {ad.displayUrl ? (
                  <p className="mt-0.5 font-mono text-[11px] text-[#2D7A4D]">
                    {ad.displayUrl} · Реклама
                  </p>
                ) : null}
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink)]">{ad.body}</p>

                {ad.sitelinks ? (
                  <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[var(--color-grid)] pt-3">
                    {ad.sitelinks.map((sl) => (
                      <div key={sl.title} className="text-[11px]">
                        <span className="block font-medium text-[#1A4B8C]">{sl.title}</span>
                        <span className="text-[var(--color-ink-muted)]">{sl.desc}</span>
                      </div>
                    ))}
                  </div>
                ) : null}

                {ad.notes ? (
                  <p className="mt-3 border-t border-[var(--color-grid)] pt-2.5 text-[11px] text-[var(--color-ink-muted)]">
                    {ad.notes}
                  </p>
                ) : null}
              </div>

              {ad.erid ? (
                <p className="mt-3 border-t border-dashed border-[var(--color-grid-strong)] pt-2.5 font-mono text-[10px] text-[var(--color-ink-muted)]">
                  {ad.erid}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
