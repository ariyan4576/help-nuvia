import type { Locale } from '@/config/site.config';
import type { AssistantErrorCode } from '@/types/assistant.types';

export interface AssistantStrings {
  pageTitle: string;
  pageDescription: string;
  botName: string;
  heroTitle: string;
  heroSubtitle: string;
  introHint: string;
  allTopics: string;
  placeholder: string;
  send: string;
  reset: string;
  thinking: string;
  slow: string;
  aiGenerated: string;
  contactSupport: string;
  disclaimer: string;
  autoReplyNotice: string;
  errors: Record<AssistantErrorCode, string>;
}

const en: AssistantStrings = {
  pageTitle: 'Ask the Nuvia Assistant',
  pageDescription: 'Get quick answers about using Nuvia.',
  botName: 'Nuvia Help Assistant',
  heroTitle: "We're here to help!",
  heroSubtitle: 'Select an issue type.',
  introHint: 'Type your question below and the assistant will reply.',
  allTopics: '← All issue types',
  placeholder: 'Send a message…',
  send: 'Send',
  reset: 'Start over',
  thinking: 'Thinking',
  slow: 'Waking up the assistant. This can take up to a minute…',
  aiGenerated: 'AI-generated',
  contactSupport: 'Contact support team',
  disclaimer: "Please don't share passwords, OTP codes or personal details here.",
  autoReplyNotice:
    'Responses are generated automatically, so mistakes are possible. For serious issues, contact our support team.',
  errors: {
    not_configured: 'The assistant is not available right now.',
    rate_limited: 'Too many messages. Please wait a minute and try again.',
    unavailable: 'The assistant is unavailable right now. Please try again later.',
    timeout: 'The assistant is taking too long to respond. Please try again.',
    network: 'Could not reach the assistant. Check your connection and try again.',
  },
};

const bn: AssistantStrings = {
  pageTitle: 'Nuvia সহকারীকে জিজ্ঞেস করুন',
  pageDescription: 'Nuvia ব্যবহার নিয়ে দ্রুত উত্তর পান।',
  botName: 'Nuvia হেল্প অ্যাসিস্ট্যান্ট',
  heroTitle: 'আমরা সাহায্য করতে আছি!',
  heroSubtitle: 'সমস্যার ধরন বেছে নিন।',
  introHint: 'নিচে আপনার প্রশ্ন লিখুন, সহকারী উত্তর দেবে।',
  allTopics: '← সব সমস্যার ধরন',
  placeholder: 'বার্তা লিখুন…',
  send: 'পাঠান',
  reset: 'নতুন করে শুরু',
  thinking: 'ভাবছে',
  slow: 'সহকারীকে জাগানো হচ্ছে, এক মিনিট পর্যন্ত লাগতে পারে…',
  aiGenerated: 'AI দিয়ে তৈরি',
  contactSupport: 'সাপোর্ট টিমের সাথে যোগাযোগ',
  disclaimer: 'এখানে পাসওয়ার্ড, OTP কোড বা ব্যক্তিগত তথ্য শেয়ার করবেন না।',
  autoReplyNotice:
    'উত্তরগুলো স্বয়ংক্রিয়ভাবে তৈরি হয়, তাই ভুল থাকতে পারে। গুরুতর সমস্যায় আমাদের সাপোর্ট টিমের সাথে যোগাযোগ করুন।',
  errors: {
    not_configured: 'সহকারী এখন পাওয়া যাচ্ছে না।',
    rate_limited: 'অনেক বেশি বার্তা পাঠানো হয়েছে। এক মিনিট অপেক্ষা করে আবার চেষ্টা করুন।',
    unavailable: 'সহকারী এখন পাওয়া যাচ্ছে না। পরে আবার চেষ্টা করুন।',
    timeout: 'সহকারী উত্তর দিতে অনেক সময় নিচ্ছে। আবার চেষ্টা করুন।',
    network: 'সহকারীর সাথে যোগ করা যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।',
  },
};

const dictionary: Record<Locale, AssistantStrings> = { en, bn };

export function getAssistantStrings(locale: Locale): AssistantStrings {
  return dictionary[locale];
}
