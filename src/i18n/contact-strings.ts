import type { Locale } from '@/config/site.config';
import type { ContactTopic } from '@/types/contact.types';

export interface ContactStrings {
  pageTitle: string;
  pageDescription: string;
  chooseTitle: string;
  chooseHint: string;
  tryAssistant: string;
  topics: Record<ContactTopic, { label: string; hint: string }>;
  changeTopic: string;
  fields: {
    name: string;
    email: string;
    emailHelp: string;
    username: string;
    usernameHelp: string;
    usernameHelpRequired: string;
    link: string;
    linkHelp: string;
    message: string;
    messageHelp: string;
    optional: string;
  };
  warning: string;
  privacyNote: string;
  privacyLink: string;
  submit: string;
  sending: string;
  successTitle: string;
  successBody: string;
  referenceLabel: string;
  responseTime: string;
  backToHelp: string;
  errors: {
    name: string;
    email: string;
    username: string;
    usernameRequired: string;
    link: string;
    message: string;
    not_configured: string;
    too_many: string;
    failed: string;
  };
}

const en: ContactStrings = {
  pageTitle: 'Contact us',
  pageDescription: 'Get in touch with the Nuvia support team.',
  chooseTitle: 'What do you need help with?',
  chooseHint: 'Many questions are answered instantly. You can try these first:',
  tryAssistant: 'Ask the assistant',
  topics: {
    cant_login: { label: "I can't log in", hint: 'Password, email or sign-in problems' },
    account_hacked: { label: 'My account was hacked', hint: 'Someone else is using my account' },
    privacy_safety: { label: 'Privacy or safety concern', hint: 'Report a safety or privacy issue' },
    other: { label: 'Something else', hint: 'Any other question for our team' },
  },
  changeTopic: '← Change topic',
  fields: {
    name: 'Your name',
    email: 'Email address',
    emailHelp: 'We will reply to this address.',
    username: 'Nuvia username',
    usernameHelp: 'Helps us find your account.',
    usernameHelpRequired: 'Required, so we can find your account.',
    link: 'Link to the profile or content',
    linkHelp: 'Paste the web address of what you are reporting.',
    message: 'Message',
    messageHelp: 'Please describe what happened (at least 20 characters).',
    optional: '(optional)',
  },
  warning: 'Never include your password or OTP codes in this message.',
  privacyNote: 'We use your email only to reply to you. See our',
  privacyLink: 'Privacy Policy',
  submit: 'Send message',
  sending: 'Sending…',
  successTitle: 'We got your message',
  successBody: 'Thank you for contacting Nuvia.',
  referenceLabel: 'Your reference number',
  responseTime: 'We usually reply within {days} business days. Security reports are reviewed first.',
  backToHelp: 'Back to Help Center',
  errors: {
    name: 'Please enter your name (2 to 80 characters).',
    email: 'Please enter a valid email address.',
    username: 'The username cannot contain spaces.',
    usernameRequired: 'Please enter your Nuvia username.',
    link: 'Please enter a valid web address starting with https://',
    message: 'Please write between 20 and 2000 characters.',
    not_configured: 'Contact is not available right now. Please try again later.',
    too_many: 'Too many messages. Please try again later.',
    failed: 'Could not send your message. Please try again.',
  },
};

const bn: ContactStrings = {
  pageTitle: 'যোগাযোগ করুন',
  pageDescription: 'Nuvia সাপোর্ট টিমের সাথে যোগাযোগ করুন।',
  chooseTitle: 'কী নিয়ে সাহায্য দরকার?',
  chooseHint: 'অনেক প্রশ্নের উত্তর সাথে সাথে পাওয়া যায়। আগে এটা চেষ্টা করতে পারেন:',
  tryAssistant: 'সহকারীকে জিজ্ঞেস করুন',
  topics: {
    cant_login: { label: 'লগইন করতে পারছি না', hint: 'পাসওয়ার্ড, ইমেইল বা সাইন ইনের সমস্যা' },
    account_hacked: { label: 'আমার অ্যাকাউন্ট হ্যাক হয়েছে', hint: 'অন্য কেউ আমার অ্যাকাউন্ট ব্যবহার করছে' },
    privacy_safety: { label: 'প্রাইভেসি বা নিরাপত্তার উদ্বেগ', hint: 'নিরাপত্তা বা প্রাইভেসির সমস্যা জানান' },
    other: { label: 'অন্য কিছু', hint: 'আমাদের টিমের কাছে অন্য কোনো প্রশ্ন' },
  },
  changeTopic: '← বিষয় বদলান',
  fields: {
    name: 'আপনার নাম',
    email: 'ইমেইল ঠিকানা',
    emailHelp: 'এই ঠিকানায় আমরা উত্তর দেব।',
    username: 'Nuvia ইউজারনেম',
    usernameHelp: 'আপনার অ্যাকাউন্ট খুঁজে পেতে সাহায্য করে।',
    usernameHelpRequired: 'আবশ্যক, যাতে আমরা আপনার অ্যাকাউন্ট খুঁজে পাই।',
    link: 'প্রোফাইল বা কনটেন্টের লিংক',
    linkHelp: 'যেটা নিয়ে অভিযোগ, তার ওয়েব ঠিকানা দিন।',
    message: 'বার্তা',
    messageHelp: 'কী হয়েছে তা লিখুন (কমপক্ষে ২০ অক্ষর)।',
    optional: '(ঐচ্ছিক)',
  },
  warning: 'এই বার্তায় কখনও পাসওয়ার্ড বা OTP কোড লিখবেন না।',
  privacyNote: 'আপনার ইমেইল শুধু উত্তর দিতে ব্যবহার করা হবে। দেখুন আমাদের',
  privacyLink: 'প্রাইভেসি পলিসি',
  submit: 'বার্তা পাঠান',
  sending: 'পাঠানো হচ্ছে…',
  successTitle: 'আপনার বার্তা পেয়েছি',
  successBody: 'Nuvia-তে যোগাযোগ করার জন্য ধন্যবাদ।',
  referenceLabel: 'আপনার রেফারেন্স নম্বর',
  responseTime: 'আমরা সাধারণত {days} কর্মদিবসের মধ্যে উত্তর দিই। নিরাপত্তা-সংক্রান্ত বার্তা আগে দেখা হয়।',
  backToHelp: 'হেল্প সেন্টারে ফিরুন',
  errors: {
    name: 'আপনার নাম লিখুন (২ থেকে ৮০ অক্ষর)।',
    email: 'সঠিক ইমেইল ঠিকানা লিখুন।',
    username: 'ইউজারনেমে ফাঁকা জায়গা থাকতে পারবে না।',
    usernameRequired: 'আপনার Nuvia ইউজারনেম লিখুন।',
    link: 'https:// দিয়ে শুরু হওয়া সঠিক ওয়েব ঠিকানা দিন।',
    message: '২০ থেকে ২০০০ অক্ষরের মধ্যে লিখুন।',
    not_configured: 'যোগাযোগ এখন পাওয়া যাচ্ছে না। পরে আবার চেষ্টা করুন।',
    too_many: 'অনেক বেশি বার্তা পাঠানো হয়েছে। পরে আবার চেষ্টা করুন।',
    failed: 'বার্তা পাঠানো যায়নি। আবার চেষ্টা করুন।',
  },
};

const dictionary: Record<Locale, ContactStrings> = { en, bn };

export function getContactStrings(locale: Locale): ContactStrings {
  return dictionary[locale];
    }
