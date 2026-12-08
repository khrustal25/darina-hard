import type { CaseCategory, CaseStudy } from "@/types/content";

/**
 * Кейсы «до / после». Файлы: public/images/cases/
 * Пара beforeImage + afterImage обязательна для слайдера.
 */
export const cases: CaseStudy[] = [
  {
    id: "brows-ba-01",
    slug: "brows-ba-01",
    title: "Брови, заживший результат",
    category: "brows",
    description: "Сравнение до процедуры и после заживления.",
    clientRequest: "",
    procedure: "Перманентный макияж бровей",
    technique: "",
    resultDescription: "Заживший результат после одной процедуры.",
    beforeImage: { src: "/images/cases/brows/brows-ba-01-before.jpg", alt: "Брови до процедуры" },
    afterImage: { src: "/images/cases/brows/brows-ba-01-after.jpg", alt: "Брови после заживления" },
    additionalImages: [],
    procedureDate: "",
    resultStage: "1 процедура",
    featured: true,
    published: true,
  },
  {
    id: "lips-ba-01",
    slug: "lips-ba-01",
    title: "Губы",
    category: "lips",
    description: "Сравнение до и после перманентного макияжа губ.",
    clientRequest: "",
    procedure: "Перманентный макияж губ",
    technique: "",
    resultDescription: "",
    beforeImage: { src: "/images/cases/lips/lips-ba-01-before.jpg", alt: "Губы до процедуры" },
    afterImage: { src: "/images/cases/lips/lips-ba-01-after.jpg", alt: "Губы после процедуры" },
    additionalImages: [],
    resultStage: "",
    featured: false,
    published: true,
  },
  {
    id: "lips-ba-02",
    slug: "lips-ba-02",
    title: "Губы",
    category: "lips",
    description: "Сравнение до и после перманентного макияжа губ.",
    clientRequest: "",
    procedure: "Перманентный макияж губ",
    technique: "",
    resultDescription: "",
    beforeImage: { src: "/images/cases/lips/lips-ba-02-before.jpg", alt: "Губы до процедуры" },
    afterImage: { src: "/images/cases/lips/lips-ba-02-after.jpg", alt: "Губы после процедуры" },
    additionalImages: [],
    resultStage: "",
    featured: true,
    published: true,
  },
];

export const caseCategoryOrder: CaseCategory[] = ["brows", "lips", "eyelids", "microneedling"];

export const caseCategoryLabel: Record<CaseCategory, string> = {
  brows: "Брови",
  lips: "Губы",
  eyelids: "Веки",
  microneedling: "Микронидлинг",
};
