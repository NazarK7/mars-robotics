// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://marsroboticsystems.com',
  trailingSlash: 'always',
  // 'static' + adapter = tutto prerenderizzato tranne le route
  // marcate con `export const prerender = false` (upload CV, admin, API).
  // Il sito vetrina resta HTML statico servito da CDN: TTFB minimo, costo Vercel minimo.
  output: 'static',
  adapter: vercel({
    imageService: true,
    webAnalytics: { enabled: true },
  }),
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'it', 'de'],
    routing: {
      // prefisso su TUTTE le lingue: /en/, /es/, /it/, /de/
      prefixDefaultLocale: true,
      redirectToDefaultLocale: true,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en-GB', es: 'es-ES', it: 'it-IT', de: 'de-DE' },
      },
      filter: (page) => !page.includes('/admin') && !page.includes('/thank-you'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});