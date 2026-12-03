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
