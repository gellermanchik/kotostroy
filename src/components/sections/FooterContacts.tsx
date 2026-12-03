"use client";

import { Calendar, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { scrollToSection } from "@/lib/scroll";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { BrandLogo } from "@/components/ui/BrandLogo";

const FOOTER_NAV = [
  { href: "#collection", label: "Коллекция 2026" },
  { href: "#craft", label: "Конструкция и материалы" },
  { href: "#economics", label: "Экономика и мастерская" },
  { href: "#reviews", label: "Отзывы жильцов" },
  { href: "#faq", label: "Частые вопросы" },
  { href: "#order", label: "Бронирование" },
];

export function FooterContacts() {
  const openModal = useKotostroyStore((s) => s.openModal);

  return (
    <footer id="contacts" className="scroll-mt-20 bg-[#181715] text-[#FAF8F4]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 md:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#hero");
              }}
              className="inline-block transition-opacity hover:opacity-85"
            >
              <BrandLogo variant="light" showTagline />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
              Архитектурная мебель для котов из берёзовой фанеры 15 мм и мериносового войлока 6 мм.
              Собственный цех в Москве, прямые продажи без наценок зоосетей.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href="https://t.me/kotostroy_dom"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-white/85 transition-colors hover:border-white/40 hover:text-white"
              >
                <Send className="h-3.5 w-3.5" />
                Telegram
              </a>
              <a
                href="https://vk.com/kotostroy_dom"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-white/85 transition-colors hover:border-white/40 hover:text-white"
              >
                ВКонтакте
              </a>
              <a
                href="https://youtube.com/@kotostroy_dom"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-white/85 transition-colors hover:border-white/40 hover:text-white"
              >
                YouTube
              </a>
              <a
                href="mailto:sales@kotostroy.ru"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-white/85 transition-colors hover:border-white/40 hover:text-white"
              >
                <Mail className="h-3.5 w-3.5" />
                sales@kotostroy.ru
              </a>
            </div>
          </div>

          {/* Showroom & Contacts */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-[#242220] p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E07658]">
                Шоурум и самовывоз · с котами можно
              </p>
              <h3 className="mt-2 font-display text-lg font-bold text-white">
                Хлебозавод №9, павильон 4
              </h3>

              <ul className="mt-3.5 space-y-2.5 text-sm text-white/75">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/50" />
                  <span>Москва, ул. Новодмитровская, 1с23 · 5 минут пешком от м. Дмитровская</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-white/50" />
                  <span>Ежедневно с 11:00 до 20:00</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-white/50" />
                  <span>+7 (495) 000-14-04 · @kotostroy_dom</span>
                </li>
              </ul>

              <button
                type="button"
                onClick={() => openModal({ type: "info", tab: "showroom" })}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#B84426] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#9B361C]"
              >
                <Calendar className="h-3.5 w-3.5" />
                Записаться в шоурум или на звонок
              </button>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white">Навигация</h3>
            <nav aria-label="Навигация в подвале" className="mt-3.5 flex flex-col gap-2">
              {FOOTER_NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className="w-fit text-sm text-white/65 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-white/10 pt-5 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>© 2026 котострой. ИП Громов М.А. · ИНН 771504829104 · Собственный цех в Москве.</p>
          <p>Все коты одобрили, кроме тех, кто пока живёт в коробке.</p>
        </div>
      </div>
    </footer>
  );
}
