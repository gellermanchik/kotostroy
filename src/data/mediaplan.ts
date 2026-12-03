export type ScenarioKey = "pessimistic" | "base" | "optimistic";

export interface WordstatKeyword {
  id: number;
  query: string;
  monthlyFreq: number;
  vcgVolume: number;
  plannedImpressions: number;
  ctrPct: number;
  clicks: number;
  cpcNet: number;
  budgetNet: number;
}

export interface ChannelTemplate {
  id: "direct-search" | "direct-rsya" | "telegram" | "vk-clips";
  name: string;
  shortName: string;
  grossShare: number;
  taxMode: "vat22" | "usn-erid";
  taxLabel: string;
  scenarios: Record<
    ScenarioKey,
    {
      impressionsPer60k: number;
      ctrPct: number;
      cr1Pct: number;
      cr2Pct: number;
    }
  >;
}

export interface AdCreativeItem {
  id: string;
  channel: string;
  formatBadge: string;
  title1: string;
  title2?: string;
  body: string;
  displayUrl?: string;
  sitelinks?: { title: string; desc: string }[];
  erid?: string;
  notes?: string;
}

export const UNIT_ECONOMICS = {
  aov: 16900,
  cogs: 7600,
  grossMargin: 9300,
  marginPct: 55.03,
  breakEvenCpo: 9300,
  breakEvenDrrPct: 55.03,
  breakEvenRoas: 1.82,
  vatRate: 0.22,
  adLevyRate: 0.03,
  defaultBudgetGross: 60000,
  minBudgetGross: 30000,
  maxBudgetGross: 150000,
} as const;

export const COMPLIANCE_NOTES_2026 = [
  {
    code: "ФЗ № 425-ФЗ",
    title: "НДС 22% с 1 января 2026 года",
    detail:
      "Прогноз бюджета Яндекс Директа показывает суммы без НДС. В расчёте учтено реальное списание Gross = Net * 1,22 (8 360 ₽ НДС на кабинетные каналы при бюджете 60 000 ₽).",
  },
  {
    code: "Ст. 18.2 ФЗ-38",
    title: "Сбор 3% и маркировка erid через ОРД",
    detail:
      "В Яндекс Директе и VK Ads сбор 3% заложен площадками в аукцион. В Telegram-посевах отдельной строкой выделены 3% сбор (409 ₽) и регистрация токенов erid (431 ₽).",
  },
  {
    code: "ФЗ № 72-ФЗ",
    title: "Исключение рекламы в Meta* с 01.09.2025",
    detail:
      "Платные размещения в Instagram* и Facebook* запрещены законом РФ. Охват и короткое видео легально перенесены в VK Клипы, Telegram-посевы и органические Shorts.",
  },
] as const;

export const WORDSTAT_KEYWORDS: WordstatKeyword[] = [
  { id: 1, query: "дизайнерская когтеточка купить", monthlyFreq: 640, vcgVolume: 85, plannedImpressions: 500, ctrPct: 12.0, clicks: 60, cpcNet: 56, budgetNet: 3360 },
  { id: 2, query: "игровой комплекс для мейн-куна купить", monthlyFreq: 860, vcgVolume: 78, plannedImpressions: 600, ctrPct: 10.0, clicks: 60, cpcNet: 54, budgetNet: 3240 },
  { id: 3, query: "домик для кота из фанеры купить", monthlyFreq: 490, vcgVolume: 80, plannedImpressions: 400, ctrPct: 10.0, clicks: 40, cpcNet: 49, budgetNet: 1960 },
  { id: 4, query: "когтеточка башня для кошек купить", monthlyFreq: 740, vcgVolume: 74, plannedImpressions: 500, ctrPct: 9.0, clicks: 45, cpcNet: 46, budgetNet: 2070 },
  { id: 5, query: "устойчивая когтеточка для крупных котов", monthlyFreq: 520, vcgVolume: 78, plannedImpressions: 400, ctrPct: 10.0, clicks: 40, cpcNet: 51, budgetNet: 2040 },
  { id: 6, query: "деревянный комплекс для кошек купить", monthlyFreq: 680, vcgVolume: 70, plannedImpressions: 400, ctrPct: 8.0, clicks: 32, cpcNet: 44, budgetNet: 1408 },
  { id: 7, query: "современный домик для кошки в интерьер", monthlyFreq: 380, vcgVolume: 82, plannedImpressions: 300, ctrPct: 11.0, clicks: 33, cpcNet: 50, budgetNet: 1650 },
  { id: 8, query: "высокая когтеточка с лежанкой купить", monthlyFreq: 590, vcgVolume: 66, plannedImpressions: 300, ctrPct: 8.0, clicks: 24, cpcNet: 39, budgetNet: 936 },
  { id: 9, query: "стильная когтеточка домик москва", monthlyFreq: 290, vcgVolume: 85, plannedImpressions: 200, ctrPct: 12.0, clicks: 24, cpcNet: 58, budgetNet: 1392 },
  { id: 10, query: "кошачий домик с когтеточкой премиум", monthlyFreq: 260, vcgVolume: 76, plannedImpressions: 150, ctrPct: 10.0, clicks: 15, cpcNet: 52, budgetNet: 780 },
  { id: 11, query: "домик для кошки из березовой фанеры", monthlyFreq: 210, vcgVolume: 80, plannedImpressions: 150, ctrPct: 10.0, clicks: 15, cpcNet: 44, budgetNet: 660 },
  { id: 12, query: "мебель для кошек в стиле минимализм", monthlyFreq: 180, vcgVolume: 62, plannedImpressions: 100, ctrPct: 12.0, clicks: 12, cpcNet: 42, budgetNet: 504 },
];

