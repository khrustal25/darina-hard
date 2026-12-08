import type { NavItem } from "@/types/content";

export const navigation: NavItem[] = [
  { href: "/", label: "Главная" },
  { href: "/permanent-makeup", label: "Перманентный макияж" },
  { href: "/microneedling", label: "Микронидлинг" },
  { href: "/education", label: "Обучение" },
  { href: "/advanced", label: "Повышение квалификации" },
  { href: "/ai", label: "Нейросети" },
  { href: "/contacts", label: "Контакты" },
];

export const legalNavigation: NavItem[] = [
  { href: "/privacy", label: "Политика конфиденциальности" },
  { href: "/personal-data", label: "Обработка персональных данных" },
  { href: "/consent", label: "Согласие на обработку данных" },
];
