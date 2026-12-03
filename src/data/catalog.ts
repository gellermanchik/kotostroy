export type UnitId = "studio-m1" | "duplex-d2" | "penthouse-p3";
export type ProductCategoryId = "towers" | "spaces" | "care";
export type ProductId =
  | UnitId
  | "wall-viaduct"
  | "wall-loggia"
  | "floor-nisha"
  | "window-lounger"
  | "care-sisal"
  | "care-subscription";

export type WoodFinishId = "birch" | "walnut" | "oak";
export type FeltColorId = "oat" | "graphite" | "terracotta";
export type AddonId = "brass-plate" | "sisal-refill";

export interface ProductSpecRow {
  label: string;
  value: string;
}

export type FinishMode = "both" | "none";
export type DeliveryMode = "moscow" | "sdek" | "showroom";

export interface CatalogProduct {
  id: ProductId;
  category: ProductCategoryId;
  categoryLabel: string;
  name: string;
  badge?: string;
  price: number;
  oldPrice?: number;
  unitSuffix?: string;
  sizeSummary: string;
  loadSummary: string;
  deliverySummary: string;
  shortNote: string;
  longDescription: string;
  forWhom: string[];
  whatsInBox: string[];
  specs: ProductSpecRow[];
  finishMode: FinishMode;
  image: string;
  imageAlt: string;
  finishImages?: Record<WoodFinishId, string>;
}

export interface CatalogUnit {
  id: UnitId;
  code: string;
  name: string;
  badge?: string;
  price: number;
  heightCm: number;
  footprintM2: string;
  weightKg: string;
  loadKg: number;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  finishImages: Record<WoodFinishId, string>;
}

