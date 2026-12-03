"use client";

import { ArrowUpRight } from "lucide-react";
import { scrollToSection } from "@/lib/scroll";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { BrandLogo } from "@/components/ui/BrandLogo";

const FOOTER_NAV = [
  { href: "#philosophy", label: "Философия" },
  { href: "#collection", label: "Коллекция 2026" },
  { href: "#craft", label: "Материалы и тест" },
  { href: "#economics", label: "Экономика D2C" },
  { href: "#reviews", label: "Отзывы жильцов" },
  { href: "#order", label: "Бронирование" },
];

export function FooterContacts() {
  const openModal = useKotostroyStore((s) => s.openModal);

  return (
    <footer id="contacts" className="scroll-mt-16 bg-[#141311] text-[#F6F3EC]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-5">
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
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
              Архитектурная мебель для котов из гнутой берёзовой фанеры 15 мм и мериносового
              войлока 6 мм. Собственный цех в Москве, прямые продажи без 60% наценки зоосетей.
            </p>

            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-white/80">
              <a
                href="https://t.me/kotostroy_dom"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 border-b border-white/25 pb-0.5 transition-colors hover:border-white hover:text-white"
              >
                Telegram
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href="https://vk.com/kotostroy_dom"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 border-b border-white/25 pb-0.5 transition-colors hover:border-white hover:text-white"
              >
                ВКонтакте
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href="https://youtube.com/@kotostroy_dom"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 border-b border-white/25 pb-0.5 transition-colors hover:border-white hover:text-white"
              >
                YouTube
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href="mailto:sales@kotostroy.ru"
                className="border-b border-white/25 pb-0.5 transition-colors hover:border-white hover:text-white"
              >
                sales@kotostroy.ru
              </a>
            </div>
          </div>

          {/* Showroom column */}
          <div className="border-t border-white/12 pt-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <p className="text-xs font-medium text-[#E07658]">Шоурум и самовывоз (с котами можно)</p>
            <h3 className="mt-2 font-display text-xl font-bold text-white">
              Хлебозавод №9, павильон 4
            </h3>
            <div className="mt-4 space-y-2 text-sm text-white/70">
              <p>Москва, ул. Новодмитровская, 1с23 · 5 мин от м. Дмитровская</p>
              <p>Ежедневно с 11:00 до 20:00</p>
              <p>+7 (495) 000-14-04 · @kotostroy_dom</p>
            </div>
            <button
              type="button"
              onClick={() => openModal({ type: "info", tab: "showroom" })}
              className="mt-6 border-b border-[#E07658] pb-0.5 text-xs font-semibold text-[#F6F3EC] transition-colors hover:text-[#E07658]"
            >
              Записаться в шоурум или на консультацию →
            </button>
          </div>

          {/* Navigation column */}
          <div className="border-t border-white/12 pt-8 lg:col-span-3 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <h3 className="text-xs font-semibold text-white/50">Разделы</h3>
            <nav aria-label="Навигация в подвале" className="mt-4 flex flex-col gap-2.5">
              {FOOTER_NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className="w-fit text-sm text-white/75 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-2 border-t border-white/12 pt-6 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>© 2026 котострой. ИП Громов М.А. · ИНН 771504829104 · Собственный цех в Москве.</p>
          <p>Все коты одобрили, кроме тех, кто пока живёт в коробке.</p>
        </div>
      </div>
    </footer>
  );
}
