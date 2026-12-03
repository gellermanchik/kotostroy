"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SETTLEMENT_STEPS } from "@/data/specs-and-reviews";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { XRaySection } from "@/components/ui/XRaySection";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function SettlementProcess() {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-axis-fill]",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            transformOrigin: "left center",
            scrollTrigger: {
              trigger: scopeRef.current,
              start: "top 75%",
              end: "bottom 55%",
              scrub: 0.4,
            },
          }
        );

        gsap.from("[data-step-item]", {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: scopeRef.current,
            start: "top 78%",
            once: true,
          },
        });
      });
    },
    { scope: scopeRef }
  );

  return (
    <XRaySection id="process" xrayKey="process" className="border-b border-[var(--color-grid)]">
      <div ref={scopeRef} className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <SectionHeader
          sheetCode="ЛИСТ А-06 · ДОРОЖНАЯ КАРТА ЗАСЕЛЕНИЯ"
          axisMark="СХЕМА РАБОТЫ · 4 ЭТАПА"
          title="От бронирования до новоселья за 4 шага."
          lead="Прозрачный график без скрытых доплат, сложного монтажа и сюрпризов при получении."
        />

        {/* Scroll-scrubbed architectural progress bar */}
        <div className="mt-10 hidden lg:block">
          <div className="relative h-1 w-full bg-[var(--color-grid)]">
            <div
              data-axis-fill
              className="absolute inset-0 bg-[var(--color-stamp)]"
            />
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SETTLEMENT_STEPS.map((step) => (
            <div
              key={step.code}
              data-step-item
              className="flex flex-col justify-between border border-[var(--color-grid-strong)] bg-[var(--color-plaster-elevated)] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[var(--color-grid)] pb-3 font-mono text-[11px] uppercase tracking-[0.1em]">
                  <span className="font-semibold text-[var(--color-stamp)]">{step.code}</span>
                  <span className="text-[var(--color-ink-muted)]">{step.timing}</span>
                </div>
                <h3 className="mt-4 font-display text-base font-semibold leading-snug text-[var(--color-ink)]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.6] text-[var(--color-ink-muted)]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </XRaySection>
  );
}
