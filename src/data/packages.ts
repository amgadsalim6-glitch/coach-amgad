import type { PackagePlan } from '../types/coaching';

/**
 * COACH AMGAD — COACHING PACKAGES
 * All three tiers share the exact same 90-day (3-month) coaching duration.
 * Edit names, prices, durations, labels, or features below anytime.
 */
export const PACKAGES: PackagePlan[] = [
  {
    id: 'basic',
    name: {
      en: 'BASIC',
      ar: 'BASIC',
    },
    priceEgp: 1500,
    duration: {
      en: '90 DAYS',
      ar: '90 يوم (3 شهور)',
    },
    features: {
      en: [
        'Personalized Workout Plan',
        'Customized Nutrition Plan',
        'Calories & Macros Calculation',
        'Supplement Guidance',
        'Initial Fitness Assessment',
        'Exercise Demonstration Videos',
      ],
      ar: [
        'برنامج تمرين مخصص ليك',
        'نظام غذائي محسوب حسب هدفك',
        'حساب السعرات الحرارية والماكروز',
        'إرشادات المكملات الغذائية المناسبة',
        'تقييم مبدئي لمستوى اللياقة والجسم',
        'فيديوهات شرح لأداء التمارين الصح',
      ],
    },
    ctaLabel: {
      en: 'CHOOSE THIS PLAN',
      ar: 'اشترك في الباقة',
    },
    highlighted: false,
  },
  {
    id: 'pro',
    name: {
      en: 'PRO',
      ar: 'PRO',
    },
    badge: {
      en: 'MOST POPULAR',
      ar: 'الأكثر اختيارًا',
    },
    priceEgp: 3000,
    duration: {
      en: '90 DAYS',
      ar: '90 يوم (3 شهور)',
    },
    featuresHeading: {
      en: 'EVERYTHING IN BASIC, PLUS',
      ar: 'كل مميزات باقة BASIC، بالإضافة إلى:',
    },
    features: {
      en: [
        'Everything in BASIC',
        'Weekly Check-ins',
        'Progress Tracking',
        'Workout & Nutrition Adjustments',
        'Monthly Progress Report',
        'Direct Communication for Coaching Questions',
      ],
      ar: [
        'كل مميزات باقة BASIC',
        'متابعة أسبوعية منتظمة',
        'تسجيل ومتابعة تطور المستوى',
        'تعديل التمرين والنظام الغذائي حسب التطور',
        'تقرير شهري لنتائجك وتقدمك',
        'تواصل مباشر للرد على استفسارات التدريب',
      ],
    },
    ctaLabel: {
      en: 'CHOOSE THIS PLAN',
      ar: 'اشترك في الباقة',
    },
    highlighted: true,
  },
  {
    id: 'vip',
    name: {
      en: 'VIP',
      ar: 'VIP',
    },
    priceEgp: 4500,
    duration: {
      en: '90 DAYS',
      ar: '90 يوم (3 شهور)',
    },
    featuresHeading: {
      en: 'EVERYTHING IN PRO, PLUS',
      ar: 'كل مميزات باقة PRO، بالإضافة إلى:',
    },
    features: {
      en: [
        'Everything in PRO',
        'Daily Check-ins',
        'Direct Coach Support',
        'Exercise Form Review',
        'Personalized Plan Updates',
        'Priority Support',
        'Detailed Progress Analysis',
      ],
      ar: [
        'كل مميزات باقة PRO',
        'متابعة يومية مستمرة',
        'دعم وتواصل مباشر مع الكوتش',
        'مراجعة وتصحيح أداء التمارين بالفيديو',
        'تحديثات مخصصة ومستمرة للبرنامج',
        'أولوية في الرد والدعم',
        'تحليل تفصيلي للتطور والنتائج',
      ],
    },
    ctaLabel: {
      en: 'CHOOSE THIS PLAN',
      ar: 'اشترك في الباقة',
    },
    highlighted: false,
  },
];
