import { CHANNEL_TEMPLATES, UNIT_ECONOMICS, type ScenarioKey } from "@/data/mediaplan";

export interface ChannelForecastRow {
  id: string;
  name: string;
  shortName: string;
  taxLabel: string;
  budgetGross: number;
  taxesAndFees: number;
  budgetNet: number;
  impressions: number;
  ctrPct: number;
  clicks: number;
  cpcNet: number;
  cpcGross: number;
  cr1Pct: number;
  leads: number;
  cplGross: number;
  cr2Pct: number;
  sales: number;
  cpoGross: number;
  revenue: number;
  grossProfit: number;
  drrPct: number;
  roas: number;
  romiPct: number;
}

export interface MediaplanTotals {
  budgetGross: number;
  taxesAndFees: number;
  budgetNet: number;
  impressions: number;
  ctrPct: number;
  clicks: number;
  cpcNet: number;
  cpcGross: number;
  cr1Pct: number;
  leads: number;
  cplGross: number;
  cr2Pct: number;
  sales: number;
  cpoGross: number;
  revenue: number;
  grossProfit: number;
  contributionAfterAds: number;
  drrPct: number;
  roas: number;
  romiPct: number;
}

export interface MediaplanResult {
  scenario: ScenarioKey;
  channels: ChannelForecastRow[];
  totals: MediaplanTotals;
}

export function calculateMediaplan(budgetGross: number, scenario: ScenarioKey): MediaplanResult {
  const safeGross = Math.max(
    UNIT_ECONOMICS.minBudgetGross,
    Math.min(UNIT_ECONOMICS.maxBudgetGross, Math.round(budgetGross))
  );
  const scale = safeGross / UNIT_ECONOMICS.defaultBudgetGross;

  const channels: ChannelForecastRow[] = CHANNEL_TEMPLATES.map((tpl) => {
    const sc = tpl.scenarios[scenario];
    const chGross = Math.round(safeGross * tpl.grossShare);
    const chNet =
      tpl.taxMode === "vat22"
        ? Math.round(chGross / (1 + UNIT_ECONOMICS.vatRate))
        : Math.round(chGross * (12800 / 13640));
    const taxes = chGross - chNet;

    const impressions = Math.round(sc.impressionsPer60k * scale);
    const clicks = Math.max(1, Math.round((impressions * sc.ctrPct) / 100));
    const cpcNet = chNet / clicks;
    const cpcGross = chGross / clicks;

    const leads = Math.max(1, Math.round((clicks * sc.cr1Pct) / 100));
    const cplGross = chGross / leads;

    const sales = Math.max(1, Math.round((leads * sc.cr2Pct) / 100));
    const cpoGross = chGross / sales;

    const revenue = sales * UNIT_ECONOMICS.aov;
    const grossProfit = sales * UNIT_ECONOMICS.grossMargin;
    const drrPct = revenue > 0 ? (chGross / revenue) * 100 : 0;
    const roas = chGross > 0 ? revenue / chGross : 0;
    const romiPct = chGross > 0 ? ((grossProfit - chGross) / chGross) * 100 : 0;

    return {
      id: tpl.id,
      name: tpl.name,
      shortName: tpl.shortName,
      taxLabel: tpl.taxLabel,
      budgetGross: chGross,
      taxesAndFees: taxes,
      budgetNet: chNet,
      impressions,
      ctrPct: (clicks / Math.max(1, impressions)) * 100,
      clicks,
      cpcNet,
      cpcGross,
      cr1Pct: (leads / clicks) * 100,
      leads,
      cplGross,
      cr2Pct: (sales / leads) * 100,
      sales,
      cpoGross,
      revenue,
      grossProfit,
      drrPct,
      roas,
      romiPct,
    };
  });

  const sumGross = channels.reduce((s, c) => s + c.budgetGross, 0);
  const sumNet = channels.reduce((s, c) => s + c.budgetNet, 0);
  const sumTaxes = sumGross - sumNet;
  const sumImp = channels.reduce((s, c) => s + c.impressions, 0);
  const sumClicks = channels.reduce((s, c) => s + c.clicks, 0);
  const sumLeads = channels.reduce((s, c) => s + c.leads, 0);
  const sumSales = channels.reduce((s, c) => s + c.sales, 0);
  const sumRevenue = sumSales * UNIT_ECONOMICS.aov;
  const sumProfit = sumSales * UNIT_ECONOMICS.grossMargin;

  return {
    scenario,
    channels,
    totals: {
      budgetGross: sumGross,
      taxesAndFees: sumTaxes,
      budgetNet: sumNet,
      impressions: sumImp,
      ctrPct: (sumClicks / Math.max(1, sumImp)) * 100,
      clicks: sumClicks,
      cpcNet: sumNet / Math.max(1, sumClicks),
      cpcGross: sumGross / Math.max(1, sumClicks),
      cr1Pct: (sumLeads / Math.max(1, sumClicks)) * 100,
      leads: sumLeads,
      cplGross: sumGross / Math.max(1, sumLeads),
      cr2Pct: (sumSales / Math.max(1, sumLeads)) * 100,
      sales: sumSales,
      cpoGross: sumGross / Math.max(1, sumSales),
      revenue: sumRevenue,
      grossProfit: sumProfit,
      contributionAfterAds: sumProfit - sumGross,
      drrPct: sumRevenue > 0 ? (sumGross / sumRevenue) * 100 : 0,
      roas: sumGross > 0 ? sumRevenue / sumGross : 0,
      romiPct: sumGross > 0 ? ((sumProfit - sumGross) / sumGross) * 100 : 0,
    },
  };
}
