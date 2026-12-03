import { NextResponse, type NextRequest } from "next/server";
import { createLeadSchema } from "@/lib/lead-schema";
import { createLead, listLeads } from "@/lib/leads-store";
import { checkRateLimit, getClientIp, readBodyLimited } from "@/lib/rate-limit";

const MAX_BODY_BYTES = 8192;

export async function GET() {
  try {
    const payload = await listLeads();
    return NextResponse.json(payload, {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return NextResponse.json({ error: "Не удалось загрузить заявки" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const mediaType = request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
  if (mediaType !== "application/json") {
    return NextResponse.json({ error: "Ожидается Content-Type: application/json" }, { status: 415 });
  }

  const ip = getClientIp(request);
  const limit = checkRateLimit(`post:${ip}`);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Слишком много заявок с одного адреса. Попробуйте через минуту." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  const read = await readBodyLimited(request, MAX_BODY_BYTES);
  if (!read.ok) {
    return NextResponse.json({ error: read.error }, { status: read.status });
  }

  let body: unknown;
  try {
    body = JSON.parse(read.text);
  } catch {
    return NextResponse.json({ error: "Некорректный JSON" }, { status: 400 });
  }

  const parsed = createLeadSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        error: firstIssue?.message ?? "Проверьте заполнение полей формы",
        field: firstIssue?.path[0] ?? null,
      },
      { status: 400 }
    );
  }

  try {
    const lead = await createLead(parsed.data);
    return NextResponse.json({ lead }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Не удалось сохранить заявку" }, { status: 500 });
  }
}
