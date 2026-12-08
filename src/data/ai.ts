import type { AiDirection, ImageAsset, VideoItem } from "@/types/content";

export const aiPage = {
  name: "LHARD NEIRO",
  title: "LHARD NEIRO",
  description:
    "LHARD NEIRO — нейросети для beauty-индустрии: ИИ-ассистенты, нейрофотосессии, контент и применение ИИ в работе мастера. Стоимость программы публикуется отдельно.",
  hero: {
    index: "06",
    kicker: "Lhard Neiro",
    title: "Технологии,\nкоторые расширяют\nвозможности",
    text: "Направление нейросетей внутри практики DARINA HARD. Состав курса, стоимость и результаты здесь не заявлены: их можно запросить отдельно.",
    image: {
      src: "/images/ai/neiro-01.jpg",
      alt: "Визуал направления LHARD NEIRO — нейросети для beauty-индустрии",
    },
  },
  note: "Страница описывает направления. Цены, программа и обещания результата будут опубликованы только после отдельной подготовки.",
};

export const aiGallery: ImageAsset[] = [
  {
    src: "/images/ai/neiro-01.jpg",
    alt: "Визуал LHARD NEIRO — синтез эстетики и технологий",
  },
  {
    src: "/images/ai/neiro-02.jpg",
    alt: "Визуал LHARD NEIRO — человек и нейросеть",
  },
];

export const aiVideos: VideoItem[] = [
  {
    id: "ai-neiro-01",
    title: "LHARD NEIRO",
    category: "ai",
    description: "",
    thumbnail: "/videos/ai-neiro-01.jpg",
    videoUrl: "/videos/ai-neiro-01.mp4",
    videoType: "mp4",
    orientation: "portrait",
    featured: false,
    published: true,
  },
];

export const aiDirections: AiDirection[] = [
  {
    id: "beauty",
    index: "01",
    title: "Нейросети в beauty-индустрии",
    text: "Как инструменты искусственного интеллекта входят в ежедневную работу мастера: от подготовки материалов до организации практики.",
  },
  {
    id: "assistants",
    index: "02",
    title: "ИИ-ассистенты",
    text: "Персональные ассистенты для профессиональной деятельности. Дарина разрабатывает проект по их обучению.",
  },
  {
    id: "photo",
    index: "03",
    title: "Нейрофотосессии",
    text: "Съёмка с участием нейросетей. В формате VIP Permanent нейрофотосессия и 10 кадров входят в процедуру. Учебные тарифы описывают её отдельно.",
  },
  {
    id: "content",
    index: "04",
    title: "Создание контента",
    text: "Применение ИИ при подготовке профессиональных материалов. Конкретный состав занятий на этой странице не фиксируется.",
  },
  {
    id: "practice",
    index: "05",
    title: "Применение ИИ в профессиональной деятельности",
    text: "Связка технологии с ремеслом: чтобы инструмент оставался частью практики, а не отдельным аттракционом.",
  },
];
