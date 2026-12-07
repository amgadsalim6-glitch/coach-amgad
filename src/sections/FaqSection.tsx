import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Reveal } from '../components/Reveal';
import { FAQS } from '../data/faq';
import { getTranslations } from '../i18n';
import type { Language } from '../types/coaching';

interface FaqSectionProps {
  lang: Language;
}

export function FaqSection({ lang }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);
  const t = getTranslations(lang);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="py-20 sm:py-24 bg-[#061B32] border-b border-[#39D5F5]/12"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F4F8FC] uppercase text-center mb-10 sm:mb-12">
          {t.faq.heading}
        </h2>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <Reveal key={item.id} delay={idx * 0.03}>
                <div className="rounded-2xl border border-[#39D5F5]/20 bg-[#092642] overflow-hidden">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-start hover:bg-[#061B32]/35 transition-colors cursor-pointer min-h-[56px]"
                    >
                      <span className="text-sm sm:text-base font-semibold text-[#F4F8FC]">
                        {item.question[lang]}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#39D5F5] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </h3>

                  {isOpen ? (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-5 sm:px-6 pb-5 pt-1 border-t border-[#39D5F5]/12"
                    >
                      <p className="text-sm text-[#F4F8FC]/80 leading-relaxed pt-3">
                        {item.answer[lang]}
                      </p>
                    </div>
                  ) : null}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
