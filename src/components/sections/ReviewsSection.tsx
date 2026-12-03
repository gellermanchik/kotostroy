"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { RESIDENT_REVIEWS } from "@/data/specs-and-reviews";

const DESKTOP_VISIBLE = 3;

export function ReviewsSection() {
  const [startIdx, setStartIdx] = useState(0);
  const total = RESIDENT_REVIEWS.length;

  const visibleReviews = Array.from({ length: DESKTOP_VISIBLE }, (_, offset) => {
    return RESIDENT_REVIEWS[(startIdx + offset) % total];
  });

  const handlePrev = () => setStartIdx((prev) => (prev - 1 + total) % total);
  const handleNext = () => setStartIdx((prev) => (prev + 1) % total);

  return (
    <section
      id="reviews"
      className="scroll-mt-16 border-t border-[#141311]/10 bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Clean Header + Simple Prev/Next Carousel Controls (No Pointless 1-Card Filters!) */}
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
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#141311]/18 bg-white text-[#141311] transition-colors hover:border-[#141311]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Следующий отзыв"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#141311]/18 bg-white text-[#141311] transition-colors hover:border-[#141311]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Clean 3-Card Detailed Resident Showcase */}
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-[#141311]/10 bg-[#FAF8F4] p-5"
            >
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#ECE7DD]">
                  <Image
                    src={review.image}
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
        </div>
      </div>
    </section>
  );
}
