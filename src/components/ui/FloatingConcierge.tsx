"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Calendar, Compass, MessageCircle, Send, X } from "lucide-react";
import { useKotostroyStore } from "@/store/useKotostroyStore";

export function FloatingConcierge() {
  const [open, setOpen] = useState(false);
  const openModal = useKotostroyStore((s) => s.openModal);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="fixed bottom-5 right-5 z-30 flex flex-col items-end">
      <AnimatePresence>
        {open ? (
          <motion.div
            id="concierge-panel"
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="mb-3 w-72 rounded-[26px] border border-black/[0.08] bg-[#FFFDF9] p-4 shadow-2xl shadow-black/15"
          >
            <div className="flex items-center justify-between gap-2 pb-3">
              <div>
                <p className="font-display text-sm font-bold text-[#19231B]">
                  Помощник Котостроя
                </p>
                <p className="text-[11px] text-[#566258]">Отвечаем в среднем за 10 минут</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Свернуть помощник"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F6F2EA] text-[#19231B]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="space-y-2 border-t border-black/[0.06] pt-3">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  openModal({ type: "quiz" });
                }}
                className="flex w-full items-center gap-3 rounded-2xl bg-[#ECF1E6] px-3.5 py-2.5 text-left text-xs font-semibold text-[#19261C] transition-colors hover:bg-[#DFE8D6]"
              >
                <Compass className="h-4 w-4 shrink-0 text-[#C6411E]" />
                <span>Подобрать дом по тесту за 30 сек</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  openModal({ type: "showroom", initialMode: "showroom" });
                }}
                className="flex w-full items-center gap-3 rounded-2xl bg-[#F6F2EA] px-3.5 py-2.5 text-left text-xs font-semibold text-[#19231B] transition-colors hover:bg-[#EAE3D5]"
              >
                <Calendar className="h-4 w-4 shrink-0 text-[#19261C]" />
                <span>Шоурум или обратный звонок</span>
              </button>

              <a
                href="https://t.me/kotostroy_dom"
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center gap-3 rounded-2xl bg-[#19261C] px-3.5 py-2.5 text-left text-xs font-semibold text-white transition-colors hover:bg-[#243628]"
              >
                <Send className="h-4 w-4 shrink-0 text-[#F2B749]" />
                <span>Написать в Telegram @kotostroy_dom</span>
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        type="button"
        aria-expanded={open}
        aria-controls="concierge-panel"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2.5 rounded-full bg-[#19261C] px-4 py-3 text-xs font-semibold text-white shadow-xl shadow-black/20 transition-transform hover:scale-[1.03]"
      >
        <span className="h-2 w-2 rounded-full bg-[#F2B749]" aria-hidden="true" />
        <MessageCircle className="h-4 w-4" />
        <span>Есть вопрос?</span>
      </button>
    </div>
  );
}
