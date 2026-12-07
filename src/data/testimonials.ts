import type { WhatsappReviewItem } from '../types/coaching';

/**
 * WHATSAPP TESTIMONIALS GALLERY (IMAGES ONLY)
 *
 * How to add a new WhatsApp review screenshot:
 * 1. Save your screenshot image inside:
 *      public/images/whatsapp-reviews/
 *    Example:
 *      public/images/whatsapp-reviews/review-01.png
 * 2. Update `filename` below (and set `isPlaceholder: false`, or remove `isPlaceholder`),
 *    with an optional `caption` in English / Arabic.
 */
export const WHATSAPP_REVIEWS_DIR = '/images/whatsapp-reviews/';

export function getWhatsappReviewImageSrc(filename: string): string {
  const cleaned = filename.trim().replace(/^\/+/, '');
  if (!cleaned) return '';
  if (
    cleaned.startsWith('assets/') ||
    cleaned.startsWith('images/whatsapp-reviews/')
  ) {
    return `/${cleaned}`;
  }
  return `${WHATSAPP_REVIEWS_DIR}${cleaned}`;
}

export const WHATSAPP_REVIEWS: WhatsappReviewItem[] = [
  {
    id: 'whatsapp-review-01',
    isPlaceholder: false,
    filename:
      '/assets/aistudio/WhatsApp_Image_2026-12-06_at_11.25.18_PM_6e599bae.jpeg',
  },
  {
    id: 'whatsapp-review-02',
    isPlaceholder: false,
    filename:
      '/assets/aistudio/WhatsApp_Image_2026-12-06_at_11.28.58_PM_aafe9255.jpeg',
  },
  {
    id: 'whatsapp-review-03',
    isPlaceholder: false,
    filename:
      '/assets/aistudio/WhatsApp_Image_2026-12-06_at_11.35.01_PM_fcde7ce8.jpeg',
  },
  {
    id: 'whatsapp-review-04',
    isPlaceholder: false,
    filename:
      '/assets/aistudio/WhatsApp_Image_2026-12-06_at_11.44.22_PM_632202cc.jpeg',
  },
  {
    id: 'whatsapp-review-05',
    isPlaceholder: false,
    filename: '/assets/aistudio/_____2cd3aa96.jpeg',
  },
  {
    id: 'whatsapp-review-06',
    isPlaceholder: false,
    filename: '/assets/aistudio/WhatsApp______4e5b25b7.jpeg',
  },
];
