import type { ExpertPoint, ImageAsset } from "@/types/content";

/**
 * Главный портрет: положите файл в public/images/hero/darina-main.jpg
 * Лицо не генерируется и не подменяется. Если файла нет, сайт показывает
 * архитектурную заглушку и сохраняет кадр под эту фотографию.
 * objectPosition можно сместить после того, как реальный кадр будет на месте.
 */
export const portrait: ImageAsset = {
  src: "/images/hero/darina-main.jpg",
  alt: "Дарина Линкина-Хард в графитовом жакете на фоне вертикальных деревянных реек",
  objectPosition: "center top",
  objectPositionMobile: "center top",
};

export const aboutPortrait: ImageAsset = {
  src: "/images/hero/darina-main.jpg",
  alt: "Дарина Линкина-Хард, эксперт beauty-индустрии",
  objectPosition: "center top",
  objectPositionMobile: "center top",
};

export const expertIntro = {
  index: "01",
  title: "Экспертность\nв каждой детали",
  lead: "Дарина Линкина-Хард — эксперт beauty-индустрии, автор собственных техник, преподаватель и специалист по нейросетям.",
};

export const expertPoints: ExpertPoint[] = [
  { id: "pm", title: "ТОП-мастер перманентного макияжа." },
  { id: "mn", title: "ТОП-мастер по косметическому микронидлингу." },
  { id: "author", title: "Автор собственных техник." },
  { id: "mentor", title: "Тренер, наставник, судья чемпионатов." },
  { id: "ai", title: "Специалист по нейросетям в beauty-индустрии." },
  {
    id: "assistants",
    title: "Разработчик проекта по обучению ИИ-ассистентов.",
  },
];
