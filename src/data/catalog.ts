export type UnitId = "studio-m1" | "duplex-d2" | "penthouse-p3";
export type WoodFinishId = "birch" | "walnut" | "oak";
export type FeltColorId = "oat" | "graphite" | "terracotta";
export type AddonId = "brass-plate" | "sisal-refill" | "apt-engraving";

export interface CatalogUnit {
  id: UnitId;
  code: string;
  name: string;
  badge?: string;
  price: number;
  floors: number;
  heightCm: number;
  widthCm: number;
  depthCm: number;
  footprintM2: string;
  weightKg: string;
  loadKg: number;
  deliveryMsk: string;
  tagline: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface WoodFinish {
  id: WoodFinishId;
  name: string;
  swatchHex: string;
  strokeHex: string;
  note: string;
}

export interface FeltColor {
  id: FeltColorId;
  name: string;
  swatchHex: string;
  note: string;
}

export interface CatalogAddon {
  id: AddonId;
  name: string;
  shortName: string;
  price: number;
  description: string;
}

export const BATCH_META = {
  batchNumber: "#04",
  totalLots: 48,
  availableLots: 11,
  reservedLots: 37,
  shipDay: "со вторника",
  nextBatchWeeks: 3,
} as const;

export const CATALOG_UNITS: CatalogUnit[] = [
  {
    id: "studio-m1",
    code: "ЛОТ М-1",
    name: "Студия М-1",
    price: 11900,
    floors: 1,
    heightCm: 68,
    widthCm: 50,
    depthCm: 48,
    footprintM2: "0,24 м²",
    weightKg: "8,4 кг",
    loadKg: 14,
    deliveryMsk: "590 ₽ по Москве или самовывоз",
    tagline: "Для начинающих интровертов и компактных однушек.",
    description:
      "Монолитная база, вертикальная колонна из сизаля 8 мм и верхняя обзорная плита в мериносовом войлоке. Встаёт в угол рядом с рабочим столом, чтобы жилец молча оценивал ваши созвоны с высоты 68 см.",
    highlights: [
      "1 уровень + колонна сизаля 8 мм",
      "Высота 68 см, вес 8,4 кг",
      "Сменная панель войлока 6 мм на липучке",
    ],
    image: "/images/unit-m1.jpg",
    imageAlt: "Компактная архитектурная башня для кота Студия М-1 из гнутой берёзовой фанеры рядом со столом",
  },
  {
    id: "duplex-d2",
    code: "ЛОТ Д-2",
    name: "Дуплекс Д-2",
    badge: "Хит заселения",
    price: 16900,
    floors: 2,
    heightCm: 112,
    widthCm: 56,
    depthCm: 54,
    footprintM2: "0,30 м²",
    weightKg: "13,2 кг",
    loadKg: 14,
    deliveryMsk: "Бесплатно курьером по Москве",
    tagline: "Вид на подоконник, 4 секунды пешком до миски.",
    description:
      "Двухуровневая планировка с выносной смотровой консолью для контроля улицы и нижним приватным ярусом. Утяжелённое основание из двойной фанеры спокойно принимает посадку после вечернего тыгыдыка.",
    highlights: [
      "2 уровня + выносная смотровая консоль",
      "Высота 112 см, вес 13,2 кг",
      "Двойная плита базы с пробковыми опорами",
    ],
    image: "/images/unit-d2.jpg",
    imageAlt: "Двухуровневая кошачья башня Дуплекс Д-2 из дымчатого ореха со смотровой консолью у окна",
  },
  {
    id: "penthouse-p3",
    code: "ЛОТ П-3",
    name: "Пентхаус П-3",
    badge: "Флагманская башня",
    price: 23900,
    floors: 3,
    heightCm: 154,
    widthCm: 62,
    depthCm: 58,
    footprintM2: "0,36 м²",
    weightKg: "18,6 кг",
    loadKg: 14,
    deliveryMsk: "Бесплатно курьером по Москве",
    tagline: "Двор без пылесосов, личный лобби-сизаль.",
    description:
      "Флагманская башня с акустическим куполом из гнутого шпона на случай визита гостей или робота-пылесоса. На верхнем этаже панорамная полка 154 см, откуда квартира и люди выглядят ровно так, как положено: маленькими.",
    highlights: [
      "3 уровня + закрытая капсула-купол + полка 154 см",
      "Высота 154 см, вес 18,6 кг",
      "Рассчитан на 1 крупного мейн-куна или 2 котов",
    ],
    image: "/images/unit-p3.jpg",
    imageAlt: "Флагманская трёхуровневая башня для кота Пентхаус П-3 с круглым куполом из гнутой фанеры",
  },
];

export const WOOD_FINISHES: WoodFinish[] = [
  {
    id: "birch",
    name: "Натуральная берёза",
    swatchHex: "#DFC59F",
    strokeHex: "#9F8055",
    note: "Светлый тёплый шпон, матовое масло-воск без запаха",
  },
  {
    id: "walnut",
    name: "Дымчатый орех",
    swatchHex: "#6B4A35",
    strokeHex: "#3E281B",
    note: "Глубокий графитово-коричневый тон под спокойные интерьеры",
  },
  {
    id: "oak",
    name: "Белёный дуб",
    swatchHex: "#E4DAC8",
    strokeHex: "#ADA089",
    note: "Выбеленная фактура под светлые стены и микроцемент",
  },
];

export const FELT_COLORS: FeltColor[] = [
  {
    id: "oat",
    name: "Овсяный войлок",
    swatchHex: "#E7DEC8",
    note: "Тёплый молочно-песочный, маскирует светлый подшёрсток",
  },
  {
    id: "graphite",
    name: "Графит",
    swatchHex: "#3A3D42",
    note: "Плотный антрацит 6 мм, не боится следов лап",
  },
  {
    id: "terracotta",
    name: "Терракота",
    swatchHex: "#B9583B",
    note: "Приглушённый кирпичный акцент под лофт и дерево",
  },
];

export const CATALOG_ADDONS: CatalogAddon[] = [
  {
    id: "brass-plate",
    name: "Именная латунная табличка с кличкой кота",
    shortName: "Латунная табличка",
    price: 1200,
    description: "Шлифованная латунь 1,5 мм на фасад корпуса. Например: «Кв. 1 · Барсик Олегович».",
  },
  {
    id: "sisal-refill",
    name: "Запасной блок сизаля 8 мм",
    shortName: "Запасной сизаль",
    price: 1400,
    description: "Сменная колонна на резьбовом соединении. Пригодится через полтора года активного маникюра.",
  },
  {
    id: "apt-engraving",
    name: "Персональная гравировка номера квартиры",
    shortName: "Гравировка номера кв.",
    price: 900,
    description: "Лазерная гравировка номера и этажа на боковой кромке фанеры по ГОСТу вашего дома.",
  },
];

export function getUnitById(id: UnitId): CatalogUnit {
  return CATALOG_UNITS.find((u) => u.id === id) ?? CATALOG_UNITS[1];
}

export function getWoodById(id: WoodFinishId): WoodFinish {
  return WOOD_FINISHES.find((w) => w.id === id) ?? WOOD_FINISHES[0];
}

export function getFeltById(id: FeltColorId): FeltColor {
  return FELT_COLORS.find((f) => f.id === id) ?? FELT_COLORS[0];
}

export function getAddonById(id: AddonId): CatalogAddon | undefined {
  return CATALOG_ADDONS.find((a) => a.id === id);
}

export function computeConfigPrice(unitId: UnitId, addons: AddonId[]): number {
  const unit = getUnitById(unitId);
  const uniqueAddons = Array.from(new Set(addons));
  const addonsSum = uniqueAddons.reduce((sum, id) => {
    const addon = getAddonById(id);
    return sum + (addon ? addon.price : 0);
  }, 0);
  return unit.price + addonsSum;
}
