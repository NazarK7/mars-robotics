// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import securityHeaders from './src/integrations/security-headers.mjs';

export default defineConfig({
  site: 'https://marsroboticsystems.com',
  trailingSlash: 'always',
  redirects: {
    '/': '/en/',
    // Molti strumenti (e alcuni crawler) cercano /sitemap.xml per primo.
    '/sitemap.xml': '/sitemap-index.xml',
  },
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
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        // Stessi codici hreflang delle pagine (solo lingua, vedi LOCALE_META).
        locales: { en: 'en', es: 'es', it: 'it', de: 'de' },
      },
      // Data del build su ogni URL: aiuta Bing/IndexNow e Google a ricontrollare le pagine.
      lastmod: new Date(),
      filter: (page) => !page.includes('/admin') && !page.includes('/thank-you'),
    }),
    // Dopo l'adapter: scrive gli header di sicurezza nel config.json di Vercel.
    securityHeaders(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});