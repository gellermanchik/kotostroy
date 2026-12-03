"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import { cn } from "@/lib/cn";

const THREE_PILLARS = [
  {
    num: "01",
    title: "Берёзовая фанера 15 мм вместо картона",
    note: "Обычный столб на саморезе начинает шататься к четвёртому месяцу. Стальные футорки М6 и двойная плита основания держат геометрию годами.",
  },
  {
    num: "02",
    title: "Мериносовый войлок 6 мм без статики",
    note: "Синтетический плюш бьётся током и собирает колтуны. Натуральная шерсть держит тепло и снимается со скрытой липучки за 3 секунды.",
  },
  {
    num: "03",
    title: "Заселение в первый вечер",
    note: "Вместо едкого контактного клея используем детское масло-воск EN 71-3 и станочную намотку сизаля 8 мм. Кот не ждёт две недели, пока выветрится запах.",
  },
];

export function PhilosophySection() {
  const [sliderPct, setSliderPct] = useState(50);
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const livePctRef = useRef(50);

  const setSliderVisual = useCallback((pct: number) => {
    const clamped = Math.max(4, Math.min(96, Math.round(pct)));
    livePctRef.current = clamped;
    if (trackRef.current) {
      trackRef.current.style.setProperty("--slider-pct", `${clamped}%`);
      trackRef.current.setAttribute("aria-valuenow", String(clamped));
    }
  }, []);

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const ratio = ((clientX - rect.left) / rect.width) * 100;
      setSliderVisual(ratio);
    },
    [setSliderVisual]
  );

  const applyPreset = (pct: number) => {
    setSliderVisual(pct);
    setSliderPct(pct);
  };

  return (
    <section id="philosophy" className="scroll-mt-16 bg-[#F6F3EC] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* AIDA Act 2 (Interest): Emotional Marketing Hook + Candid Reality Check */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(2rem,4vw,3.35rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#141311]">
              Вы сделали ремонт на два миллиона. Зачем кот живёт в хрущёвке?
            </h2>
          </div>

          <div className="space-y-4 text-[15px] leading-relaxed text-[#5C5852] sm:text-base lg:col-span-6">
            <p>
              Магазинный домик из картонной гильзы и леопардового плюша живёт один сезон: сначала
              пахнет клеем, затем кренится под весом кота и стыдливо переезжает за штору, а ваш
              диван снова остаётся без защиты.
            </p>
            <p className="text-[#141311]">
              Мы делаем кошачью мебель так, как делают кресла для людей: гнутая берёза, плотный
              меринос, сменный сизаль и ноль торчащих саморезов.
            </p>
          </div>
        </div>

        {/* Clean Editorial Comparison Controls (Single-Row Non-Wrapping Hairline Tabs) */}
        <div className="mt-14 flex flex-col gap-3 border-b border-[#141311]/15 sm:flex-row sm:items-baseline sm:justify-between">
          <span className="pb-1 text-xs font-medium text-[#5C5852] sm:pb-3">
            Одна и та же гостиная. Потяните линию или переключите вид:
          </span>

          <div
            role="group"
            aria-label="Сравнение гостиной до и после"
            className="flex items-center gap-6 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {[
              { label: "Плюш · 8 900 ₽", pct: 92 },
              { label: "50 / 50", pct: 50 },
              { label: "котострой. · 5+ лет", pct: 8 },
            ].map((preset) => {
              const active = Math.abs(sliderPct - preset.pct) <= 4;
              return (
                <button
                  key={preset.label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => applyPreset(preset.pct)}
                  className={cn(
                    "shrink-0 border-b-2 pb-3 text-xs font-semibold transition-colors duration-150",
                    active
                      ? "border-[#141311] text-[#141311]"
                      : "border-transparent text-[#5C5852] hover:text-[#141311]"
                  )}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Sharp 120fps Before / After Frame (Zero Floating Pills on Photo!) */}
        <div
          ref={trackRef}
          role="slider"
          tabIndex={0}
          aria-label="Сравнение гостиной до и после установки башни Котострой"
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={sliderPct}
          aria-valuetext={`До: ${sliderPct}% ширины кадра`}
          style={{ ["--slider-pct" as string]: `${sliderPct}%` }}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              applyPreset(Math.max(4, livePctRef.current - 5));
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              applyPreset(Math.min(96, livePctRef.current + 5));
            } else if (e.key === "Home") {
              e.preventDefault();
              applyPreset(4);
            } else if (e.key === "End") {
              e.preventDefault();
              applyPreset(96);
            }
          }}
          onPointerDown={(e) => {
            if (e.pointerType === "mouse" && e.button !== 0) return;
            draggingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (!draggingRef.current) return;
            updateFromClientX(e.clientX);
          }}
          onPointerUp={(e) => {
            draggingRef.current = false;
            setSliderPct(livePctRef.current);
            if (e.currentTarget.hasPointerCapture(e.pointerId)) {
              e.currentTarget.releasePointerCapture(e.pointerId);
            }
          }}
          onPointerCancel={() => {
            draggingRef.current = false;
            setSliderPct(livePctRef.current);
          }}
          onLostPointerCapture={() => {
            draggingRef.current = false;
            setSliderPct(livePctRef.current);
          }}
          className="relative mt-6 aspect-[16/9] w-full cursor-ew-resize select-none overflow-hidden rounded-2xl bg-[#ECE7DD] touch-pan-y focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84426]"
        >
          <Image
            src="/images/after-kotostroy.jpg"
            alt="После: светлая гостиная с башней Котострой и британским котом"
            fill
            sizes="(max-width: 1200px) 100vw, 1152px"
            className="pointer-events-none object-cover"
          />

          <div
            className="pointer-events-none absolute inset-0"
            style={{ clipPath: "inset(0 calc(100% - var(--slider-pct)) 0 0)" }}
          >
            <Image
              src="/images/before-plush.jpg"
              alt="До: та же гостиная со старым плюшевым столбом"
              fill
              sizes="(max-width: 1200px) 100vw, 1152px"
              className="object-cover"
            />
          </div>

          <div
            className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-sm"
            style={{ left: "var(--slider-pct)" }}
          >
            <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border border-[#141311]/15 bg-[#F6F3EC] text-[#141311] shadow-md">
              <MoveHorizontal className="h-4 w-4" />
            </div>
          </div>
        </div>

        {/* 3 Hairline-Ruled Architectural Differences (ZERO Cards!) */}
        <div className="mt-14 grid gap-8 md:grid-cols-3 md:gap-10">
          {THREE_PILLARS.map((item) => (
            <div key={item.num} className="border-t border-[#141311]/18 pt-6">
              <span className="font-display text-xs font-bold text-[#B84426]">{item.num}</span>
              <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[#141311]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5C5852]">{item.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
