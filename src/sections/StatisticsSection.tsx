import { Reveal } from '../components/Reveal';
import { STATISTICS } from '../data/statistics';
import type { Language } from '../types/coaching';

interface StatisticsSectionProps {
  lang: Language;
}

export function StatisticsSection({ lang }: StatisticsSectionProps) {
  return (
    <section
      aria-label={lang === 'ar' ? 'إحصائيات التدريب' : 'Coaching Statistics'}
      className="bg-[#092642] border-y border-[#39D5F5]/20 py-10 sm:py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {STATISTICS.map((stat, idx) => (
            <Reveal key={stat.id} delay={idx * 0.05}>
              <div className="h-full rounded-2xl border border-[#39D5F5]/20 bg-[#061B32]/75 px-5 py-6 text-center flex flex-col items-center justify-center">
                <span
                  dir="ltr"
                  className="font-display text-3xl sm:text-5xl font-extrabold text-[#39D5F5] tabular-nums tracking-tight"
                >
                  {stat.value[lang]}
                </span>
                <span className="mt-2 text-xs sm:text-sm font-medium text-[#F4F8FC]/80">
                  {stat.label[lang]}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
