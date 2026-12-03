"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { scrollToSection } from "@/lib/scroll";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { withBasePath } from "@/lib/asset-path";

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

          {/* Showroom column with real loft showroom preview + map link */}
          <div className="border-t border-white/12 pt-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <p className="text-xs font-medium text-[#E07658]">Шоурум и самовывоз (с котами можно)</p>
            <h3 className="mt-2 font-display text-xl font-bold text-white">
              Хлебозавод №9, павильон 4
            </h3>

            <button
              type="button"
              onClick={() => openModal({ type: "info", tab: "showroom" })}
              aria-label="Открыть запись в шоурум на Хлебозаводе №9"
              className="group relative mt-4 block aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#1E1C19]"
            >
              <Image
                src={withBasePath("/images/showroom-khlebozavod.jpg")}
                alt="Шоурум мастерской Котострой на Хлебозаводе №9 с тремя башнями и столом образцов"
                fill
                sizes="(max-width: 1024px) 100vw, 360px"
                className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
            </button>

            <div className="mt-4 space-y-1.5 text-sm text-white/70">
              <p>Москва, ул. Новодмитровская, 1с23 · 5 мин от м. Дмитровская</p>
              <p>Ежедневно с 11:00 до 20:00</p>
              <p>
                <a href="tel:+74950001404" className="hover:text-white">
                  +7 (495) 000-14-04
                </a>{" "}
                · @kotostroy_dom
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              <button
                type="button"
                onClick={() => openModal({ type: "info", tab: "showroom" })}
                className="border-b border-[#E07658] pb-0.5 text-xs font-semibold text-[#F6F3EC] transition-colors hover:text-[#E07658]"
              >
                Записаться в шоурум →
              </button>
              <a
                href="https://yandex.ru/maps/?text=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D1%83%D0%BB.%20%D0%9D%D0%BE%D0%B2%D0%BE%D0%B4%D0%BC%D0%B8%D1%82%D1%80%D0%BE%D0%B2%D1%81%D0%BA%D0%B0%D1%8F%2C%201%D1%8123"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 border-b border-white/25 pb-0.5 text-xs font-medium text-white/75 transition-colors hover:border-white hover:text-white"
              >
                <MapPin className="h-3 w-3" />
                Яндекс Карты
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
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

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/12 pt-6 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>© 2026 котострой. ИП Громов М.А. · ИНН 771504829104 · Собственный цех в Москве.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>Все коты одобрили, кроме тех, кто пока живёт в коробке.</span>
            <Link
              href="/crm"
              className="border-b border-white/25 pb-0.5 text-white/65 transition-colors hover:border-white hover:text-white"
            >
              Мини-CRM лидов →
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
