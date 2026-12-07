import { ChevronLeft, ChevronRight, Image as ImageIcon, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { Language } from '../types/coaching';
import { getTranslations } from '../i18n';

export interface LightboxSlide {
  src: string;
  title: string;
  subtitle?: string;
  isPlaceholder?: boolean;
}

interface LightboxModalProps {
  isOpen: boolean;
  slides: LightboxSlide[];
  activeIndex: number;
  lang: Language;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

export function LightboxModal({
  isOpen,
  slides,
  activeIndex,
  lang,
  onClose,
  onIndexChange,
}: LightboxModalProps) {
  const t = getTranslations(lang);
  const current = slides[activeIndex];
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && slides.length > 1) {
        if (lang === 'ar') {
          onIndexChange((activeIndex - 1 + slides.length) % slides.length);
        } else {
          onIndexChange((activeIndex + 1) % slides.length);
        }
      } else if (event.key === 'ArrowLeft' && slides.length > 1) {
        if (lang === 'ar') {
          onIndexChange((activeIndex + 1) % slides.length);
        } else {
          onIndexChange((activeIndex - 1 + slides.length) % slides.length);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, slides.length, lang, onClose, onIndexChange]);

  if (!isOpen || !current) return null;

  const hasMultiple = slides.length > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061B32]/92 backdrop-blur-md p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl rounded-2xl border border-[#39D5F5]/30 bg-[#092642] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (!hasMultiple || touchStartX.current === null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
          const deltaX = endX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(deltaX) < 40) return;
          if (deltaX < 0) {
            if (lang === 'ar') {
              onIndexChange((activeIndex - 1 + slides.length) % slides.length);
            } else {
              onIndexChange((activeIndex + 1) % slides.length);
            }
          } else {
            if (lang === 'ar') {
              onIndexChange((activeIndex + 1) % slides.length);
            } else {
              onIndexChange((activeIndex - 1 + slides.length) % slides.length);
            }
          }
        }}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#39D5F5]/15">
          <div className="min-w-0">
            <h3 className="text-base sm:text-lg font-semibold text-[#F4F8FC] truncate">
              {current.title}
            </h3>
            {current.subtitle ? (
              <p className="text-xs sm:text-sm text-[#8CEBFF]/80 truncate mt-0.5">
                {current.subtitle}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.lightbox.close}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#39D5F5]/25 bg-[#061B32] text-[#F4F8FC] hover:border-[#39D5F5] hover:text-[#39D5F5] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Media canvas */}
        <div className="relative flex items-center justify-center bg-[#061B32] min-h-[320px] sm:min-h-[460px] max-h-[78vh] p-3 sm:p-5">
          {current.src && !current.isPlaceholder ? (
            <img
              src={current.src}
              alt={current.title}
              referrerPolicy="no-referrer"
              className="max-h-[72vh] w-auto max-w-full object-contain rounded-lg"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-center max-w-md py-12 px-6 rounded-xl border border-dashed border-[#39D5F5]/35 bg-[#092642]/60">
              <ImageIcon className="w-10 h-10 text-[#39D5F5] mb-3" />
              <p className="text-sm font-semibold text-[#F4F8FC] mb-1.5">
                {current.title}
              </p>
              {current.subtitle ? (
                <p className="text-xs sm:text-sm text-[#F4F8FC]/70 leading-relaxed">
                  {current.subtitle}
                </p>
              ) : null}
            </div>
          )}

          {hasMultiple ? (
            <>
              <button
                type="button"
                onClick={() =>
                  onIndexChange((activeIndex - 1 + slides.length) % slides.length)
                }
                aria-label={t.lightbox.previous}
                className="absolute start-3 sm:start-5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#39D5F5]/30 bg-[#092642]/90 text-[#F4F8FC] hover:bg-[#39D5F5] hover:text-[#061B32] transition-colors"
              >
                <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => onIndexChange((activeIndex + 1) % slides.length)}
                aria-label={t.lightbox.next}
                className="absolute end-3 sm:end-5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#39D5F5]/30 bg-[#092642]/90 text-[#F4F8FC] hover:bg-[#39D5F5] hover:text-[#061B32] transition-colors"
              >
                <ChevronRight className="w-5 h-5 rtl:rotate-180" />
              </button>
            </>
          ) : null}
        </div>

        {/* Slide thumbnails/indicators */}
        {hasMultiple ? (
          <div className="flex items-center justify-center gap-2 px-5 py-3 border-t border-[#39D5F5]/15 bg-[#092642]">
            {slides.map((slide, idx) => (
              <button
                key={`${slide.title}-${idx}`}
                type="button"
                onClick={() => onIndexChange(idx)}
                dir="ltr"
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  idx === activeIndex
                    ? 'bg-[#39D5F5] text-[#061B32]'
                    : 'bg-[#061B32] text-[#F4F8FC]/75 hover:text-[#F4F8FC]'
                }`}
              >
                {idx + 1} / {slides.length}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
