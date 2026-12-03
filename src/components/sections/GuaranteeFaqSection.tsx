"use client";

import { useState } from "react";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/specs-and-reviews";
import { Reveal } from "@/components/ui/Reveal";
import { withBasePath } from "@/lib/asset-path";
import { cn } from "@/lib/cn";

export function GuaranteeFaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[2].id);

  return (
    <section id="faq" className="scroll-mt-16 bg-[#F6F3EC] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Signature Cat-in-the-Box 14-Day Guarantee */}
          <Reveal className="overflow-hidden rounded-2xl bg-[#141311] text-[#F6F3EC] lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src={withBasePath("/images/cat-in-box.jpg")}
                alt="Британский кот спокойно сидит в картонной коробке от доставки на фоне новой деревянной башни Котострой"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <div className="p-7">
              <span className="text-xs font-semibold text-[#F29A80]">
                Честный тест-драйв 14 дней
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold leading-snug">
                А если кот уйдёт жить в коробку?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Первые два дня коробка действительно побеждает в 7 случаях из 10. Потом картон
                надоедает, а тёплый меринос и обзор берут своё. Если за две недели кот останется при
                своём, заберём башню курьером и вернём 100% суммы.
              </p>

              <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/15 pt-5 text-xs">
                <div>
                  <span className="block font-display text-sm font-bold text-white">0 ₽</span>
                  <span className="text-white/60">предоплаты</span>
                </div>
                <div>
                  <span className="block font-display text-sm font-bold text-white">7 мин</span>
                  <span className="text-white/60">сборка дома</span>
                </div>
                <div>
                  <span className="block font-display text-sm font-bold text-white">24 мес</span>
                  <span className="text-white/60">гарантия</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Dedicated Calm FAQ Accordion */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#141311]">
              Частые вопросы перед заказом
            </h2>
            <p className="mt-2.5 text-sm text-[#5C5852] sm:text-base">
              Устойчивость, уход за войлоком, доставка СДЭК, крепление на гипсокартон и возврат.
            </p>

            <div className="mt-7 space-y-3">
              {FAQ_ITEMS.map((item) => {
                const open = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className={cn(
                      "rounded-2xl border transition-colors duration-150",
                      open
                        ? "border-[#141311]/20 bg-white"
                        : "border-[#141311]/10 bg-white/75 hover:bg-white"
                    )}
                  >
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenFaqId(open ? "" : item.id)}
                      className="flex w-full items-center justify-between gap-5 px-6 py-4 text-left"
                    >
                      <span className="font-display text-[15px] font-bold leading-snug text-[#141311] sm:text-base">
                        {item.question}
                      </span>
                      {open ? (
                        <Minus className="h-4 w-4 shrink-0 text-[#B84426]" />
                      ) : (
                        <Plus className="h-4 w-4 shrink-0 text-[#5C5852]" />
                      )}
                    </button>

                    <div
                      id={`faq-panel-${item.id}`}
                      aria-hidden={!open}
                      className={cn(
                        "grid transition-[grid-template-rows,opacity,visibility] duration-200 ease-out",
                        open
                          ? "visible grid-rows-[1fr] opacity-100"
                          : "invisible grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <p className="px-6 pb-5 text-sm leading-relaxed text-[#5C5852]">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
