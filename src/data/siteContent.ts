import type { DrawerLinkItem, LocalizedList, TermItem } from '../types/coaching';

/**
 * Increment TERMS_VERSION whenever terms change.
 * Any visitor who accepted an older version will see the Terms modal again.
 */
export const TERMS_VERSION = '2026.1';

/**
 * Hero background photos displayed side-by-side on tablet/laptop
 * and smoothly crossfaded on mobile screens.
 */
export const HERO_BACKGROUND_IMAGES = [
  {
    src: '/assets/aistudio/hhhhhh_ba87f3bf.jpeg',
    alt: 'Coach Amgad standing on stage wearing championship medal',
    objectPosition: '50% 42%',
  },
  {
    src: '/assets/aistudio/joljljjljjlj_fb3720a3.jpeg',
    alt: 'Coach Amgad front double biceps bodybuilding pose with medal',
    objectPosition: '50% 44%',
  },
] as const;

export const HERO_IMAGE_PATH = HERO_BACKGROUND_IMAGES[0].src;

export const DRAWER_LINKS: DrawerLinkItem[] = [
  { id: 'home', href: '#home', label: { en: 'Home', ar: 'الرئيسية' } },
  {
    id: 'transformations',
    href: '#transformations',
    label: { en: 'Transformations', ar: 'النتائج' },
  },
  {
    id: 'testimonials',
    href: '#testimonials',
    label: { en: 'Testimonials', ar: 'قالوا عنا' },
  },
  {
    id: 'packages',
    href: '#packages',
    label: { en: 'Packages', ar: 'الباقات' },
  },
  {
    id: 'faq',
    href: '#faq',
    label: { en: 'FAQ', ar: 'الأسئلة الشائعة' },
  },
  {
    id: 'contact',
    href: '#contact',
    label: { en: 'Contact', ar: 'تواصل معنا' },
  },
];

export const MARQUEE_PHRASES: LocalizedList = {
  en: [
    'NO EXCUSES',
    'STAY DISCIPLINED',
    'TRUST THE PROCESS',
    'CONSISTENCY WINS',
    'STRONGER EVERY DAY',
    'COMMITMENT',
    'DISCIPLINE',
    'NO LIMITS',
  ],
  ar: [
    'بدون أعذار',
    'التزم',
    'ثق في الرحلة',
    'الاستمرارية تصنع الفرق',
    'أقوى كل يوم',
    'الالتزام',
    'الانضباط',
    'مفيش حدود',
  ],
};

export const TERMS_ITEMS: TermItem[] = [
  {
    number: '1',
    text: {
      en: 'All coaching packages last 3 months (90 days).',
      ar: 'مدة جميع باقات التدريب 3 أشهر (90 يومًا).',
    },
  },
  {
    number: '2',
    text: {
      en: 'Results vary depending on individual commitment, training, nutrition, and consistency. No specific results are guaranteed.',
      ar: 'تختلف النتائج حسب الالتزام الفردي والتدريب والتغذية والاستمرارية، ولا يمكن ضمان نتائج محددة.',
    },
  },
  {
    number: '3',
    text: {
      en: 'Once coaching has started, personalized plans have been delivered, and follow-up has begun, payments are non-refundable, subject to applicable laws.',
      ar: 'بمجرد بدء التدريب وتسليم الخطط المخصصة وبدء المتابعة، تكون المدفوعات غير قابلة للاسترداد وفقًا للقوانين المعمول بها.',
    },
  },
  {
    number: '4',
    text: {
      en: 'Clients must follow coaching instructions and communicate with the coach about questions or difficulties.',
      ar: 'يلتزم العميل باتباع تعليمات التدريب والتواصل مع الكوتش بخصوص أي استفسارات أو صعوبات.',
    },
  },
  {
    number: '5',
    text: {
      en: 'Clients must disclose relevant injuries or health restrictions before starting.',
      ar: 'يلتزم العميل بالإفصاح عن أي إصابات أو قيود صحية ذات صلة قبل بدء التدريب.',
    },
  },
];
