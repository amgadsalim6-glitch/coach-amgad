import { MARQUEE_PHRASES } from '../data/siteContent';
import type { Language } from '../types/coaching';

interface MotivationalMarqueeProps {
  lang: Language;
}

export function MotivationalMarquee({ lang }: MotivationalMarqueeProps) {
  const phrases = MARQUEE_PHRASES[lang];
  const isRtl = lang === 'ar';

  return (
    <section
      aria-label={lang === 'ar' ? 'عبارات تحفيزية' : 'Motivational Strip'}
      className="w-full overflow-hidden bg-[#061B32] border-b border-[#39D5F5]/18 py-4 sm:py-5 select-none"
    >
      <div
        className={`flex w-max items-center ${
          isRtl ? 'animate-marquee-rtl' : 'animate-marquee-ltr'
        }`}
      >
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1 ? true : undefined}
            className="flex items-center shrink-0"
          >
            {phrases.map((phrase, idx) => (
              <div
                key={`${dupIndex}-${idx}`}
                className="flex items-center shrink-0"
              >
                <span className="font-display text-lg sm:text-2xl font-extrabold uppercase tracking-[0.14em] text-[#F4F8FC] whitespace-nowrap px-5 sm:px-7">
                  {phrase}
                </span>
                <span
                  aria-hidden="true"
                  className="text-[#39D5F5] text-base sm:text-xl font-bold"
                >
                  •
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
