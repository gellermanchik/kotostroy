import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import {
  calculateAuthoritativeTotal,
  type CreateLeadInput,
  type LeadRecord,
} from "./lead-schema";

type StorageMode = "file" | "memory";

const DATA_DIR = path.join(process.cwd(), ".data");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");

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
    globalForLeads.__kotostroyLeads ??= [];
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
      globalForLeads.__kotostroyLeads ??= [];
      return globalForLeads.__kotostroyLeads;
    }
    if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
      setStorageMode("memory");
      globalForLeads.__kotostroyLeads ??= [];
      return globalForLeads.__kotostroyLeads;
    }
  }

  globalForLeads.__kotostroyLeads ??= [];
  return globalForLeads.__kotostroyLeads;
}

export async function createLead(input: CreateLeadInput): Promise<LeadRecord> {
  return enqueueWrite(async () => {
    const existing = await loadLeads();
    const nextNumber = 38 + existing.length;
    const seqStr = String(nextNumber).padStart(2, "0");
    const uniqueAddons = Array.from(new Set(input.addons));
    const totalPrice = calculateAuthoritativeTotal(input.unitId, uniqueAddons);

    const record: LeadRecord = {
      id: crypto.randomUUID(),
      lotCode: `КС-04-${seqStr}`,
      contractNumber: `КС-2026-04${seqStr}`,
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
