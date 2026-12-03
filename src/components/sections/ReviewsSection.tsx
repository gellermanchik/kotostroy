"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { RESIDENT_REVIEWS } from "@/data/specs-and-reviews";
import { Reveal } from "@/components/ui/Reveal";
import { withBasePath } from "@/lib/asset-path";

const DESKTOP_VISIBLE = 3;
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ReviewsSection() {
  const [startIdx, setStartIdx] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const total = RESIDENT_REVIEWS.length;

  const visibleReviews = Array.from({ length: DESKTOP_VISIBLE }, (_, offset) => {
    return RESIDENT_REVIEWS[(startIdx + offset) % total];
  });

  const handlePrev = () => {
    setDirection(-1);
    setStartIdx((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setDirection(1);
    setStartIdx((prev) => (prev + 1) % total);
  };

  return (
    <section
      id="reviews"
      className="scroll-mt-16 border-t border-[#141311]/10 bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Clean Header + Prev/Next Carousel Controls */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <h2 className="font-display text-[clamp(2rem,4vw,3.35rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-[#141311]">
                1 420 котов уже заселились
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#5C5852] sm:text-base">
                Оценка 4,9 из 5 по 318 реальным отзывам. В 94% квартир жильцы осваивают башню за
                первые три вечера.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="mr-1 font-display text-xs font-bold tabular-nums text-[#5C5852]">
                {String(startIdx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Предыдущий отзыв"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#141311]/18 bg-white text-[#141311] transition-colors hover:border-[#141311] active:scale-95"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Следующий отзыв"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#141311]/18 bg-white text-[#141311] transition-colors hover:border-[#141311] active:scale-95"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Clean 3-Card Detailed Resident Showcase with Directional Slide Transition */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={startIdx}
            initial={{ opacity: 0, x: direction * 22 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -16 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="mt-10 grid gap-8 md:grid-cols-3"
          >
            {visibleReviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-2xl border border-[#141311]/10 bg-[#FAF8F4] p-5 transition-colors duration-200 hover:border-[#141311]/25"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#ECE7DD]">
                    <Image
                      src={withBasePath(review.image)}
                      alt={review.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="mt-5 flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-[#141311]">
                      {review.residentName}
                    </h3>
                    <span className="text-xs font-semibold text-[#B84426]">{review.unitLabel}</span>
                  </div>
                  <p className="mt-1 text-xs text-[#5C5852]">
                    {review.breedLabel} · {review.weight} · {review.finishLabel}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#2C2A27]">«{review.quote}»</p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-2 border-t border-[#141311]/10 pt-3.5 text-xs">
                  <span className="text-[#5C5852]">{review.ownerLine}</span>
                  <span className="font-semibold text-[#141311]">{review.verdict}</span>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
