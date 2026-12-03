"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { scrollToSection } from "@/lib/scroll";
import { withBasePath } from "@/lib/asset-path";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HERO_PROMISES = [
  { num: "01", text: "Выдерживает прыжок 16 кг с разбега" },
  { num: "02", text: "Сборка одним ключом за 7 минут" },
  { num: "03", text: "14 дней дома: вернём 100%, если кот выберет коробку" },
];

export function HeroSection() {
  const openModal = useKotostroyStore((s) => s.openModal);

  return (
    <section
      id="hero"
      className="relative flex flex-col justify-between overflow-hidden bg-[#141311] text-[#F6F3EC] md:min-h-[100svh]"
    >
      {/* Desktop: Full-Bleed Architectural Campaign Photograph with Gentle Photographic Settle */}
      <motion.div
        initial={{ scale: 1.045 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.15, ease: EASE }}
        className="absolute inset-0 hidden md:block"
      >
        <Image
          src={withBasePath("/images/hero-editorial.jpg")}
          alt="Архитектурная башня Котострой из гнутой берёзы в солнечном интерьере с британским котом"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#141311]/72 via-[#141311]/22 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#141311]/92 via-[#141311]/55 to-transparent"
        />
      </motion.div>

      {/* Top spacer for fixed 64px Header */}
      <div className="h-16 shrink-0" aria-hidden="true" />

      {/* Mobile (<768px): Unobstructed Architectural Portrait Framing above Typography */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1E1C19] md:hidden">
        <Image
          src={withBasePath("/images/hero-editorial.jpg")}
          alt="Архитектурная башня Котострой из гнутой берёзы в солнечном интерьере с британским котом"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[76%_center]"
        />
      </div>

      {/* Main Campaign Typography */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-5 pb-12 pt-8 sm:px-6 md:py-24">
        <div className="max-w-xl lg:max-w-[540px]">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="text-xs font-medium tracking-[0.04em] text-[#F29A80] sm:text-sm"
          >
            Московская столярная мастерская · Серия 2026
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: EASE }}
            className="mt-3.5 font-display text-[clamp(2.25rem,5.4vw,4.65rem)] font-extrabold leading-[1.03] tracking-[-0.035em] text-[#F6F3EC]"
          >
            Мебель для кота, которую не прячут за шторой.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
            className="mt-5 max-w-md text-[15px] leading-relaxed text-[#F6F3EC]/85 sm:text-base"
          >
            Архитектурные башни из гнутой карельской берёзы 15 мм и мериносового войлока. Вместо
            плюшевых будок, которые кренятся через месяц и портят ваш ремонт.
          </motion.p>

          {/* Primary CTA + Quiet Underlined Editorial Link */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: EASE }}
            className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4"
          >
            <button
              type="button"
              onClick={() => scrollToSection("#collection")}
              className="group inline-flex items-center gap-3 rounded-xl bg-[#B84426] px-7 py-4 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#9A351A] active:scale-[0.99]"
            >
              Выбрать модель · от 14 900 ₽
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => openModal({ type: "quiz" })}
              className="border-b border-white/60 pb-1 text-sm font-medium text-[#F6F3EC] transition-colors duration-150 hover:border-white hover:text-white"
            >
              Подобрать под кота за 30 сек →
            </button>
          </motion.div>
        </div>
      </div>

      {/* Quiet Architectural Bottom Hairline Strip */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
        className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-8 sm:px-6 md:pb-9"
      >
        <div className="grid gap-3.5 border-t border-white/20 pt-5 sm:grid-cols-3 sm:gap-8">
          {HERO_PROMISES.map((item) => (
            <div key={item.num} className="flex items-baseline gap-2.5 text-xs text-[#F6F3EC]/90">
              <span className="font-display font-bold text-[#F29A80]">{item.num}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
