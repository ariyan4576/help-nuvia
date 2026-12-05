export const CONTACT_TOPICS = ['cant_login', 'account_hacked', 'privacy_safety', 'other'] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number];
