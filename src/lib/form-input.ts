// src/lib/form-input.ts
// Lettura dei campi dei form pubblici (contatto, candidatura). I form non
// hanno maxlength lato client e il testo finisce nel pannello admin e nelle
// email di notifica: qui viene ripulito e limitato.
import { LOCALES, type Locale } from '../i18n/ui';

export const FIELD_LIMITS = {
  name: 120,
  email: 254,
  phone: 40,
  company: 160,
  message: 5000,
  filename: 200,
} as const;

/** Il messaggio conserva gli a capo; gli altri campi sono su una riga sola
 *  (finiscono anche in oggetto e Reply-To della mail di notifica). */
export function textField(formData: FormData, name: keyof typeof FIELD_LIMITS): string {
  const raw = String(formData.get(name) ?? '');
  const cleaned =
    name === 'message'
      ? raw.replace(/\r\n?/g, '\n').replace(/[\x00-\x08\x0b-\x1f\x7f]/g, '')
      : raw.replace(/[\x00-\x1f\x7f]+/g, ' ');
  return cleaned.trim().slice(0, FIELD_LIMITS[name]);
}

/** Lingua del sito da cui arriva la richiesta; 'en' se il valore non è valido. */
export function localeField(formData: FormData): Locale {
  const value = String(formData.get('locale') ?? '');
  return (LOCALES as readonly string[]).includes(value) ? (value as Locale) : 'en';
}

/** Nome file del CV senza percorso né caratteri di controllo. */
export function cleanFilename(name: string): string {
  const base = name.split(/[\\/]/).pop() ?? '';
  return base.replace(/[\x00-\x1f\x7f]/g, '').trim().slice(0, FIELD_LIMITS.filename) || 'cv';
}
