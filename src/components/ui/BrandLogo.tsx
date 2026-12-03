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
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Sculpted rounded square badge */}
        <rect
          width="36"
          height="36"
          rx="11"
          fill={isLight ? "#243628" : "#19261C"}
        />
        {/* Architectural bent-plywood arch forming subtle cat ears on top */}
        <path
          d="M9 26.5V14.2C9 12.6 9.8 10.1 10.6 9.4C11.1 9 11.7 9.1 12.3 9.7L14.8 12.3C15.8 11.9 16.9 11.7 18 11.7C19.1 11.7 20.2 11.9 21.2 12.3L23.7 9.7C24.3 9.1 24.9 9 25.4 9.4C26.2 10.1 27 12.6 27 14.2V26.5"
          stroke="#FFFDF9"
          strokeWidth="2.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Inner architectural dome portal */}
        <path
          d="M14 26.5V21.2C14 18.9 15.8 17.2 18 17.2C20.2 17.2 22 18.9 22 21.2V26.5"
          stroke="#F2B749"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        {/* Terracotta structural keystone dot */}
        <circle cx="18" cy="22.4" r="1.8" fill="#C6411E" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[20px] font-extrabold tracking-[-0.03em]",
            isLight ? "text-[#FFFDF9]" : "text-[#19231B]"
          )}
        >
          Котострой
        </span>
        {showTagline ? (
          <span
            className={cn(
              "mt-1 text-[11px] font-medium tracking-[0.01em]",
              isLight ? "text-white/65" : "text-[#566258]"
            )}
          >
            мастерская мебели для котов
          </span>
        ) : null}
      </span>
    </span>
  );
}
