import type { InquiryTopic } from "@/types/content";

/**
 * Соцсети и телефон для страницы контактов и подвала.
 * Пустая строка = пункт не показывается.
 */
export const contacts = {
  email: "darina.hard@mail.ru",
  city: "Подольск",
  street: "ул. Первомайская, д. 10",
  phone: "+7 926 102-42-16",
  phoneHref: "tel:+79261024216",
  vkUrl: "https://vk.ru/darihard",
  instagramUrl: "https://www.instagram.com/lhard.pm",
  telegramUrl: "https://t.me/dari_lh",
  whatsappUrl: "",
  mapQuery: "Подольск, ул. Первомайская, д. 10",
};

export const inquiryTopics: InquiryTopic[] = [
  { id: "permanent", label: "Перманентный макияж" },
  { id: "vip", label: "VIP Permanent" },
  { id: "microneedling", label: "Косметический микронидлинг" },
  { id: "mono", label: "Обучение — тариф Mono" },
  { id: "master", label: "Обучение — тариф Master" },
  { id: "education-vip", label: "Обучение — тариф VIP" },
  { id: "advanced", label: "Повышение квалификации" },
  { id: "ai", label: "LHARD NEIRO" },
  { id: "other", label: "Другой вопрос" },
];

export const contactPage = {
  title: "Контакты",
  description:
    "Студия DARINA HARD в Подольске: ул. Первомайская, д. 10. Запись, телефон, почта, VK, Instagram и Telegram.",
  hero: {
    index: "07",
    kicker: "Contacts",
    title: "Студия",
    text: "Адрес, телефон и социальные сети для записи и вопросов.",
  },
};

export const formCopy = {
  name: "Имя",
  phone: "Телефон",
  topic: "Услуга",
  message: "Сообщение",
  consent: "Соглашаюсь на обработку персональных данных для ответа на обращение.",
  consentLink: "Текст согласия",
  submit: "Отправить заявку",
  mailtoOpened:
    "Откроется почтовое приложение с готовым письмом на darina.hard@mail.ru. Отправьте его, чтобы завершить запись.",
  helper:
    "Заявка уходит на почту студии через ваше почтовое приложение. Можно также написать в Telegram или позвонить — контакты слева.",
};
