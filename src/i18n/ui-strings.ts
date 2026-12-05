import type { Locale } from '@/config/site.config';

export interface UiStrings {
  home: {
    browseTopics: string;
  };
  footer: {
    stillNeedHelp: string;
    stillNeedHelpText: string;
    reportInApp: string;
    contactUs: string;
    privacy: string;
    terms: string;
    guidelines: string;
    copyright: string;
    rights: string;
  };
}

const en: UiStrings = {
  home: {
    browseTopics: 'Browse by topic',
  },
  footer: {
    stillNeedHelp: 'Still need help?',
    stillNeedHelpText: 'If something is not working, report it from inside the Nuvia app so our team can look into it.',
    reportInApp: 'Report a problem in the app',
    contactUs: 'Contact us',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    guidelines: 'Community Guidelines',
    copyright: 'Copyright Policy',
    rights: 'All rights reserved.',
  },
};

const bn: UiStrings = {
  home: {
    browseTopics: 'বিষয় অনুযায়ী খুঁজুন',
  },
  footer: {
    stillNeedHelp: 'এখনও সাহায্য লাগবে?',
    stillNeedHelpText: 'কিছু কাজ না করলে Nuvia অ্যাপের ভেতর থেকেই রিপোর্ট করুন, আমাদের টিম দেখবে।',
    reportInApp: 'অ্যাপে সমস্যা রিপোর্ট করুন',
    contactUs: 'যোগাযোগ করুন',
    privacy: 'প্রাইভেসি পলিসি',
    terms: 'সেবার শর্তাবলি',
    guidelines: 'কমিউনিটি গাইডলাইন',
    copyright: 'কপিরাইট পলিসি',
    rights: 'সর্বস্বত্ব সংরক্ষিত।',
  },
};

const dictionary: Record<Locale, UiStrings> = { en, bn };

export function getUiStrings(locale: Locale): UiStrings {
  return dictionary[locale];
}
