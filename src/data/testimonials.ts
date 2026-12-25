import type { WhatsappReviewItem } from '../types/coaching';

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
  { id: 'whatsapp-review-01', isPlaceholder: false, filename: '/images/whatsapp-reviews/review-01.jpeg' },
  { id: 'whatsapp-review-02', isPlaceholder: false, filename: '/images/whatsapp-reviews/review-02.jpeg' },
  { id: 'whatsapp-review-03', isPlaceholder: false, filename: '/images/whatsapp-reviews/review-03.jpeg' },
  { id: 'whatsapp-review-04', isPlaceholder: false, filename: '/images/whatsapp-reviews/review-04.jpeg' },
  { id: 'whatsapp-review-05', isPlaceholder: false, filename: '/images/whatsapp-reviews/review-05.jpeg' },
  { id: 'whatsapp-review-06', isPlaceholder: false, filename: '/images/whatsapp-reviews/review-06.jpeg' },
  { id: 'whatsapp-review-07', isPlaceholder: false, filename: '/images/whatsapp-reviews/review-07.jpeg' },
  { id: 'whatsapp-review-08', isPlaceholder: false, filename: '/images/whatsapp-reviews/review-08.png' },
  { id: 'whatsapp-review-09', isPlaceholder: false, filename: '/images/whatsapp-reviews/review-09.png' },
];
