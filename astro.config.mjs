// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://yektaenergykardo.ir',
  trailingSlash: 'never',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/webmail') && !page.endsWith('/404'),
      i18n: {
        defaultLocale: 'fa',
        locales: {
          fa: 'fa-IR',
          en: 'en-US',
        },
      },
    }),
  ],
  adapter: cloudflare({
    imageService: 'compile',
  }),
  vite: {
    plugins: [tailwindcss()],
  },
});