export interface WoodFinish {
  id: WoodFinishId;
  name: string;
  swatchHex: string;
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

export interface StudioFinishPreset {
  id: "birch-oat" | "walnut-graphite" | "oak-terracotta";
  label: string;
  shortLabel: string;
  note: string;
  woodFinish: WoodFinishId;
  feltColor: FeltColorId;
  woodHex: string;
  feltHex: string;
}

export const BATCH_META = {
  batchNumber: "#04",
  totalLots: 48,
  availableLots: 11,
  shipDay: "со вторника",
  bundleDiscountPct: 7,
} as const;

export const STUDIO_FINISH_PRESETS: StudioFinishPreset[] = [
  {
    id: "birch-oat",
    label: "Натуральная берёза · Овсяный войлок",
    shortLabel: "Берёза · Овсяный",
    note: "Тёплый светлый шпон и молочный меринос под светлый паркет",
    woodFinish: "birch",
    feltColor: "oat",
    woodHex: "#DFC59F",
    feltHex: "#E7DEC8",
  },
  {
    id: "walnut-graphite",
    label: "Дымчатый орех · Графит",
    shortLabel: "Орех · Графит",
    note: "Глубокий тёмный орех и антрацит, не видны следы лап",
    woodFinish: "walnut",
    feltColor: "graphite",
    woodHex: "#5C402D",
    feltHex: "#3A3D42",
  },
  {
    id: "oak-terracotta",
    label: "Белёный дуб · Терракота",
    shortLabel: "Дуб · Терракота",
    note: "Выбеленный дуб и приглушённый кирпичный акцент",
    woodFinish: "oak",
    feltColor: "terracotta",
    woodHex: "#E4DAC8",
    feltHex: "#B84426",
  },
];

export const TOWER_FINISH_IMAGES: Record<UnitId, Record<WoodFinishId, string>> = {
  "studio-m1": {
    birch: "/images/unit-m1.jpg",
    walnut: "/images/unit-m1-walnut.jpg",
    oak: "/images/unit-m1-oak.jpg",
  },
  "duplex-d2": {
    birch: "/images/unit-d2-birch.jpg",
    walnut: "/images/unit-d2.jpg",
    oak: "/images/unit-d2-oak.jpg",
  },
  "penthouse-p3": {
    birch: "/images/unit-p3-birch.jpg",
    walnut: "/images/unit-p3-walnut.jpg",
    oak: "/images/unit-p3.jpg",
  },
};

export const CATALOG_UNITS: CatalogUnit[] = [
  {
    id: "studio-m1",
    code: "М-1",
    name: "Студия М-1",
    price: 14900,
    heightCm: 68,
    footprintM2: "0,24 м²",
    weightKg: "8,4 кг",
    loadKg: 10,
    tagline: "Для компактных квартир и наблюдателей за рабочим столом.",
    description:
      "Монолитная база, вертикальная колонна из сизаля 8 мм и верхняя обзорная полка в мериносовом войлоке. Встаёт в угол рядом со столом, чтобы кот молча оценивал ваши созвоны с высоты 68 см.",
    image: "/images/unit-m1.jpg",
    imageAlt: "Компактная башня Котострой Студия М-1 из гнутой фанеры рядом с рабочим столом",
    finishImages: TOWER_FINISH_IMAGES["studio-m1"],
  },
  {
    id: "duplex-d2",
    code: "Д-2",
    name: "Дуплекс Д-2",
    badge: "Хит продаж",
    price: 21900,
    heightCm: 112,
    footprintM2: "0,30 м²",
    weightKg: "13,2 кг",
    loadKg: 14,
    tagline: "Вид на подоконник, 4 секунды пешком до миски.",
    description:
      "Двухуровневая башня с выносной смотровой консолью для контроля улицы и нижним уютным ярусом. Утяжелённое основание из двойной фанеры спокойно принимает посадку после вечернего тыгыдыка.",
    image: "/images/unit-d2.jpg",
    imageAlt: "Двухуровневая башня Котострой Дуплекс Д-2 у панорамного окна",
    finishImages: TOWER_FINISH_IMAGES["duplex-d2"],
  },
  {
    id: "penthouse-p3",
    code: "П-3",
    name: "Пентхаус П-3",
    badge: "Флагман",
    price: 31900,
    heightCm: 154,
    footprintM2: "0,36 м²",
    weightKg: "18,6 кг",
    loadKg: 16,
    tagline: "Двор без пылесосов, купол тишины и обзор 154 см.",
    description:
      "Флагманская башня с акустическим куполом из гнутого шпона на случай визита гостей или робота-пылесоса. На верхнем этаже панорамная полка 154 см, откуда квартира и люди выглядят ровно так, как положено: маленькими.",
    image: "/images/unit-p3.jpg",
    imageAlt: "Трёхуровневая башня Котострой Пентхаус П-3 с круглым куполом у окна",
    finishImages: TOWER_FINISH_IMAGES["penthouse-p3"],
  },
];

export const ALL_PRODUCTS: CatalogProduct[] = [
  {
    id: "studio-m1",
    category: "towers",
    categoryLabel: "Башня · 1 уровень",
    name: "Студия М-1",
    price: 14900,
    sizeSummary: "68 × 50 × 48 см",
    loadSummary: "до 10 кг",
    deliverySummary: "Курьер Москва 590 ₽ · СДЭК 900 ₽",
    shortNote: "Компактная башня к рабочему столу или окну. Занимает 0,24 м² на полу.",
    longDescription:
      "Создана для небольших квартир и домашних кабинетов. Одна гнутая дуга из 15-миллиметровой берёзы работает как силовая опора, а высокая колонна сизаля 8 мм позволяет коту потягиваться в полный рост, забыв про угол дивана.",
    forWhom: [
      "Студий и спален, где важен каждый квадратный метр пола",
      "Сфинксов, абиссинцев, котят и взрослых котов до 7 кг",
    ],
    whatsInBox: [
      "Гнутый фанерный корпус из берёзы 15 мм с пробковыми опорами",
      "Колонна сизаля 8 мм на стальной шпильке М10",
      "Съёмная панель мериносового войлока 6 мм на липучке 3M",
      "Шестигранник, запасной винт М6 и паспорт жильца",
    ],
    specs: [
      { label: "Габариты (В×Ш×Г)", value: "68 × 50 × 48 см" },
      { label: "Площадь на полу", value: "0,24 м²" },
      { label: "Вес конструкции", value: "8,4 кг" },
      { label: "Стендовый тест", value: "10 кг бокового импульса" },
      { label: "Сборка", value: "5 минут, ключ в коробке" },
    ],
    finishMode: "both",
    image: "/images/unit-m1.jpg",
    imageAlt: "Компактная башня Котострой Студия М-1 рядом с рабочим столом",
    finishImages: TOWER_FINISH_IMAGES["studio-m1"],
  },
  {
    id: "duplex-d2",
    category: "towers",
    categoryLabel: "Башня · 2 уровня",
    name: "Дуплекс Д-2",
    badge: "Хит продаж",
    price: 21900,
    sizeSummary: "112 × 58 × 52 см",
    loadSummary: "до 14 кг",
    deliverySummary: "Бесплатно по Москве · СДЭК 900 ₽",
    shortNote: "Смотровая консоль на уровне подоконника и утяжелённая база 13,2 кг.",
    longDescription:
      "Наша самая популярная модель: попадает в высоту стандартного подоконника, даёт коту обзор улицы и нижний лежак для дневного сна. Двойное основание с противоскользящей пробкой гасит прыжок взрослого британца или бенгала без малейшего сдвига.",
    forWhom: [
      "Гостиных в современном, сканди или минималистичном ремонте",
      "Британцев, шотландцев, бенгалов и крупных котов до 10 кг",
    ],
    whatsInBox: [
      "Двухуровневый корпус из гнутой берёзы 15 мм на стяжках М6",
      "Колонна сизаля 8 мм (сменная на резьбе)",
      "2 съёмные войлочные панели из 100% мериноса 6 мм",
      "Шестигранник, памятка новосёла и сертификат гарантии 24 мес.",
    ],
    specs: [
      { label: "Габариты (В×Ш×Г)", value: "112 × 58 × 52 см" },
      { label: "Площадь на полу", value: "0,30 м²" },
      { label: "Вес конструкции", value: "13,2 кг" },
      { label: "Стендовый тест", value: "14 кг бокового импульса" },
      { label: "Сборка", value: "7 минут, ключ в коробке" },
    ],
    finishMode: "both",
    image: "/images/unit-d2.jpg",
    imageAlt: "Двухуровневая башня Котострой Дуплекс Д-2 у панорамного окна",
    finishImages: TOWER_FINISH_IMAGES["duplex-d2"],
  },
  {
    id: "penthouse-p3",
    category: "towers",
    categoryLabel: "Башня · 3 уровня",
    name: "Пентхаус П-3",
    badge: "Флагман",
    price: 31900,
    sizeSummary: "154 × 62 × 58 см",
    loadSummary: "до 16 кг",
    deliverySummary: "Бесплатно по Москве · СДЭК 900 ₽",
    shortNote: "Три яруса, закрытый акустический купол тишины и панорамная вершина 154 см.",
    longDescription:
      "Флагман для крупных пород и семей с двумя котами. Гнутый шпоновый купол работает как тихая норка во время уборки или гостей, а три разных уровня позволяют двум питомцам не делить один подоконник. Вес 18,6 кг даёт ощущение монолитной мебели.",
    forWhom: [
      "Мейн-кунов, сибиряков, рэгдоллов и тяжёлых котов до 14 кг",
      "Квартир, где живут два кота и важно мирно развести этажи",
    ],
    whatsInBox: [
      "Трёхуровневый корпус 154 см с гнутым куполом тишины",
      "3 секции сменного сизаля 8 мм на стальной оси М10",
      "3 мериносовые подушки 6 мм на скрытой липучке 3M",
      "Шестигранник, пробковые опоры и гарантия 24 месяца",
    ],
    specs: [
      { label: "Габариты (В×Ш×Г)", value: "154 × 62 × 58 см" },
      { label: "Площадь на полу", value: "0,36 м²" },
      { label: "Вес конструкции", value: "18,6 кг" },
      { label: "Стендовый тест", value: "16 кг бокового импульса" },
      { label: "Сборка", value: "10 минут, ключ в коробке" },
    ],
    finishMode: "both",
    image: "/images/unit-p3.jpg",
    imageAlt: "Трёхуровневая башня Котострой Пентхаус П-3 с круглым куполом у окна",
    finishImages: TOWER_FINISH_IMAGES["penthouse-p3"],
  },
  {
    id: "wall-viaduct",
    category: "spaces",
    categoryLabel: "Настенный модуль",
    name: "Полка-мост «Виадук»",
    badge: "0 м² на полу",
    price: 7900,
    sizeSummary: "84 × 28 × 18 см",
    loadSummary: "до 18 кг на бетоне",
    deliverySummary: "Курьер Москва 590 ₽ · СДЭК 900 ₽",
    shortNote: "Изогнутая настенная полка-мост на скрытых штырях. Пол остаётся свободным.",
    longDescription:
      "Освобождает пол для робота-пылесоса и даёт коту безопасный верхний маршрут над диваном или рабочим столом. Скрытые стальные штыри полностью прячутся внутри 15-миллиметровой фанеры: со стороны кажется, что дуга парит у стены.",
    forWhom: [
      "Квартир-студий, где на полу нет места для напольной стойки",
      "Активных котов, которые любят забираться повыше и наблюдать сверху",
    ],
    whatsInBox: [
      "Гнутая настенная полка «Виадук» длиной 84 см",
      "Съёмная противоскользящая вставка из мериноса 6 мм",
      "Скрытые стальные кронштейны, дюбели Fischer и шаблон 1:1",
    ],
    specs: [
      { label: "Габариты (Д×Г×В)", value: "84 × 28 × 18 см" },
      { label: "Нагрузка", value: "до 18 кг (бетон/кирпич), до 12 кг (ГКЛ)" },
      { label: "Крепёж", value: "Скрытый Fischer + анкеры Молли по запросу" },
      { label: "Монтаж", value: "15 минут по бумажному шаблону 1:1" },
    ],
    finishMode: "none",
    image: "/images/wall-viaduct.jpg",
    imageAlt: "Настенная полка-мост Виадук из гнутой берёзы с котом на стене гостиной",
  },
  {
    id: "wall-loggia",
    category: "spaces",
    categoryLabel: "Настенный гамак",
    name: "Настенный гамак «Лоджия»",
    price: 6400,
    sizeSummary: "56 × 34 × 22 см",
    loadSummary: "до 15 кг",
    deliverySummary: "Курьер Москва 590 ₽ · СДЭК 900 ₽",
    shortNote: "Изогнутая дуга на стену с глубоким гамаком из плотного войлока для дневного сна.",
    longDescription:
      "Самостоятельное уютное гнездо на уровне взгляда или финальная точка настенной трассы. Тёплая мериносовая люлька мягко прогибается под формой тела кота и легко снимается с деревянных направляющих для стирки.",
    forWhom: [
      "Котов, которые обожают спать на высоте вдали от сквозняков",
      "Дополнения к полке «Виадук» (вместе срабатывает скидка 7%)",
    ],
    whatsInBox: [
      "Силовая скоба из гнутой берёзы 15 мм",
      "Съёмный гамак из двойного мериносового войлока",
      "Скрытые крепления Fischer и трафарет разметки",
    ],
    specs: [
      { label: "Габариты (Ш×Г×В)", value: "56 × 34 × 22 см" },
      { label: "Нагрузка", value: "до 15 кг" },
      { label: "Уход", value: "Снятие гамака за 10 секунд, ручная стирка" },
    ],
    finishMode: "none",
    image: "/images/wall-loggia.jpg",
    imageAlt: "Настенный гамак Лоджия из гнутой берёзы со спящим рыжим котом",
  },
  {
    id: "window-lounger",
    category: "spaces",
    categoryLabel: "Лежанка на окно",
    name: "Шезлонг «Подоконник»",
    badge: "Любимец котов",
    price: 5900,
    sizeSummary: "52 × 34 × 14 см",
    loadSummary: "до 12 кг",
    deliverySummary: "Курьер Москва 590 ₽ · СДЭК 900 ₽",
    shortNote: "Тёплый эргономичный шезлонг на подоконник с бортиком от холодного стекла.",
    longDescription:
      "Решает главную зимнюю проблему всех котов: каменный или пластиковый подоконник холодный, а смотреть на птиц хочется часами. Гнутая фанера с 6-миллиметровым мериносом отсекает холод от рамы, а силиконовые опоры не царапают покрытие.",
    forWhom: [
      "Сфинксов и короткошёрстных пород, которые мёрзнут у окна",
      "Котов, которые проводят на подоконнике по 4-6 часов в день",
    ],
    whatsInBox: [
      "Шезлонг из гнутой берёзовой фанеры 15 мм",
      "Съёмный матрас из мериносового войлока 6 мм",
      "4 противоскользящие силиконовые опоры",
    ],
    specs: [
      { label: "Габариты (Ш×Г×В)", value: "52 × 34 × 14 см" },
      { label: "Мин. глубина подоконника", value: "от 24 см (опора вынесена внутрь)" },
      { label: "Вес", value: "2,6 кг" },
    ],
    finishMode: "none",
    image: "/images/window-lounger.jpg",
    imageAlt: "Шезлонг Подоконник из гнутой фанеры с серым котом на солнечном окне",
  },
  {
    id: "floor-nisha",
    category: "spaces",
    categoryLabel: "Напольная капсула",
    name: "Капсула «Ниша»",
    price: 11900,
    sizeSummary: "46 × 48 × 46 см",
    loadSummary: "выдерживает до 40 кг сверху",
    deliverySummary: "Курьер Москва 590 ₽ · СДЭК 900 ₽",
    shortNote: "Бесшовный домик рядом с диваном: сверху можно ставить книгу или чашку.",
    longDescription:
      "Для котов, которые предпочитают прятаться в уютных коробках и закрытых домиках рядом с хозяином. Плотная полусфера из гнутой берёзы приглушает шум телевизора и пылесоса, а верхняя плоскость служит аккуратным прикроватным столиком.",
    forWhom: [
      "Застенчивых котов, возрастных питомцев и любителей коробок",
      "Спальни или зоны у дивана в пару к высокой башне",
    ],
    whatsInBox: [
      "Цельногнутая капсула «Ниша» из берёзовой фанеры 15 мм",
      "Двойная мериносовая подушка 12 мм внутри",
      "Пробковые антискользящие накладки под основание",
    ],
    specs: [
      { label: "Габариты (В×Ш×Г)", value: "46 × 48 × 46 см" },
      { label: "Диаметр входа", value: "23 см (удобно даже мейн-куну)" },
      { label: "Вес", value: "7,2 кг" },
    ],
    finishMode: "none",
    image: "/images/floor-nisha.jpg",
    imageAlt: "Напольная капсула Ниша из гнутой фанеры на дубовом паркете рядом с диваном",
  },
  {
    id: "care-sisal",
    category: "care",
    categoryLabel: "Сменный модуль",
    name: "Сменная колонна сизаля 8 мм",
    price: 1900,
    sizeSummary: "Высота 45 см · Ø 10 см",
    loadSummary: "Шпилька М10",
    deliverySummary: "Москва 590 ₽ · СДЭК 900 ₽",
    shortNote: "Свежая колонна сизаля на резьбе: меняется руками за 2 минуты без разбора башни.",
    longDescription:
      "Секрет того, почему мебель Котострой служит от 5 лет. Когда через полтора года активного маникюра канат распушится, вы просто выкручиваете старую колонну и вкручиваете новую с плотной станочной намоткой без капли клея.",
    forWhom: [
      "Владельцев башен Студия, Дуплекс и Пентхаус для планового обновления",
      "Тех, кто берёт запасной блок сразу со скидкой 7% в комплекте",
    ],
    whatsInBox: [
      "Колонна сизаля 8 мм (длина 45 см, плотная станочная намотка)",
      "Стальная шпилька М10 и две фетровые демпферные шайбы",
    ],
    specs: [
      { label: "Диаметр каната", value: "8 мм, 100% натуральный сизаль без клея" },
      { label: "Совместимость", value: "Все серии Котострой 2024-2026" },
      { label: "Время замены", value: "2 минуты без инструментов" },
    ],
    finishMode: "none",
    image: "/images/refill-kit.jpg",
    imageAlt: "Сменная колонна сизаля 8 мм и набор ухода Котострой",
  },
  {
    id: "care-subscription",
    category: "care",
    categoryLabel: "Годовая подписка",
    name: "Клуб «Свежий маникюр»",
    badge: "Выгода 22%",
    price: 3400,
    oldPrice: 4400,
    unitSuffix: " / год",
    sizeSummary: "1 доставка в год",
    loadSummary: "Отмена в 1 клик",
    deliverySummary: "Бесплатная доставка по РФ",
    shortNote: "Раз в год привозим новую колонну сизаля, вставку войлока и щётку для шерсти.",
    longDescription:
      "Раз в 12 месяцев (или по запросу раньше) мы напоминаем в Telegram и бесплатно привозим свежий блок сизаля, сменную вставку войлока на любимую полку и памятку по уходу за маслом-воском.",
    forWhom: [
      "Владельцев активных котов, которые стачивают сизаль за год",
      "Тех, кто хочет, чтобы башня через 4 года выглядела как новая",
    ],
    whatsInBox: [
      "1 сменная колонна сизаля 8 мм",
      "1 сменная войлочная панель 6 мм вашего оттенка",
      "Натуральная щётка для ухода за войлоком + масло-воск 30 мл",
      "Бесплатная доставка курьером или в ближайший ПВЗ СДЭК",
    ],
    specs: [
      { label: "Периодичность", value: "1 раз в год (дату можно сдвигать в Telegram)" },
      { label: "Экономия vs покупка отдельно", value: "1 000 ₽ + бесплатная доставка" },
      { label: "Управление", value: "Пауза или отмена в 1 сообщение в @kotostroy_dom" },
      { label: "Бонус клуба", value: "Скидка 10% на все новые модели мастерской" },
    ],
    finishMode: "none",
    image: "/images/refill-kit.jpg",
    imageAlt: "Годовой набор Клуб Свежий маникюр со сменным сизалем, войлоком и щёткой",
  },
];

export const WOOD_FINISHES: WoodFinish[] = [
  {
    id: "birch",
    name: "Натуральная берёза",
    swatchHex: "#DFC59F",
    note: "Светлый тёплый шпон, матовое масло-воск без запаха",
  },
  {
    id: "walnut",
    name: "Дымчатый орех",
    swatchHex: "#5C402D",
    note: "Глубокий графитово-коричневый тон под спокойные интерьеры",
  },
  {
    id: "oak",
    name: "Белёный дуб",
    swatchHex: "#E4DAC8",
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
    swatchHex: "#B84426",
    note: "Приглушённый кирпичный акцент под лофт и дерево",
  },
];

export const CATALOG_ADDONS: CatalogAddon[] = [
  {
    id: "brass-plate",
    name: "Именная латунная табличка с кличкой кота",
    shortName: "Латунная табличка",
    price: 1400,
    description: "Шлифованная латунь 1,5 мм на фасад основания. Например: «АРКАДИЙ».",
  },
  {
    id: "sisal-refill",
    name: "Запасной блок сизаля 8 мм",
    shortName: "Запасной сизаль",
    price: 1900,
    description: "Сменная колонна на резьбе. Пригодится через полтора года активного маникюра.",
  },
];

export function getUnitById(id: UnitId): CatalogUnit {
  return CATALOG_UNITS.find((u) => u.id === id) ?? CATALOG_UNITS[1];
}

export function getProductById(id: ProductId): CatalogProduct {
  return ALL_PRODUCTS.find((p) => p.id === id) ?? ALL_PRODUCTS[1];
}

export function getProductImage(productId: ProductId, woodFinish: WoodFinishId): string {
  const product = getProductById(productId);
  if (product.finishImages) {
    return product.finishImages[woodFinish] ?? product.image;
  }
  return product.image;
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

export function quoteName(name: string): string {
  return name.includes("«") ? name : `«${name}»`;
}

export function isFreeDeliveryCart(items: { productId: ProductId }[]): boolean {
  return items.length > 0 && items.every((item) => item.productId === "care-subscription");
}

export function computeDeliveryCost(
  deliveryMode: DeliveryMode,
  discountedItemsSubtotal: number,
  freeDelivery = false
): number {
  if (deliveryMode === "showroom" || freeDelivery) return 0;
  if (deliveryMode === "sdek") return 900;
  return discountedItemsSubtotal >= 19000 ? 0 : 590;
}

export function describeDeliveryLine(
  deliveryMode: DeliveryMode,
  discountedItemsSubtotal: number,
  freeDelivery = false
): string {
  const cost = computeDeliveryCost(deliveryMode, discountedItemsSubtotal, freeDelivery);
  if (deliveryMode === "showroom") return "Самовывоз (Хлебозавод №9) · бесплатно";
  if (deliveryMode === "sdek") {
    return cost === 0 ? "Доставка СДЭК по РФ · бесплатно (клуб)" : "Доставка СДЭК по РФ · 900 ₽";
  }
  return cost === 0 ? "Курьер по Москве и МО · бесплатно" : "Курьер по Москве и МО · 590 ₽";
}

export function computeAddonsSum(addons: AddonId[] = []): number {
  const uniqueAddons = Array.from(new Set(addons));
  return uniqueAddons.reduce((sum, id) => {
    const addon = getAddonById(id);
    return sum + (addon ? addon.price : 0);
  }, 0);
}

export function computeConfigPrice(unitId: UnitId, addons: AddonId[]): number {
  const unit = getUnitById(unitId);
  return unit.price + computeAddonsSum(addons);
}

export function computeBundleTotals(
  items: { productId: ProductId; quantity: number; addons?: AddonId[] }[]
): {
  subtotal: number;
  totalItems: number;
  discountRub: number;
  finalTotal: number;
} {
  let subtotal = 0;
  let totalItems = 0;
  for (const item of items) {
    const product = getProductById(item.productId);
    const qty = Math.max(1, Math.min(10, Math.round(item.quantity)));
    const unitWithAddons = product.price + computeAddonsSum(item.addons);
    subtotal += unitWithAddons * qty;
    totalItems += qty;
  }
  const discountRub =
    totalItems >= 2 ? Math.round((subtotal * BATCH_META.bundleDiscountPct) / 100) : 0;
  return {
    subtotal,
    totalItems,
    discountRub,
    finalTotal: subtotal - discountRub,
  };
}
