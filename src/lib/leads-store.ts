import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import {
  calculateAuthoritativeTotal,
  type CreateLeadInput,
  type LeadRecord,
  type LeadsSummary,
  type LeadStatus,
} from "./lead-schema";

export type StorageMode = "file" | "memory";

const DATA_DIR = path.join(process.cwd(), ".data");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");

const SEED_LEADS: LeadRecord[] = [
  {
    id: "seed-001",
    lotCode: "КС-04-33",
    contractNumber: "ДДУ-2026-0433",
    createdAt: "2026-12-02T09:14:00.000Z",
    ownerName: "Елена Ковалёва",
    catName: "Аркадий",
    contact: "@elena_kovaleva",
    unitId: "duplex-d2",
    woodFinish: "walnut",
    feltColor: "graphite",
    addons: ["brass-plate"],
    totalPrice: 18100,
    status: "settled",
    utmSource: "yandex_search",
    utmMedium: "cpc",
    utmCampaign: "party04_search",
  },
  {
    id: "seed-002",
    lotCode: "КС-04-34",
    contractNumber: "ДДУ-2026-0434",
    createdAt: "2026-12-02T11:42:00.000Z",
    ownerName: "Дмитрий Соколов",
    catName: "Генрих (11 кг)",
    contact: "+7 (921) 540-18-92",
    unitId: "penthouse-p3",
    woodFinish: "oak",
    feltColor: "oat",
    addons: ["sisal-refill"],
    totalPrice: 25300,
    status: "workshop",
    utmSource: "yandex_search",
    utmMedium: "cpc",
    utmCampaign: "party04_mainecoon",
  },
  {
    id: "seed-003",
    lotCode: "КС-04-35",
    contractNumber: "ДДУ-2026-0435",
    createdAt: "2026-12-02T14:05:00.000Z",
    ownerName: "Алина Морозова",
    catName: "Марта",
    contact: "@alina_m_ekb",
    unitId: "studio-m1",
    woodFinish: "birch",
    feltColor: "terracotta",
    addons: [],
    totalPrice: 11900,
    status: "confirmed",
    utmSource: "telegram",
    utmMedium: "cpc",
    utmCampaign: "party04_interior",
  },
  {
    id: "seed-004",
    lotCode: "КС-04-36",
    contractNumber: "ДДУ-2026-0436",
    createdAt: "2026-12-02T16:28:00.000Z",
    ownerName: "Игорь Петров",
    catName: "Кефир",
    contact: "@igor_basmanny",
    unitId: "duplex-d2",
    woodFinish: "birch",
    feltColor: "oat",
    addons: ["brass-plate", "apt-engraving"],
    totalPrice: 19000,
    status: "confirmed",
    utmSource: "vk_clips",
    utmMedium: "cpc",
    utmCampaign: "party04_video",
  },
  {
    id: "seed-005",
    lotCode: "КС-04-37",
    contractNumber: "ДДУ-2026-0437",
    createdAt: "2026-12-02T18:51:00.000Z",
    ownerName: "Ольга Волкова",
    catName: "Шпрот и Пломбир",
    contact: "+7 (917) 304-77-11",
    unitId: "penthouse-p3",
    woodFinish: "walnut",
    feltColor: "terracotta",
    addons: ["brass-plate"],
    totalPrice: 25100,
    status: "new",
    utmSource: "yandex_rsya",
    utmMedium: "cpc",
    utmCampaign: "party04_retarg",
  },
];

const MAX_LEADS = 500;

const globalForLeads = globalThis as typeof globalThis & {
  __kotostroyLeads?: LeadRecord[];
  __kotostroyStorageMode?: StorageMode;
  __kotostroyWriteQueue?: Promise<void>;
};

function getStorageMode(): StorageMode {
  return globalForLeads.__kotostroyStorageMode ?? "file";
}

function setStorageMode(mode: StorageMode): void {
  globalForLeads.__kotostroyStorageMode = mode;
}

function enqueueWrite<T>(fn: () => Promise<T>): Promise<T> {
  const prev = globalForLeads.__kotostroyWriteQueue ?? Promise.resolve();
  const next = prev.then(fn, fn);
  globalForLeads.__kotostroyWriteQueue = next.then(
    () => undefined,
    () => undefined
  );
  return next;
}

