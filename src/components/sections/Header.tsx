"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { BrandLogo } from "@/components/ui/BrandLogo";

const NAV_ITEMS = [
  { href: "#catalog", label: "Каталог" },
  { href: "#configurator", label: "Конфигуратор" },
  { href: "#materials", label: "Материалы" },
  { href: "#about", label: "О бренде" },
  { href: "#trust", label: "Отзывы" },
  { href: "#contacts", label: "Контакты" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();
  const cartItems = useKotostroyStore((s) => s.cartItems);
  const setCartOpen = useKotostroyStore((s) => s.setCartOpen);
  const openModal = useKotostroyStore((s) => s.openModal);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.001 });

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
    scrollTo(href, -76);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-black/[0.06] bg-[#FFFDF9]/90 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNav("#hero");
          }}
          className="shrink-0 transition-opacity hover:opacity-90"
        >
          <BrandLogo variant="dark" />
        </a>

        <nav aria-label="Основная навигация" className="hidden items-center gap-6 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNav(item.href);
              }}
              className="whitespace-nowrap text-sm font-medium text-[#566258] transition-colors hover:text-[#19231B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setCartOpen(true);
            }}
            aria-label={`Открыть комплект, позиций: ${totalCartCount}`}
            className="relative inline-flex h-10 items-center gap-2 rounded-full bg-[#F6F2EA] px-3.5 text-xs font-semibold text-[#19231B] transition-colors hover:bg-[#ECF1E6]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Комплект</span>
            {totalCartCount > 0 ? (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C6411E] px-1.5 text-[11px] font-bold text-white">
                {totalCartCount}
              </span>
            ) : null}
          </button>

          <button
            type="button"
            onClick={() => openModal({ type: "quiz" })}
            className="hidden whitespace-nowrap rounded-full bg-[#C6411E] px-5 py-2.5 text-xs font-semibold text-white transition-all hover:scale-[1.02] hover:bg-[#AA3516] sm:inline-flex"
          >
            Подобрать дом
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F6F2EA] text-[#19231B] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Smooth scroll reading indicator */}
      <motion.div style={{ scaleX }} className="h-[2px] origin-left bg-[#C6411E]" />

      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          data-lenis-prevent
          className="max-h-[calc(100dvh-74px)] overflow-y-auto overscroll-contain border-t border-black/[0.06] bg-[#FFFDF9] px-5 py-5 lg:hidden"
        >
          <nav aria-label="Мобильная навигация" className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.href);
                }}
                className="rounded-2xl px-3 py-2.5 text-base font-medium text-[#19231B] hover:bg-[#F6F2EA]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openModal({ type: "quiz" });
              }}
              className="w-full rounded-full bg-[#C6411E] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#AA3516]"
            >
              Подобрать по тесту за 30 сек
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openModal({ type: "showroom" });
              }}
              className="w-full rounded-full bg-[#F6F2EA] px-5 py-3 text-sm font-semibold text-[#19231B]"
            >
              Записаться в шоурум на Хлебозаводе
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
