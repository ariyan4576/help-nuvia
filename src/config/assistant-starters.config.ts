import { UserPlus, LogIn, KeyRound, LogOut, type LucideIcon } from 'lucide-react';
import type { Locale } from '@/config/site.config';

export interface AssistantStarterTopic {
  id: string;
  icon: LucideIcon;
  label: Record<Locale, string>;
  /** Must match the assistant backend knowledge base exactly */
  questions: Partial<Record<Locale, readonly string[]>>;
}

/**
 * Turn a language on only after the backend knowledge base contains
 * the exact same questions in that language.
 */
export const STARTER_QUESTIONS_READY: Record<Locale, boolean> = {
  en: false,
  bn: true,
};

export function isStarterLocaleReady(locale: Locale): boolean {
  return STARTER_QUESTIONS_READY[locale];
}

export const ASSISTANT_STARTER_TOPICS: readonly AssistantStarterTopic[] = [
  {
    id: 'signup',
    icon: UserPlus,
    label: { en: 'Sign up', bn: 'সাইন আপ' },
    questions: {
      en: [
        'How do I create an account on Nuvia?',
        'What can I use in a username?',
        'How long must my password be?',
        'What should I do after signing up?',
      ],
      bn: [
        'Nuvia-তে অ্যাকাউন্ট কীভাবে খুলব?',
        'ইউজারনেমে কী কী ব্যবহার করা যায়?',
        'পাসওয়ার্ড কত অক্ষরের হতে হবে?',
        'সাইনআপের পর কী করতে হবে?',
      ],
    },
  },
  {
    id: 'login',
    icon: LogIn,
    label: { en: 'Log in', bn: 'লগইন' },
    questions: {
      en: [
        'How do I log in to Nuvia?',
        "It shows 'Invalid credentials'. What should I do?",
        'I cannot log in. What can I try?',
        'Can I log in with Google, X or Discord?',
      ],
      bn: [
        'Nuvia-তে লগইন কীভাবে করব?',
        "'Invalid credentials' দেখাচ্ছে, কী করব?",
        'লগইন করতে পারছি না, কী কী চেষ্টা করব?',
        'গুগল, এক্স বা ডিসকর্ড দিয়ে কি লগইন করা যায়?',
      ],
    },
  },
  {
    id: 'password',
    icon: KeyRound,
    label: { en: 'Password', bn: 'পাসওয়ার্ড' },
    questions: {
      en: [
        'What should I do if I forgot my password?',
        'The password reset email is not arriving. What should I do?',
        "It says 'Reset link expired'. What should I do?",
        'I do not remember my email either. What should I do?',
      ],
      bn: [
        'পাসওয়ার্ড ভুলে গেলে কী করব?',
        'পাসওয়ার্ড রিসেটের ইমেইল আসছে না, কী করব?',
        "'Reset link expired' দেখাচ্ছে, কী করব?",
        'আমার ইমেইলটাও মনে নেই, কী করব?',
      ],
    },
  },
  {
    id: 'signout',
    icon: LogOut,
    label: { en: 'Sign out', bn: 'সাইন আউট' },
    questions: {
      en: [
        'How do I log out or sign out?',
        'If I sign out, will I be signed out on other devices too?',
      ],
      bn: [
        'লগআউট বা সাইন আউট কীভাবে করব?',
        'সাইন আউট করলে কি অন্য ডিভাইসেও বের হয়ে যাব?',
      ],
    },
  },
];
