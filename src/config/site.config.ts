// Single source of truth for site-wide constants.

export const LOCALES = ['en', 'bn'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

export function toLocale(value: string | undefined): Locale {
  return (LOCALES as readonly string[]).includes(value ?? '') ? (value as Locale) : DEFAULT_LOCALE;
}

export const SITE = {
  name: 'Nuvia',
  // The main Nuvia web app (links from this help site point here)
  appUrl: 'https://nuviaweb.pages.dev',
  paths: {
    reportProblem: '/report-problem',
    privacy: '/privacy-policy',
    terms: '/terms-of-service',
    guidelines: '/community-guidelines',
    copyright: '/copyright-policy',
  },
  // Turn a feature on only after its page exists
    features: {
    contactPage: true,
  },
  // Promise shown on the contact page. Only promise what the team can keep.
  support: {
    responseBusinessDays: 3,
  },
} as const;


// Where the assistant's "Contact support team" button leads
export function getSupportHandoffHref(locale: Locale): string {
  return SITE.features.contactPage
    ? `/${locale}/contact/`
    : `${SITE.appUrl}${SITE.paths.reportProblem}`;
}
