"use client";

import { useSyncExternalStore } from "react";
import NumberFlow from "@number-flow/react";
import { formatDecimal, formatInt, formatRub } from "@/lib/format";

const emptySubscribe = () => () => undefined;

function useHydrated(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

interface NumberDisplayProps {
  value: number;
  kind?: "rub" | "int" | "pct" | "decimal";
  suffix?: string;
  prefix?: string;
  digits?: number;
  className?: string;
}

export function NumberDisplay({
  value,
  kind = "rub",
  suffix,
  prefix,
  digits = 1,
  className,
}: NumberDisplayProps) {
  const hydrated = useHydrated();

  if (!hydrated) {
    let fallback: string;
    if (kind === "rub") fallback = `${prefix ?? ""}${formatRub(value)}${suffix ?? ""}`;
    else if (kind === "int") fallback = `${prefix ?? ""}${formatInt(value)}${suffix ?? ""}`;
    else if (kind === "pct") fallback = `${prefix ?? ""}${formatDecimal(value, digits)}%`;
    else fallback = `${prefix ?? ""}${formatDecimal(value, digits)}${suffix ?? ""}`;

    return <span className={className}>{fallback}</span>;
  }

  if (kind === "rub") {
    return (
      <NumberFlow
        value={Math.round(value)}
        locales="ru-RU"
        suffix={`\u00A0₽${suffix ?? ""}`}
        prefix={prefix}
        className={className}
      />
    );
  }

  if (kind === "pct") {
    return (
      <NumberFlow
        value={Number(value.toFixed(digits))}
        locales="ru-RU"
        format={{ minimumFractionDigits: digits, maximumFractionDigits: digits }}
        prefix={prefix}
        suffix="%"
        className={className}
      />
    );
  }

  if (kind === "decimal") {
    return (
      <NumberFlow
        value={Number(value.toFixed(digits))}
        locales="ru-RU"
        format={{ minimumFractionDigits: digits, maximumFractionDigits: digits }}
        prefix={prefix}
        suffix={suffix}
        className={className}
      />
    );
  }

  return (
    <NumberFlow
      value={Math.round(value)}
      locales="ru-RU"
      prefix={prefix}
      suffix={suffix}
      className={className}
    />
  );
}
