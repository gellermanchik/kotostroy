"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

const NAV_ITEMS = [
  { href: "#configurator", label: "Модели" },
  { href: "#reality", label: "До и после" },
  { href: "#materials", label: "Материалы" },
  { href: "#pricing", label: "Цены" },
  { href: "#trust", label: "Жильцы" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.001 });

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
    <header className="fixed inset-x-0 top-0 z-40 border-b border-black/[0.06] bg-[#FFFDF9]/88 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNav("#hero");
          }}
          className="font-display text-xl font-extrabold tracking-tight text-[#19231B] transition-colors hover:text-[#C6411E]"
        >
          Котострой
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
              className="whitespace-nowrap text-sm font-medium text-[#566258] transition-colors hover:text-[#19231B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleNav("#order")}
            className="hidden whitespace-nowrap rounded-full bg-[#C6411E] px-5 py-2.5 text-xs font-semibold text-white transition-all hover:scale-[1.03] hover:bg-[#AA3516] sm:inline-flex"
          >
            Выбрать башню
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
          className="max-h-[calc(100dvh-70px)] overflow-y-auto border-t border-black/[0.06] bg-[#FFFDF9] px-5 py-5 lg:hidden"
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
          <button
            type="button"
            onClick={() => handleNav("#order")}
            className="mt-4 w-full rounded-full bg-[#C6411E] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#AA3516]"
          >
            Выбрать башню
          </button>
        </div>
      ) : null}
    </header>
  );
}
