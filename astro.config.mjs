// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import react from '@astrojs/react';

export default defineConfig({
    site: 'https://help-nuvia.pages.dev',
  redirects: {
    '/': '/en/',
  },
  integrations: [
    react(),
    starlight({
      title: { en: 'Nuvia Help Center', bn: 'Nuvia হেল্প সেন্টার' },
      favicon: '/favicon.png',
      credits: false,
      defaultLocale: 'en',
      locales: {
        en: { label: 'English', lang: 'en' },
        bn: { label: 'বাংলা', lang: 'bn' },
      },
      customCss: ['./src/styles/tokens.css'],
      components: {
        Footer: './src/components/layout/SiteFooter.astro',
      },
      sidebar: [
        {
          label: 'Getting started',
          translations: { bn: 'শুরু করুন' },
          autogenerate: { directory: 'getting-started' },
        },
          {
           label: 'Account & login',
           translations: { bn: 'অ্যাকাউন্ট ও লগইন' },
           autogenerate: { directory: 'account-login' },
         },
      ],
    }),
  ],
});
