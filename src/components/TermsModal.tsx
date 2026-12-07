import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { TERMS_ITEMS } from '../data/siteContent';
import { getTranslations } from '../i18n';
import type { Language } from '../types/coaching';
import { BrandLogo } from './BrandLogo';
import { LanguageSwitcher } from './LanguageSwitcher';

interface TermsModalProps {
  lang: Language;
  onToggleLang: () => void;
  mode: 'gate' | 'review';
  onAccept: () => void;
  onCloseReview?: () => void;
}

export function TermsModal({
  lang,
  onToggleLang,
  mode,
  onAccept,
  onCloseReview,
}: TermsModalProps) {
  const [checked, setChecked] = useState(false);
  const t = getTranslations(lang);
  const isReview = mode === 'review';

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (!isReview || !onCloseReview) {
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseReview();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isReview, onCloseReview]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#03101F]/72 backdrop-blur-md"
      onClick={isReview && onCloseReview ? onCloseReview : undefined}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="terms-modal-heading"
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[92vw] sm:max-w-2xl max-h-[88vh] flex flex-col rounded-xl bg-[#061B32] border border-white/90 terms-white-glow text-[#F4F8FC] overflow-hidden"
      >
        {/* Header */}
        <div className="shrink-0 px-5 sm:px-8 pt-5 sm:pt-6 pb-4 border-b border-white/15 flex items-center justify-between gap-4">
          <div className="min-w-0 text-start">
            <BrandLogo size="sm" />
            <h1
              id="terms-modal-heading"
              className="font-display text-2xl sm:text-3xl font-extrabold tracking-wide text-[#F4F8FC] mt-1 leading-tight uppercase"
            >
              {t.terms.heading}
            </h1>
          </div>

          <div className="shrink-0">
            <LanguageSwitcher lang={lang} onToggle={onToggleLang} />
          </div>
        </div>

        {/* Scrollable Vertical Terms List */}
        <ol
          tabIndex={0}
          aria-label={t.terms.heading}
          className="flex-1 min-h-0 px-5 sm:px-8 py-5 sm:py-6 overflow-y-auto space-y-4 list-none"
        >
          {TERMS_ITEMS.map((item) => (
            <li key={item.number} className="text-start">
              <p className="text-sm sm:text-base text-[#F4F8FC]/92 leading-relaxed">
                <span className="font-bold text-[#39D5F5] me-2 tabular-nums">
                  {item.number}.
                </span>
                {item.text[lang]}
              </p>
            </li>
          ))}
        </ol>

        {/* Bottom Agreement & Action Area */}
        <div className="shrink-0 px-5 sm:px-8 py-5 border-t border-white/15 bg-[#041426]/85 space-y-4">
          {!isReview ? (
            <>
              <label className="flex items-start gap-3 cursor-pointer select-none group text-start">
                <span className="relative flex items-center justify-center mt-0.5 shrink-0">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => setChecked(e.target.checked)}
                    className="peer sr-only"
                  />
                  <span className="w-5 h-5 rounded border-2 border-white/80 bg-[#061B32] peer-checked:bg-[#39D5F5] peer-checked:border-[#39D5F5] peer-focus-visible:ring-2 peer-focus-visible:ring-[#8CEBFF] transition-colors flex items-center justify-center">
                    <Check
                      className={`w-3.5 h-3.5 text-[#061B32] stroke-[3] transition-opacity ${
                        checked ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </span>
                </span>
                <span className="text-sm sm:text-base font-medium text-[#F4F8FC] leading-snug group-hover:text-[#8CEBFF] transition-colors">
                  {t.terms.agreementLabel}
                </span>
              </label>

              <button
                type="button"
                disabled={!checked}
                onClick={onAccept}
                className={`w-full py-3.5 px-6 rounded-xl font-display text-base sm:text-lg font-bold tracking-wider uppercase transition-all min-h-[48px] ${
                  checked
                    ? 'bg-[#39D5F5] text-[#061B32] hover:bg-[#8CEBFF] shadow-[0_8px_24px_rgba(57,213,245,0.34)] cursor-pointer'
                    : 'bg-[#092642] text-[#F4F8FC]/40 border border-white/15 cursor-not-allowed'
                }`}
              >
                {t.terms.continueButton}
              </button>
            </>
          ) : (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={onCloseReview}
                className="px-5 py-2.5 rounded-xl bg-[#39D5F5] text-[#061B32] font-bold text-sm hover:bg-[#8CEBFF] transition-colors cursor-pointer"
              >
                {t.terms.closeReviewButton}
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
