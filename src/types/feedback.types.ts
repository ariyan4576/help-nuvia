export const FEEDBACK_REASONS = [
  'not_found',
  'unclear',
  'outdated',
  'not_working',
  'other',
] as const;

export type FeedbackReason = (typeof FEEDBACK_REASONS)[number];
