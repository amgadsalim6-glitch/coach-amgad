import type { ContactConfig, Language, PackagePlan } from '../types/coaching';

export function sanitizeWhatsappNumber(rawPhone: string): string {
  return rawPhone.replace(/[^\d]/g, '');
}

export function buildWhatsappInquiryMessage(
  lang: Language,
  selectedPackage?: PackagePlan | null,
  customNote?: string
): string {
  const cleanNote = customNote?.trim() ?? '';

  if (selectedPackage) {
    const pkgName = selectedPackage.name[lang];
    const pkgPrice = `${selectedPackage.priceEgp.toLocaleString('en-US')} EGP`;
    const pkgDuration = selectedPackage.duration[lang];

    if (lang === 'ar') {
      const base = `مرحبًا كوتش أمجد، أرغب في الاشتراك في باقة ${pkgName} (${pkgPrice} - ${pkgDuration}) والحصول على تفاصيل البدء.`;
      return cleanNote ? `${base}\n\nملاحظات إضافية: ${cleanNote}` : base;
    }

    const base = `Hello Coach Amgad, I would like to start with the ${pkgName} package (${pkgPrice} - ${pkgDuration}). Please share the onboarding details.`;
    return cleanNote ? `${base}\n\nAdditional notes: ${cleanNote}` : base;
  }

  if (lang === 'ar') {
    const base = 'مرحبًا كوتش أمجد، أرغب في الاستفسار عن برامج المتابعة التدريبية أونلاين.';
    return cleanNote ? `${base}\n\nملاحظات إضافية: ${cleanNote}` : base;
  }

  const base = 'Hello Coach Amgad, I would like to inquire about your online fitness coaching programs.';
  return cleanNote ? `${base}\n\nAdditional notes: ${cleanNote}` : base;
}

export function buildWhatsappUrl(rawPhone: string, message: string): string {
  const digits = sanitizeWhatsappNumber(rawPhone);
  const encoded = encodeURIComponent(message);
  if (!digits) {
    return `https://wa.me/?text=${encoded}`;
  }
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function getContactWhatsappUrl(
  config: ContactConfig,
  lang: Language,
  selectedPackage?: PackagePlan | null
): string {
  const message = selectedPackage
    ? buildWhatsappInquiryMessage(lang, selectedPackage)
    : config.defaultWhatsappMessage[lang];
  const direct = config.whatsappDirectUrl?.trim();

  if (direct) {
    if (!selectedPackage) {
      return direct;
    }
    const separator = direct.includes('?') ? '&' : '?';
    return `${direct}${separator}text=${encodeURIComponent(message)}`;
  }

  return buildWhatsappUrl(config.whatsappPhoneRaw, message);
}
