// src/i18n/utils.ts
import { LOCALES, DEFAULT_LOCALE, ui, type Locale, type Translations } from './ui';
import { ROUTES, type RouteKey } from './routes';

export function getLocaleFromUrl(url: URL): Locale {
  const segment = url.pathname.split('/')[1];
  return (LOCALES as readonly string[]).includes(segment)
    ? (segment as Locale)
    : DEFAULT_LOCALE;
}

export function useTranslations(locale: Locale): Translations {
  return ui[locale];
}

/** Costruisce un path localizzato con trailing slash costante.
 *  pathFor('de', 'careers') -> '/de/karriere/' ; pathFor('it') -> '/it/' */
export function pathFor(locale: Locale, key: RouteKey = 'home', ...rest: string[]): string {
  const segments = [locale, ROUTES[key][locale], ...rest].filter(Boolean);
  return `/${segments.join('/')}/`;
}

export function absoluteUrl(siteUrl: string, path: string): string {
  return new URL(path, siteUrl).href;
}

/** Tutte le varianti di lingua della pagina corrente: alimenta hreflang e switcher. */
export function alternatesFor(key: RouteKey, rest?: Partial<Record<Locale, string[]>>) {
  return LOCALES.map((locale) => ({ locale, path: pathFor(locale, key, ...(rest?.[locale] ?? [])) }));
}