export const MINUS_WORDS =
  "-своими руками -чертеж -чертежи -схема -бесплатно -авито -бу -б/у -картон -картонная -дешево -выкройка -озон -ozon -вайлдберриз -wildberries -wb -алиэкспресс -aliexpress -оптом -ремонт -перетяжка -плюшевая -меховая -майнкрафт -фото -видео -отзывы -икеа -ikea";

export const CHANNEL_TEMPLATES: ChannelTemplate[] = [
  {
    id: "direct-search",
    name: "Яндекс Директ Поиск",
    shortName: "Директ Поиск",
    grossShare: 24400 / 60000,
    taxMode: "vat22",
    taxLabel: "НДС 22%",
    scenarios: {
      pessimistic: { impressionsPer60k: 4000, ctrPct: 8.0, cr1Pct: 2.5, cr2Pct: 50.0 },
      base: { impressionsPer60k: 4000, ctrPct: 10.0, cr1Pct: 3.5, cr2Pct: 50.0 },
      optimistic: { impressionsPer60k: 4000, ctrPct: 12.5, cr1Pct: 4.0, cr2Pct: 50.0 },
    },
  },
  {
    id: "direct-rsya",
    name: "Яндекс Директ РСЯ / ЕПК + ретаргетинг",
    shortName: "Директ РСЯ",
    grossShare: 12200 / 60000,
    taxMode: "vat22",
    taxLabel: "НДС 22%",
    scenarios: {
      pessimistic: { impressionsPer60k: 50000, ctrPct: 0.8, cr1Pct: 1.25, cr2Pct: 20.0 },
      base: { impressionsPer60k: 50000, ctrPct: 1.0, cr1Pct: 1.6, cr2Pct: 25.0 },
      optimistic: { impressionsPer60k: 50000, ctrPct: 1.2, cr1Pct: 2.0, cr2Pct: 25.0 },
    },
  },
  {
    id: "telegram",
    name: "Telegram-посевы (интерьеры + коты)",
    shortName: "Telegram-посевы",
    grossShare: 13640 / 60000,
    taxMode: "usn-erid",
    taxLabel: "УСН + 3% + ОРД",
    scenarios: {
      pessimistic: { impressionsPer60k: 16000, ctrPct: 1.25, cr1Pct: 2.0, cr2Pct: 25.0 },
      base: { impressionsPer60k: 16000, ctrPct: 2.0, cr1Pct: 2.5, cr2Pct: 37.5 },
      optimistic: { impressionsPer60k: 20000, ctrPct: 2.0, cr1Pct: 3.0, cr2Pct: 50.0 },
    },
  },
  {
    id: "vk-clips",
    name: "VK Ads + VK Клипы",
    shortName: "VK Ads / Клипы",
    grossShare: 9760 / 60000,
    taxMode: "vat22",
    taxLabel: "НДС 22%",
    scenarios: {
      pessimistic: { impressionsPer60k: 40000, ctrPct: 0.5, cr1Pct: 2.0, cr2Pct: 25.0 },
      base: { impressionsPer60k: 40000, ctrPct: 0.8, cr1Pct: 2.5, cr2Pct: 25.0 },
      optimistic: { impressionsPer60k: 40000, ctrPct: 1.0, cr1Pct: 2.5, cr2Pct: 30.0 },
    },
  },
];

