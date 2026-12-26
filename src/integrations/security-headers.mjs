// src/integrations/security-headers.mjs
//
// Header di sicurezza su tutte le risposte del sito (pagine statiche, API,
// redirect). Vengono scritti in .vercel/output/config.json, il file di routing
// che Vercel legge al deploy: con l'output generato dall'adapter non è
// garantito che gli "headers" di vercel.json vengano applicati.
//
// Gira dopo l'adapter: Astro mette l'adapter in testa alle integrazioni ed
// esegue gli hook in ordine, quindi config.json qui esiste già.
//
// CSP volutamente minima: limita framing, <base>, plugin e destinazione dei
// form, senza toccare gli script (Google Analytics, Trustpilot, Vercel
// Analytics e Ahrefs restano gestiti dal consenso cookie). L'area admin ha in più una
// CSP restrittiva propria (src/lib/admin-auth.ts).
import { readFile, writeFile } from 'node:fs/promises';

export const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Content-Security-Policy':
    "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'; upgrade-insecure-requests",
};

const ROUTE_SRC = '^/(.*)$';

export default function securityHeaders() {
  let root;
  return {
    name: 'mars-security-headers',
    hooks: {
      'astro:config:done': ({ config }) => {
        root = config.root;
      },
      'astro:build:done': async ({ logger }) => {
        const configUrl = new URL('.vercel/output/config.json', root);
        let vercelConfig;
        try {
          vercelConfig = JSON.parse(await readFile(configUrl, 'utf8'));
        } catch {
          // Build senza adapter Vercel (o file assente): niente da fare.
          logger.warn('config.json di Vercel non trovato: header di sicurezza non aggiunti.');
          return;
        }
        const routes = (vercelConfig.routes ?? []).filter((r) => r.src !== ROUTE_SRC || !r.continue);
        // Primo della lista con continue: si applica a ogni risposta e il
        // routing prosegue normalmente.
        routes.unshift({ src: ROUTE_SRC, headers: SECURITY_HEADERS, continue: true });
        vercelConfig.routes = routes;
        await writeFile(configUrl, JSON.stringify(vercelConfig, null, 2));
        logger.info('Header di sicurezza aggiunti a .vercel/output/config.json');
      },
    },
  };
}
