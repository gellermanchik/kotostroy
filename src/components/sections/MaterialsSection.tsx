"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Award } from "lucide-react";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { cn } from "@/lib/cn";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const MATERIAL_CHAPTERS = [
  {
    id: "plywood",
    metric: "15 мм",
    title: "Гнутая берёзовая фанера",
    callout: "Сорт 1/1 · радиус кромки R4 · ручная шлифовка P320",
    panX: "5%",
    panY: "5%",
    summary:
      "Вырезаем детали на ЧПУ из фанеры сорта 1/1, вручную шлифуем кромки до зерна P320 и покрываем водным маслом-воском без запаха.",
  },
  {
    id: "felt",
    metric: "6 мм",
    title: "Мериносовый войлок на липучке",
    callout: "100% мериносовая шерсть · без статики · стирка в воде",
    panX: "-5%",
    panY: "4%",
    summary:
      "Плотная натуральная шерсть держит тепло, не бьётся статическим током и снимается за 3 секунды, чтобы пропылесосить или постирать.",
  },
  {
    id: "sisal",
    metric: "8 мм",
    title: "Плотный сизаль без клея",
    callout: "Станочная намотка в паз · сменный блок на резьбе",
    panX: "0%",
    panY: "-5%",
    summary:
      "Механическая намотка с фиксацией в торцевых пазах: когти не вязнут в засохшем клее, а через полтора года блок легко заменить на новый.",
  },
  {
    id: "hardware",
    metric: "7 мин",
    title: "Скрытые стяжки и сборка",
    callout: "Стальные футорки М6 · один шестигранник в комплекте",
    panX: "4%",
    panY: "0%",
    summary:
      "Ни одного торчащего самореза или пластиковой заглушки. Башня собирается одним шестигранником из коробки и спокойно переживает переезды.",
  },
] as const;

export function MaterialsSection() {
  const [activeId, setActiveId] = useState<(typeof MATERIAL_CHAPTERS)[number]["id"]>("plywood");
  const openModal = useKotostroyStore((s) => s.openModal);
  const activeChapter =
    MATERIAL_CHAPTERS.find((item) => item.id === activeId) ?? MATERIAL_CHAPTERS[0];

  return (
    <section id="materials" className="scroll-mt-24 bg-[#19261C] py-20 text-[#FFFDF9] md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(2rem,4.3vw,3.3rem)] font-extrabold leading-[1.06] tracking-[-0.03em]">
              Материалы, которые хочется потрогать руками
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/75 md:text-lg">
              Мы отказались от всего, что делает кошачью мебель дешёвой: картонных труб,
              синтетического меха и едкого клея. Нажмите на любой материал, чтобы рассмотреть его
              ближе.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openModal({ type: "certificates" })}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-white/10 px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-white/20 md:self-auto"
          >
            <Award className="h-4 w-4 text-[#F2B749]" />
            Сертификаты E0.5 и EN 71-3
          </button>
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, ease: EASE }}
            className="relative aspect-[16/10] overflow-hidden rounded-[32px] bg-[#243628] lg:col-span-7"
          >
            <motion.div
              animate={{ scale: 1.14, x: activeChapter.panX, y: activeChapter.panY }}
              transition={{ duration: 0.72, ease: EASE }}
              className="relative h-full w-full"
            >
              <Image
                src="/images/materials-macro.jpg"
                alt="Крупный план гнутой берёзовой фанеры 15 мм, мериносового войлока 6 мм, сизаля 8 мм и шестигранника"
                fill
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-cover"
              />
            </motion.div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#141E16]/80 to-transparent" />

            <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeChapter.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: EASE }}
                  className="inline-flex flex-wrap items-center gap-2.5 rounded-full bg-[#19261C]/90 px-4 py-2 text-xs font-medium text-[#FFFDF9] backdrop-blur-md"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#F2B749]" />
                  <span>{activeChapter.callout}</span>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          <div className="space-y-3 lg:col-span-5">
            {MATERIAL_CHAPTERS.map((item) => {
              const active = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    "w-full rounded-[24px] p-5 text-left transition-all",
                    active
                      ? "bg-[#FFFDF9] text-[#19231B]"
                      : "bg-white/[0.06] text-white hover:bg-white/[0.11]"
                  )}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-display text-lg font-bold">{item.title}</span>
                    <span
                      className={cn(
                        "font-display text-xl font-extrabold",
                        active ? "text-[#C6411E]" : "text-[#F2B749]"
                      )}
                    >
                      {item.metric}
                    </span>
                  </div>
                  <p
                    className={cn(
                      "mt-2 text-sm leading-relaxed",
                      active ? "text-[#566258]" : "text-white/70"
                    )}
                  >
                    {item.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
