import { Reveal } from '../components/Reveal';
import { CONTACT_CONFIG } from '../data/contact';
import { getTranslations } from '../i18n';
import type { Language } from '../types/coaching';
import { getContactWhatsappUrl } from '../utils/whatsapp';

interface FinalCtaSectionProps {
  lang: Language;
}

export function FinalCtaSection({ lang }: FinalCtaSectionProps) {
  const t = getTranslations(lang);
  const whatsappUrl = getContactWhatsappUrl(CONTACT_CONFIG, lang);

  return (
    <section className="relative py-24 sm:py-32 bg-[#092642] border-b border-[#39D5F5]/15 overflow-hidden px-4 sm:px-6 lg:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-cyan-glow"
      />

      <Reveal className="relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F4F8FC] uppercase leading-[1.05] text-balance">
          {t.finalCta.headline}
        </h2>

        <p className="mt-5 text-base sm:text-xl text-[#8CEBFF]/90">
          {t.finalCta.supporting}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-[#39D5F5] text-[#061B32] font-display text-lg sm:text-xl font-extrabold tracking-wider uppercase hover:bg-[#8CEBFF] transition-colors shadow-[0_12px_36px_rgba(57,213,245,0.28)] min-h-[52px] whitespace-nowrap"
          >
            {t.finalCta.primaryCta}
          </a>

          <a
            href="#packages"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl border border-[#39D5F5]/55 bg-[#061B32]/80 text-[#F4F8FC] font-display text-lg sm:text-xl font-bold tracking-wider uppercase hover:border-[#39D5F5] hover:text-[#39D5F5] transition-colors min-h-[52px] whitespace-nowrap"
          >
            {t.finalCta.secondaryCta}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
