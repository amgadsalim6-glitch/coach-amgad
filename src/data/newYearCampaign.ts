export const NEW_YEAR_CAMPAIGN = {
  startAt: '2026-12-08T13:52:57+02:00',
  timeZone: 'Africa/Cairo',
  durationDays: 15,
  discountPercentage: 30,
} as const;

export const CAMPAIGN_START_AT = Date.parse(NEW_YEAR_CAMPAIGN.startAt);
export const CAMPAIGN_END_AT =
  CAMPAIGN_START_AT + NEW_YEAR_CAMPAIGN.durationDays * 24 * 60 * 60 * 1000;
