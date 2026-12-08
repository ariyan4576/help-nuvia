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
            favicon: '/favicon.png',
      head: [
        { tag: 'link', attrs: { rel: 'manifest', href: '/site.webmanifest' } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
        { tag: 'meta', attrs: { name: 'theme-color', content: '#4F46E5' } },
        { tag: 'meta', attrs: { name: 'mobile-web-app-capable', content: 'yes' } },
      ],
      credits: false,
      routeMiddleware: './src/routeData.ts',
      pagination: false,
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
          label: 'Account & login',
          translations: { bn: 'অ্যাকাউন্ট ও লগইন' },
          
          items: [
            { slug: 'account-login/how-to-create-an-account' },
            { slug: 'account-login/how-to-log-in' },
            { slug: 'account-login/reset-password' },
            { slug: 'account-login/deactivate-account' },
            {
              label: 'Editing profile',
              translations: { bn: 'প্রোফাইল এডিট করা' },
              autogenerate: { directory: 'account-login/editing-profile' },
            },
          ],
        },
        {
          label: 'Feed, Reels & Stories',
          translations: { bn: 'ফিড, রিলস ও স্টোরি' },
          items: [
            { slug: 'feed-reels-stories/creating-a-post' },
            { slug: 'feed-reels-stories/creating-a-reel' },
            { slug: 'feed-reels-stories/nuvia-stories' },
            { slug: 'feed-reels-stories/searching-on-nuvia' },
          ],
        },
        {
          label: 'Messages & Circle',
          translations: { bn: 'মেসেজ ও সার্কেল' },
          items: [
            { slug: 'messages-circle/understanding-circle' },
            { slug: 'messages-circle/sending-and-accepting-circle-requests' },
            { slug: 'messages-circle/managing-your-circle-members' },
          ],
        },
      ],
    }),
  ],
});
