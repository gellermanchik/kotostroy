export function formatInt(value: number): string {
  const rounded = Math.round(value);
  const sign = rounded < 0 ? "-" : "";
  const abs = Math.abs(rounded).toString();
  return sign + abs.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
}

export function formatRub(value: number): string {
  return `${formatInt(value)}\u00A0₽`;
}

export function formatDecimal(value: number, digits = 2): string {
  const fixed = value.toFixed(digits);
  const [intPart, decPart] = fixed.split(".");
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
  return decPart !== undefined ? `${grouped},${decPart}` : grouped;
}

export function formatPct(value: number, digits = 1): string {
  return `${formatDecimal(value, digits)}%`;
}

export function formatSignedPct(value: number, digits = 1): string {
  const prefix = value > 0 ? "+" : "";
  return `${prefix}${formatDecimal(value, digits)}%`;
}

export function formatTimestampRu(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const msk = new Date(date.getTime() + 3 * 60 * 60 * 1000);
  const pad = (n: number) => String(n).padStart(2, "0");
  const d = pad(msk.getUTCDate());
  const m = pad(msk.getUTCMonth() + 1);
  const h = pad(msk.getUTCHours());
  const min = pad(msk.getUTCMinutes());
  return `${d}.${m} ${h}:${min}`;
}