export const AD_CREATIVES: AdCreativeItem[] = [
  {
    id: "ad-search-1",
    channel: "Яндекс Директ Поиск #1",
    formatBadge: "Лимиты 34/56 · 26/30 · 80/81",
    title1: "ЖК для кота из гнутой фанеры 15 мм",
    title2: "От 11 900 ₽. Доставка СДЭК",
    body: "Без бежевого плюша. Войлок 6 мм, сизаль 8 мм, тест нагрузки 14 кг. Сборка 7 мин.",
    displayUrl: "kotostroy.ru/planirovki",
    sitelinks: [
      { title: "Студия М-1 за 11 900 ₽", desc: "1 этаж, высота 68 см, для компактных квартир" },
      { title: "Дуплекс Д-2 за 16 900 ₽", desc: "2 уровня и смотровая консоль, высота 112 см" },
      { title: "Пентхаус П-3 за 23 900 ₽", desc: "3 уровня, купол и полка 154 см для крупных котов" },
      { title: "Шоурум на Хлебозаводе", desc: "Новодмитровская, 1с23. Возврат 14 дней" },
    ],
  },
  {
    id: "ad-search-2",
    channel: "Яндекс Директ Поиск #2 (Мейн-куны)",
    formatBadge: "Лимиты 36/56 · 25/30 · 81/81",
    title1: "Устойчивая башня для мейн-куна 14 кг",
    title2: "Фанера 15 мм. Не шатается",
    body: "Скрытые стальные стяжки М6, двойная база и сменный сизаль 8 мм. Тест-драйв 14 дн.",
    displayUrl: "kotostroy.ru/mejn-kun",
    sitelinks: [
      { title: "Тест нагрузки 14 кг", desc: "Выдерживает прыжок мейн-куна с разбега" },
      { title: "Конфигуратор отделки", desc: "3 шпона фанеры и 3 цвета мериносового войлока" },
    ],
  },
  {
    id: "ad-rsya",
    channel: "Яндекс Директ РСЯ / ЕПК",
    formatBadge: "Графический блок 16:9 / 1:1",
    title1: "Кошачий ЖК, который не стыдно поставить в гостиной",
    title2: "Фанера 15 мм и войлок 6 мм",
    body: "Сносим плюшевые столбы. Сборка 7 минут, тест 14 кг, 14 дней на тест-драйв дома.",
    notes:
      "Визуал: «Пентхаус П-3» в светлой гостиной, британец смотрит сверху вниз с полки 154 см. В углу тонкая выноска 154 см · 14 кг · 7 мин, без кислотных плашек.",
  },
  {
    id: "ad-telegram",
    channel: "Telegram-посев (интерьеры и лайфстайл)",
    formatBadge: "Нативный пост · 4 канала · 16 000 охват",
    title1: "Самая нелепая деталь хорошего ремонта в Москве",
    body: "Люди месяцами подбирают паркет и скрытые плинтусы, а потом ставят в угол гостиной бежевую меховую башню из ДСП за 4 500 ₽. Мастерская КОТОСТРОЙ на Хлебозаводе делает для котов архитектурные башни бизнес-класса из гнутой фанеры 15 мм и мериносового войлока 6 мм. Три планировки (11 900 - 23 900 ₽), тест 14 кг, в коробке печатный ДДУ и 14 дней на тест-драйв дома.",
    erid: "Реклама. ООО «КОТОСТРОЙ ДЕВЕЛОПМЕНТ», ИНН 9715000000. erid: 2VtzqvXXXXX",
  },
  {
    id: "ad-vk-clip",
    channel: "VK Клипы / YouTube Shorts (15 сек, 9:16)",
    formatBadge: "Вертикальное видео · хук + ASMR + краш-тест",
    title1: "«Вы сделали ремонт за миллион. Почему кот живёт в хрущёвке?»",
    body: "0-3с: шатающийся плюшевый столб убирают из кадра. 3-7с: ASMR-склейка фанеры 15 мм, стяжки М6 и войлока. 7-12с: мейн-кун 11 кг прыгает на «Пентхаус П-3», вода в стакане рядом не шевелится. 12-15с: выезжает чек ДДУ и оффер партии #04.",
    erid: "Реклама. ООО «КОТОСТРОЙ ДЕВЕЛОПМЕНТ», ИНН 9715000000. erid: 2VtzqwYYYYY",
  },
];
