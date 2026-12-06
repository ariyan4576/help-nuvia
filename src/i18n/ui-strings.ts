import type { Locale } from '@/config/site.config';
import type { FeedbackReason } from '@/types/feedback.types';

export interface FeedbackStrings {
  question: string;
  yes: string;
  no: string;
  thanks: string;
  whatWentWrong: string;
  reasons: Record<FeedbackReason, string>;
  commentLabel: string;
  commentPlaceholder: string;
  send: string;
  sending: string;
  cancel: string;
  error: string;
}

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
  feedback: FeedbackStrings;
}

const en: UiStrings = {
  home: {
    browseTopics: 'Browse by topic',
  },
  footer: {
    stillNeedHelp: 'Still need help?',
        stillNeedHelpText: 'Cannot find what you are looking for? Our support team is happy to help.',
    reportInApp: 'Report a problem in the app',
    contactUs: 'Contact us',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    guidelines: 'Community Guidelines',
    copyright: 'Copyright Policy',
    rights: 'All rights reserved.',
  },
  feedback: {
    question: 'Was this article helpful?',
    yes: 'Yes',
    no: 'No',
    thanks: 'Thanks for your feedback!',
    whatWentWrong: 'What went wrong?',
    reasons: {
      not_found: 'I could not find what I needed',
      unclear: 'It was unclear',
      outdated: 'It is out of date',
      not_working: 'The steps did not work',
      other: 'Something else',
    },
    commentLabel: 'Tell us more (optional)',
    commentPlaceholder: 'What can we improve?',
    send: 'Send feedback',
    sending: 'Sending…',
    cancel: 'Cancel',
    error: 'Could not send your feedback. Please try again.',
  },
};

const bn: UiStrings = {
  home: {
    browseTopics: 'বিষয় অনুযায়ী খুঁজুন',
  },
  footer: {
    stillNeedHelp: 'এখনও সাহায্য লাগবে?',
  stillNeedHelpText: 'যা খুঁজছেন তা পাননি? আমাদের সাপোর্ট টিম সাহায্য করতে প্রস্তুত।',
    reportInApp: 'অ্যাপে সমস্যা রিপোর্ট করুন',
    contactUs: 'যোগাযোগ করুন',
    privacy: 'প্রাইভেসি পলিসি',
    terms: 'সেবার শর্তাবলি',
    guidelines: 'কমিউনিটি গাইডলাইন',
    copyright: 'কপিরাইট পলিসি',
    rights: 'সর্বস্বত্ব সংরক্ষিত।',
  },
  feedback: {
    question: 'এই আর্টিকেলটি কি কাজে লেগেছে?',
    yes: 'হ্যাঁ',
    no: 'না',
    thanks: 'আপনার মতামতের জন্য ধন্যবাদ!',
    whatWentWrong: 'কী সমস্যা হয়েছিল?',
    reasons: {
      not_found: 'যা খুঁজছিলাম তা পাইনি',
      unclear: 'ব্যাখ্যা পরিষ্কার ছিল না',
      outdated: 'তথ্য পুরনো',
      not_working: 'ধাপগুলো কাজ করেনি',
      other: 'অন্য কিছু',
    },
    commentLabel: 'আরও জানান (ঐচ্ছিক)',
    commentPlaceholder: 'আমরা কী ভালো করতে পারি?',
    send: 'মতামত পাঠান',
    sending: 'পাঠানো হচ্ছে…',
    cancel: 'বাতিল',
    error: 'মতামত পাঠানো যায়নি। আবার চেষ্টা করুন।',
  },
};

const dictionary: Record<Locale, UiStrings> = { en, bn };

export function getUiStrings(locale: Locale): UiStrings {
  return dictionary[locale];
    }
