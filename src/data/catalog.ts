export type UnitId = "studio-m1" | "duplex-d2" | "penthouse-p3";
export type ProductCategoryId = "all" | "towers" | "wall" | "floor" | "care";
export type ProductId =
  | UnitId
  | "wall-viaduct"
  | "wall-loggia"
  | "wall-prospekt"
  | "floor-nisha"
  | "window-lounger"
  | "care-sisal"
  | "care-felt"
  | "care-subscription";

export type WoodFinishId = "birch" | "walnut" | "oak";
export type FeltColorId = "oat" | "graphite" | "terracotta";
export type AddonId = "brass-plate" | "sisal-refill" | "apt-engraving";

export interface ProductSpecRow {
  label: string;
  value: string;
}

export type FinishMode = "both" | "felt" | "none";
export type DeliveryMode = "moscow" | "sdek" | "showroom";

export interface CatalogProduct {
  id: ProductId;
  category: Exclude<ProductCategoryId, "all">;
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
}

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
  bundleDiscountPct: 7,
  charityPerTowerRub: 300,
} as const;

export const CATALOG_UNITS: CatalogUnit[] = [
  {
    id: "studio-m1",
    code: "М-1",
    name: "Студия М-1",
    price: 14900,
    floors: 1,
    heightCm: 68,
    widthCm: 50,
    depthCm: 48,
    footprintM2: "0,24 м²",
    weightKg: "8,4 кг",
    loadKg: 10,
    deliveryMsk: "590 ₽ по Москве или самовывоз",
    tagline: "Для компактных квартир и наблюдателей за рабочим столом.",
    description:
      "Монолитная база, вертикальная колонна из сизаля 8 мм и верхняя обзорная плита в мериносовом войлоке. Встаёт в угол рядом со столом, чтобы кот молча оценивал ваши созвоны с высоты 68 см.",
    highlights: [
      "1 уровень + колонна сизаля 8 мм",
      "Высота 68 см, вес 8,4 кг, нагрузка до 10 кг",
      "Сменная панель войлока 6 мм на скрытой липучке",
    ],
    image: "/images/unit-m1.jpg",
    imageAlt: "Компактная архитектурная башня для кота Студия М-1 из гнутой берёзовой фанеры рядом со столом",
  },
  {
    id: "duplex-d2",
    code: "Д-2",
    name: "Дуплекс Д-2",
    badge: "Хит продаж",
    price: 21900,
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
      "Двухуровневая башня с выносной смотровой консолью для контроля улицы и нижним приватным ярусом. Утяжелённое основание из двойной фанеры спокойно принимает посадку после вечернего тыгыдыка.",
    highlights: [
      "2 уровня + выносная смотровая консоль",
      "Высота 112 см, вес 13,2 кг, тест нагрузки 14 кг",
      "Двойная плита базы с пробковыми опорами для паркета",
    ],
    image: "/images/unit-d2.jpg",
    imageAlt: "Двухуровневая кошачья башня Дуплекс Д-2 из дымчатого ореха со смотровой консолью у окна",
  },
  {
    id: "penthouse-p3",
    code: "П-3",
    name: "Пентхаус П-3",
    badge: "Флагман",
    price: 31900,
    floors: 3,
    heightCm: 154,
    widthCm: 62,
    depthCm: 58,
    footprintM2: "0,36 м²",
    weightKg: "18,6 кг",
    loadKg: 16,
    deliveryMsk: "Бесплатно курьером по Москве",
    tagline: "Двор без пылесосов, купол тишины и обзор 154 см.",
    description:
      "Флагманская башня с акустическим куполом из гнутого шпона на случай визита гостей или робота-пылесоса. На верхнем этаже панорамная полка 154 см, откуда квартира и люди выглядят ровно так, как положено: маленькими.",
    highlights: [
      "3 уровня + закрытая капсула-купол + полка 154 см",
      "Высота 154 см, вес 18,6 кг, тест нагрузки 16 кг",
      "Рассчитан на крупного мейн-куна или 2 котов сразу",
    ],
    image: "/images/unit-p3.jpg",
    imageAlt: "Флагманская трёхуровневая башня для кота Пентхаус П-3 с круглым куполом из гнутой фанеры",
  },
];

