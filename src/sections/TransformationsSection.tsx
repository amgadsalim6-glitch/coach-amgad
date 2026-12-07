import { ChevronLeft, ChevronRight, Expand, Image as ImageIcon } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import type { LightboxSlide } from '../components/LightboxModal';
import { TRANSFORMATIONS } from '../data/transformations';
import { getTranslations } from '../i18n';
import type { Language } from '../types/coaching';

interface TransformationsSectionProps {
  lang: Language;
  onOpenLightbox: (slides: LightboxSlide[], initialIndex?: number) => void;
}

function getVisibleCount(width: number): number {
  if (width >= 1024) return 3;
  if (width >= 640) return 2;
  return 1;
}

export function TransformationsSection({
  lang,
  onOpenLightbox,
}: TransformationsSectionProps) {
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(() =>
    typeof window === 'undefined' ? 3 : getVisibleCount(window.innerWidth)
  );
  const t = getTranslations(lang);
  const total = TRANSFORMATIONS.length;

  useEffect(() => {
    const onResize = () => setVisibleCount(getVisibleCount(window.innerWidth));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  const visiblePhotos = Array.from(
    { length: Math.min(visibleCount, total) },
    (_, offset) => {
      const actualIndex = (startIndex + offset) % total;
      return { photo: TRANSFORMATIONS[actualIndex], actualIndex };
    }
  );

  const openPhotoLightbox = (index: number) => {
    const slides: LightboxSlide[] = TRANSFORMATIONS.map((item) => ({
      src: item.src,
      title: item.label[lang],
      subtitle: item.isPlaceholder ? t.transformations.placeholderBadge : undefined,
      isPlaceholder: item.isPlaceholder || !item.src,
    }));
    onOpenLightbox(slides, index);
  };

  return (
    <section
      id="transformations"
      className="py-20 sm:py-28 bg-[#061B32] border-b border-[#39D5F5]/12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Left/Right Carousel Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F4F8FC] uppercase">
            {t.transformations.heading}
          </h2>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={t.transformations.prevAria}
              className="inline-flex items-center justify-center w-12 h-12 rounded-xl border border-[#39D5F5]/35 bg-[#092642] text-[#F4F8FC] hover:bg-[#39D5F5] hover:text-[#061B32] hover:border-[#39D5F5] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={t.transformations.nextAria}
              className="inline-flex items-center justify-center w-12 h-12 rounded-xl border border-[#39D5F5]/35 bg-[#092642] text-[#F4F8FC] hover:bg-[#39D5F5] hover:text-[#061B32] hover:border-[#39D5F5] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5 rtl:rotate-180" />
            </button>
          </div>
        </div>

        {/* Photos-Only Carousel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${startIndex}-${visibleCount}`}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -14 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {visiblePhotos.map(({ photo, actualIndex }) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => openPhotoLightbox(actualIndex)}
                aria-label={`${t.transformations.openLightboxPrefix}: ${photo.label[lang]}`}
                className="group relative w-full aspect-square rounded-2xl border border-[#39D5F5]/25 bg-[#061B32] overflow-hidden flex items-center justify-center cursor-pointer hover:border-[#39D5F5]/75 hover:shadow-[0_14px_40px_rgba(57,213,245,0.18)] transition-all duration-300"
              >
                {photo.src && !photo.isPlaceholder ? (
                  <img
                    src={photo.src}
                    alt={photo.label[lang]}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-14 h-14 rounded-2xl bg-[#061B32] border border-[#39D5F5]/30 flex items-center justify-center text-[#39D5F5] mb-4">
                      <ImageIcon className="w-7 h-7" />
                    </div>
                    <p className="text-sm font-semibold text-[#F4F8FC]/85">
                      {photo.label[lang]}
                    </p>
                    <p className="mt-1.5 text-xs text-[#8CEBFF]/65">
                      public/images/transformations/
                    </p>
                  </div>
                )}

                <span className="absolute top-3 end-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#061B32]/85 border border-[#39D5F5]/30 text-[#F4F8FC] group-hover:text-[#39D5F5] group-hover:border-[#39D5F5] transition-colors">
                  <Expand className="w-4 h-4" />
                </span>
              </button>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
