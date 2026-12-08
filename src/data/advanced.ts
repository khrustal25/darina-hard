import { installmentDisclaimer } from "@/data/site";
import type { AdvancedProgram } from "@/types/content";

export const advancedPage = {
  title: "Повышение квалификации",
  description:
    "Короткие программы повышения квалификации: разбор ошибок и новая техника. Один день или комплекс из двух дней.",
  hero: {
    index: "05",
    kicker: "Advanced",
    title: "Совершенствование\nмастерства",
    text: "Две однодневные программы и комплекс на два дня. Состав ограничен тем, что входит в обучение, без дополнительных обещаний.",
  },
};

export const advancedPrograms: AdvancedProgram[] = [
  {
    id: "find-problem",
    index: "01",
    title: "Найти проблему",
    summary: "Разбор текущей работы и постановка руки.",
    items: [
      "Разбор ошибок.",
      "Разбор штриха.",
      "Постановка руки.",
      "Работа на латексе.",
      "Отработка на модели.",
    ],
    duration: "1 день",
    price: 30000,
  },
  {
    id: "new-technique",
    index: "02",
    title: "Новая техника",
    summary: "Одна техника на выбор.",
    items: [
      "Брови в краске.",
      "Губы «Помада».",
      "Стрелки с растушёвкой.",
      "Теория.",
      "Отработка на латексе.",
      "Отработка на модели.",
    ],
    duration: "1 день",
    price: 30000,
  },
];

export const advancedBundle = {
  title: "Комплекс",
  summary: "Найти проблему и новая техника.",
  duration: "2 дня",
  price: 50000,
  installment: {
    label: "Рассрочка до 6 месяцев.",
    disclaimer: installmentDisclaimer,
  },
  bonusTitle: "Бонус при оплате без рассрочки",
  bonuses: [
    "Материал по улучшению клиентского сервиса.",
    "Чек-лист запуска сарафанного радио.",
  ],
};
