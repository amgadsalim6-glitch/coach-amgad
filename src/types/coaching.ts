export type Language = 'en' | 'ar';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface LocalizedList {
  en: string[];
  ar: string[];
}

export interface DrawerLinkItem {
  id: string;
  href: string;
  label: LocalizedText;
}

export interface TermItem {
  number: string;
  text: LocalizedText;
}

export interface StatisticItem {
  id: string;
  value: LocalizedText;
  label: LocalizedText;
}

export interface TransformationPhoto {
  id: string;
  isPlaceholder?: boolean;
  src: string;
  label: LocalizedText;
}

export interface WhatsappReviewItem {
  id: string;
  filename: string;
  caption?: LocalizedText;
  isPlaceholder?: boolean;
}

export type PackageTierId = 'basic' | 'pro' | 'vip';

export interface PackagePlan {
  id: PackageTierId;
  name: LocalizedText;
  badge?: LocalizedText;
  priceEgp: number;
  duration: LocalizedText;
  featuresHeading?: LocalizedText;
  features: LocalizedList;
  ctaLabel: LocalizedText;
  highlighted?: boolean;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface ContactConfig {
  whatsappDirectUrl?: string;
  whatsappPhoneRaw: string;
  instagramUrl: string;
  tiktokUrl: string;
  facebookUrl: string;
  defaultWhatsappMessage: LocalizedText;
}
