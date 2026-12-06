import {
  Rocket,
  KeyRound,
  Clapperboard,
  MessageCircle,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import type { Locale } from '@/config/site.config';

export interface HelpTopic {
  /** Folder name under src/content/docs/<locale>/ */
  slug: string;
  icon: LucideIcon;
  /** Show on the home page only after the topic has articles */
  published: boolean;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
}

export const HELP_TOPICS: readonly HelpTopic[] = [
  {
    slug: 'getting-started',
    icon: Rocket,
    published: true,
    title: { en: 'Getting started', bn: 'শুরু করুন' },
    description: {
      en: 'Create your account and learn the basics.',
      bn: 'অ্যাকাউন্ট খুলুন এবং মূল বিষয়গুলো জানুন।',
    },
  },
  {
    slug: 'account-login',
    icon: KeyRound,
    published: true,
    title: { en: 'Account & login', bn: 'অ্যাকাউন্ট ও লগইন' },
    description: {
      en: 'Sign in, passwords and account settings.',
      bn: 'সাইন ইন, পাসওয়ার্ড ও অ্যাকাউন্ট সেটিংস।',
    },
  },
  {
  label: 'Feed, Reels & Stories',
  translations: { bn: 'ফিড, রিলস ও স্টোরি' },
  items: [
    { slug: 'feed-reels-stories/creating-a-post' },
    { slug: 'feed-reels-stories/nuvia-stories' },
  ],
},
  {
    slug: 'feed-reels-stories',
    icon: Clapperboard,
    published: true,
    title: { en: 'Feed, Reels & Stories', bn: 'ফিড, রিলস ও স্টোরি' },
    description: {
      en: 'Post, watch and share on Nuvia.',
      bn: 'Nuvia-তে পোস্ট করুন, দেখুন ও শেয়ার করুন।',
    },
  },
  {
    slug: 'messages-circle',
    icon: MessageCircle,
    published: false,
    title: { en: 'Messages & Circle', bn: 'মেসেজ ও সার্কেল' },
    description: {
      en: 'Chat and connect with friends.',
      bn: 'চ্যাট করুন এবং বন্ধুদের সাথে যুক্ত হন।',
    },
  },
  {
    slug: 'privacy-safety',
    icon: ShieldCheck,
    published: false,
    title: { en: 'Privacy & safety', bn: 'প্রাইভেসি ও নিরাপত্তা' },
    description: {
      en: 'Control who sees what and stay safe.',
      bn: 'কে কী দেখবে তা ঠিক করুন এবং নিরাপদ থাকুন।',
    },
  },
  {
    slug: 'troubleshooting',
    icon: Wrench,
    published: false,
    title: { en: 'Troubleshooting', bn: 'সমস্যা সমাধান' },
    description: {
      en: 'Fix common problems.',
      bn: 'সাধারণ সমস্যার সমাধান।',
    },
  },
];

export function getPublishedTopics(): HelpTopic[] {
  return HELP_TOPICS.filter((topic) => topic.published);
}
