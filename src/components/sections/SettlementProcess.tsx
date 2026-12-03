"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SETTLEMENT_STEPS } from "@/data/specs-and-reviews";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function SettlementProcess() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".js-step-card", {
          y: 28,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".js-steps-grid",
            start: "top 82%",
            once: true,
          },
        });

        gsap.fromTo(
          ".js-step-line",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".js-steps-grid",
              start: "top 75%",
              end: "bottom 65%",
              scrub: 0.6,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="process" className="scroll-mt-24 bg-[#F6F2EA] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(2rem,4.3vw,3.3rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#19231B]">
            Как кот переезжает в новую башню
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#566258] md:text-lg">
            От выбора цвета до первого вечернего тыгыдыка четыре простых шага и семь минут с
            шестигранником.
          </p>
        </div>

        {/* Animated progress track on desktop */}
        <div className="relative mt-12 hidden h-1 w-full overflow-hidden rounded-full bg-black/[0.08] lg:block">
          <div className="js-step-line h-full w-full origin-left rounded-full bg-[#C6411E]" />
        </div>

        <div className="js-steps-grid mt-8 grid gap-5 sm:grid-cols-2 lg:mt-6 lg:grid-cols-4">
          {SETTLEMENT_STEPS.map((step, index) => {
            const num = String(index + 1).padStart(2, "0");
            return (
              <article
                key={step.code}
                className="js-step-card flex flex-col justify-between rounded-[28px] bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-3xl font-extrabold text-[#C6411E]">
                      {num}
                    </span>
                    <span className="rounded-full bg-[#ECF1E6] px-3 py-1 text-xs font-semibold text-[#19261C]">
                      {step.timing}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold leading-snug text-[#19231B]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#566258]">
                    {step.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