export const ALL_PRODUCTS: CatalogProduct[] = [
  {
    id: "studio-m1",
    category: "towers",
    categoryLabel: "Башня · 1 уровень",
    name: "Студия М-1",
    price: 14900,
    sizeSummary: "68×50×48 см",
    loadSummary: "до 10 кг",
    deliverySummary: "590 ₽ по Москве или самовывоз",
    shortNote: "Компактная вертикальная башня рядом с рабочим столом или диваном.",
    longDescription:
      "Создана для небольших квартир, где каждый квадратный метр на счету. Занимает всего 0,24 м² на полу, при этом даёт полноценный вертикальный столб сизаля 8 мм, чтобы кот вытягивался в полный рост и перестал точить когти о подлокотник дивана.",
    forWhom: [
      "Студии и однушки 25-42 м²",
      "Коты до 7 кг, сфинксы, шотландцы, абиссинцы",
      "Для первого знакомства с мебелью Котострой",
    ],
    whatsInBox: [
      "Гнутый фанерный корпус 15 мм и утяжелённая база",
      "Колонна сизаля 8 мм на стальной шпильке",
      "Съёмная панель мериносового войлока 6 мм",
      "Шестигранник, скрытые стяжки М6 и инструкция",
    ],
    specs: [
      { label: "Габариты (В×Ш×Г)", value: "68 × 50 × 48 см" },
      { label: "Вес конструкции", value: "8,4 кг" },
      { label: "Динамическая нагрузка", value: "до 10 кг" },
      { label: "Материалы", value: "Берёза 15 мм сорта 1/1, войлок 6 мм, сизаль 8 мм" },
      { label: "Время сборки", value: "5-7 минут одним шестигранником" },
      { label: "Гарантия на каркас", value: "24 месяца + 14 дней тест-драйва" },
    ],
    finishMode: "both",
    image: "/images/unit-m1.jpg",
    imageAlt: "Компактная архитектурная башня Студия М-1 в интерьере",
  },
  {
    id: "duplex-d2",
    category: "towers",
    categoryLabel: "Башня · 2 уровня",
    name: "Дуплекс Д-2",
    badge: "Хит продаж",
    price: 21900,
    sizeSummary: "112×56×54 см",
    loadSummary: "до 14 кг",
    deliverySummary: "Бесплатно по Москве",
    shortNote: "Золотой стандарт: выносная смотровая консоль к окну и нижний тихий ярус.",
    longDescription:
      "Наша самая популярная модель: две разноуровневые площадки позволяют коту выбирать между сном в полутени и наблюдением за двором на уровне подоконника. Двойная плита в основании и пробковые опоры гасят вибрацию при прыжке с разбега и берегут инженерную доску.",
    forWhom: [
      "Квартиры 40-80 м² с гостиной у окна",
      "Британцы, бенгалы, рэгдоллы и активные коты до 10 кг",
      "Для тех, кто хочет заменить бежевый столб на предмет дизайна",
    ],
    whatsInBox: [
      "Двухуровневый корпус из гнутой фанеры 15 мм",
      "Двойная утяжелённая база с пробковыми демпферами",
      "2 съёмные панели мериносового войлока 6 мм",
      "Колонна сизаля 8 мм + шестигранник и запасной винт М6",
    ],
    specs: [
      { label: "Габариты (В×Ш×Г)", value: "112 × 56 × 54 см" },
      { label: "Вес конструкции", value: "13,2 кг" },
      { label: "Динамическая нагрузка", value: "до 14 кг с боковым импульсом" },
      { label: "Материалы", value: "Берёза 15 мм, масло-воск EN 71-3, меринос 6 мм" },
      { label: "Время сборки", value: "7 минут одним шестигранником" },
      { label: "Гарантия на каркас", value: "24 месяца + 14 дней тест-драйва" },
    ],
    finishMode: "both",
    image: "/images/unit-d2.jpg",
    imageAlt: "Двухуровневая башня Дуплекс Д-2 со смотровой консолью у окна",
  },
  {
    id: "penthouse-p3",
    category: "towers",
    categoryLabel: "Башня · 3 уровня",
    name: "Пентхаус П-3",
    badge: "Флагман",
    price: 31900,
    sizeSummary: "154×62×58 см",
    loadSummary: "до 16 кг",
    deliverySummary: "Бесплатно по Москве",
    shortNote: "Три яруса, закрытый акустический купол и верхняя панорамная полка 154 см.",
    longDescription:
      "Флагман для крупных пород и семей с двумя котами. В середине корпуса встроен бесшовный гнутый купол из войлока и фанеры, который глушит шум пылесоса и даёт коту чувство защищённости. Наверху широкая панорамная полка на высоте 154 см, способная принять прыжок мейн-куна 11+ кг.",
    forWhom: [
      "Мейн-куны, сибирские и норвежские лесные коты до 14 кг",
      "Дома с двумя котами, которым нужно поделить территорию по высоте",
      "Просторные гостиные, где башня работает как арт-объект",
    ],
    whatsInBox: [
      "Трёхуровневый корпус с цельногнутым куполом",
      "Усиленная двойная база 18,6 кг с пробкой снизу",
      "3 съёмные панели мериносового войлока 6 мм + вкладыш купола",
      "2 колонны сизаля 8 мм + шестигранник и памятка новосёла",
    ],
    specs: [
      { label: "Габариты (В×Ш×Г)", value: "154 × 62 × 58 см" },
      { label: "Вес конструкции", value: "18,6 кг" },
      { label: "Динамическая нагрузка", value: "до 16 кг (стендовый тест)" },
      { label: "Материалы", value: "Берёза 15 мм класса E0.5, войлок 6 мм, сизаль 8 мм" },
      { label: "Время сборки", value: "10 минут по схеме из 4 шагов" },
      { label: "Гарантия на каркас", value: "24 месяца + 14 дней тест-драйва" },
    ],
    finishMode: "both",
    image: "/images/unit-p3.jpg",
    imageAlt: "Трёхуровневая башня Пентхаус П-3 с круглым куполом",
  },
  {
    id: "wall-viaduct",
    category: "wall",
    categoryLabel: "Настенная полка",
    name: "Полка-мост «Виадук»",
    price: 7900,
    sizeSummary: "72×26×18 см",
    loadSummary: "до 18 кг",
    deliverySummary: "590 ₽ по Москве / СДЭК",
    shortNote: "Изогнутая настенная консоль на скрытых анкерах. Освобождает 100% пола.",
    longDescription:
      "Настенный мост из цельногнутой фанеры 15 мм для квартир, где не хочется занимать пол или мешать роботу-пылесосу. Скрытая стальная консоль выдерживает до 18 кг на бетоне и кирпиче (в комплекте также есть анкеры под двойной гипсокартон).",
    forWhom: [
      "Небольшие комнаты и узкие простенки у окна",
      "Квартиры с роботом-пылесосом, где пол должен оставаться свободным",
      "Расширение маршрута рядом с башней «Дуплекс» или «Пентхаус»",
    ],
    whatsInBox: [
      "Гнутая полка «Виадук» 72 см со скрытой стальной балкой",
      "Противоскользящая накладка из мериносового войлока 6 мм",
      "Дюбели Fischer для бетона/кирпича + шаблон разметки на стену",
    ],
    specs: [
      { label: "Габариты (Д×Г×В)", value: "72 × 26 × 18 см" },
      { label: "Вес полки", value: "3,4 кг" },
      { label: "Нагрузка на стену", value: "до 18 кг (бетон/кирпич), до 12 кг (ГКЛ)" },
      { label: "Крепление", value: "Скрытое, без видимых уголков" },
      { label: "Монтаж", value: "15 минут по бумажному шаблону 1:1" },
      { label: "Гарантия", value: "24 месяца" },
    ],
    finishMode: "both",
    image: "/images/wall-viaduct.jpg",
    imageAlt: "Настенная гнутая полка-мост Виадук из берёзовой фанеры с рыжим котом",
  },
  {
    id: "wall-loggia",
    category: "wall",
    categoryLabel: "Настенный гамак",
    name: "Гамак-арка «Лоджия»",
    price: 9400,
    sizeSummary: "58×34×24 см",
    loadSummary: "до 16 кг",
    deliverySummary: "590 ₽ по Москве / СДЭК",
    shortNote: "Воздушная чаша из шпона с мягким мериносовым гамаком на высоте обзора.",
    longDescription:
      "Кошки обожают спать выше уровня человеческих глаз, чтобы видеть всю комнату сразу. «Лоджия» повторяет анатомию свернувшегося кота: плотный войлочный гамак слегка прогибается под весом и держит тепло, при этом снимается за 5 секунд для стирки.",
    forWhom: [
      "Любителей спать на верхних полках шкафов",
      "Котов, которые тревожатся от шума внизу и ищут тихое убежище",
      "Создания уютной спальни на стене над диваном или рабочим столом",
    ],
    whatsInBox: [
      "Гнутая фанерная чаша-арка со скрытой монтажной пластиной",
      "Съёмный толстый гамак из 100% мериносового войлока",
      "Комплект крепежа Fischer + шаблон разметки",
    ],
    specs: [
      { label: "Габариты (Ш×Г×В)", value: "58 × 34 × 24 см" },
      { label: "Вес конструкции", value: "3,9 кг" },
      { label: "Нагрузка на стену", value: "до 16 кг" },
      { label: "Уход за гамаком", value: "Ручная или деликатная стирка 30 °C" },
      { label: "Монтаж", value: "15 минут, 4 точки крепления" },
      { label: "Гарантия", value: "24 месяца" },
    ],
    finishMode: "both",
    image: "/images/wall-loggia.jpg",
    imageAlt: "Настенный гамак-арка Лоджия с мериносовой подкладкой и рыжим котом",
  },
  {
    id: "wall-prospekt",
    category: "wall",
    categoryLabel: "Настенный комплект",
    name: "Маршрут «Проспект»",
    badge: "Комплект -12%",
    price: 21500,
    oldPrice: 24500,
    sizeSummary: "Стена от 1,8 м",
    loadSummary: "до 18 кг / секция",
    deliverySummary: "Бесплатно по Москве",
    shortNote: "Готовая трасса: 2 полки-ступени, мост «Виадук», гамак «Лоджия» и настенный сизаль.",
    longDescription:
      "Полноценный воздушный парк для активных котов, которым мало одного подоконника. Комплект проектируется так, чтобы расстояние между ступенями соответствовало естественному шагу прыжка 35-45 см без перегрузки суставов. Пол в комнате остаётся полностью свободным.",
    forWhom: [
      "Активные породы: бенгалы, абиссинцы, ориенталы, молодые коты",
      "Интерьеры, где свободная стена работает как акцентная композиция",
      "Владельцы двух котов, которым нужен вертикальный обходной путь",
    ],
    whatsInBox: [
      "1 полка-мост «Виадук» + 1 гамак-арка «Лоджия»",
      "2 угловые ступени-подъёма с войлочными накладками",
      "Настенная когтеточка из сизаля 8 мм",
      "Шаблоны 1:1 для всех модулей и немецкий крепёж",
    ],
    specs: [
      { label: "Рекомендуемая стена", value: "Ширина от 180 см" },
      { label: "Состав комплекта", value: "5 модулей (экономия 3 000 ₽)" },
      { label: "Нагрузка на модуль", value: "до 18 кг" },
      { label: "Материалы", value: "Берёза 15 мм, меринос 6 мм, сизаль 8 мм" },
      { label: "Монтаж", value: "35-45 минут по разметке (есть услуга мастера в Москве)" },
      { label: "Гарантия", value: "24 месяца" },
    ],
    finishMode: "both",
    image: "/images/wall-viaduct.jpg",
    imageAlt: "Готовый настенный маршрут Проспект из гнутых полок и гамака",
  },
  {
    id: "floor-nisha",
    category: "floor",
    categoryLabel: "Напольная капсула",
    name: "Капсула «Ниша»",
    badge: "Новинка 2026",
    price: 10900,
    sizeSummary: "54×44×38 см",
    loadSummary: "до 15 кг сверху",
    deliverySummary: "590 ₽ по Москве / СДЭК",
    shortNote: "Бесшовный напольный кокон из гнутого шпона с толстой войлочной подушкой.",
    longDescription:
      "Для котов, которые предпочитают спать рядом с хозяином у дивана, но любят закрытую «норку». Сверху на прочную дугу можно положить плед или книгу (выдерживает 15 кг), а внутри лежит объёмная мериносовая подушка с чехлом на молнии.",
    forWhom: [
      "Котята и возрастные коты 8+ лет, которым тяжело прыгать высоко",
      "Пугливые коты, любящие закрытые укрытия рядом с диваном",
      "Дополнение к высокой башне, если в квартире двое питомцев",
    ],
    whatsInBox: [
      "Цельногнутый фанерный овал «Ниша» 15 мм",
      "Объёмная подушка в съёмном чехле из мериносового войлока",
      "Пробковые антискользящие накладки на нижнюю кромку",
    ],
    specs: [
      { label: "Габариты (Ш×Г×В)", value: "54 × 44 × 38 см" },
      { label: "Вес конструкции", value: "6,2 кг" },
      { label: "Сборка", value: "Приезжает полностью собранной" },
      { label: "Уход", value: "Чехол подушки снимается за 5 секунд" },
      { label: "Материалы", value: "Берёза 15 мм, войлок 6 мм, холлофайбер" },
      { label: "Гарантия", value: "24 месяца" },
    ],
    finishMode: "both",
    image: "/images/floor-nisha.jpg",
    imageAlt: "Напольная капсула Ниша из гнутой фанеры с шотландским котом на паркете",
  },
  {
    id: "window-lounger",
    category: "floor",
    categoryLabel: "Лежанка на окно",
    name: "Шезлонг «Подоконник»",
    price: 5900,
    sizeSummary: "56×32×14 см",
    loadSummary: "до 12 кг",
    deliverySummary: "590 ₽ по Москве / СДЭК",
    shortNote: "Тёплая анатомическая дуга на подоконник с бортиками и войлочным ложем.",
    longDescription:
      "Зимой каменные и пластиковые подоконники холодные, но кот всё равно сидит там часами, наблюдая за птицами. Изогнутый шезлонг приподнимает питомца над холодной поверхностью, защищает от сквозняка мягким войлоком 6 мм и фиксируется невидимыми силиконовыми демпферами.",
    forWhom: [
      "Всех котов, дежурящих на подоконнике по 4 часа в день",
      "Сфинксов, корниш-рексов и короткошёрстных пород",
      "Подарок другу-кошатнику: универсальный размер под 95% подоконников",
    ],
    whatsInBox: [
      "Гнутая фанерная дуга «Подоконник» 56 см",
      "Съёмный коврик из мериносового войлока 6 мм",
      "Силиконовые демпферы для фиксации без сверления",
    ],
    specs: [
      { label: "Габариты (Ш×Г×В)", value: "56 × 32 × 14 см" },
      { label: "Минимальная глубина подоконника", value: "от 26 см" },
      { label: "Вес", value: "2,8 кг" },
      { label: "Фиксация", value: "Без сверления, не скользит по камню и ПВХ" },
      { label: "Сборка", value: "Не требуется, готово из коробки" },
      { label: "Гарантия", value: "24 месяца" },
    ],
    finishMode: "both",
    image: "/images/window-lounger.jpg",
    imageAlt: "Гнутый шезлонг Подоконник с терракотовым войлоком и серым котом на окне",
  },
  {
    id: "care-sisal",
    category: "care",
    categoryLabel: "Сменный модуль",
    name: "Колонна сизаля 8 мм",
    price: 1900,
    sizeSummary: "Высота 42 см · Ø 11 см",
    loadSummary: "Резьба М10",
    deliverySummary: "СДЭК / ПВЗ или с башней бесплатно",
    shortNote: "Сменная когтеточка на стальной резьбе. Обновляет башню за 2 минуты.",
    longDescription:
      "Главная причина, почему наши башни живут 5-7 лет вместо одного сезона: вам не нужно выкидывать весь комплекс, когда сизаль истреплется. Откручиваете старую колонну руками, ставите новую и башня снова выглядит как в день покупки.",
    forWhom: [
      "Владельцев любой башни Котострой через 12-18 месяцев активного использования",
      "Тех, кто хочет сразу положить запасной блок в шкаф со скидкой 7% в комплекте",
    ],
    whatsInBox: [
      "Плотный цилиндр с машинной намоткой сизаля 8 мм без клея",
      "Стальная шпилька М10 и торцевые шайбы",
    ],
    specs: [
      { label: "Диаметр и высота", value: "11 × 42 см" },
      { label: "Толщина каната", value: "8 мм, 100% агава (без пропитки и клея)" },
      { label: "Совместимость", value: "Студия М-1, Дуплекс Д-2, Пентхаус П-3" },
      { label: "Время замены", value: "2 минуты без инструментов" },
    ],
    finishMode: "none",
    image: "/images/refill-kit.jpg",
    imageAlt: "Сменная колонна плотного сизаля 8 мм на стальной резьбе",
  },
  {
    id: "care-felt",
    category: "care",
    categoryLabel: "Текстильный комплект",
    name: "Комплект войлока 6 мм",
    price: 2600,
    sizeSummary: "Под выбранную модель",
    loadSummary: "100% меринос",
    deliverySummary: "СДЭК / ПВЗ или с башней бесплатно",
    shortNote: "Запасной набор съёмных лежанок: удобно на время стирки или смены цвета под ремонт.",
    longDescription:
      "Все наши лежанки крепятся на скрытую мебельную липучку 3M. Поменяли шторы или купили новый диван? За 30 секунд меняете графитовый войлок на тёплую терракоту или светлый овсяный оттенок.",
    forWhom: [
      "Покупателей, которые хотят второй сменный комплект на время стирки",
      "Тех, кто любит обновлять цветовые акценты в интерьере по сезону",
    ],
    whatsInBox: [
      "Полный набор войлочных панелей 6 мм выбранного цвета",
      "Деревянная щётка с натуральной щетиной для быстрого сбора шерсти",
    ],
    specs: [
      { label: "Толщина войлока", value: "6 мм, плотность 1 800 г/м²" },
      { label: "Состав", value: "100% натуральная мериносовая шерсть" },
      { label: "Крепление", value: "Скрытая липучка, снятие за 3 секунды" },
      { label: "Уход", value: "Пылесос или ручная стирка в прохладной воде" },
    ],
    finishMode: "felt",
    image: "/images/materials-macro.jpg",
    imageAlt: "Плотный мериносовый войлок 6 мм терракотового и овсяного оттенков",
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
    shortNote: "Раз в год привозим новую колонну сизаля, 1 вставку войлока и щётку для шерсти.",
    longDescription:
      "Наша фирменная забота после покупки. Вам не нужно вспоминать, какой диаметр шпильки стоит в вашей башне: раз в 12 месяцев (или по запросу раньше) мы напоминаем в Telegram и бесплатно привозим свежий блок сизаля, сменную вставку войлока на любимую полку и памятку по уходу за маслом-воском.",
    forWhom: [
      "Владельцев активных котов, которые стачивают сизаль за год",
      "Тех, кто хочет, чтобы башня через 4 года выглядела как новая",
    ],
    whatsInBox: [
      "1 сменная колонна сизаля 8 мм",
      "1 сменная войлочная панель 6 мм вашего оттенка",
      "Натуральная щётка для ухода за войлоком + воск 30 мл",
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

export interface StudioFinishPreset {
  id: "birch-oat" | "walnut-graphite" | "oak-terracotta";
  label: string;
  shortLabel: string;
  woodFinish: WoodFinishId;
  feltColor: FeltColorId;
  woodHex: string;
  feltHex: string;
  image: string;
  imageAlt: string;
}

export const STUDIO_FINISH_PRESETS: StudioFinishPreset[] = [
  {
    id: "birch-oat",
    label: "Натуральная берёза · Овсяный войлок",
    shortLabel: "Берёза · Овсяный",
    woodFinish: "birch",
    feltColor: "oat",
    woodHex: "#DFC59F",
    feltHex: "#E7DEC8",
    image: "/images/studio-birch.jpg",
    imageAlt: "Флагманская башня Котострой из натуральной берёзы с овсяным войлоком и британским котом",
  },
  {
    id: "walnut-graphite",
    label: "Дымчатый орех · Графит",
    shortLabel: "Орех · Графит",
    woodFinish: "walnut",
    feltColor: "graphite",
    woodHex: "#5C402D",
    feltHex: "#3A3D42",
    image: "/images/studio-walnut.jpg",
    imageAlt: "Флагманская башня Котострой из дымчатого ореха с графитовым войлоком и британским котом",
  },
  {
    id: "oak-terracotta",
    label: "Белёный дуб · Терракота",
    shortLabel: "Дуб · Терракота",
    woodFinish: "oak",
    feltColor: "terracotta",
    woodHex: "#E4DAC8",
    feltHex: "#B84426",
    image: "/images/studio-oak.jpg",
    imageAlt: "Флагманская башня Котострой из белёного дуба с терракотовым войлоком и британским котом",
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
    price: 1400,
    description: "Шлифованная латунь 1,5 мм на фасад корпуса. Например: «Кв. 1 · Барсик Олегович».",
  },
  {
    id: "sisal-refill",
    name: "Запасной блок сизаля 8 мм",
    shortName: "Запасной сизаль",
    price: 1900,
    description: "Сменная колонна на резьбовом соединении. Пригодится через полтора года активного маникюра.",
  },
  {
    id: "apt-engraving",
    name: "Персональная гравировка номера квартиры",
    shortName: "Гравировка номера кв.",
    price: 1100,
    description: "Лазерная гравировка номера и этажа на боковой кромке фанеры по шрифту вашего дома.",
  },
];

export function getUnitById(id: UnitId): CatalogUnit {
  return CATALOG_UNITS.find((u) => u.id === id) ?? CATALOG_UNITS[1];
}

export function getProductById(id: ProductId): CatalogProduct {
  return ALL_PRODUCTS.find((p) => p.id === id) ?? ALL_PRODUCTS[1];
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
