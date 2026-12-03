"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Maximize2 } from "lucide-react";
import { INTERIOR_GALLERY } from "@/data/brand-content";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { cn } from "@/lib/cn";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function GallerySection() {
  const openModal = useKotostroyStore((s) => s.openModal);

  return (
    <section id="gallery" className="scroll-mt-24 bg-[#F6F2EA] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(2rem,4.3vw,3.3rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#19231B]">
              Как мебель Котострой живёт в реальных квартирах
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#566258] md:text-lg">
              Нажмите на любой интерьер, чтобы развернуть фотографию на весь экран и посмотреть
              точную модель и отделку.
            </p>
          </div>
          <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#19231B] self-start md:self-auto">
            5 реализованных интерьеров · 2025-2026
          </span>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-12">
          {INTERIOR_GALLERY.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.5, delay: idx * 0.06, ease: EASE },
              }}
              viewport={{ once: true, margin: "-50px" }}
              onClick={() => openModal({ type: "lightbox", index: idx })}
              className={cn(
                "group relative overflow-hidden rounded-[28px] bg-[#EAE2D6] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6411E]",
                idx < 2 ? "aspect-[16/10]" : "aspect-[4/3]",
                item.spanClass
              )}
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141A15]/80 via-[#141A15]/15 to-transparent" />

              <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#19231B] opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" />
              </span>

              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold backdrop-blur-md">
                  {item.cityAndArea}
                </span>
                <p className="mt-2 font-display text-lg font-bold leading-snug">{item.modelName}</p>
                <p className="mt-0.5 text-xs text-white/80">{item.finishSummary}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
