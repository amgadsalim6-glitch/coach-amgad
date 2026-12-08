
import { ArrowRight, Check } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Reveal } from '../components/Reveal';
import { CONTACT_CONFIG } from '../data/contact';
import {
  CAMPAIGN_START_AT,
} from '../data/newYearCampaign';
import { PACKAGES } from '../data/packages';
import { getTranslations } from '../i18n';
import type { Language } from '../types/coaching';
import {
  getCampaignCountdown,
  getCampaignPhase,
  getDiscountedPrice,
} from '../utils/campaign';
import { getContactWhatsappUrl } from '../utils/whatsapp';

interface PackagesSectionProps {
  lang: Language;
}

export function PackagesSection({ lang }: PackagesSectionProps) {
  const t = getTranslations(lang);
  const [now, setNow] = useState(() => Date.now());
  const campaignPhase = getCampaignPhase(now);
  const isCampaignActive = campaignPhase === 'active';
  const countdown = getCampaignCountdown(now);

  useEffect(() => {
    if (campaignPhase === 'expired') return undefined;

    if (campaignPhase === 'upcoming') {
      const timeout = window.setTimeout(
        () => setNow(Date.now()),
        Math.max(0, CAMPAIGN_START_AT - Date.now())
      );
      return () => window.clearTimeout(timeout);
    }

    const interval = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(interval);
  }, [campaignPhase]);

  return (
    <>
      {isCampaignActive ? (
        <section
          aria-labelledby="new-year-offer-heading"
          className="relative overflow-hidden border-y border-[#39D5F5]/25 bg-[radial-gradient(ellipse_at_top,rgba(57,213,245,0.18),transparent_65%),linear-gradient(180deg,#092642,#061B32)] py-14 sm:py-20"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 intro-scan-grid opacity-30"
          />
          <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#8CEBFF] sm:text-sm">
              {t.newYearOffer.subtitle}
            </p>
            <h2
              id="new-year-offer-heading"
              className="font-display text-4xl font-extrabold uppercase tracking-wide text-[#F4F8FC] drop-shadow-[0_0_24px_rgba(57,213,245,0.3)] sm:text-6xl"
            >
              {t.newYearOffer.heading}
            </h2>
            <p className="mt-8 text-xs font-bold tracking-[0.2em] text-[#8CEBFF]/80">
              {t.newYearOffer.countdownLabel}
            </p>
            <div
              aria-label={`${countdown.days} ${t.newYearOffer.countdownUnits.days}, ${countdown.hours} ${t.newYearOffer.countdownUnits.hours}, ${countdown.minutes} ${t.newYearOffer.countdownUnits.minutes}, ${countdown.seconds} ${t.newYearOffer.countdownUnits.seconds}`}
              className="mx-auto mt-4 grid max-w-xl grid-cols-4 gap-2 sm:gap-4"
              dir="ltr"
            >
              {(
                [
                  ['days', countdown.days],
                  ['hours', countdown.hours],
                  ['minutes', countdown.minutes],
                  ['seconds', countdown.seconds],
                ] as const
              ).map(([unit, value]) => (
                <div
                  key={unit}
                  className="rounded-xl border border-[#8CEBFF]/30 bg-[#061B32]/70 px-2 py-3 shadow-[inset_0_0_18px_rgba(57,213,245,0.06)] sm:py-4"
                >
                  <span className="block font-display text-3xl font-extrabold tabular-nums text-[#F4F8FC] sm:text-4xl">
                    {String(value).padStart(2, '0')}
                  </span>
                  <span className="mt-1 block text-[9px] font-bold tracking-[0.12em] text-[#8CEBFF] sm:text-[10px]">
                    {t.newYearOffer.countdownUnits[unit]}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[11px] text-[#8CEBFF]/65">
              {t.newYearOffer.timezoneNote}
            </p>
          </div>
        </section>
      ) : null}

      <section
        id="packages"
        className="py-20 sm:py-28 bg-[#061B32] border-b border-[#39D5F5]/12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#F4F8FC] uppercase">
              {t.packages.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#8CEBFF]/80">
              {t.packages.termsNote}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch pt-2">
            {PACKAGES.map((pkg, idx) => {
              const isPro = Boolean(pkg.highlighted);
              const whatsappHref = getContactWhatsappUrl(
                CONTACT_CONFIG,
                lang,
                pkg
              );

              return (
                <Reveal
                  key={pkg.id}
                  delay={idx * 0.05}
                  className={isPro ? 'lg:-translate-y-3' : undefined}
                >
                  <article
                    className={`h-full rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 ${
                      isPro
                        ? 'pro-package-gradient text-[#061B32] shadow-[0_24px_70px_rgba(57,213,245,0.3)] hover:shadow-[0_28px_84px_rgba(57,213,245,0.42)] border border-[#8CEBFF]'
                        : 'bg-[#092642] text-[#F4F8FC] border border-[#39D5F5]/45 hover:border-[#39D5F5]/85 hover:shadow-[0_18px_50px_rgba(57,213,245,0.14)]'
                    } ${isCampaignActive ? 'frost-active' : ''}`}
                  >
                    <div>
                      {isCampaignActive ? (
                        <div className="mb-5">
                          <span className="inline-flex rounded-full border border-[#8CEBFF]/70 bg-[#061B32] px-3 py-1 text-[11px] font-extrabold tracking-[0.14em] text-[#8CEBFF] shadow-[0_0_16px_rgba(57,213,245,0.22)]">
                            {t.packages.discountBadge}
                          </span>
                        </div>
                      ) : null}

                      <div className="flex items-center justify-between gap-3 mb-5">
                        <h3
                          className={`font-display text-3xl font-extrabold tracking-wide ${
                            isPro ? 'text-[#061B32]' : 'text-[#F4F8FC]'
                          }`}
                        >
                          {pkg.name[lang]}
                        </h3>

                        {pkg.badge ? (
                          <span className="px-3 py-1 rounded-md bg-[#061B32] text-[#8CEBFF] text-[11px] font-bold tracking-[0.14em] uppercase whitespace-nowrap">
                            {pkg.badge[lang]}
                          </span>
                        ) : null}
                      </div>

                      <div className="pb-6 mb-6 border-b border-current/15">
                        {isCampaignActive ? (
                          <div className="mb-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                            <span
                              aria-label={t.packages.originalPriceLabel}
                              dir="ltr"
                              className={`font-display text-xl font-bold tabular-nums line-through decoration-2 ${
                                isPro ? 'text-[#061B32]/60' : 'text-[#8CEBFF]/70'
                              }`}
                            >
                              {pkg.priceEgp.toLocaleString('en-US')}
                            </span>
                            <span
                              className={`text-xs font-semibold uppercase ${
                                isPro ? 'text-[#061B32]/70' : 'text-[#8CEBFF]/75'
                              }`}
                            >
                              {t.packages.currency}
                            </span>
                          </div>
                        ) : null}

                        <div className="flex items-baseline gap-2">
                          <span
                            aria-label={
                              isCampaignActive
                                ? t.packages.discountedPriceLabel
                                : undefined
                            }
                            dir="ltr"
                            className={`font-display text-5xl font-extrabold tabular-nums tracking-tight ${
                              isPro ? 'text-[#061B32]' : 'text-[#39D5F5]'
                            }`}
                          >
                            {(isCampaignActive
                              ? getDiscountedPrice(pkg.priceEgp)
                              : pkg.priceEgp
                            ).toLocaleString('en-US')}
                          </span>
                          <span
                            className={`text-sm font-bold uppercase tracking-wider ${
                              isPro ? 'text-[#061B32]/85' : 'text-[#39D5F5]'
                            }`}
                          >
                            {t.packages.currency}
                          </span>
                        </div>

                        <p
                          className={`mt-2 text-xs sm:text-sm font-semibold tabular-nums ${
                            isPro ? 'text-[#061B32]/85' : 'text-[#8CEBFF]'
                          }`}
                        >
                          {t.packages.durationPrefix} {pkg.duration[lang]}
                        </p>
                      </div>

                      {pkg.featuresHeading ? (
                        <p
                          className={`text-xs font-extrabold tracking-[0.12em] uppercase mb-3.5 ${
                            isPro ? 'text-[#061B32]/90' : 'text-[#8CEBFF]'
                          }`}
                        >
                          {pkg.featuresHeading[lang]}
                        </p>
                      ) : null}

                      <ul className="space-y-3.5 mb-8">
                        {pkg.features[lang].map((feature, fIdx) => (
                          <li
                            key={fIdx}
                            className="flex items-start gap-3 text-sm leading-relaxed"
                          >
                            <span
                              className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                                isPro
                                  ? 'bg-[#061B32] text-[#8CEBFF]'
                                  : 'bg-[#061B32] border border-[#39D5F5]/45 text-[#39D5F5]'
                              }`}
                            >
                              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                            </span>
                            <span
                              className={
                                isPro
                                  ? 'text-[#061B32] font-medium'
                                  : 'text-[#F4F8FC]/88'
                              }
                            >
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-4 px-6 rounded-xl font-display text-lg font-bold tracking-wider uppercase flex items-center justify-center gap-2 transition-colors min-h-[52px] ${
                        isPro
                          ? 'bg-[#061B32] text-[#F4F8FC] hover:bg-[#092642]'
                          : 'bg-[#39D5F5] text-[#061B32] hover:bg-[#8CEBFF]'
                      }`}
                    >
                      <span>{pkg.ctaLabel[lang]}</span>
                      <ArrowRight className="w-4 h-4 rtl:rotate-180 shrink-0" />
                    </a>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
