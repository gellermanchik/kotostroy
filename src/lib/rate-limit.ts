import type { NextRequest } from "next/server";

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 30;
const MAX_BUCKETS = 1000;

interface RateBucket {
  timestamps: number[];
}

const globalRateStore = globalThis as typeof globalThis & {
  __kotostroyRateBuckets?: Map<string, RateBucket>;
};

function getBuckets(): Map<string, RateBucket> {
  if (!globalRateStore.__kotostroyRateBuckets) {
    globalRateStore.__kotostroyRateBuckets = new Map();
  }
  return globalRateStore.__kotostroyRateBuckets;
}

export function getClientIp(request: NextRequest): string {
  if (process.env.TRUST_PROXY === "1" || process.env.VERCEL === "1") {
    const vercelIp = request.headers.get("x-vercel-forwarded-for");
    if (vercelIp) return vercelIp.split(",")[0]?.trim() || "proxy";
    const realIp = request.headers.get("x-real-ip");
    if (realIp) return realIp.trim();
  }
  return "local-client";
}

export function checkRateLimit(key: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const cutoff = now - WINDOW_MS;
  const buckets = getBuckets();

  if (buckets.size >= MAX_BUCKETS && !buckets.has(key)) {
    for (const [k, b] of buckets.entries()) {
      const fresh = b.timestamps.filter((t) => t > cutoff);
      if (fresh.length === 0) {
        buckets.delete(k);
      } else {
        b.timestamps = fresh;
      }
    }
    if (buckets.size >= MAX_BUCKETS) {
      return { allowed: false, retryAfterSec: 15 };
    }
  }

  const bucket = buckets.get(key) ?? { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((t) => t > cutoff);

  if (bucket.timestamps.length >= MAX_REQUESTS) {
    const oldest = bucket.timestamps[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + WINDOW_MS - now) / 1000));
    buckets.set(key, bucket);
    return { allowed: false, retryAfterSec };
  }

  bucket.timestamps.push(now);
  buckets.set(key, bucket);
  return { allowed: true, retryAfterSec: 0 };
}

export async function readBodyLimited(
  request: NextRequest,
  maxBytes: number
): Promise<{ ok: true; text: string } | { ok: false; status: 413 | 400; error: string }> {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > maxBytes) {
    return { ok: false, status: 413, error: "Слишком большой размер запроса" };
  }

  if (!request.body) {
    return { ok: false, status: 400, error: "Пустое тело запроса" };
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        total += value.byteLength;
        if (total > maxBytes) {
          await reader.cancel();
          return { ok: false, status: 413, error: "Слишком большой размер запроса" };
        }
        chunks.push(value);
      }
    }
  } catch {
    return { ok: false, status: 400, error: "Не удалось прочитать тело запроса" };
  }

  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return { ok: true, text: new TextDecoder().decode(merged) };
}
