export type ImageAsset = {
  /** Путь от public/. Для заглушек направлений без файла можно не указывать. */
  src?: string;
  alt: string;
  objectPosition?: string;
  objectPositionMobile?: string;
};

export type ImageTone = "wood" | "sand" | "linen" | "graphite";

export type NavItem = {
  href: string;
  label: string;
};

export type ExpertPoint = {
  id: string;
  title: string;
};

export type Direction = {
  id: string;
  index: string;
  kicker: string;
  title: string;
  description: string;
  details: string[];
  href: string;
  image: ImageAsset;
  tone: ImageTone;
};

export type PriceLine = {
  id: string;
  title: string;
  price: number;
  note?: string;
};

export type Offer = {
  id: string;
  title: string;
  description: string;
  includes: string[];
  price: number;
  benefit?: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type Zone = {
  id: string;
  index: string;
  title: string;
  text: string;
  price: number;
  priceNote: string;
  image: ImageAsset;
  tone: ImageTone;
};

export type NamedTechnique = {
  id: string;
  title: string;
  text: string;
};

export type CaseCategory = "brows" | "lips" | "eyelids" | "microneedling";

export type CaseStudy = {
  id: string;
  slug: string;
  title: string;
  category: CaseCategory;
  description: string;
  clientRequest: string;
  procedure: string;
  technique: string;
  resultDescription: string;
  beforeImage?: ImageAsset;
  afterImage?: ImageAsset;
  additionalImages: ImageAsset[];
  video?: string;
  procedureDate?: string;
  resultStage?: string;
  featured: boolean;
  published: boolean;
};

export type VideoType = "mp4" | "webm" | "youtube" | "vk";

export type VideoCategory = "brows" | "lips" | "eyelids" | "microneedling" | "vip" | "education" | "ai";

export type VideoOrientation = "portrait" | "landscape";

export type VideoItem = {
  id: string;
  title: string;
  category: VideoCategory;
  description: string;
  thumbnail?: string;
  videoUrl?: string;
  videoType?: VideoType;
  duration?: string;
  orientation?: VideoOrientation;
  featured: boolean;
  published: boolean;
};

export type PortfolioWork = {
  id: string;
  slug: string;
  title: string;
  category: CaseCategory;
  description: string;
  image: ImageAsset;
  gallery: ImageAsset[];
  featured: boolean;
  published: boolean;
};

export type ProcessStep = {
  id: string;
  index: string;
  title: string;
  text: string;
};

export type Review = {
  id: string;
  author: string;
  text: string;
  service?: string;
  published: boolean;
};

export type TariffId = "mono" | "master" | "vip";

export type TariffTheme = "sand" | "beige" | "espresso";

export type TariffGroup = {
  title: string;
  items: string[];
};

export type Installment = {
  months: number;
  monthly?: number;
  label: string;
  disclaimer: string;
};

export type Tariff = {
  id: TariffId;
  name: string;
  price: number;
  lead: string;
  theme: TariffTheme;
  groups: TariffGroup[];
  schedule: string[];
  includes: string[];
  bonuses: string[];
  installment?: Installment;
};

export type ComparisonRow = {
  label: string;
  mono: string;
  master: string;
  vip: string;
};

export type NeedleProgram = {
  id: string;
  label: string;
  title: string;
  description: string;
  rows: PriceLine[];
};

export type AdvancedProgram = {
  id: string;
  index: string;
  title: string;
  summary: string;
  items: string[];
  duration: string;
  price: number;
};

export type InquiryTopic = {
  id: string;
  label: string;
};

export type LegalSection = {
  heading: string;
  paragraphs: string[];
};

export type LegalDocument = {
  path: string;
  title: string;
  description: string;
  updated: string;
  disclaimer: string;
  sections: LegalSection[];
};

export type AiDirection = {
  id: string;
  index: string;
  title: string;
  text: string;
};

export type CmsCapability = {
  id: string;
  title: string;
  summary: string;
  source: string;
};
