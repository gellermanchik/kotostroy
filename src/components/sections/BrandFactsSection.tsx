"use client";

import { motion } from "motion/react";
import { Award } from "lucide-react";
import { BRAND_METRICS } from "@/data/brand-content";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { useKotostroyStore } from "@/store/useKotostroyStore";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function BrandFactsSection() {
  const openModal = useKotostroyStore((s) => s.openModal);

  return (
    <section aria-label="Факты о мастерской Котострой в цифрах" className="bg-[#F6F2EA] py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BRAND_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.5, delay: idx * 0.06, ease: EASE },
              }}
              viewport={{ once: true, margin: "-40px" }}
              className="rounded-[26px] bg-white p-6 shadow-xs"
            >
              <NumberDisplay
                value={metric.value}
                kind={metric.kind}
                digits={metric.digits}
                prefix={metric.prefix}
                suffix={metric.suffix}
                className="font-display text-3xl font-extrabold tracking-tight text-[#19231B] sm:text-4xl"
              />
              <p className="mt-2 font-display text-sm font-bold text-[#19231B]">{metric.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#566258]">{metric.detail}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[22px] bg-[#ECF1E6] px-5 py-3.5 text-xs sm:px-6">
          <p className="font-medium text-[#19261C]">
            Сертифицированная берёза класса E0.5, детское масло-воск EN 71-3 и 300 ₽ с каждой
            башни в фонд помощи котам «Лапа Помощи».
          </p>
          <button
            type="button"
            onClick={() => openModal({ type: "certificates" })}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#19261C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#243628]"
          >
            <Award className="h-3.5 w-3.5 text-[#F2B749]" />
            Сертификаты и протокол стенда
          </button>
        </div>
      </div>
    </section>
  );
}
