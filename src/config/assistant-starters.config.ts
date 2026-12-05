import { UserPlus, LogIn, KeyRound, ShieldCheck, type LucideIcon } from 'lucide-react';
import type { Locale } from '@/config/site.config';

export interface AssistantStarterTopic {
  id: string;
  icon: LucideIcon;
  /** Icon color (same colors as the Nuvia app) */
  color: string;
  label: Record<Locale, string>;
  /** Must match the assistant backend knowledge base exactly */
  questions: Record<Locale, readonly string[]>;
}

// The backend knowledge base is in Bengali for now, so both language pages
// show the same Bengali questions (exactly like the Nuvia app).
// When English questions are added to the backend, put them in the `en` entries.
const SIGNUP_QUESTIONS = [
  'Nuvia-তে অ্যাকাউন্ট কীভাবে খুলব?',
  'ইউজারনেমে কী কী ব্যবহার করা যায়?',
  'পাসওয়ার্ড কত অক্ষরের হতে হবে?',
  'সাইনআপের পর কী করতে হবে?',
] as const;

const LOGIN_QUESTIONS = [
  'Nuvia-তে লগইন কীভাবে করব?',
  "'Invalid credentials' দেখাচ্ছে, কী করব?",
  'লগইন করতে পারছি না, কী কী চেষ্টা করব?',
  'গুগল, এক্স বা ডিসকর্ড দিয়ে কি লগইন করা যায়?',
] as const;

const PASSWORD_QUESTIONS = [
  'পাসওয়ার্ড ভুলে গেলে কী করব?',
  'পাসওয়ার্ড রিসেটের ইমেইল আসছে না, কী করব?',
  "'Reset link expired' দেখাচ্ছে, কী করব?",
  'আমার ইমেইলটাও মনে নেই, কী করব?',
] as const;

const SIGNOUT_QUESTIONS = [
  'লগআউট বা সাইন আউট কীভাবে করব?',
  'সাইন আউট করলে কি অন্য ডিভাইসেও বের হয়ে যাব?',
] as const;

export const ASSISTANT_STARTER_TOPICS: readonly AssistantStarterTopic[] = [
  {
    id: 'signup',
    icon: UserPlus,
    color: '#3b82f6',
    label: { en: 'Sign up', bn: 'সাইন আপ' },
    questions: { en: SIGNUP_QUESTIONS, bn: SIGNUP_QUESTIONS },
  },
  {
    id: 'login',
    icon: LogIn,
    color: '#10b981',
    label: { en: 'Log in', bn: 'লগইন' },
    questions: { en: LOGIN_QUESTIONS, bn: LOGIN_QUESTIONS },
  },
  {
    id: 'password',
    icon: KeyRound,
    color: '#f59e0b',
    label: { en: 'Password', bn: 'পাসওয়ার্ড' },
    questions: { en: PASSWORD_QUESTIONS, bn: PASSWORD_QUESTIONS },
  },
  {
    id: 'signout',
    icon: ShieldCheck,
    color: '#f43f5e',
    label: { en: 'Sign out', bn: 'সাইন আউট' },
    questions: { en: SIGNOUT_QUESTIONS, bn: SIGNOUT_QUESTIONS },
  },
];
