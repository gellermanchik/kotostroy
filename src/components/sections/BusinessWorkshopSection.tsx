"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Award, Calendar, HeartHandshake } from "lucide-react";
import { BRAND_PARTNERS, PRICE_BREAKDOWN, TEAM_MEMBERS } from "@/data/brand-content";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { cn } from "@/lib/cn";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function BusinessWorkshopSection() {
  const [activePartIndex, setActivePartIndex] = useState(0);
  const openModal = useKotostroyStore((s) => s.openModal);

  const activePart = PRICE_BREAKDOWN[activePartIndex] ?? PRICE_BREAKDOWN[0];

  return (
    <section id="about" className="scroll-mt-24 bg-[#FFFDF9] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Top story split with live workshop photo */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="relative aspect-[16/10] overflow-hidden rounded-[32px] bg-[#EAE2D6] lg:col-span-6"
          >
            <Image
              src="/images/workshop-craft.jpg"
              alt="Столяр мастерской Котострой в тёмно-зелёном фартуке шлифует кромку гнутой фанерной арки"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute bottom-4 left-4 rounded-full bg-[#19261C]/90 px-4 py-2 text-xs font-semibold text-[#FFFDF9] backdrop-blur-sm">
              Собственный цех в Москве · 100% ручная доводка кромок
            </div>
          </motion.div>

          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-[#ECF1E6] px-3.5 py-1 text-xs font-semibold text-[#19261C]">
              О мастерской и бизнес-модели
            </span>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,3.8vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#19231B]">
              Почему настоящая фанера стоит честных денег, а не 60 000 ₽
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#566258]">
              Классические зоосети и дистрибьюторы накручивают 45-60% к отпускной цене фабрики,
              поэтому производителям приходится экономить на главном: ставить картон вместо дерева
              и клеить синтетический плюш.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#566258]">
              В Котострое мы работаем напрямую с владельцами (D2C): гнём фанеру в собственном цеху
              в Москве, отдаём башни без посредников, а зарабатываем вдолгую на том, что клиенты
              возвращаются за сменным сизалем, войлоком и новыми полками для второй комнаты.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openModal({ type: "showroom" })}
                className="inline-flex items-center gap-2 rounded-full bg-[#19261C] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#243628]"
              >
                <Calendar className="h-4 w-4 text-[#F2B749]" />
                Записаться в мастерскую-шоурум
              </button>
              <button
                type="button"
                onClick={() => openModal({ type: "certificates" })}
                className="inline-flex items-center gap-2 rounded-full bg-[#F6F2EA] px-5 py-3 text-xs font-semibold text-[#19231B] transition-colors hover:bg-[#ECF1E6]"
              >
                <Award className="h-4 w-4 text-[#C6411E]" />
                Посмотреть сертификаты
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Transparent Price Breakdown */}
        <div className="mt-14 rounded-[32px] bg-[#F6F2EA] p-7 sm:p-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#19231B]">
                Из чего состоит цена «Дуплекса Д-2» (21 900 ₽)
              </h3>
              <p className="mt-1.5 text-sm text-[#566258]">
                Нажмите на любой сегмент полосы, чтобы увидеть, куда уходит каждый рубль.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 self-start rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#19261C] md:self-auto">
              <HeartHandshake className="h-4 w-4 text-[#C6411E]" />
              300 ₽ с каждой башни переводим в приют
            </span>
          </div>

          {/* Decorative proportional bar synced with interactive cards below */}
          <div
            aria-hidden="true"
            className="mt-6 flex h-5 w-full overflow-hidden rounded-full bg-white p-1"
          >
            {PRICE_BREAKDOWN.map((seg, idx) => {
              const active = idx === activePartIndex;
              return (
                <div
                  key={seg.label}
                  style={{ width: `${seg.pct}%`, backgroundColor: seg.color }}
                  className={cn(
                    "h-full transition-opacity first:rounded-l-full last:rounded-r-full",
                    active ? "opacity-100 ring-2 ring-[#19231B]" : "opacity-65"
                  )}
                />
              );
            })}
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {PRICE_BREAKDOWN.map((seg, idx) => {
              const active = idx === activePartIndex;
              return (
                <button
                  key={seg.label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActivePartIndex(idx)}
                  className={cn(
                    "rounded-2xl p-4 text-left transition-all",
                    active ? "bg-[#19261C] text-white shadow-md" : "bg-white text-[#19231B] hover:bg-[#ECF1E6]"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: seg.color }}
                    />
                    <span
                      className={cn(
                        "font-display text-lg font-extrabold",
                        active ? "text-[#F2B749]" : "text-[#19231B]"
                      )}
                    >
                      {seg.pct}%
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-bold leading-snug">{seg.label}</p>
                  <p className={cn("mt-1 text-xs", active ? "text-white/75" : "text-[#566258]")}>
                    {seg.rub}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-2xl bg-white px-5 py-4 text-sm text-[#19231B]">
            <span className="font-bold text-[#B53817]">
              {activePart.label} ({activePart.rub}):{" "}
            </span>
            <span className="text-[#566258]">{activePart.note}</span>
          </div>
        </div>

        {/* Team + Partners */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="font-display text-2xl font-extrabold text-[#19231B]">
              Команда мастерской
            </h3>
            <p className="mt-1.5 text-sm text-[#566258]">
              Небольшое производство, где конструкторы сами отвечают на вопросы клиентов и держат
              котов дома.
            </p>
            <div className="mt-6 space-y-4">
              {TEAM_MEMBERS.map((member) => (
                <article
                  key={member.name}
                  className="flex flex-col gap-4 rounded-[26px] bg-[#F6F2EA] p-6 sm:flex-row sm:items-start"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#19261C] font-display text-lg font-extrabold text-[#F2B749]">
                    {member.initials}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h4 className="font-display text-lg font-bold text-[#19231B]">
                        {member.name}
                      </h4>
                      <span className="text-xs font-semibold text-[#B53817]">
                        {member.experience}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-[#566258]">{member.role}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#2C362E]">{member.bio}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h3 className="font-display text-2xl font-extrabold text-[#19231B]">
              Партнёры и друзья
            </h3>
            <p className="mt-1.5 text-sm text-[#566258]">
              Интерьерные студии, фелинологи и фонды, с которыми мы развиваем культуру жизни с
              животными в городе.
            </p>
            <div className="mt-6 grid gap-3.5">
              {BRAND_PARTNERS.map((partner) => (
                <article key={partner.name} className="rounded-[24px] bg-[#ECF1E6] p-5">
                  <span className="text-[11px] font-semibold text-[#19261C]/70">
                    {partner.category}
                  </span>
                  <h4 className="mt-1 font-display text-base font-bold text-[#19231B]">
                    {partner.name}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#566258]">{partner.note}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
