// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://marsroboticsystems.com',
  trailingSlash: 'always',
  redirects: { '/': '/en/' },
  // 'static' + adapter = tutto prerenderizzato tranne le route
  // marcate con `export const prerender = false` (upload CV, admin, API).
  // Il sito vetrina resta HTML statico servito da CDN: TTFB minimo, costo Vercel minimo.
  output: 'static',
  adapter: vercel({
    imageService: true,
    // webAnalytics rimosso: Vercel Analytics e Google Analytics ora si
    // caricano entrambi manualmente da CookieBanner.astro, solo dopo
    // consenso esplicito alla categoria "Statistiche".

  }),
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'it', 'de'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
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