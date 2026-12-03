export type AidaStage = "A1" | "I" | "D" | "A2";

export interface XRayBlockMeta {
  sectionId: string;
  blockNumber: number;
  stage: AidaStage;
  stageBadge: string;
  stageLabel: string;
  title: string;
  trigger: string;
  metricFocus: string;
  rubricRef: string;
}

export interface RubricChecklistItem {
  num: number;
  title: string;
  status: string;
  where: string;
  targetTab?: "xray" | "crm" | "mediaplan";
  sectionId?: string;
}

export const XRAY_BLOCKS: Record<string, XRayBlockMeta> = {
  hero: {
    sectionId: "hero",
    blockNumber: 1,
    stage: "A1",
    stageBadge: "A · ATTENTION",
    stageLabel: "Внимание",
    title: "Первый экран и шапка",
    trigger: "Разрыв шаблона (элитный ЖК + невозмутимый кот), честная конкретика 15 мм / 14 кг / 7 мин и чёткий первый CTA.",
    metricFocus: "Снижение отказов (Bounce Rate) и удержание первых 5 секунд",
    rubricRef: "Слайды 11-14: обложка, шапка, заголовок, подзаголовок, первый CTA",
  },
  configurator: {
    sectionId: "configurator",
    blockNumber: 2,
    stage: "I",
    stageBadge: "I · INTEREST",
    stageLabel: "Интерес",
    title: "Демонстрация продукта и конфигуратор",
    trigger: "Микро-вовлечение (Foot-in-the-Door): выбор планировки, шпона, войлока и переключение Фото <-> Чертёж CAD формируют чувство владения до чекаута.",
    metricFocus: "Глубина взаимодействия и переход к расчёту (микроцель Метрики)",
    rubricRef: "Слайд 15: демонстрация продукта, готовые наборы, интерактив",
  },
  reality: {
    sectionId: "reality",
    blockNumber: 3,
    stage: "I",
    stageBadge: "I -> D · INTEREST",
    stageLabel: "Интерес -> Желание",
    title: "Сравнение «До / После» и инженерные преимущества",
    trigger: "Контрастный эффект и избегание потерь: наглядная замена плюшевого столба на архитектурный монолит + 5 измеримых ТТХ.",
    metricFocus: "Рациональное обоснование цены и снятие сомнений по устойчивости",
    rubricRef: "Слайд 16: преимущества и отличие от конкурентов",
  },
  pricing: {
    sectionId: "pricing",
    blockNumber: 4,
    stage: "D",
    stageBadge: "D · DESIRE",
    stageLabel: "Желание",
    title: "Тарифы, экономика владения и честная срочность",
    trigger: "Якорение цены через TCO на 36 месяцев (508 ₽/мес) + реальная ограниченность производственного цикла (Партия #04: 11 из 48 лотов).",
    metricFocus: "Рост среднего чека (AOV) за счёт прозрачного сравнения и доп-опций",
    rubricRef: "Слайд 17: блок с ценами и честной срочностью партии",
  },
  trust: {
    sectionId: "trust",
    blockNumber: 5,
    stage: "D",
    stageBadge: "D · DESIRE",
    stageLabel: "Желание и доверие",
    title: "Акты приёмки (отзывы) и FAQ",
    trigger: "Контекстное социальное доказательство с фильтром по породе/весу кота + честное снятие страхов (коробка, чистка войлока, возврат 14 дней).",
    metricFocus: "Снижение тревожности перед заявкой, рост конверсии CR1",
    rubricRef: "Слайд 18 и 22: блок с отзывами, гарантии и ответы на возражения",
  },
  process: {
    sectionId: "process",
    blockNumber: 6,
    stage: "D",
    stageBadge: "D -> A · DESIRE",
    stageLabel: "Прозрачность сделки",
    title: "Схема работы (4 шага заселения)",
    trigger: "Полная предсказуемость логистики (бронь 24ч -> сверка -> СДЭК -> сборка за 7 мин) убирает скрытое трение.",
    metricFocus: "Доведение тёплого посетителя до лид-формы",
    rubricRef: "Слайд 19: схема работы от заявки до получения",
  },
  contract: {
    sectionId: "contract",
    blockNumber: 7,
    stage: "A2",
    stageBadge: "A · ACTION",
    stageLabel: "Целевое действие",
    title: "Лид-форма ДДУ и печатный сертификат",
    trigger: "Минимум полей (3), снятие риска рядом с кнопкой («денег не списываем, 14 дней возврат»), конкретный CTA и мгновенная эмоциональная награда (термочек ДДУ + PNG).",
    metricFocus: "Макроцель CR1 (конверсия в заявку) и передача лида в CRM",
    rubricRef: "Слайд 20: контрастный CTA с понятным результатом + захват лида",
  },
  contacts: {
    sectionId: "contacts",
    blockNumber: 8,
    stage: "A2",
    stageBadge: "A · ACTION",
    stageLabel: "Доверие и контакты",
    title: "Контакты, шоурум и соцсети",
    trigger: "Развиртуализация бренда: живой адрес на Хлебозаводе, часы работы, прямая связь в Telegram и почта подтверждают реальность компании.",
    metricFocus: "Доверие, оффлайн-визиты в шоурум и переходы в соцсети",
    rubricRef: "Слайд 21: контакты, адрес, мессенджеры и соцсети",
  },
};

