// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// `SITE_URL` overrides the origin for a future custom domain; the fallback is
// the host the site is actually served from, so canonical, hreflang, og:image
// and the sitemap never point at an origin that does not resolve.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://keinan-portfolio.yusufgamesintara.workers.dev',
  integrations: [
    react(),
    sitemap({
      i18n: {
        defaultLocale: 'id',
        locales: { id: 'id', en: 'en' },
      },
    }),
  ],
  markdown: {
    // The galley prints on newsprint, so code blocks follow the light Shiki theme.
    shikiConfig: { theme: 'github-light' },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
