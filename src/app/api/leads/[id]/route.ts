import { NextResponse, type NextRequest } from "next/server";
import { patchLeadSchema } from "@/lib/lead-schema";
import { updateLeadStatus } from "@/lib/leads-store";
import { checkRateLimit, getClientIp, readBodyLimited } from "@/lib/rate-limit";

const SAFE_ID_REGEX = /^[a-zA-Z0-9-]{3,64}$/;
const MAX_PATCH_BYTES = 512;

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const mediaType = request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
  if (mediaType !== "application/json") {
    return NextResponse.json({ error: "Ожидается Content-Type: application/json" }, { status: 415 });
  }

  const ip = getClientIp(request);
  const limit = checkRateLimit(`patch:${ip}`);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Слишком частые обновления статусов. Попробуйте позже." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  const { id } = await context.params;
  if (!SAFE_ID_REGEX.test(id)) {
    return NextResponse.json({ error: "Некорректный идентификатор заявки" }, { status: 400 });
  }

  const read = await readBodyLimited(request, MAX_PATCH_BYTES);
  if (!read.ok) {
    return NextResponse.json({ error: read.error }, { status: read.status });
  }

  let body: unknown;
  try {
    body = JSON.parse(read.text);
  } catch {
    return NextResponse.json({ error: "Некорректный JSON" }, { status: 400 });
  }

  const parsed = patchLeadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Некорректный статус заявки" }, { status: 400 });
  }

  try {
    const updated = await updateLeadStatus(id, parsed.data.status);
    if (!updated) {
      return NextResponse.json({ error: "Заявка не найдена" }, { status: 404 });
    }
    return NextResponse.json({ lead: updated }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Не удалось обновить статус" }, { status: 500 });
  }
}
