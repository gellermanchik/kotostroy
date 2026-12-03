"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { scrollToSection, useBodyScrollLock } from "@/lib/scroll";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn } from "@/lib/cn";

const NAV_ITEMS = [
  { href: "#philosophy", label: "Философия" },
  { href: "#collection", label: "Коллекция" },
  { href: "#craft", label: "Материалы" },
  { href: "#economics", label: "Экономика" },
  { href: "#reviews", label: "Отзывы" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  const cartItems = useKotostroyStore((s) => s.cartItems);
  const setCartOpen = useKotostroyStore((s) => s.setCartOpen);
  const openModal = useKotostroyStore((s) => s.openModal);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  useBodyScrollLock(mobileOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuBtnRef.current?.focus({ preventScroll: true });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    scrollToSection(href);
  };

  const solidHeader = scrolled || mobileOpen;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 h-16 transition-colors duration-200",
          solidHeader
            ? "border-b border-[#141311]/10 bg-[#F6F3EC]/96 backdrop-blur-md"
            : "border-b border-white/12 bg-[#141311]/62 backdrop-blur-sm"
        )}
      >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNav("#hero");
          }}
          className="shrink-0 transition-opacity hover:opacity-80"
        >
          <BrandLogo variant={solidHeader ? "dark" : "light"} />
        </a>

        <nav aria-label="Основная навигация" className="hidden items-center gap-8 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNav(item.href);
              }}
              className={cn(
                "whitespace-nowrap text-[13px] font-medium transition-colors duration-150",
                solidHeader
                  ? "text-[#5C5852] hover:text-[#141311]"
                  : "text-[#F6F3EC]/92 hover:text-white"
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openModal({ type: "info", tab: "showroom" });
            }}
            className={cn(
              "hidden whitespace-nowrap text-[13px] font-medium transition-colors duration-150 md:inline-flex",
              solidHeader
                ? "text-[#5C5852] hover:text-[#141311]"
                : "text-[#F6F3EC]/92 hover:text-white"
            )}
          >
            Шоурум
          </button>

          <button
            type="button"
            data-cart-trigger="true"
            onClick={() => {
              setMobileOpen(false);
              setCartOpen(true);
            }}
            aria-label={`Открыть комплект, позиций: ${totalCartCount}`}
            className={cn(
              "inline-flex h-9 items-center gap-2 rounded-lg border px-3.5 text-xs font-semibold transition-colors duration-150",
              solidHeader
                ? "border-[#141311]/18 bg-white/80 text-[#141311] hover:border-[#141311]"
                : "border-white/30 bg-white/5 text-[#F6F3EC] hover:border-white"
            )}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Комплект</span>
            <span
              className={cn(
                "font-display text-xs font-bold tabular-nums",
                totalCartCount > 0
                  ? solidHeader
                    ? "text-[#B84426]"
                    : "text-[#F29A80]"
                  : solidHeader
                    ? "text-[#5C5852]"
                    : "text-[#F6F3EC]"
              )}
            >
              ({totalCartCount})
            </span>
          </button>

          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className={cn(
              "inline-flex h-9 w-9 items-center justify-center rounded-lg border lg:hidden",
              solidHeader
                ? "border-[#141311]/18 bg-white/80 text-[#141311]"
                : "border-white/30 text-[#F6F3EC]"
            )}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-64px)] overflow-y-auto overscroll-contain border-b border-[#141311]/12 bg-[#F6F3EC] px-5 py-5 shadow-lg lg:hidden"
        >
          <nav
            aria-label="Мобильная навигация"
            className="flex flex-col divide-y divide-[#141311]/10"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.href);
                }}
                className="py-3 text-base font-medium text-[#141311]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-5 grid gap-3 border-t border-[#141311]/12 pt-5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openModal({ type: "quiz" });
              }}
              className="w-full rounded-xl bg-[#B84426] px-5 py-3.5 text-xs font-semibold text-white"
            >
              Подобрать башню за 30 секунд
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openModal({ type: "info", tab: "showroom" });
              }}
              className="w-full rounded-xl border border-[#141311]/18 bg-white px-5 py-3 text-xs font-semibold text-[#141311]"
            >
              Шоурум на Хлебозаводе
            </button>
          </div>
        </div>
      ) : null}
    </header>
      {mobileOpen ? (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-x-0 bottom-0 top-16 z-30 bg-[#141311]/55 lg:hidden"
        />
      ) : null}
    </>
  );
}
