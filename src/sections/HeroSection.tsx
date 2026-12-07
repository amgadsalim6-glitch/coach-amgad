import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { HERO_BACKGROUND_IMAGES } from '../data/siteContent';
import { getTranslations } from '../i18n';
import type { Language } from '../types/coaching';

interface HeroSectionProps {
  lang: Language;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const [failedIndices, setFailedIndices] = useState<Record<number, boolean>>({});
  const [mobileSlideIndex, setMobileSlideIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const t = getTranslations(lang);

  useEffect(() => {
    if (prefersReducedMotion || HERO_BACKGROUND_IMAGES.length <= 1) {
      return;
    }

    const interval = window.setInterval(() => {
      setMobileSlideIndex((prev) => (prev + 1) % HERO_BACKGROUND_IMAGES.length);
    }, 5200);

    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-end sm:items-center justify-center overflow-hidden bg-[#061B32] px-4 sm:px-6 lg:px-8 pt-24 pb-16 sm:pt-20"
    >
      {/* Responsive Dual-Image Background Stage + Contrast/Brightness Grading */}
      <div
        dir="ltr"
        className="absolute inset-0 z-0 grid grid-cols-1 md:grid-cols-2 grid-rows-[minmax(0,1fr)] overflow-hidden bg-[#061B32]"
      >
        {HERO_BACKGROUND_IMAGES.map((photo, index) => {
          const isFailed = Boolean(failedIndices[index]);
          const isMobileActive = mobileSlideIndex === index;
          const framingClasses =
            index === 0
              ? 'origin-[50%_58%] sm:origin-[50%_48%] scale-[1.24] sm:scale-[1.26] md:scale-[1.16] lg:scale-[1.34] xl:scale-[1.36]'
              : 'origin-[50%_62%] sm:origin-[50%_54%] scale-[1.32] sm:scale-[1.34] md:scale-[1.26] lg:scale-[1.48] xl:scale-[1.52]';

          return (
            <div
              key={photo.src}
              className={`relative w-full h-full overflow-hidden col-start-1 row-start-1 transition-opacity duration-1000 ease-out ${
                index === 0 ? 'md:col-start-1' : 'md:col-start-2'
              } ${isMobileActive ? 'opacity-100' : 'opacity-0 md:opacity-100'}`}
            >
              {!isFailed ? (
                <img
                  src={photo.src}
                  alt={photo.alt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedIndices((prev) => ({
                      ...prev,
                      [index]: true,
                    }))
                  }
                  style={{ objectPosition: photo.objectPosition }}
                  className={`w-full h-full object-cover brightness-[0.76] contrast-[1.18] saturate-[0.78] select-none pointer-events-none ${framingClasses}`}
                />
              ) : (
                <div className="w-full h-full bg-[#061B32]" />
              )}
            </div>
          );
        })}

        {/* Multi-layer Dark Navy Scrims & Cyan Lighting for High Readability Across Devices */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none hero-vertical-scrim" />
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 pointer-events-none hero-split-scrim"
        />
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none hero-radial-scrim" />
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none hero-cyan-glow" />
      </div>

      {/* Centered Hero Composition */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center px-1 sm:px-4 mb-2 sm:mb-0"
      >
        <p className="text-xs sm:text-sm font-bold tracking-[0.22em] uppercase text-[#8CEBFF] mb-3 sm:mb-4 drop-shadow-[0_2px_12px_rgba(6,27,50,0.95)]">
          {t.hero.sinceLabel}
        </p>

        <h1
          dir="ltr"
          className="font-display font-extrabold uppercase tracking-[0.09em] text-[3.1rem] sm:text-7xl lg:text-8xl leading-[0.95] text-[#F4F8FC] drop-shadow-[0_6px_28px_rgba(6,27,50,0.95)]"
        >
          <span>COACH </span>
          <span className="text-[#39D5F5]">AMGAD</span>
        </h1>

        <p className="mt-4 sm:mt-5 font-display text-xl sm:text-3xl md:text-4xl lg:text-[2.65rem] font-bold tracking-wide text-[#F4F8FC] text-balance leading-[1.18] max-w-3xl drop-shadow-[0_4px_22px_rgba(6,27,50,0.96)]">
          {t.hero.headline}
        </p>

        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
          <a
            href="#packages"
            className="inline-flex items-center justify-center px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl bg-[#39D5F5] text-[#061B32] font-display text-base sm:text-xl font-extrabold tracking-wider uppercase hover:bg-[#8CEBFF] transition-colors shadow-[0_12px_36px_rgba(57,213,245,0.34)] min-h-[50px] sm:min-h-[52px] whitespace-nowrap"
          >
            {t.hero.primaryCta}
          </a>

          <a
            href="#packages"
            className="inline-flex items-center justify-center px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl border border-[#39D5F5]/65 bg-[#061B32]/80 backdrop-blur-md text-[#F4F8FC] font-display text-base sm:text-xl font-bold tracking-wider uppercase hover:border-[#39D5F5] hover:text-[#39D5F5] transition-colors shadow-[0_10px_28px_rgba(6,27,50,0.55)] min-h-[50px] sm:min-h-[52px] whitespace-nowrap"
          >
            {t.hero.secondaryCta}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
