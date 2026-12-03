"use client";

import {
  calculateAuthoritativeOrder,
  createLeadSchema,
  type LeadRecord,
  type LeadStatus,
} from "@/lib/lead-schema";
import { getProductById, getUnitById, getWoodById } from "@/data/catalog";

const STORAGE_KEY = "kotostroy_crm_leads_v1";

const SEED_LEADS: LeadRecord[] = [
  {
    id: "seed-1",
    requestType: "order",
    lotCode: "ЛОТ-04/11",
    contractNumber: "КТ-2026-0411",
    createdAt: "2026-12-03T11:24:00.000Z",
    ownerName: "Елена Соколова",
    catName: "Аркадий",
    contact: "@esokolova_msk",
    deliveryMode: "moscow",
    comment: "Хамовники, удобно вечером после 19:00",
    unitId: "duplex-d2",
    woodFinish: "walnut",
    feltColor: "graphite",
    addons: [],
    items: [],
    itemsSubtotal: 21900,
    discountRub: 0,
    deliveryCostRub: 0,
    totalPrice: 21900,
    status: "workshop",
    utmSource: "yandex_search",
    utmMedium: "cpc",
    utmCampaign: "cat_towers_msk",
  },
  {
    id: "seed-2",
    requestType: "order",
    lotCode: "ЛОТ-04/10",
    contractNumber: "КТ-2026-0410",
    createdAt: "2026-12-03T09:12:00.000Z",
    ownerName: "Дмитрий Волков",
    catName: "Генрих",
    contact: "+7 (921) 540-18-92",
    deliveryMode: "sdek",
    comment: "Санкт-Петербург, ПВЗ на Петроградской",
    unitId: "penthouse-p3",
    woodFinish: "oak",
    feltColor: "terracotta",
    addons: ["brass-plate", "sisal-refill"],
    items: [],
    itemsSubtotal: 35200,
    discountRub: 0,
    deliveryCostRub: 900,
    totalPrice: 36100,
    status: "confirmed",
    utmSource: "yandex_rsya",
    utmMedium: "display",
    utmCampaign: "mainecoon_16kg",
  },
  {
    id: "seed-3",
    requestType: "showroom",
    lotCode: "ВИЗИТ-04/09",
    contractNumber: "ШР-2026-0409",
    createdAt: "2026-12-02T17:45:00.000Z",
    ownerName: "Алина Морозова",
    catName: "Визит в шоурум",
    contact: "@alina_m_design",
    deliveryMode: "showroom",
    comment: "Суббота около 14:00, хотим сравнить орех и берёзу",
    unitId: "duplex-d2",
    woodFinish: "birch",
    feltColor: "oat",
    addons: [],
    items: [],
    itemsSubtotal: 0,
    discountRub: 0,
    deliveryCostRub: 0,
    totalPrice: 0,
    status: "new",
    utmSource: "telegram",
    utmMedium: "channel",
    utmCampaign: "khlebozavod_showroom",
  },
  {
    id: "seed-4",
    requestType: "order",
    lotCode: "ЛОТ-04/08",
    contractNumber: "КТ-2026-0408",
    createdAt: "2026-12-01T14:30:00.000Z",
    ownerName: "Ольга Васильева",
    catName: "Шпрот и Пломбир",
    contact: "+7 (917) 204-77-31",
    deliveryMode: "sdek",
    comment: "Казань, курьером до двери",
    unitId: "penthouse-p3",
    woodFinish: "walnut",
    feltColor: "terracotta",
    addons: [],
    items: [
      {
        productId: "penthouse-p3",
        woodFinish: "walnut",
        feltColor: "terracotta",
        addons: [],
        quantity: 1,
      },
      {
        productId: "floor-nisha",
        woodFinish: "walnut",
        feltColor: "terracotta",
        addons: [],
        quantity: 1,
      },
    ],
    itemsSubtotal: 40734,
    discountRub: 3066,
    deliveryCostRub: 900,
    totalPrice: 41634,
    status: "settled",
    utmSource: "vk_target",
    utmMedium: "social",
    utmCampaign: "interior_cats",
  },
];

let cachedRaw: string | null = null;
let cachedLeads: LeadRecord[] = SEED_LEADS;
const listeners = new Set<() => void>();

function isBrowser(): boolean {
  try {
    return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
  } catch {
    return false;
  }
}

function notifyListeners(): void {
  listeners.forEach((listener) => listener());
}

function saveLeads(leads: LeadRecord[]): void {
  cachedLeads = leads;
  if (!isBrowser()) return;
  try {
    const serialized = JSON.stringify(leads);
    cachedRaw = serialized;
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // Ignore storage quota issues in private browsing
  }
  notifyListeners();
}

