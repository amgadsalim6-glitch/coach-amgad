import type { ContactConfig } from '../types/coaching';

/**
 * CONFIGURABLE CONTACT & SOCIAL LINKS
 * Update the URLs or WhatsApp link/number below anytime.
 */
export const CONTACT_CONFIG: ContactConfig = {
  whatsappDirectUrl: 'https://wa.me/message/DBDJ5IW7JLDFE1',
  // Optional fallback if switching to a phone number (country code + digits, e.g. "2010XXXXXXXX")
  whatsappPhoneRaw: '',
  instagramUrl:
    'https://www.instagram.com/coach_4mgad?hvrq=cTZpZXR1MHdvN3cz&utm_source=qr',
  tiktokUrl: 'https://www.tiktok.com/@coach_4mgad?_r=1&_t=ZS-9C0bwg8Vf4n',
  facebookUrl: 'https://www.facebook.com/share/1FQmiK1Vq1/?mibextid=wwXIfr',
  defaultWhatsappMessage: {
    en: 'Hello Coach Amgad, I want to start my 90-day online coaching transformation.',
    ar: 'مرحبًا كوتش أمجد، أرغب في بدء التدريب أونلاين لمدة 90 يومًا.',
  },
};