async function persistLeads(leads: LeadRecord[]): Promise<void> {
  globalForLeads.__kotostroyLeads = leads;
  if (getStorageMode() === "memory") return;

  const tmp = path.join(DATA_DIR, `leads.${crypto.randomUUID()}.tmp`);
  try {
    await fs.mkdir(DATA_DIR, { recursive: true, mode: 0o700 });
    await fs.writeFile(tmp, JSON.stringify(leads, null, 2), { encoding: "utf8", mode: 0o600 });
    await fs.rename(tmp, LEADS_FILE);
  } catch (err) {
    await fs.unlink(tmp).catch(() => undefined);
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
      setStorageMode("memory");
      return;
    }
    throw err;
  }
}

async function loadLeads(): Promise<LeadRecord[]> {
  if (getStorageMode() === "memory") {
    globalForLeads.__kotostroyLeads ??= [...SEED_LEADS];
    return globalForLeads.__kotostroyLeads;
  }

  try {
    const raw = await fs.readFile(LEADS_FILE, "utf8");
    const parsed = JSON.parse(raw) as LeadRecord[];
    if (Array.isArray(parsed)) {
      globalForLeads.__kotostroyLeads = parsed;
      return parsed;
    }
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "ENOENT") {
      globalForLeads.__kotostroyLeads ??= [...SEED_LEADS];
      return globalForLeads.__kotostroyLeads;
    }
    if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
      setStorageMode("memory");
      globalForLeads.__kotostroyLeads ??= [...SEED_LEADS];
      return globalForLeads.__kotostroyLeads;
    }
  }

  globalForLeads.__kotostroyLeads ??= [...SEED_LEADS];
  return globalForLeads.__kotostroyLeads;
}

export function buildLeadsSummary(leads: LeadRecord[]): LeadsSummary {
  const byStatus: Record<LeadStatus, number> = {
    new: 0,
    confirmed: 0,
    workshop: 0,
    settled: 0,
  };
  let totalRevenue = 0;

  for (const lead of leads) {
    byStatus[lead.status] += 1;
    totalRevenue += lead.totalPrice;
  }

  return {
    totalCount: leads.length,
    totalRevenue,
    byStatus,
  };
}

export async function listLeads(): Promise<{
  leads: LeadRecord[];
  summary: LeadsSummary;
  storageMode: StorageMode;
}> {
  const leads = await loadLeads();
  const sorted = [...leads].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  return {
    leads: sorted,
    summary: buildLeadsSummary(sorted),
    storageMode: getStorageMode(),
  };
}

export async function createLead(input: CreateLeadInput): Promise<LeadRecord> {
  return enqueueWrite(async () => {
    const existing = await loadLeads();
    const nextLotNumber = 33 + existing.length;
    const lotStr = String(nextLotNumber).padStart(2, "0");
    const uniqueAddons = Array.from(new Set(input.addons));
    const totalPrice = calculateAuthoritativeTotal(input.unitId, uniqueAddons);

    const record: LeadRecord = {
      id: crypto.randomUUID(),
      lotCode: `КС-04-${lotStr}`,
      contractNumber: `ДДУ-2026-04${lotStr}`,
      createdAt: new Date().toISOString(),
      ownerName: input.ownerName,
      catName: input.catName,
      contact: input.contact,
      unitId: input.unitId,
      woodFinish: input.woodFinish,
      feltColor: input.feltColor,
      addons: uniqueAddons,
      totalPrice,
      status: "new",
      utmSource: input.utmSource || "direct",
      utmMedium: input.utmMedium || "none",
      utmCampaign: input.utmCampaign || "party04",
    };

    const updated = [record, ...existing].slice(0, MAX_LEADS);
    await persistLeads(updated);
    return record;
  });
}

export async function updateLeadStatus(id: string, status: LeadStatus): Promise<LeadRecord | null> {
  return enqueueWrite(async () => {
    const existing = await loadLeads();
    const index = existing.findIndex((item) => item.id === id);
    if (index === -1) return null;

    const updatedRecord: LeadRecord = { ...existing[index], status };
    const updated = [...existing];
    updated[index] = updatedRecord;
    await persistLeads(updated);
    return updatedRecord;
  });
}
