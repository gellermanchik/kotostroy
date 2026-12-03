"use client";

import { useSyncExternalStore } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Mail, MapPin, Send, Shield, Eye } from "lucide-react";
import { useKotostroyStore } from "@/store/useKotostroyStore";
import { XRaySection } from "@/components/ui/XRaySection";
import { SectionHeader } from "@/components/ui/SectionHeader";

const noopSubscribe = () => () => undefined;

function useSiteQrUrl(): string {
  return useSyncExternalStore(
    noopSubscribe,
    () => `${window.location.origin}/?utm_source=qr_class&utm_medium=offline&utm_campaign=defense`,
    () => "https://kotostroy.ru/?utm_source=qr_class&utm_medium=offline&utm_campaign=defense"
  );
}

export function FooterContacts() {
  const openDefense = useKotostroyStore((s) => s.openDefense);
  const xrayEnabled = useKotostroyStore((s) => s.xrayEnabled);
  const toggleXray = useKotostroyStore((s) => s.toggleXray);
  const siteUrl = useSiteQrUrl();

  return (
    <XRaySection id="contacts" xrayKey="contacts">
      <footer className="bg-[var(--color-ink)] text-[var(--color-plaster-elevated)]">
        <div className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
          <SectionHeader
            sheetCode="ЛИСТ А-08 · ОФИС ПРОДАЖ И КОНТАКТЫ"
            axisMark="ХЛЕБОЗАВОД · ПАВИЛЬОН 4"
            title="Потрогать фанеру и проверить устойчивость лично."
            lead="Приходите в шоурум без записи. Кота брать можно, если он готов проинспектировать образец лично."
            className="border-white/15 [&_h2]:text-white [&_p]:text-white/70 [&_span]:text-white/60"
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Showroom details */}
            <div className="space-y-6 lg:col-span-5">
              <div className="space-y-4 border border-white/15 p-6">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-stamp)]" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                      Шоурум и столярный цех
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">
                      Москва, ул. Новодмитровская, 1с23
                    </p>
                    <p className="mt-0.5 text-xs text-white/65">
                      Дизайн-квартал Хлебозавод, павильон 4 (вход со стороны двора без собак).
                      Ежедневно с 11:00 до 20:00.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-white/10 pt-4">
                  <Send className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-stamp)]" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                      Telegram и отдел заселения
                    </p>
                    <a
                      href="https://t.me/kotostroy_dom"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 block font-mono text-sm text-white underline underline-offset-4 hover:text-[var(--color-birch)]"
                    >
                      @kotostroy_dom
                    </a>
                    <p className="mt-0.5 text-xs text-white/60">
                      Отвечаем за 10 минут, присылаем живые видео шпона при дневном свете.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-white/10 pt-4">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-stamp)]" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                      Электронная почта и дилеры
                    </p>
                    <a
                      href="mailto:sales@kotostroy.ru"
                      className="mt-1 block font-mono text-sm text-white underline underline-offset-4 hover:text-[var(--color-birch)]"
                    >
                      sales@kotostroy.ru
                    </a>
                  </div>
                </div>
              </div>

              {/* Social channels (2026 RF compliant) */}
              <div className="flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-wider">
                <a
                  href="https://t.me/kotostroy_dom"
                  target="_blank"
                  rel="noreferrer"
                  className="border border-white/25 px-3.5 py-2 text-white/85 transition-colors hover:border-white hover:text-white"
                >
                  Telegram-канал
                </a>
                <a
                  href="https://vk.com"
                  target="_blank"
                  rel="noreferrer"
                  className="border border-white/25 px-3.5 py-2 text-white/85 transition-colors hover:border-white hover:text-white"
                >
                  VK Клипы
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="border border-white/25 px-3.5 py-2 text-white/85 transition-colors hover:border-white hover:text-white"
                >
                  YouTube Shorts
                </a>
              </div>
            </div>

            {/* Architectural schematic map of Khlebozavod */}
            <div className="border border-white/15 bg-[#1E2024] p-5 lg:col-span-4">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
                <span>СХЕМА ПРОЕЗДА · М. ДМИТРОВСКАЯ</span>
                <span>55.8065° N, 37.5844° E</span>
              </div>
              <svg
                viewBox="0 0 360 220"
                className="mt-3 h-auto w-full"
                role="img"
                aria-label="Схема проезда к шоуруму КОТОСТРОЙ на Хлебозаводе, метро Дмитровская"
              >
                <rect x="0" y="0" width="360" height="220" fill="#17191D" />
                {/* Grid */}
                {[40, 80, 120, 160, 200, 240, 280, 320].map((x) => (
                  <line key={x} x1={x} y1="0" x2={x} y2="220" stroke="#262A31" strokeWidth="1" />
                ))}
                {[40, 80, 120, 160, 200].map((y) => (
                  <line key={y} x1="0" y1={y} x2="360" y2={y} stroke="#262A31" strokeWidth="1" />
                ))}
                {/* Streets */}
                <path d="M0 175 L360 155" stroke="#454B56" strokeWidth="10" />
                <path d="M125 0 L145 220" stroke="#454B56" strokeWidth="8" />
                <text x="16" y="168" fill="#8C93A0" fontSize="9" fontFamily="monospace">
                  УЛ. НОВОДМИТРОВСКАЯ
                </text>
                {/* Buildings */}
                <rect x="175" y="48" width="110" height="72" fill="#252930" stroke="#5B6270" strokeWidth="1.2" />
                <rect x="52" y="54" width="52" height="82" fill="#202329" stroke="#3E434E" strokeWidth="1" />
                {/* Metro pin */}
                <circle cx="90" cy="171" r="8" fill="#8CB8E8" />
                <text x="87" y="174" fill="#17181A" fontSize="9" fontWeight="bold" fontFamily="monospace">
                  М
                </text>
                <text x="58" y="195" fill="#8CB8E8" fontSize="9" fontFamily="monospace">
                  ДМИТРОВСКАЯ (5 МИН)
                </text>
                {/* Showroom pin */}
                <circle cx="230" cy="84" r="16" fill="#C84628" fillOpacity="0.22" />
                <circle cx="230" cy="84" r="6" fill="#C84628" stroke="#FFFFFF" strokeWidth="1.5" />
                <text x="184" y="38" fill="#FFFFFF" fontSize="10" fontWeight="bold" fontFamily="monospace">
                  КОТОСТРОЙ · ПАВИЛЬОН 4
                </text>
              </svg>
              <p className="mt-3 text-xs text-white/60">
                5 минут пешком от метро Дмитровская (выход 2). Бесплатная парковка для самовывоза
                у ворот цеха.
              </p>
            </div>

            {/* Classroom / Mobile QR card */}
            <div className="flex flex-col justify-between border border-white/15 bg-[#1E2024] p-5 lg:col-span-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-birch)]">
                  ОТКРЫТЬ НА ТЕЛЕФОНЕ
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                  Отсканируйте QR-код, соберите башню для своего кота и отправьте ДДУ прямо с
                  телефона.
                </p>
              </div>
              <div className="my-4 inline-flex self-start bg-white p-2.5">
                <QRCodeSVG value={siteUrl} size={112} bgColor="#FFFFFF" fgColor="#17181A" level="M" />
              </div>
              <span className="font-mono text-[10px] text-white/50">
                UTM: qr_class · live CRM sync
              </span>
            </div>
          </div>

          {/* Legal footer + subtle Defense Mode trigger */}
          <div className="mt-12 flex flex-col justify-between gap-6 border-t border-white/15 pt-8 lg:flex-row lg:items-end">
            <p className="max-w-[78ch] text-xs leading-[1.65] text-white/50">
              ООО «КОТОСТРОЙ ДЕВЕЛОПМЕНТ». Москва, ул. Новодмитровская, 1с23 (Хлебозавод).
              Проектная декларация на три этажа берёзовой фанеры высылается по запросу в
              @kotostroy_dom. Разрешение на ввод объекта в эксплуатацию выдаёт главный жилец путём
              обнюхивания коробки. Не является объектом долевого строительства по 214-ФЗ, но сдан
              без задержек и выглядит солиднее половины новостроек ЦАО.
            </p>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={toggleXray}
                className="inline-flex items-center gap-1.5 border border-white/20 px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-white/70 transition-colors hover:border-white hover:text-white"
              >
                <Eye className="h-3.5 w-3.5" />
                {xrayEnabled ? "Скрыть AIDA X-Ray" : "AIDA X-Ray"}
              </button>
              <button
                type="button"
                onClick={() => openDefense("xray")}
                className="inline-flex items-center gap-1.5 border border-[var(--color-stamp)]/70 bg-[var(--color-stamp)]/15 px-3.5 py-2 font-mono text-[10px] uppercase tracking-wider text-[var(--color-birch)] transition-colors hover:bg-[var(--color-stamp)] hover:text-white"
              >
                <Shield className="h-3.5 w-3.5" />
                Режим защиты (Shift+D)
              </button>
            </div>
          </div>
        </div>
      </footer>
    </XRaySection>
  );
}