export function getClientLeads(): LeadRecord[] {
  if (!isBrowser()) return SEED_LEADS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const serialized = JSON.stringify(SEED_LEADS);
      cachedRaw = serialized;
      cachedLeads = SEED_LEADS;
      window.localStorage.setItem(STORAGE_KEY, serialized);
      return cachedLeads;
    }
    if (raw === cachedRaw) {
      return cachedLeads;
    }
    const parsed = JSON.parse(raw) as unknown;
    if (
      !Array.isArray(parsed) ||
      !parsed.every(
        (item) =>
          item &&
          typeof item === "object" &&
          typeof (item as LeadRecord).id === "string" &&
          typeof (item as LeadRecord).contractNumber === "string"
      )
    ) {
      return SEED_LEADS;
    }
    cachedRaw = raw;
    cachedLeads = parsed as LeadRecord[];
    return cachedLeads;
  } catch {
    return SEED_LEADS;
  }
}

export function getServerLeadsSnapshot(): LeadRecord[] {
  return SEED_LEADS;
}

export function subscribeClientLeads(listener: () => void): () => void {
  listeners.add(listener);
  if (typeof window === "undefined") {
    return () => {
      listeners.delete(listener);
    };
  }
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      cachedRaw = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function submitClientLead(
  rawInput: unknown
): { ok: true; lead: LeadRecord } | { ok: false; error: string; field: string | null } {
  const parsed = createLeadSchema.safeParse(rawInput);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return {
      ok: false,
      error: firstIssue?.message ?? "Проверьте заполнение полей формы",
      field: firstIssue?.path[0] ? String(firstIssue.path[0]) : null,
    };
  }

  const input = parsed.data;
  const pricing = calculateAuthoritativeOrder(input);
  const existing = getClientLeads();
  const nextSeq = 412 + existing.filter((item) => !item.id.startsWith("seed-")).length;
  const prefix =
    input.requestType === "showroom"
      ? "ШР"
      : input.requestType === "callback"
        ? "КС"
        : "КТ";
  const lotPrefix =
    input.requestType === "showroom"
      ? "ВИЗИТ"
      : input.requestType === "callback"
        ? "ВОПРОС"
        : "ЛОТ";

  let leadId = `lead-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  try {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      leadId = crypto.randomUUID();
    }
  } catch {
    // Fallback ID on non-secure file:// contexts
  }

  const lead: LeadRecord = {
    id: leadId,
    requestType: input.requestType,
    lotCode: `${lotPrefix}-04/${String(nextSeq).slice(-2)}`,
    contractNumber: `${prefix}-2026-${String(nextSeq).padStart(4, "0")}`,
    createdAt: new Date().toISOString(),
    ownerName: input.ownerName,
    catName: input.catName,
    contact: input.contact,
    deliveryMode: input.deliveryMode,
    comment: input.comment,
    unitId: input.unitId,
    woodFinish: input.woodFinish,
    feltColor: input.feltColor,
    addons: input.addons,
    items: input.items,
    itemsSubtotal: pricing.itemsSubtotal,
    discountRub: pricing.discountRub,
    deliveryCostRub: pricing.deliveryCostRub,
    totalPrice: pricing.totalPrice,
    status: "new",
    utmSource: input.utmSource,
    utmMedium: input.utmMedium,
    utmCampaign: input.utmCampaign,
  };

  saveLeads([lead, ...existing]);
  return { ok: true, lead };
}

export function updateClientLeadStatus(id: string, status: LeadStatus): void {
  const next = getClientLeads().map((lead) => (lead.id === id ? { ...lead, status } : lead));
  saveLeads(next);
}

export function deleteClientLead(id: string): void {
  const next = getClientLeads().filter((lead) => lead.id !== id);
  saveLeads(next);
}

export function resetDemoLeads(): void {
  saveLeads(SEED_LEADS);
}

export function describeLeadComposition(lead: LeadRecord): string {
  if (lead.requestType === "showroom") return "Запись в шоурум (Хлебозавод №9)";
  if (lead.requestType === "callback") return "Консультация 10 минут";
  if (lead.items.length > 0) {
    return lead.items
      .map((item) => {
        const product = getProductById(item.productId);
        return item.quantity > 1 ? `${product.name} × ${item.quantity}` : product.name;
      })
      .join(" + ");
  }
  const unit = getUnitById(lead.unitId);
  const wood = getWoodById(lead.woodFinish);
  return `${unit.name} (${wood.name})`;
}

function escapeCsvCell(value: string | number): string {
  const str = String(value ?? "");
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function exportLeadsCsv(leads: LeadRecord[]): string {
  const headers = [
    "Номер",
    "Дата",
    "Тип",
    "Статус",
    "Клиент",
    "Питомец / тема",
    "Контакт",
    "Состав",
    "Итого (руб)",
    "UTM Source",
    "UTM Medium",
    "UTM Campaign",
    "Комментарий",
  ];
  const rows = leads.map((lead) => [
    lead.contractNumber,
    new Date(lead.createdAt).toLocaleString("ru-RU"),
    lead.requestType,
    lead.status,
    lead.ownerName,
    lead.catName,
    lead.contact,
    describeLeadComposition(lead),
    lead.totalPrice,
    lead.utmSource,
    lead.utmMedium,
    lead.utmCampaign,
    lead.comment,
  ]);
  return [headers, ...rows].map((row) => row.map(escapeCsvCell).join(";")).join("\n");
}