export const RUBRIC_11_CHECKLIST: RubricChecklistItem[] = [
  { num: 1, title: "Выбор темы и названия лендинга", status: "Выполнено", where: "КОТОСТРОЙ · Партия #04 (новизна, уникальность, срочность)", sectionId: "hero" },
  { num: 2, title: "Создание e-mail и канала обратной связи", status: "Выполнено", where: "sales@kotostroy.ru + Telegram @kotostroy_dom", sectionId: "contacts" },
  { num: 3, title: "Платформа и хостинг сайта", status: "Выполнено", where: "Кастомный Next.js 16 + React 19 (разрешена любая платформа)", sectionId: "hero" },
  { num: 4, title: "Проектирование прототипа по AIDA", status: "Выполнено", where: "8 блоков A->I->D->A + живой оверлей AIDA X-Ray", sectionId: "hero" },
  { num: 5, title: "Разработка функциональных блоков и контента", status: "Выполнено", where: "Конфигуратор CAD, До/После, TCO, отзывы, FAQ, ДДУ, контакты", sectionId: "configurator" },
  { num: 6, title: "Подготовка к запуску в Яндексе (Метрика + UTM)", status: "Выполнено", where: "Сквозной захват UTM-меток в Zustand и запись в CRM", targetTab: "crm" },
  { num: 7, title: "Планирование бюджета и KPI Яндекс Директа", status: "Выполнено", where: "3 сценария, НДС 22%, Wordstat + VCG 62-85, CTR/CPC/CR/CPO/ROMI", targetTab: "mediaplan" },
  { num: 8, title: "Настройка кампаний Поиск и РСЯ", status: "Выполнено", where: "12 ключей, 30 минус-слов, 2 объявления Поиска + макет РСЯ", targetTab: "mediaplan" },
  { num: 9, title: "Выбор каналов соцсетей и видео (РФ 2026)", status: "Выполнено", where: "Telegram-посевы (erid) + VK Клипы + Shorts (учтён ФЗ № 72-ФЗ)", targetTab: "mediaplan" },
  { num: 10, title: "Разработка контента для соцсетей и видео", status: "Выполнено", where: "Готовый нативный пост Telegram и раскадровка клипа 15 сек", targetTab: "mediaplan" },
  { num: 11, title: "Настройка CRM для приёма лидов с лендинга", status: "Выполнено", where: "Живой API /api/leads + таблица статусов + экспорт CSV", targetTab: "crm" },
];
