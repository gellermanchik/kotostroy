"use client";

import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { scrollToSection } from "@/lib/scroll";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { BrandLogo } from "@/components/ui/BrandLogo";

const NAV_ITEMS = [
  { href: "#collection", label: "Коллекция" },
  { href: "#craft", label: "Конструкция" },
  { href: "#economics", label: "Экономика" },
  { href: "#reviews", label: "Отзывы" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const cartItems = useKotostroyStore((s) => s.cartItems);
  const setCartOpen = useKotostroyStore((s) => s.setCartOpen);
  const openModal = useKotostroyStore((s) => s.openModal);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    scrollToSection(href);
  };

  return (
    <header className="sticky inset-x-0 top-0 z-40 border-b border-[#181715]/[0.08] bg-[#FAF8F4]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNav("#hero");
          }}
          className="shrink-0 transition-opacity hover:opacity-80"
        >
          <BrandLogo variant="dark" />
        </a>

        <nav aria-label="Основная навигация" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNav(item.href);
              }}
              className="whitespace-nowrap text-[13px] font-medium text-[#5E5B55] transition-colors duration-150 hover:text-[#181715]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openModal({ type: "info", tab: "showroom" });
            }}
            className="hidden whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-medium text-[#5E5B55] transition-colors duration-150 hover:text-[#181715] md:inline-flex"
          >
            Шоурум
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setCartOpen(true);
            }}
            aria-label={`Открыть комплект, позиций: ${totalCartCount}`}
            className="inline-flex h-9 items-center gap-2 rounded-full border border-[#181715]/12 bg-white px-3.5 text-xs font-semibold text-[#181715] transition-colors duration-150 hover:border-[#181715]/30"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Комплект</span>
            {totalCartCount > 0 ? (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#B84426] px-1.5 text-[11px] font-bold text-white">
                {totalCartCount}
              </span>
            ) : null}
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openModal({ type: "quiz" });
            }}
            className="hidden whitespace-nowrap rounded-full bg-[#181715] px-4 py-2 text-xs font-semibold text-[#FAF8F4] transition-colors duration-150 hover:bg-[#2F2D2A] sm:inline-flex"
          >
            Подобрать за 30 сек
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#181715]/12 bg-white text-[#181715] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-64px)] overflow-y-auto overscroll-contain border-b border-t border-[#181715]/[0.08] bg-[#FAF8F4] px-5 py-4 shadow-lg lg:hidden"
        >
          <nav aria-label="Мобильная навигация" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.href);
                }}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#181715] hover:bg-[#F2EEE7]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 grid gap-2 border-t border-[#181715]/[0.08] pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openModal({ type: "quiz" });
              }}
              className="w-full rounded-full bg-[#181715] px-4 py-3 text-xs font-semibold text-white"
            >
              Подобрать дом за 30 сек
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openModal({ type: "info", tab: "showroom" });
              }}
              className="w-full rounded-full border border-[#181715]/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#181715]"
            >
              Шоурум на Хлебозаводе
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
