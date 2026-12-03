"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { Award, MoveHorizontal } from "lucide-react";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { cn } from "@/lib/cn";

const MACRO_HOTSPOTS = [
  {
    id: "plywood",
    num: "01",
    x: 22,
    y: 34,
    metric: "15 мм",
    title: "Гнутая берёзовая фанера сорта 1/1",
    summary:
      "ЧПУ-раскрой, ручная шлифовка кромок R4 до зерна P320 и покрытие детским маслом-воском EN 71-3 без запаха.",
  },
  {
    id: "hardware",
    num: "02",
    x: 33,
    y: 55,
    metric: "7 мин",
    title: "Скрытые стальные стяжки М6",
    summary:
      "Ни одного торчащего самореза или пластиковой заглушки. Собирается одним шестигранником из коробки и переживает переезды.",
  },
  {
    id: "sisal",
    num: "03",
    x: 43,
    y: 78,
    metric: "8 мм",
    title: "Плотный сизаль без клея",
    summary:
      "Станочная намотка с фиксацией в паз. Когти не вязнут в клее, а через полтора года колонна меняется на резьбе за 2 минуты.",
  },
  {
    id: "felt",
    num: "04",
    x: 74,
    y: 38,
    metric: "6 мм",
    title: "Мериносовый войлок на липучке",
    summary:
      "100% натуральная шерсть держит тепло, не бьётся током и снимается за 3 секунды для пылесоса или стирки.",
  },
] as const;

const JUMP_TESTS = [
  {
    id: "sphynx",
    label: "Сфинкс · 3,8 кг",
    impulse: 5.2,
    note: "Мягкий заход на полку. Башня даже не замечает присутствия жильца.",
  },
  {
    id: "british",
    label: "Британец · 6,4 кг",
    impulse: 8.9,
    note: "Уверенный прыжок со шкафа на консоль. Пробковые опоры держат паркет намертво.",
  },
  {
    id: "mainecoon",
    label: "Мейн-кун · 11,2 кг с разбега",
    impulse: 13.6,
    note: "Вечерний тыгыдык на высоту 154 см. Ноль шатания, стакан воды рядом не колышется.",
  },
] as const;

const THREE_DIFFERENCES = [
  {
    title: "Фанера 15 мм вместо картона",
    note: "Обычный столб на саморезе начинает крениться к 4-му месяцу. Стальные футорки М6 держат геометрию годами.",
  },
  {
    title: "Меринос 6 мм без статики",
    note: "Синтетический плюш бьёт током и собирает колтуны. Натуральный войлок снимается с липучки за 3 секунды.",
  },
  {
    title: "Заселение в первый вечер",
    note: "Никакого едкого контактного клея: водное масло-воск пахнет деревом, а сменные блоки продлевают жизнь от 5 лет.",
  },
];

