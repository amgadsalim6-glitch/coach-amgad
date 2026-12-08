import {
  CAMPAIGN_END_AT,
  CAMPAIGN_START_AT,
  NEW_YEAR_CAMPAIGN,
} from '../data/newYearCampaign';

export type CampaignPhase = 'upcoming' | 'active' | 'expired';

export function getCampaignPhase(now: number): CampaignPhase {
  if (now < CAMPAIGN_START_AT) return 'upcoming';
  if (now < CAMPAIGN_END_AT) return 'active';
  return 'expired';
}

export function getDiscountedPrice(originalPrice: number): number {
  return Math.round(
    (originalPrice * (100 - NEW_YEAR_CAMPAIGN.discountPercentage)) / 100
  );
}

export function getCampaignCountdown(now: number) {
  const totalSeconds = Math.max(0, Math.ceil((CAMPAIGN_END_AT - now) / 1000));

  return {
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3_600),
    minutes: Math.floor((totalSeconds % 3_600) / 60),
    seconds: totalSeconds % 60,
  };
}
