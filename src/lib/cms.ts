import type { CmsCapability } from "@/types/content";

/**
 * Архитектурный контракт на будущее (не используется в публичном сайте).
 * Сейчас весь контент — локальные файлы src/data через src/lib/content.ts.
 * Админ-панель и внешняя БД на этом этапе не подключены.
 */
export const studio = {
  name: "DARINA HARD STUDIO",
  status: "Не подключена",
  storage: "Источник контента — файлы в src/data.",
} as const;

export const studioCapabilities: CmsCapability[] = [
  {
    id: "cases",
    title: "Кейсы",
    summary: "Сравнение до/после. Пара фотографий и публикация кейса.",
    source: "src/data/cases.ts → public/images/cases/",
  },
  {
    id: "portfolio",
    title: "Готовые работы",
    summary: "Фотографии результата без слайдера до/после.",
    source: "src/data/portfolio.ts → public/images/portfolio/",
  },
  {
    id: "photos",
    title: "Фотографии бренда",
    summary: "Портрет, направления и карточки процедур (не портфолио).",
    source: "public/images/{hero,beauty,ai,procedures,microneedling}",
  },
  {
    id: "videos",
    title: "Видео",
    summary: "MP4 процедур и LHARD NEIRO. Обложка рядом с роликом в public/videos/. playsInline для мобильных. Звук не стартует сам.",
    source: "src/data/videos.ts (+ ai.ts) → public/videos/",
  },
  {
    id: "prices",
    title: "Цены",
    summary: "Прайс процедур, комплексов и микронидлинга.",
    source: "src/data/services.ts",
  },
  {
    id: "tariffs",
    title: "Тарифы",
    summary: "Обучение и повышение квалификации.",
    source: "src/data/courses.ts и src/data/advanced.ts",
  },
  {
    id: "reviews",
    title: "Отзывы",
    summary: "Публикация только согласованных текстов.",
    source: "src/data/reviews.ts",
  },
  {
    id: "texts",
    title: "Тексты",
    summary: "Заголовки, описания и ответы на вопросы.",
    source: "src/data/expert.ts, services.ts, ai.ts",
  },
  {
    id: "contacts",
    title: "Контакты",
    summary: "Почта, адрес, Telegram и WhatsApp.",
    source: "src/data/contacts.ts",
  },
];
