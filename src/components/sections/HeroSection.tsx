"use client";

import { useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Compass } from "lucide-react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useKotostroyStore } from "@/store/useKotostroyStore";

const emptySubscribe = () => () => undefined;
function useHydrated(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const MARQUEE_ITEMS = [
  "Двор без пылесосов",
  "4 секунды пешком до миски",
  "Фанера 15 мм класса E0.5",
  "Тест нагрузки до 16 кг",
  "Сменные блоки за 2 минуты",
  "300 ₽ с башни в приют",
  "Шоурум на Хлебозаводе",
  "14 дней тест-драйва дома",
];

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();
  const openModal = useKotostroyStore((s) => s.openModal);
  const hydrated = useHydrated();
  const prefersReduced = useReducedMotion();
  const disableParallax = hydrated && Boolean(prefersReduced);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -56]);

  return (
    <section id="hero" ref={heroRef} className="relative pt-[72px]">
      {/* Full-bleed sunlit photographic hero stage */}
      <div className="relative flex min-h-[calc(94vh-72px)] items-end overflow-hidden bg-[#23201B]">
        <motion.div
          style={disableParallax ? undefined : { scale: photoScale }}
          className="absolute inset-0"
        >
          <Image
            src="/images/hero-tower.jpg"
            alt="Британский кот сидит в дизайнерской башне Котострой из гнутой берёзовой фанеры"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_center] sm:object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141A15]/82 via-[#141A15]/28 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#141A15]/78 via-[#141A15]/34 to-transparent sm:from-[#141A15]/62 sm:via-[#141A15]/18" />
        </motion.div>

        <motion.div
          style={disableParallax ? undefined : { y: contentY }}
          className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-16 pt-28 text-white sm:px-6 md:pb-24"
        >
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: EASE }}
            className="font-display max-w-2xl text-[clamp(2.35rem,5.4vw,4.6rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#FFFDF9]"
          >
            ЖК бизнес-класса для кота. Без плюша и ипотеки.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.12, ease: EASE }}
            className="mt-5 max-w-xl text-base leading-relaxed text-white/90 md:text-lg"
          >
            Московская мастерская архитектурной мебели для котов: башни, настенные маршруты,
            напольные капсулы и сменные блоки из гнутой берёзовой фанеры 15 мм и мериноса 6 мм.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.22, ease: EASE }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => openModal({ type: "quiz" })}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#C6411E] px-7 py-4 text-sm font-semibold text-white transition-all hover:scale-[1.03] hover:bg-[#AA3516]"
            >
              <Compass className="h-4 w-4" />
              Подобрать дом за 30 секунд
            </button>
            <button
              type="button"
              onClick={() => scrollTo("#catalog", -76)}
              className="inline-flex items-center gap-2 rounded-full bg-white/15 px-6 py-4 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/25"
            >
              Весь каталог (11 моделей)
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/82"
          >
            <span>От 5 900 ₽</span>
            <span>Долями 4 платежа 0%</span>
            <span>Скидка 7% на комплект</span>
            <span>14 дней тест-драйва дома</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Playful kinetic marquee band */}
      <div className="overflow-hidden bg-[#19261C] py-4 text-[#FFFDF9]">
        <div className="animate-marquee flex w-max items-center text-[15px] font-medium motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-2 motion-reduce:px-5">
          <ul className="flex items-center gap-10 pr-10 motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-6 motion-reduce:gap-y-2 motion-reduce:pr-0">
            {MARQUEE_ITEMS.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-10 whitespace-nowrap motion-reduce:gap-4"
              >
                <span>{item}</span>
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#F2B749]" />
              </li>
            ))}
          </ul>
          <ul aria-hidden="true" className="flex items-center gap-10 pr-10 motion-reduce:hidden">
            {MARQUEE_ITEMS.map((item) => (
              <li key={`dup-${item}`} className="inline-flex items-center gap-10 whitespace-nowrap">
                <span>{item}</span>
                <span className="h-2 w-2 rounded-full bg-[#F2B749]" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
