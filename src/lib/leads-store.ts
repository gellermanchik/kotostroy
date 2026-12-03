import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import {
  calculateAuthoritativeOrder,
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
  __kotostroyOrderSeq?: number;
  __kotostroyInquirySeq?: number;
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

function extractTrailingNumber(code: string, prefix: string): number {
  if (!code.startsWith(prefix)) return 0;
  const parsed = Number.parseInt(code.slice(prefix.length), 10);
  return Number.isFinite(parsed) ? parsed : 0;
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
    const isOrder = input.requestType === "order";

    let lotCode: string;
    let contractNumber: string;

    if (isOrder) {
      const maxDiskOrder = existing.reduce(
        (max, rec) => Math.max(max, extractTrailingNumber(rec.contractNumber, "КС-2026-04")),
        37
      );
      const nextOrder = Math.max(globalForLeads.__kotostroyOrderSeq ?? 37, maxDiskOrder) + 1;
      globalForLeads.__kotostroyOrderSeq = nextOrder;
      const seqStr = String(nextOrder).padStart(2, "0");
      lotCode = `КС-04-${seqStr}`;
      contractNumber = `КС-2026-04${seqStr}`;
    } else {
      const maxDiskInq = existing.reduce(
        (max, rec) => Math.max(max, extractTrailingNumber(rec.contractNumber, "ШР-2026-")),
        100
      );
      const nextInq = Math.max(globalForLeads.__kotostroyInquirySeq ?? 100, maxDiskInq) + 1;
      globalForLeads.__kotostroyInquirySeq = nextInq;
      const seqStr = String(nextInq).padStart(3, "0");
      lotCode = `ШР-${seqStr}`;
      contractNumber = `ШР-2026-${seqStr}`;
    }

    const sanitizedAddons =
      isOrder && input.items.length === 0 ? Array.from(new Set(input.addons)) : [];
    const sanitizedItems = isOrder
      ? input.items.map((item) => ({
          ...item,
          addons: Array.from(new Set(item.addons)),
        }))
      : [];

    const pricing = calculateAuthoritativeOrder({
      ...input,
      addons: sanitizedAddons,
      items: sanitizedItems,
    });

    const record: LeadRecord = {
      id: crypto.randomUUID(),
      requestType: input.requestType,
      lotCode,
      contractNumber,
      createdAt: new Date().toISOString(),
      ownerName: input.ownerName,
      catName: input.catName,
      contact: input.contact,
      deliveryMode: input.deliveryMode,
      comment: input.comment,
      unitId: input.unitId,
      woodFinish: input.woodFinish,
      feltColor: input.feltColor,
      addons: sanitizedAddons,
      items: sanitizedItems,
      itemsSubtotal: pricing.itemsSubtotal,
      discountRub: pricing.discountRub,
      deliveryCostRub: pricing.deliveryCostRub,
      totalPrice: pricing.totalPrice,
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