export function CraftAndProofSection() {
  const [sliderPct, setSliderPct] = useState(50);
  const [activePinId, setActivePinId] = useState<(typeof MACRO_HOTSPOTS)[number]["id"]>("plywood");
  const [catTestId, setCatTestId] = useState<(typeof JUMP_TESTS)[number]["id"]>("mainecoon");

  const openModal = useKotostroyStore((s) => s.openModal);

  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const livePctRef = useRef(50);

  const setSliderVisual = useCallback((pct: number) => {
    const clamped = Math.max(4, Math.min(96, Math.round(pct)));
    livePctRef.current = clamped;
    if (trackRef.current) {
      trackRef.current.style.setProperty("--slider-pct", `${clamped}%`);
      trackRef.current.setAttribute("aria-valuenow", String(clamped));
    }
  }, []);

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const ratio = ((clientX - rect.left) / rect.width) * 100;
      setSliderVisual(ratio);
    },
    [setSliderVisual]
  );

  const applyPreset = (pct: number) => {
    setSliderVisual(pct);
    setSliderPct(pct);
  };

  const activePin = MACRO_HOTSPOTS.find((p) => p.id === activePinId) ?? MACRO_HOTSPOTS[0];
  const activeTest = JUMP_TESTS.find((t) => t.id === catTestId) ?? JUMP_TESTS[2];

  return (
    <section id="craft" className="scroll-mt-20 bg-[#181715] py-16 text-[#FAF8F4] md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Part 1: Before / After Room Comparison */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
              Инженерия и интерьер
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-extrabold leading-[1.06] tracking-[-0.03em]">
              Вы сделали красивый ремонт. Зачем кот живёт в хрущёвке?
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-white/70 sm:text-base">
              Одна и та же гостиная и тот же дневной свет. Потяните ползунок, чтобы сравнить
              плюшевый столб с башней из гнутой фанеры.
            </p>
          </div>

          <div
            role="group"
            aria-label="Переключение положения ползунка"
            className="inline-flex shrink-0 self-start rounded-full border border-white/15 bg-white/[0.05] p-1 md:self-auto"
          >
            {[
              { label: "Плюш", pct: 90 },
              { label: "50 / 50", pct: 50 },
              { label: "котострой.", pct: 10 },
            ].map((preset) => {
              const active = Math.abs(sliderPct - preset.pct) <= 4;
              return (
                <button
                  key={preset.label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => applyPreset(preset.pct)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150",
                    active ? "bg-[#FAF8F4] text-[#181715]" : "text-white/70 hover:text-white"
                  )}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 120fps CSS-Variable Driven Before / After Slider */}
        <div
          ref={trackRef}
          role="slider"
          tabIndex={0}
          aria-label="Сравнение гостиной до и после установки башни Котострой"
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={sliderPct}
          style={{ ["--slider-pct" as string]: `${sliderPct}%` }}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              applyPreset(Math.max(4, livePctRef.current - 5));
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              applyPreset(Math.min(96, livePctRef.current + 5));
            }
          }}
          onPointerDown={(e) => {
            draggingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (!draggingRef.current) return;
            updateFromClientX(e.clientX);
          }}
          onPointerUp={(e) => {
            draggingRef.current = false;
            setSliderPct(livePctRef.current);
            if (e.currentTarget.hasPointerCapture(e.pointerId)) {
              e.currentTarget.releasePointerCapture(e.pointerId);
            }
          }}
          onPointerCancel={() => {
            draggingRef.current = false;
            setSliderPct(livePctRef.current);
          }}
          onLostPointerCapture={() => {
            draggingRef.current = false;
          }}
          className="relative mt-8 aspect-[16/9] w-full cursor-ew-resize select-none overflow-hidden rounded-3xl border border-white/10 bg-[#242220] touch-pan-y focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84426]"
        >
          <Image
            src="/images/after-kotostroy.jpg"
            alt="После: светлая гостиная с башней Котострой и британским котом"
            fill
            sizes="(max-width: 1200px) 100vw, 1152px"
            className="pointer-events-none object-cover"
          />

          <div
            className="pointer-events-none absolute inset-0"
            style={{ clipPath: "inset(0 calc(100% - var(--slider-pct)) 0 0)" }}
          >
            <Image
              src="/images/before-plush.jpg"
              alt="До: та же гостиная со старым плюшевым столбом"
              fill
              sizes="(max-width: 1200px) 100vw, 1152px"
              className="object-cover"
            />
          </div>

          <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-[#FAF8F4]/92 px-3.5 py-1.5 text-xs font-semibold text-[#181715] backdrop-blur-xs">
            Плюш из зоомагазина · 8 900 ₽
          </span>
          <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-[#B84426] px-3.5 py-1.5 text-xs font-semibold text-white">
            котострой. · от 5 лет службы
          </span>

          <div
            className="pointer-events-none absolute inset-y-0 w-0.5 bg-white"
            style={{ left: "var(--slider-pct)" }}
          >
            <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#181715] shadow-lg">
              <MoveHorizontal className="h-4 w-4" />
            </div>
          </div>
        </div>

        {/* 3 Sharp Editorial Differences (No Bloated Comparison Table) */}
        <div className="mt-8 grid gap-6 border-b border-white/10 pb-14 md:grid-cols-3">
          {THREE_DIFFERENCES.map((item) => (
            <div key={item.title}>
              <h3 className="font-display text-base font-bold text-[#FAF8F4]">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/65">{item.note}</p>
            </div>
          ))}
        </div>

        {/* Part 2: Interactive 4-Pin Macro Material Explorer + Jump Impulse Test */}
        <div className="mt-14 grid items-start gap-8 lg:grid-cols-12">
          {/* Left: Real Spatial Hotspots on Macro Materials Photo */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#FAF8F4]">
                  Материалы крупным планом
                </h3>
                <p className="mt-1 text-sm text-white/65">
                  Нажмите на любую точку на фото, чтобы рассмотреть узел конструкции.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openModal({ type: "info", tab: "certificates" })}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-white/85 transition-colors hover:border-white/40 hover:text-white"
              >
                <Award className="h-3.5 w-3.5 text-[#B84426]" />
                Сертификаты E0.5 и EN 71-3
              </button>
            </div>

            <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#242220]">
              <Image
                src="/images/materials-macro.jpg"
                alt="Крупный план гнутой берёзовой фанеры 15 мм, шестигранника, сизаля 8 мм и мериносового войлока 6 мм"
                fill
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-cover"
              />

              {MACRO_HOTSPOTS.map((pin) => {
                const active = pin.id === activePinId;
                return (
                  <button
                    key={pin.id}
                    type="button"
                    aria-pressed={active}
                    aria-label={`${pin.title} (${pin.metric})`}
                    onClick={() => setActivePinId(pin.id)}
                    style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                    className={cn(
                      "absolute -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border text-xs font-bold transition-all duration-150",
                      active
                        ? "scale-110 border-[#B84426] bg-[#B84426] text-white shadow-lg"
                        : "border-white/70 bg-[#181715]/85 text-white backdrop-blur-xs hover:scale-105"
                    )}
                  >
                    {pin.num}
                  </button>
                );
              })}
            </div>

            {/* Active Pin Technical Readout */}
            <div className="mt-4 flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-[#242220] p-5 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-bold text-[#E07658]">{activePin.num}</span>
                  <h4 className="font-display text-base font-bold text-[#FAF8F4]">
                    {activePin.title}
                  </h4>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">{activePin.summary}</p>
              </div>
              <span className="shrink-0 font-display text-2xl font-extrabold text-[#FAF8F4]">
                {activePin.metric}
              </span>
            </div>
          </div>

          {/* Right: Compact Jump Stability Test Bench */}
          <div className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[#242220] p-6 sm:p-7 lg:col-span-5">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E07658]">
                Стендовый тест устойчивости
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold leading-snug text-[#FAF8F4]">
                Проверьте башню весом вашего кота
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                Выберите комплекцию питомца, чтобы оценить боковой импульс на скрытые стяжки М6 и
                двойное основание.
              </p>

              <div className="mt-5 flex flex-col gap-2">
                {JUMP_TESTS.map((item) => {
                  const active = item.id === catTestId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCatTestId(item.id)}
                      className={cn(
                        "flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors duration-150",
                        active
                          ? "border-[#B84426] bg-[#B84426] text-white"
                          : "border-white/10 bg-white/[0.04] text-white/80 hover:border-white/25 hover:text-white"
                      )}
                    >
                      <span>{item.label}</span>
                      <span className={cn("text-xs", active ? "text-white" : "text-white/75")}>
                        {active ? "Выбран" : "Тест"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 border-t border-white/10 pt-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs text-white/60">Импульс прыжка</span>
                  <NumberDisplay
                    value={activeTest.impulse}
                    kind="decimal"
                    digits={1}
                    suffix=" кг"
                    className="mt-1 block font-display text-3xl font-extrabold text-white"
                  />
                </div>
                <div>
                  <span className="block text-xs text-white/60">Люфт корпуса</span>
                  <span className="mt-1 block font-display text-3xl font-extrabold text-[#FAF8F4]">
                    0 мм
                  </span>
                </div>
              </div>

              {/* Pure GPU scaleX progress bar */}
              <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/12">
                <div
                  className="h-full w-full origin-left rounded-full bg-[#E07658] transition-transform duration-300 ease-out"
                  style={{ transform: `scaleX(${Math.min(1, activeTest.impulse / 16)})` }}
                />
              </div>

              <p className="mt-3.5 text-xs leading-relaxed text-white/75">{activeTest.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
