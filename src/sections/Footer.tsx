import { Facebook, Instagram, MessageCircle } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { CONTACT_CONFIG } from '../data/contact';
import { getTranslations } from '../i18n';
import type { Language } from '../types/coaching';
import { getContactWhatsappUrl } from '../utils/whatsapp';

interface FooterProps {
  lang: Language;
  onOpenTerms: () => void;
}

export function Footer({ lang, onOpenTerms }: FooterProps) {
  const t = getTranslations(lang);
  const year = new Date().getFullYear();
  const whatsappUrl = getContactWhatsappUrl(CONTACT_CONFIG, lang);

  return (
    <footer
      id="contact"
      className="bg-[#061B32] text-[#F4F8FC] py-14 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center gap-8">
        <BrandLogo size="lg" />

        {/* Social Media Icons Only */}
        <div
          aria-label="Social Media"
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href={CONTACT_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.footer.socialLabels.instagram}
            className="inline-flex items-center justify-center w-12 h-12 rounded-xl border border-[#39D5F5]/30 bg-[#092642] text-[#F4F8FC] hover:bg-[#39D5F5] hover:text-[#061B32] hover:border-[#39D5F5] transition-colors"
          >
            <Instagram className="w-5 h-5" />
          </a>

          <a
            href={CONTACT_CONFIG.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.footer.socialLabels.tiktok}
            className="inline-flex items-center justify-center w-12 h-12 rounded-xl border border-[#39D5F5]/30 bg-[#092642] text-[#F4F8FC] hover:bg-[#39D5F5] hover:text-[#061B32] hover:border-[#39D5F5] transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="w-5 h-5 fill-current"
            >
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
            </svg>
          </a>

          <a
            href={CONTACT_CONFIG.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.footer.socialLabels.facebook}
            className="inline-flex items-center justify-center w-12 h-12 rounded-xl border border-[#39D5F5]/30 bg-[#092642] text-[#F4F8FC] hover:bg-[#39D5F5] hover:text-[#061B32] hover:border-[#39D5F5] transition-colors"
          >
            <Facebook className="w-5 h-5" />
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.footer.socialLabels.whatsapp}
            className="inline-flex items-center justify-center w-12 h-12 rounded-xl border border-[#39D5F5]/30 bg-[#092642] text-[#F4F8FC] hover:bg-[#39D5F5] hover:text-[#061B32] hover:border-[#39D5F5] transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
          </a>
        </div>

        {/* Terms Review Link & Copyright */}
        <div className="pt-6 border-t border-[#39D5F5]/15 w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#F4F8FC]/65">
          <p>
            © <span className="tabular-nums">{year}</span> {t.footer.copyright}
          </p>
          <button
            type="button"
            onClick={onOpenTerms}
            className="text-[#8CEBFF] hover:text-[#39D5F5] transition-colors cursor-pointer"
          >
            {t.footer.termsLink}
          </button>
        </div>
      </div>
    </footer>
  );
}
