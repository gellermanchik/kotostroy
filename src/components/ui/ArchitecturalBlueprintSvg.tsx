"use client";

import type { FeltColorId, UnitId, WoodFinishId } from "@/data/catalog";
import { getFeltById, getUnitById, getWoodById } from "@/data/catalog";

interface ArchitecturalBlueprintSvgProps {
  unitId: UnitId;
  woodFinish: WoodFinishId;
  feltColor: FeltColorId;
}

export function ArchitecturalBlueprintSvg({
  unitId,
  woodFinish,
  feltColor,
}: ArchitecturalBlueprintSvgProps) {
  const unit = getUnitById(unitId);
  const wood = getWoodById(woodFinish);
  const felt = getFeltById(feltColor);

  const line = "#8CB8E8";
  const accent = "#F4C28C";
  const stamp = "#E67255";

  return (
    <div className="blueprint-grid relative flex h-full w-full flex-col justify-between p-5 text-[#DCEBFA] sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#8CB8E8]/25 pb-3 font-mono text-[11px] uppercase tracking-wider">
        <span>ЧЕРТЁЖ РАЗРЕЗА · {unit.code}</span>
        <span>М 1:10 · ФАНЕРА 15 ММ · СТЯЖКИ М6</span>
      </div>

      <div className="my-4 flex flex-1 items-center justify-center">
        <svg
          viewBox="0 0 520 380"
          className="h-auto max-h-[360px] w-full"
          role="img"
          aria-label={`Инженерный разрез корпуса ${unit.name}, высота ${unit.heightCm} см`}
        >
          {/* Baseline floor */}
          <line x1="55" y1="336" x2="455" y2="336" stroke={line} strokeWidth="1.5" />
          <text x="58" y="354" fill={line} fontSize="10" fontFamily="monospace">
            УР. Ч. ПОЛА ±0.000
          </text>

          {/* Height dimension ruler on right */}
          {unitId === "studio-m1" ? (
            <>
              <line x1="418" y1="176" x2="418" y2="336" stroke={accent} strokeWidth="1" strokeDasharray="3 3" />
              <line x1="408" y1="176" x2="428" y2="176" stroke={accent} strokeWidth="1.2" />
              <line x1="408" y1="336" x2="428" y2="336" stroke={accent} strokeWidth="1.2" />
              <text x="430" y="260" fill={accent} fontSize="11" fontFamily="monospace">
                680 мм
              </text>

              {/* Base plate */}
              <rect x="145" y="320" width="210" height="16" fill={wood.swatchHex} fillOpacity="0.28" stroke={line} strokeWidth="1.6" />
              {/* Curved spine */}
              <path
                d="M168 320 C168 250, 174 205, 198 188 L322 188"
                fill="none"
                stroke={wood.swatchHex}
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M168 320 C168 250, 174 205, 198 188 L322 188"
                fill="none"
                stroke={line}
                strokeWidth="1.4"
              />
              {/* Sisal column */}
              <rect x="234" y="194" width="38" height="126" fill="#D2B682" fillOpacity="0.24" stroke={line} strokeWidth="1.5" />
              {[208, 222, 236, 250, 264, 278, 292, 306].map((yPos) => (
                <line key={yPos} x1="234" y1={yPos} x2="272" y2={yPos + 6} stroke={line} strokeOpacity="0.5" strokeWidth="1" />
              ))}
              {/* Top cradle + felt */}
              <path d="M165 170 Q168 186 184 186 L326 186 Q342 186 345 170" fill="none" stroke={line} strokeWidth="2" />
              <rect x="180" y="177" width="150" height="7" fill={felt.swatchHex} stroke={line} strokeWidth="1" />

              {/* Callouts */}
              <line x1="272" y1="246" x2="365" y2="246" stroke={stamp} strokeWidth="1" />
              <text x="369" y="249" fill="#FFFFFF" fontSize="10" fontFamily="monospace">
                СИЗАЛЬ 8 ММ
              </text>
              <line x1="174" y1="180" x2="90" y2="152" stroke={stamp} strokeWidth="1" />
              <text x="58" y="144" fill="#FFFFFF" fontSize="10" fontFamily="monospace">
                ВОЙЛОК 6 ММ
              </text>
              <line x1="253" y1="328" x2="253" y2="360" stroke={stamp} strokeWidth="1" />
              <text x="260" y="362" fill="#FFFFFF" fontSize="10" fontFamily="monospace">
                СТЯЖКА М6 · ТЕСТ 14 КГ
              </text>
            </>
          ) : null}

          {unitId === "duplex-d2" ? (
            <>
              <line x1="426" y1="96" x2="426" y2="336" stroke={accent} strokeWidth="1" strokeDasharray="3 3" />
              <line x1="416" y1="96" x2="436" y2="96" stroke={accent} strokeWidth="1.2" />
              <line x1="416" y1="336" x2="436" y2="336" stroke={accent} strokeWidth="1.2" />
              <text x="438" y="218" fill={accent} fontSize="11" fontFamily="monospace">
                1120 мм
              </text>

              {/* Sculpted base + lower lounge */}
              <path
                d="M126 300 Q126 334 166 334 L344 334 Q360 334 360 318 L360 302 Q360 288 338 288 L260 288 Q230 288 208 312 L148 312"
                fill={wood.swatchHex}
                fillOpacity="0.25"
                stroke={line}
                strokeWidth="1.7"
              />
              {/* Lower felt pad */}
              <rect x="148" y="302" width="114" height="8" fill={felt.swatchHex} stroke={line} strokeWidth="1" />
              {/* Vertical sisal column */}
              <rect x="292" y="122" width="38" height="166" fill="#D2B682" fillOpacity="0.25" stroke={line} strokeWidth="1.5" />
              {[136, 152, 168, 184, 200, 216, 232, 248, 264, 278].map((yPos) => (
                <line key={yPos} x1="292" y1={yPos} x2="330" y2={yPos + 6} stroke={line} strokeOpacity="0.5" strokeWidth="1" />
              ))}
              {/* Cantilevered upper viewing deck */}
              <path
                d="M188 94 L188 112 Q188 124 204 124 L350 124 Q366 124 366 112 L366 94"
                fill={wood.swatchHex}
                fillOpacity="0.28"
                stroke={line}
                strokeWidth="1.8"
              />
              <rect x="198" y="113" width="158" height="8" fill={felt.swatchHex} stroke={line} strokeWidth="1" />

              {/* Callouts */}
              <line x1="196" y1="108" x2="96" y2="86" stroke={stamp} strokeWidth="1" />
              <text x="54" y="78" fill="#FFFFFF" fontSize="10" fontFamily="monospace">
                СМОТРОВАЯ КОНСОЛЬ +1.120
              </text>
              <line x1="292" y1="205" x2="146" y2="205" stroke={stamp} strokeWidth="1" />
              <text x="58" y="208" fill="#FFFFFF" fontSize="10" fontFamily="monospace">
                КОЛОННА СИЗАЛЯ
              </text>
              <line x1="202" y1="312" x2="202" y2="360" stroke={stamp} strokeWidth="1" />
              <text x="208" y="362" fill="#FFFFFF" fontSize="10" fontFamily="monospace">
                ДВОЙНАЯ ПЛИТА · 13,2 КГ
              </text>
            </>
          ) : null}

          {unitId === "penthouse-p3" ? (
            <>
              <line x1="428" y1="42" x2="428" y2="336" stroke={accent} strokeWidth="1" strokeDasharray="3 3" />
              <line x1="418" y1="42" x2="438" y2="42" stroke={accent} strokeWidth="1.2" />
              <line x1="418" y1="336" x2="438" y2="336" stroke={accent} strokeWidth="1.2" />
              <text x="440" y="192" fill={accent} fontSize="11" fontFamily="monospace">
                1540 мм
              </text>

              {/* Heavy circular base */}
              <rect x="148" y="318" width="212" height="18" fill={wood.swatchHex} fillOpacity="0.3" stroke={line} strokeWidth="1.7" />
              <rect x="158" y="312" width="192" height="6" fill={felt.swatchHex} stroke={line} strokeWidth="0.9" />

              {/* Spine arch */}
              <path
                d="M174 318 L174 74 Q174 58 192 58 L252 58"
                fill="none"
                stroke={wood.swatchHex}
                strokeWidth="12"
              />
              <path
                d="M174 318 L174 74 Q174 58 192 58 L252 58"
                fill="none"
                stroke={line}
                strokeWidth="1.4"
              />

              {/* Central sisal axis */}
              <rect x="236" y="64" width="36" height="250" fill="#D2B682" fillOpacity="0.22" stroke={line} strokeWidth="1.4" />

              {/* Lower intermediate shelf */}
              <rect x="174" y="252" width="144" height="10" fill={wood.swatchHex} fillOpacity="0.32" stroke={line} strokeWidth="1.4" />

              {/* Middle enclosed acoustic dome capsule */}
              <circle cx="254" cy="176" r="56" fill={wood.swatchHex} fillOpacity="0.28" stroke={line} strokeWidth="1.8" />
              <rect x="220" y="148" width="68" height="58" rx="18" fill="#1B2838" stroke={line} strokeWidth="1.4" />
              <rect x="224" y="198" width="60" height="7" fill={felt.swatchHex} stroke={line} strokeWidth="0.9" />

              {/* Top panoramic shelf */}
              <path
                d="M178 40 L178 56 Q178 66 192 66 L316 66 Q330 66 330 56 L330 40"
                fill={wood.swatchHex}
                fillOpacity="0.3"
                stroke={line}
                strokeWidth="1.8"
              />
              <rect x="188" y="56" width="132" height="7" fill={felt.swatchHex} stroke={line} strokeWidth="1" />

              {/* Callouts */}
              <line x1="184" y1="52" x2="94" y2="42" stroke={stamp} strokeWidth="1" />
              <text x="48" y="36" fill="#FFFFFF" fontSize="10" fontFamily="monospace">
                ПОЛКА +1.540
              </text>
              <line x1="198" y1="176" x2="112" y2="176" stroke={stamp} strokeWidth="1" />
              <text x="46" y="172" fill="#FFFFFF" fontSize="10" fontFamily="monospace">
                КУПОЛ-КАПСУЛА
              </text>
              <text x="46" y="186" fill={line} fontSize="9" fontFamily="monospace">
                (двор без пылесосов)
              </text>
              <line x1="254" y1="327" x2="254" y2="360" stroke={stamp} strokeWidth="1" />
              <text x="260" y="362" fill="#FFFFFF" fontSize="10" fontFamily="monospace">
                БАЗА 18,6 КГ · НАГРУЗКА 14 КГ
              </text>
            </>
          ) : null}
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-2 border-t border-[#8CB8E8]/25 pt-3 font-mono text-[10px] uppercase tracking-wider text-[#DCEBFA]">
        <div>
          <span className="block text-[#8CB8E8]/90">Габариты</span>
          <span>
            {unit.widthCm}×{unit.depthCm}×{unit.heightCm} см
          </span>
        </div>
        <div>
          <span className="block text-[#8CB8E8]/90">Шпон</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 border border-white/50" style={{ backgroundColor: wood.swatchHex }} />
            {wood.name}
          </span>
        </div>
        <div>
          <span className="block text-[#8CB8E8]/90">Войлок</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 border border-white/50" style={{ backgroundColor: felt.swatchHex }} />
            {felt.name}
          </span>
        </div>
      </div>
    </div>
  );
}
