const rawUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const site = {
  name: "DARINA HARD",
  personName: "Дарина Линкина-Хард",
  legalName: "ИП Линкина-Хард Дарина",
  inn: "772765975294",
  title: "DARINA HARD — Дарина Линкина-Хард",
  description:
    "Перманентный макияж, косметический микронидлинг, профессиональное обучение и современные инструменты искусственного интеллекта. Подольск.",
  url: rawUrl.replace(/\/$/, ""),
  locale: "ru_RU",
  motto: ["Эстетика.", "Мастерство.", "Технологии."],
  kicker: "Beauty / Education / Innovation",
} as const;

export const installmentDisclaimer =
  "Условия рассрочки должны быть подтверждены перед публикацией и не являются публичной офертой до отдельного согласования.";
