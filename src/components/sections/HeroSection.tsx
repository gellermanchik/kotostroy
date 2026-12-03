"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowDownRight, Ruler } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BATCH_META } from "@/data/catalog";
import { XRaySection } from "@/components/ui/XRaySection";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const PROOF_POINTS = [
  {
    value: "14 кг",
    label: "Динамический тест нагрузки",
    detail: "Двойная плита базы и скрытые стяжки М6 держат прыжок мейн-куна с разбега без люфта.",
  },
  {
    value: "7 мин",
    label: "Сборка одним шестигранником",
    detail: "Ключ уже лежит в коробке. Ноль торчащих саморезов, ноль запаха мебельного клея.",
  },
  {
    value: "3 сек",
    label: "Сменные панели без инструмента",
    detail: "Мериносовый войлок 6 мм на скрытой липучке и резьбовой сизаль обновляются за секунды.",
  },
];

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-hero-reveal]", {
          y: 12,
          duration: 0.5,
          stagger: 0.05,
          ease: "power3.out",
          clearProps: "transform",
        });

        gsap.to("[data-hero-elevation-marker]", {
          yPercent: -28,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <XRaySection id="hero" xrayKey="hero" className="border-b border-[var(--color-grid)]">
      <div ref={containerRef} className="drafting-grid">
        <div className="mx-auto max-w-[1380px] px-4 pb-12 pt-8 sm:px-6 lg:px-10 lg:pb-16 lg:pt-12">
          {/* Status bar */}
          <div
            data-hero-reveal
            className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-grid-strong)] pb-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)]"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 bg-[var(--color-ink)] px-2.5 py-1 text-[var(--color-plaster-elevated)]">
                <span className="h-1.5 w-1.5 bg-[var(--color-stamp)]" />
                ПАРТИЯ {BATCH_META.batchNumber}
              </span>
              <span>
                В цеху {BATCH_META.totalLots} лотов · свободно {BATCH_META.availableLots} · отгрузка{" "}
                {BATCH_META.shipDay}
              </span>
            </div>
            <span className="hidden sm:inline">ЛИСТ А-01 · ПРОЕКТНАЯ ДЕКЛАРАЦИЯ</span>
          </div>

          {/* Asymmetric architectural split */}
          <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <h1
                  data-hero-reveal
                  className="font-display text-[clamp(2rem,4.3vw,3.7rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--color-ink)]"
                >
                  ЖК бизнес-класса для кота. Без плюша и ипотеки.
                </h1>

                <p
                  data-hero-reveal
                  className="mt-6 max-w-[50ch] text-[16px] leading-[1.65] text-[var(--color-ink-muted)]"
                >
                  Архитектурные башни из гнутой берёзовой фанеры 15 мм, натурального мериносового
                  войлока 6 мм и сизалевого каната 8 мм. Скрытые стальные стяжки держат прыжок с
                  разбега до 14 кг, а фасад не приходится прятать за шторой, когда приходят гости.
                </p>
              </div>

              <div data-hero-reveal className="mt-8 space-y-5">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => scrollTo("#configurator", -76)}
                    className="inline-flex items-center justify-center gap-2.5 bg-[var(--color-stamp)] px-6 py-4 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[var(--color-stamp-hover)]"
                  >
                    Выбрать планировку
                    <ArrowDownRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo("#reality", -76)}
                    className="inline-flex items-center justify-center gap-2 border border-[var(--color-ink)] bg-[var(--color-plaster-elevated)] px-5 py-4 font-mono text-xs font-medium uppercase tracking-[0.1em] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-ink)] hover:text-white"
                  >
                    <Ruler className="h-4 w-4" />
                    Сравнить с плюшем
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[11px] text-[var(--color-ink-muted)]">
                  <span>От 11 900 ₽</span>
                  <span>·</span>
                  <span>Возврат 14 дней</span>
                  <span>·</span>
                  <span>Шоурум на Хлебозаводе</span>
                </div>
              </div>
            </div>

            {/* Right architectural stage */}
            <div data-hero-reveal className="relative lg:col-span-7">
              <div className="relative h-full min-h-[320px] border border-[var(--color-ink)] bg-[var(--color-plaster-sunk)] sm:min-h-[440px]">
                <div className="relative aspect-[16/10] w-full overflow-hidden lg:aspect-auto lg:h-full">
                  <Image
                    src="/images/hero-tower.jpg"
                    alt="Британский кот сидит в круглом пентхаусе архитектурной башни КОТОСТРОЙ из гнутой фанеры в светлой квартире"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center"
                  />
                </div>

                {/* Live vertical elevation scale positioned over clean plaster negative space */}
                <div
                  data-hero-elevation-marker
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-4 hidden flex-col items-start gap-9 border-l-2 border-[var(--color-ink)]/60 bg-[var(--color-plaster-elevated)]/92 px-3 py-3 font-mono text-[10px] text-[var(--color-ink)] sm:flex"
                >
                  <span>ОТМ. +1.540</span>
                  <span>ОТМ. +0.920</span>
                  <span>ОТМ. ±0.000</span>
                </div>

                {/* Architectural plate caption */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-ink)] bg-[var(--color-plaster-elevated)] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
                  <span className="text-[var(--color-ink)]">
                    ОБЪЕКТ: КАПСУЛЬНЫЙ ПЕНТХАУС · ГНУТАЯ ФАНЕРА 15 ММ
                  </span>
                  <span>ГЛАВНЫЙ ЖИЛЕЦ: АРКАДИЙ (6,4 КГ)</span>
                </div>
              </div>
            </div>
          </div>

          {/* 3-column architectural specification strip (no boxed icon cards) */}
          <div
            data-hero-reveal
            className="mt-10 grid border border-[var(--color-grid-strong)] bg-[var(--color-plaster-elevated)] md:grid-cols-3 md:divide-x md:divide-[var(--color-grid)]"
          >
            {PROOF_POINTS.map((item) => (
              <div
                key={item.label}
                className="border-b border-[var(--color-grid)] p-5 last:border-b-0 md:border-b-0 md:p-6"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-display text-2xl font-bold tracking-tight text-[var(--color-ink)]">
                    {item.value}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-stamp)]">
                    ПРОТОКОЛ ОТК
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-[var(--color-ink)]">{item.label}</p>
                <p className="mt-1.5 text-[13px] leading-[1.55] text-[var(--color-ink-muted)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </XRaySection>
  );
}
