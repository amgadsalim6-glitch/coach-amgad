import type { TransformationPhoto } from '../types/coaching';

/**
 * CLIENT TRANSFORMATIONS — PHOTOS ONLY
 *
 * How to add transformation photos:
 * 1. Place your image files in:
 *      public/images/transformations/
 *    Example:
 *      public/images/transformations/transformation-01.jpg
 * 2. Update the entries below with `isPlaceholder: false` and
 *    `src: '/images/transformations/transformation-01.jpg'`.
 */
export const TRANSFORMATIONS: TransformationPhoto[] = [
  {
    id: 'transformation-01',
    isPlaceholder: false,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_10.18.49_PM_b92ef05b.jpeg',
    label: {
      en: 'Client Transformation 01',
      ar: 'تحول عميل 01',
    },
  },
  {
    id: 'transformation-02',
    isPlaceholder: false,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_10.20.05_PM_da352768.jpeg',
    label: {
      en: 'Client Transformation 02',
      ar: 'تحول عميل 02',
    },
  },
  {
    id: 'transformation-03',
    isPlaceholder: false,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_10.20.36_PM_0327d1a3.jpeg',
    label: {
      en: 'Client Transformation 03',
      ar: 'تحول عميل 03',
    },
  },
  {
    id: 'transformation-04',
    isPlaceholder: false,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_10.19.38_PM_36e8ac4e.jpeg',
    label: {
      en: 'Client Transformation 04',
      ar: 'تحول عميل 04',
    },
  },
];
