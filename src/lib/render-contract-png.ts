"use client";

import { getAddonById, getFeltById, getUnitById, getWoodById } from "@/data/catalog";
import { formatRub, formatTimestampRu } from "@/lib/format";
import type { LeadRecord } from "@/lib/lead-schema";

function wrapLine(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export async function downloadContractPng(
  lead: LeadRecord,
  qrSvgElement: SVGSVGElement | null
): Promise<void> {
  if (typeof window === "undefined") return;
  await document.fonts?.ready;

  const width = 460;
  const height = 900;
  const scale = 2;

  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = height * scale;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.scale(scale, scale);

  // Paper background
  ctx.fillStyle = "#FAF8F4";
  ctx.fillRect(0, 0, width, height);

  // Serrated top and bottom paper edge accents
  ctx.strokeStyle = "#D5CEC0";
  ctx.lineWidth = 1;
  ctx.strokeRect(12, 12, width - 24, height - 24);

  const unit = getUnitById(lead.unitId);
  const wood = getWoodById(lead.woodFinish);
  const felt = getFeltById(lead.feltColor);
  const addonNames = lead.addons
    .map((id) => getAddonById(id)?.shortName)
    .filter((v): v is string => Boolean(v));

  let y = 44;
  const left = 32;
  const right = width - 32;
  const contentWidth = right - left;

  const drawRule = (dashed = false) => {
    ctx.save();
    ctx.strokeStyle = dashed ? "#B8AF9F" : "#17181A";
    ctx.lineWidth = dashed ? 1 : 1.5;
    if (dashed) ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(left, y);
    ctx.lineTo(right, y);
    ctx.stroke();
    ctx.restore();
    y += 18;
  };

  ctx.fillStyle = "#17181A";
  ctx.textAlign = "center";
  ctx.font = '700 18px "Unbounded", sans-serif';
  ctx.fillText("ООО «КОТОСТРОЙ»", width / 2, y);
  y += 22;

  ctx.font = '500 11px "Martian Mono", monospace';
  ctx.fillStyle = "#52555A";
  ctx.fillText("ДОГОВОР ДОЛЕВОГО КОШАЧЬЕГО УЧАСТИЯ", width / 2, y);
  y += 16;

  drawRule(false);

  const drawKv = (label: string, value: string, boldValue = false) => {
    ctx.textAlign = "left";
    ctx.fillStyle = "#52555A";
    ctx.font = '400 11px "Martian Mono", monospace';
    const labelWidth = ctx.measureText(label).width;
    ctx.fillText(label, left, y);

    const maxValueWidth = Math.max(120, contentWidth - labelWidth - 14);
    ctx.textAlign = "right";
    ctx.fillStyle = "#17181A";
    ctx.font = boldValue
      ? '600 12px "Golos Text", sans-serif'
      : '500 11px "Martian Mono", monospace';
    ctx.fillText(value, right, y, maxValueWidth);
    y += 20;
  };

  drawKv("ДОГОВОР №", lead.contractNumber);
  drawKv("ЛОТ ПАРТИИ #04", lead.lotCode);
  drawKv("ДАТА ФИКСАЦИИ", `${formatTimestampRu(lead.createdAt)} МСК`);
  drawKv("ОФИС ПРОДАЖ", "Хлебозавод, 1с23");
  y += 4;
  drawRule(true);

  ctx.textAlign = "left";
  ctx.fillStyle = "#C84628";
  ctx.font = '600 10px "Martian Mono", monospace';
  ctx.fillText("01. ПРЕДМЕТ ДОГОВОРА И ЖИЛЕЦ", left, y);
  y += 22;

  drawKv("Главный жилец:", lead.catName, true);
  drawKv("Представитель:", lead.ownerName, true);
  drawKv("Контакт:", lead.contact);
  drawKv("Корпус:", `${unit.name} (${unit.heightCm} см)`, true);
  drawKv("Фасад 15 мм:", wood.name);
  drawKv("Войлок 6 мм:", felt.name);
  drawKv("Опции:", addonNames.length > 0 ? addonNames.join(", ") : "Базовый пакет");
  y += 6;
  drawRule(true);

  ctx.textAlign = "left";
  ctx.fillStyle = "#C84628";
  ctx.font = '600 10px "Martian Mono", monospace';
  ctx.fillText("02. ОСОБЫЕ УСЛОВИЯ ЭКСПЛУАТАЦИИ", left, y);
  y += 20;

  ctx.fillStyle = "#17181A";
  ctx.font = '400 11px "Golos Text", sans-serif';
  const clauses = [
    "2.1. Главный Жилец вправе осматривать владения сверху вниз с 04:30 утра.",
    "2.2. Робот-пылесос не имеет допуска на этажи выше нулевой отметки.",
    "2.3. Гофрокороб от доставки остаётся у Жильца как гостевой флигель.",
    "2.4. Представитель обязуется больше не покупать бежевый плюш.",
  ];

  for (const clause of clauses) {
    const wrapped = wrapLine(ctx, clause, contentWidth);
    for (const line of wrapped) {
      ctx.fillText(line, left, y);
      y += 16;
    }
    y += 4;
  }

  y += 4;
  drawRule(false);

  ctx.textAlign = "left";
  ctx.fillStyle = "#52555A";
  ctx.font = '500 11px "Martian Mono", monospace';
  ctx.fillText("ИТОГО ПО ПАРТИИ #04", left, y + 4);

  ctx.textAlign = "right";
  ctx.fillStyle = "#17181A";
  ctx.font = '700 22px "Unbounded", sans-serif';
  ctx.fillText(formatRub(lead.totalPrice), right, y + 6);
  y += 28;

  drawKv("СТАТУС ЛОТА", "БРОНЬ 24 ЧАСА (0 ₽ СЕЙЧАС)");
  y += 6;

  // Stamp block + QR
  const qrSize = 86;
  const footerY = y;

  // Terracotta OTC stamp
  ctx.save();
  ctx.translate(left + 92, footerY + 44);
  ctx.rotate(-0.08);
  ctx.strokeStyle = "#C84628";
  ctx.lineWidth = 2;
  ctx.strokeRect(-86, -24, 172, 48);
  ctx.fillStyle = "#C84628";
  ctx.textAlign = "center";
  ctx.font = '700 10px "Martian Mono", monospace';
  ctx.fillText("ОТК КОТОСТРОЙ #04", 0, -4);
  ctx.font = '500 9px "Martian Mono", monospace';
  ctx.fillText("ДОПУЩЕН К ЗАСЕЛЕНИЮ", 0, 12);
  ctx.restore();

  if (qrSvgElement) {
    try {
      const serializer = new XMLSerializer();
      const svgString = serializer.serializeToString(qrSvgElement);
      const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      await new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => {
          ctx.drawImage(img, right - qrSize, footerY, qrSize, qrSize);
          URL.revokeObjectURL(url);
          resolve();
        };
        img.onerror = () => {
          URL.revokeObjectURL(url);
          resolve();
        };
        img.src = url;
      });
    } catch {
      // QR fallback omitted cleanly if serialization fails
    }
  }

  ctx.textAlign = "center";
  ctx.fillStyle = "#52555A";
  ctx.font = '400 10px "Martian Mono", monospace';
  ctx.fillText("sales@kotostroy.ru · @kotostroy_dom · 14 дней на тест-драйв", width / 2, height - 28);

  try {
    const safeLot = lead.lotCode.replace(/[^a-zA-Z0-9А-Яа-яЁё_-]/g, "_");
    const link = document.createElement("a");
    link.download = `DDU-${safeLot}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  } catch {
    // Ignore export failure on restricted canvas contexts
  }
}
