"use client";

import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

const FOOTER_NAV = [
  { href: "#configurator", label: "Модели" },
  { href: "#reality", label: "До и после" },
  { href: "#materials", label: "Материалы" },
  { href: "#pricing", label: "Цены и расчёт" },
  { href: "#trust", label: "Жильцы" },
  { href: "#faq", label: "Частые вопросы" },
];

export function FooterContacts() {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="bg-[#FFFDF9] pt-4">
      <div className="rounded-t-[36px] bg-[#19261C] text-[#FFFDF9] sm:rounded-t-[48px]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 md:py-20">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Brand column */}
            <div className="lg:col-span-5">
              <a
                href="#hero"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#hero", 0);
                }}
                className="font-display text-3xl font-extrabold tracking-tight text-white"
              >
                Котострой
              </a>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70 sm:text-base">
                Архитектурные башни из гнутой берёзовой фанеры и мериносового войлока, которые не
                хочется прятать за шторой.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href="https://t.me/kotostroy_dom"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#C6411E]"
                >
                  <Send className="h-3.5 w-3.5" />
                  Telegram
                </a>
                <a
                  href="mailto:sales@kotostroy.ru"
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#C6411E]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  sales@kotostroy.ru
                </a>
              </div>
            </div>

            {/* Showroom & direct contacts */}
            <div className="lg:col-span-4">
              <h3 className="font-display text-base font-bold text-white">Шоурум и самовывоз</h3>
              <ul className="mt-4 space-y-3.5 text-sm text-white/75">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B749]" />
                  <span>
                    Москва, ул. Новодмитровская, 1с23, Хлебозавод, павильон 4. С котами можно.
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-[#F2B749]" />
                  <span>Ежедневно с 11:00 до 20:00</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#F2B749]" />
                  <span>+7 (495) 000-14-04 · @kotostroy_dom</span>
                </li>
              </ul>
            </div>

            {/* Quick navigation */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-base font-bold text-white">Навигация</h3>
              <nav aria-label="Навигация в подвале" className="mt-4 flex flex-col gap-2.5">
                {FOOTER_NAV.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.href, -76);
                    }}
                    className="w-fit text-sm text-white/70 transition-colors hover:text-[#F2B749]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/12 pt-6 text-xs text-white/55 sm:flex-row sm:items-center">
            <p>© 2026 Котострой. Собственная столярная мастерская в Москве.</p>
            <p>Все коты одобрили, кроме тех, кто пока живёт в коробке.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
