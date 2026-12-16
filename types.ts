export type Lang = 'ar' | 'en';

export type ProjectCategoryKey =
  | 'erp'
  | 'enterprise'
  | 'delivery_restaurants'
  | 'ecommerce'
  | 'public_services';

export type IconName =
  | 'globe'
  | 'smartphone'
  | 'cpu'
  | 'search'
  | 'palette'
  | 'shoppingBag'
  | 'server'
  | 'userCheck'
  | 'fileText'
  | 'shieldCheck'
  | 'fileSearch'
  | 'penTool'
  | 'terminal'
  | 'checkCircle'
  | 'rocket'
  | 'building'
  | 'grid'
  | 'layers'
  | 'truckFast';

export interface Service {
  id: number;
  slug: string;
  title_ar: string;
  title_en: string;
  desc_ar: string;
  desc_en: string;
  icon: IconName;
  details_ar: string;
  details_en: string;
  features_ar: string[];
  features_en: string[];
  whyUs_ar: string;
  whyUs_en: string;
}

export interface Project {
  id: number;
  slug: string;
  title_ar: string;
  title_en: string;
  categoryKey: ProjectCategoryKey;
  category_ar: string;
  category_en: string;
  platform_ar: string;
  platform_en: string;
  availability_ar: string;
  availability_en: string;
  imageUrls: string[];
  imageUrls_en?: string[];
  videoUrl?: string;
  storeLinks?: { appStore?: string; googlePlay: string };
  demoRequest?: boolean;
  description_ar: string;
  description_en: string;
  details_ar: string;
  details_en: string;
  technologies: string[];
  features_ar: string[];
  features_en: string[];
}

export interface ProcessStep {
  id: number;
  title_ar: string;
  title_en: string;
  desc_ar: string;
  desc_en: string;
  icon: IconName;
  musnad: string;
}

export interface FaqItem {
  id: number;
  q_ar: string;
  q_en: string;
  a_ar: string;
  a_en: string;
}

export interface ClientItem {
  logo: string;
  ar: string;
  en: string;
  lightSurface?: boolean;
}

export interface TestimonialItem {
  id: number;
  name_ar: string;
  name_en: string;
  role_ar: string;
  role_en: string;
  text_ar: string;
  text_en: string;
  avatar?: string;
  symbol: string;
}
