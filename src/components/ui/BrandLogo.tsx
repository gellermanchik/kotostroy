import { cn } from "@/lib/cn";

interface BrandLogoProps {
  variant?: "dark" | "light";
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  showTagline = false,
  className,
}: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <span className={cn("inline-flex flex-col leading-none", className)}>
      <span
        className={cn(
          "font-display text-[22px] font-extrabold tracking-[-0.045em]",
          isLight ? "text-[#FAF8F4]" : "text-[#181715]"
        )}
      >
        котострой
        <span className="text-[#B84426]" aria-hidden="true">
          .
        </span>
      </span>
      {showTagline ? (
        <span
          className={cn(
            "mt-1.5 text-[11px] font-medium tracking-[0.02em]",
            isLight ? "text-white/55" : "text-[#5E5B55]"
          )}
        >
          мастерская мебели для котов · москва
        </span>
      ) : null}
    </span>
  );
}
