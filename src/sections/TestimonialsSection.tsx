import { ChevronLeft, ChevronRight, Expand, Image as ImageIcon } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { LightboxSlide } from '../components/LightboxModal';
import {
  WHATSAPP_REVIEWS,
  getWhatsappReviewImageSrc,
} from '../data/testimonials';
import { getTranslations } from '../i18n';
import type { Language } from '../types/coaching';

interface TestimonialsSectionProps {
  lang: Language;
  onOpenLightbox: (slides: LightboxSlide[], initialIndex?: number) => void;
}

function getVisibleCount(width: number): number {
  if (width >= 1024) return 3;
  if (width >= 640) return 2;
  return 1;
}

export function TestimonialsSection({
  lang,
  onOpenLightbox,
}: TestimonialsSectionProps) {
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(() =>
    typeof window === 'undefined' ? 3 : getVisibleCount(window.innerWidth)
  );
  const touchStartX = useRef<number | null>(null);
  const t = getTranslations(lang);
  const total = WHATSAPP_REVIEWS.length;

  useEffect(() => {
    const onResize = () => setVisibleCount(getVisibleCount(window.innerWidth));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handlePrev = useCallback(() => {
    if (total <= 1) return;
    setStartIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    if (total <= 1) return;
    setStartIndex((prev) => (prev + 1) % total);
  }, [total]);

  const visibleItems = Array.from(
    { length: Math.min(visibleCount, total) },
    (_, offset) => {
      const actualIndex = (startIndex + offset) % total;
      return { item: WHATSAPP_REVIEWS[actualIndex], actualIndex };
    }
  );

  const openReviewLightbox = (index: number) => {
    const slides: LightboxSlide[] = WHATSAPP_REVIEWS.map((item, idx) => {
      const src = getWhatsappReviewImageSrc(item.filename);
      const isPlaceholder = Boolean(item.isPlaceholder) || !src;
      const fallbackTitle =
        lang === 'ar' ? `تقييم واتساب ${idx + 1}` : `WhatsApp Review ${idx + 1}`;
      return {
        src,
        title: item.caption?.[lang] ?? fallbackTitle,
        subtitle: isPlaceholder ? t.testimonials.placeholderHint : undefined,
        isPlaceholder,
      };
    });
    onOpenLightbox(slides, index);
  };

  return (
    <section
      id="testimonials"
      className="py-20 sm:py-28 bg-[#092642]/45 border-b border-[#39D5F5]/12"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') {
          if (lang === 'ar') handleNext();
          else handlePrev();
        } else if (e.key === 'ArrowRight') {
          if (lang === 'ar') handlePrev();
          else handleNext();
        }
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const deltaX = endX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(deltaX) < 40) return;
        if (deltaX < 0) {
          if (lang === 'ar') handlePrev();
          else handleNext();
        } else {
          if (lang === 'ar') handleNext();
          else handlePrev();
        }
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading + Left/Right Arrow Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F4F8FC] uppercase">
            {t.testimonials.heading}
          </h2>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={t.testimonials.prevAria}
              className="inline-flex items-center justify-center w-12 h-12 rounded-xl border border-[#39D5F5]/35 bg-[#092642] text-[#F4F8FC] hover:bg-[#39D5F5] hover:text-[#061B32] hover:border-[#39D5F5] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={t.testimonials.nextAria}
              className="inline-flex items-center justify-center w-12 h-12 rounded-xl border border-[#39D5F5]/35 bg-[#092642] text-[#F4F8FC] hover:bg-[#39D5F5] hover:text-[#061B32] hover:border-[#39D5F5] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5 rtl:rotate-180" />
            </button>
          </div>
        </div>

        {/* Image-Based WhatsApp Screenshot Gallery (Full Screenshot Preserved via object-contain) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${startIndex}-${visibleCount}`}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -14 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {visibleItems.map(({ item, actualIndex }) => {
              const src = getWhatsappReviewImageSrc(item.filename);
              const isPlaceholder = Boolean(item.isPlaceholder) || !src;
              const captionText = item.caption?.[lang];
              const accessibleLabel = captionText
                ? `${t.testimonials.openLightboxPrefix}: ${captionText}`
                : `${t.testimonials.openLightboxPrefix} ${actualIndex + 1}`;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openReviewLightbox(actualIndex)}
                  aria-label={accessibleLabel}
                  className="group relative w-full rounded-2xl border border-[#39D5F5]/25 bg-[#092642] overflow-hidden flex flex-col cursor-pointer hover:border-[#39D5F5]/75 hover:shadow-[0_14px_40px_rgba(57,213,245,0.18)] transition-all duration-300 text-start"
                >
                  <div className="relative w-full aspect-[3/4] bg-[#061B32] flex items-center justify-center p-2.5 sm:p-3">
                    {!isPlaceholder ? (
                      <img
                        src={src}
                        alt={captionText || accessibleLabel}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.015]"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center p-5 text-center">
                        <div className="w-14 h-14 rounded-2xl bg-[#092642] border border-[#39D5F5]/30 flex items-center justify-center text-[#39D5F5] mb-4">
                          <ImageIcon className="w-7 h-7" />
                        </div>
                        {captionText ? (
                          <p className="text-sm font-semibold text-[#F4F8FC]/85">
                            {captionText}
                          </p>
                        ) : null}
                        <p dir="ltr" className="mt-1.5 text-xs text-[#8CEBFF]/65">
                          {t.testimonials.placeholderHint}
                        </p>
                      </div>
                    )}

                    <span className="absolute top-3 end-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#092642]/90 border border-[#39D5F5]/30 text-[#F4F8FC] group-hover:text-[#39D5F5] group-hover:border-[#39D5F5] transition-colors">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>

                  {!isPlaceholder && captionText ? (
                    <div className="w-full px-4 py-3 border-t border-[#39D5F5]/14 bg-[#092642]">
                      <p className="text-xs sm:text-sm font-medium text-[#F4F8FC]/90 truncate">
                        {captionText}
                      </p>
                    </div>
                  ) : null}
                </button>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
