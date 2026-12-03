"use client";

import { Calendar, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { BrandLogo } from "@/components/ui/BrandLogo";

const FOOTER_NAV = [
  { href: "#catalog", label: "Каталог (11 моделей)" },
  { href: "#configurator", label: "Конфигуратор башни" },
  { href: "#reality", label: "До и после" },
  { href: "#materials", label: "Материалы" },
  { href: "#about", label: "О мастерской и цене" },
  { href: "#gallery", label: "Галерея интерьеров" },
  { href: "#trust", label: "Отзывы и FAQ" },
];

export function FooterContacts() {
  const { scrollTo } = useSmoothScroll();
  const openModal = useKotostroyStore((s) => s.openModal);

  return (
    <footer id="contacts" className="scroll-mt-24 bg-[#FFFDF9] pt-4">
      <div className="rounded-t-[36px] bg-[#19261C] text-[#FFFDF9] sm:rounded-t-[48px]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 md:py-20">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Brand column */}
            <div className="lg:col-span-4">
              <a
                href="#hero"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#hero", 0);
                }}
                className="inline-block transition-opacity hover:opacity-90"
              >
                <BrandLogo variant="light" showTagline />
              </a>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
                Московская мастерская архитектурной мебели для котов из берёзовой фанеры 15 мм и
                мериносового войлока 6 мм. Работаем напрямую с владельцами без наценок зоосетей.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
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
                  href="https://vk.com/kotostroy_dom"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#C6411E]"
                >
                  ВКонтакте
                </a>
                <a
                  href="https://youtube.com/@kotostroy_dom"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#C6411E]"
                >
                  YouTube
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

            {/* Showroom card & direct contacts */}
            <div className="lg:col-span-5">
              <div className="rounded-[28px] bg-white/[0.06] p-6 sm:p-7">
                <span className="inline-block rounded-full bg-[#F2B749]/20 px-3 py-1 text-[11px] font-semibold text-[#F2B749]">
                  Шоурум и самовывоз · с котами можно
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  Хлебозавод №9, павильон 4
                </h3>

                <ul className="mt-4 space-y-3 text-sm text-white/78">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B749]" />
                    <span>
                      Москва, ул. Новодмитровская, 1с23 · 5 минут пешком от м. Дмитровская, есть
                      парковка для загрузки в багажник.
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Clock className="h-4 w-4 shrink-0 text-[#F2B749]" />
                    <span>Ежедневно с 11:00 до 20:00 без выходных</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#F2B749]" />
                    <span>+7 (495) 000-14-04 · Telegram и WhatsApp @kotostroy_dom</span>
                  </li>
                </ul>

                <button
                  type="button"
                  onClick={() => openModal({ type: "showroom" })}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#C6411E] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#AA3516]"
                >
                  <Calendar className="h-4 w-4" />
                  Записаться на примерку или обратный звонок
                </button>
              </div>
            </div>

            {/* Quick navigation */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-base font-bold text-white">Разделы сайта</h3>
              <nav aria-label="Навигация в подвале" className="mt-4 flex flex-col gap-2.5">
                {FOOTER_NAV.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.href, -76);
                    }}
                    className="w-fit text-sm text-white/72 transition-colors hover:text-[#F2B749]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/12 pt-6 text-xs text-white/55 sm:flex-row sm:items-center">
            <p>© 2026 Котострой · ИП Громов М.А. · ИНН 771504829104 · Собственный цех в Москве.</p>
            <p>Все коты одобрили, кроме тех, кто пока живёт в коробке.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
