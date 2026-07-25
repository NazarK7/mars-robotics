// src/i18n/routes.ts
import type { Locale } from './ui';

export const ROUTES = {
  home:         { en: '',             es: '',            it: '',               de: '' },
  services:     { en: 'services',     es: 'servicios',   it: 'servizi',        de: 'leistungen' },
  applications: { en: 'applications', es: 'aplicaciones',it: 'applicazioni',   de: 'anwendungen' },
  projects:     { en: 'projects',     es: 'proyectos',   it: 'progetti',       de: 'projekte' },
  about:        { en: 'about',        es: 'empresa',     it: 'azienda',        de: 'unternehmen' },
  careers:      { en: 'careers',      es: 'empleo',      it: 'lavora-con-noi', de: 'karriere' },
  contact:      { en: 'contact',      es: 'contacto',    it: 'contatti',       de: 'kontakt' },
  privacy:      { en: 'privacy',      es: 'privacidad',  it: 'privacy',        de: 'datenschutz' },
  legal:        { en: 'legal-notice', es: 'aviso-legal', it: 'note-legali',    de: 'impressum' },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof ROUTES;

/** Voci che compaiono nella navigazione principale, in ordine. */
export const NAV_KEYS = [
  'services', 'applications', 'projects', 'about', 'careers', 'contact',
] as const satisfies readonly RouteKey[];