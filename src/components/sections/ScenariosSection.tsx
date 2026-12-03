"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { ROOM_SCENARIOS } from "@/data/brand-content";
import { useKotostroyStore } from "@/store/useKotostroyStore";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ScenariosSection() {
  const openModal = useKotostroyStore((s) => s.openModal);

  return (
    <section id="scenarios" className="scroll-mt-24 bg-[#ECF1E6] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(2rem,4.3vw,3.3rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#19231B]">
            Для каких квартир и котов это придумано
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#566258] md:text-lg">
            Четыре реальных сценария, с которыми к нам приходят чаще всего: от компактной студии
            до дома с двумя активными мейн-кунами.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {ROOM_SCENARIOS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.55, delay: idx * 0.07, ease: EASE },
              }}
              viewport={{ once: true, margin: "-50px" }}
              className="flex flex-col justify-between rounded-[30px] bg-white p-7 shadow-xs sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#F6F2EA] px-3.5 py-1 text-xs font-semibold text-[#19261C]">
                    {item.tag}
                  </span>
                  <span className="text-xs font-medium text-[#566258]">{item.stats}</span>
                </div>

                <h3 className="mt-4 font-display text-xl font-extrabold leading-snug text-[#19231B] sm:text-2xl">
                  {item.title}
                </h3>

                <div className="mt-4 space-y-3 text-sm leading-relaxed">
                  <p className="text-[#566258]">
                    <span className="font-semibold text-[#635A50]">Боль: </span>
                    {item.problem}
                  </p>
                  <p className="text-[#19231B]">
                    <span className="font-semibold text-[#B53817]">Решение: </span>
                    {item.solution}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-black/[0.06] pt-5">
                <button
                  type="button"
                  onClick={() => openModal({ type: "product", productId: item.recommendedProductId })}
                  className="inline-flex items-center gap-2 rounded-full bg-[#19261C] px-5 py-3 text-xs font-semibold text-white transition-all hover:scale-[1.02] hover:bg-[#243628]"
                >
                  {item.recommendedLabel}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
