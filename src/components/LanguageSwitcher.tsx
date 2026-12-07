import { getTranslations } from '../i18n';
import type { Language } from '../types/coaching';

interface LanguageSwitcherProps {
  lang: Language;
  onToggle: () => void;
  className?: string;
}

export function LanguageSwitcher({
  lang,
  onToggle,
  className = '',
}: LanguageSwitcherProps) {
  const t = getTranslations(lang);

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={t.nav.toggleAriaLabel}
      className={`px-3.5 py-2 rounded-lg border border-[#F4F8FC]/30 bg-transparent text-xs sm:text-sm font-semibold text-[#F4F8FC] hover:border-[#39D5F5] hover:text-[#39D5F5] transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${className}`}
    >
      {t.nav.toggleTargetLabel}
    </button>
  );
}
