"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Compass } from "lucide-react";
import { STUDIO_FINISH_PRESETS } from "@/data/catalog";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/cn";

const HERO_HOTSPOTS = [
  {
    id: "lookout",
    num: "01",
    x: 50,
    y: 19,
    title: "Верхняя арка-обзор",
    detail: "Цельногнутая берёза 15 мм с двойным слоем мериноса 6 мм внутри и сверху.",
  },
  {
    id: "sisal",
    num: "02",
    x: 50,
    y: 62,
    title: "Колонна сизаля 8 мм",
    detail: "Намотка без клея на стальной шпильке М10. Заменяется руками за 2 минуты.",
  },
  {
    id: "arch",
    num: "03",
    x: 37,
    y: 63,
    title: "Монолитная S-арка",
    detail: "Кромка R4, шлифовка P320, масло EN 71-3 и утяжелённая база с пробкой.",
  },
] as const;

const HERO_METRICS = [
  { value: "1 420+", label: "котов уже заселились" },
  { value: "4,9 из 5", label: "по 318 отзывам жильцов" },
  { value: "0 поломок", label: "каркаса за 3 года работы" },
  { value: "14 дней", label: "тест-драйва и Долями 0%" },
];

export function HeroSection() {
  const woodFinish = useKotostroyStore((s) => s.woodFinish);
  const feltColor = useKotostroyStore((s) => s.feltColor);
  const setFinishPair = useKotostroyStore((s) => s.setFinishPair);
  const openModal = useKotostroyStore((s) => s.openModal);

  const [activePinId, setActivePinId] = useState<(typeof HERO_HOTSPOTS)[number]["id"] | null>(
    "lookout"
  );

  const activePreset =
    STUDIO_FINISH_PRESETS.find((p) => p.woodFinish === woodFinish && p.feltColor === feltColor) ??
    STUDIO_FINISH_PRESETS.find((p) => p.woodFinish === woodFinish) ??
    STUDIO_FINISH_PRESETS[0];

  const activePin = HERO_HOTSPOTS.find((pin) => pin.id === activePinId) ?? null;

  return (
    <section id="hero" className="scroll-mt-16 bg-[#FAF8F4]">
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-8 sm:px-6 md:pb-16 md:pt-12">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Crisp Architectural Typography & Live Finish Switcher */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5E5B55]">
              Московская мастерская · Серия 2026
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.25rem,4.4vw,3.65rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#181715]">
              Мебель для кота, которую не прячут за шторой.
            </h1>

            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#5E5B55] sm:text-base">
              Гнутая берёзовая фанера 15 мм, мериносовый войлок 6 мм и скрытые стальные стяжки.
              Выдерживает прыжок до 16 кг с разбега и служит от 5 лет.
            </p>

            {/* Real Live Finish Switcher */}
            <div className="mt-7">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-[#181715]">
                  Примерьте отделку на фото
                </span>
                <span className="text-xs text-[#5E5B55]">{activePreset.shortLabel}</span>
              </div>

              <div
                role="group"
                aria-label="Выбор отделки на первом экране"
                className="mt-2.5 flex flex-wrap gap-2"
              >
                {STUDIO_FINISH_PRESETS.map((preset) => {
                  const active = preset.id === activePreset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFinishPair(preset.woodFinish, preset.feltColor)}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-150",
                        active
                          ? "border-[#181715] bg-[#181715] text-[#FAF8F4]"
                          : "border-[#181715]/12 bg-white text-[#181715] hover:border-[#181715]/35"
                      )}
                    >
                      <span className="flex items-center -space-x-1" aria-hidden="true">
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-white/80"
                          style={{ backgroundColor: preset.woodHex }}
                        />
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-white/80"
                          style={{ backgroundColor: preset.feltHex }}
                        />
                      </span>
                      <span>{preset.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Clean Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection("#collection")}
                className="inline-flex items-center gap-2 rounded-full bg-[#B84426] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#9B361C]"
              >
                Перейти к коллекции
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => openModal({ type: "quiz" })}
                className="inline-flex items-center gap-2 rounded-full border border-[#181715]/16 bg-white px-5 py-3.5 text-sm font-semibold text-[#181715] transition-colors duration-150 hover:border-[#181715]/40"
              >
                <Compass className="h-4 w-4 text-[#B84426]" />
                Тест за 30 сек
              </button>
            </div>
          </div>

          {/* Right: Clean Pixel-Aligned Studio Photograph with Real Finish Crossfade + Quiet Hotspots */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#181715]/[0.07] bg-[#F2EEE7]">
              {STUDIO_FINISH_PRESETS.map((preset) => {
                const active = preset.id === activePreset.id;
                return (
                  <div
                    key={preset.id}
                    aria-hidden={!active}
                    className={cn(
                      "absolute inset-0 transition-opacity duration-200 ease-out",
                      active ? "opacity-100" : "pointer-events-none opacity-0"
                    )}
                  >
                    <Image
                      src={preset.image}
                      alt={preset.imageAlt}
                      fill
                      priority={preset.id === "birch-oat"}
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover"
                    />
                  </div>
                );
              })}

              {/* Calm Architectural Anatomy Hotspots */}
              {HERO_HOTSPOTS.map((pin) => {
                const active = pin.id === activePinId;
                return (
                  <button
                    key={pin.id}
                    type="button"
                    aria-pressed={active}
                    aria-label={`${pin.title}: ${pin.detail}`}
                    onClick={() => setActivePinId(active ? null : pin.id)}
                    style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                    className={cn(
                      "absolute -translate-x-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border text-[11px] font-bold transition-all duration-150",
                      active
                        ? "scale-110 border-[#B84426] bg-[#B84426] text-white shadow-md"
                        : "border-[#181715]/25 bg-[#FAF8F4]/92 text-[#181715] backdrop-blur-xs hover:scale-105 hover:border-[#181715]"
                    )}
                  >
                    {pin.num}
                  </button>
                );
              })}

              {/* Docked Bottom Micro-Readout (Never Covers Cat or Silhouette) */}
              {activePin ? (
                <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-4 sm:left-4 sm:right-auto sm:max-w-sm">
                  <div className="rounded-2xl border border-[#181715]/10 bg-[#FAF8F4]/94 px-4 py-3 backdrop-blur-md">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold text-[#B84426]">{activePin.num}</span>
                      <span className="font-display text-xs font-bold text-[#181715]">
                        {activePin.title}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#5E5B55]">
                      {activePin.detail}
                    </p>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {/* Quiet 4-Fact Hairline Rail (Replaces Bloated KPI Section & Marquee) */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#181715]/10 pt-6 md:mt-14 md:grid-cols-4">
          {HERO_METRICS.map((item) => (
            <div key={item.label}>
              <p className="font-display text-xl font-extrabold tracking-tight text-[#181715] sm:text-2xl">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-[#5E5B55]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
