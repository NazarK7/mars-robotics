// src/config/site.ts
import type { Locale } from '../i18n/ui';

export const FOUNDED_YEAR = 2013;
export const GA_MEASUREMENT_ID = 'G-BZNL3BLNEJ';
export const POLICY_EFFECTIVE_DATE = '2026-12-10';
export const SITE = {
  url: 'https://marsroboticsystems.com',
  legalName: 'MA.R.S. Robotic Systems S.L.',
  shortName: 'MA.R.S. Robotic Systems',
  email: 'info@marsroboticsystems.com',
  emailDirect: 'ciro@marsroboticsystems.com',
  phone: '+34601367010',
  phoneDisplay: '+34 601 367 010',
  phoneOwner: 'Ciro',
  phoneSecondary: '+34653067210',
  phoneSecondaryDisplay: '+34 653 06 72 10',
  phoneSecondaryOwner: 'Helena',
  /** Domicilio sociale come da carta intestata (piso 1, puerta 1). */
  street: 'Calle José Burguera 37, P. 1-1',
  postalCode: '46400',
  city: 'Cullera',
  region: 'Valencia',
  country: 'ES',
  /** Profilo personale del CEO. Quando esisterà la pagina aziendale MA.R.S.
   *  su LinkedIn, metterla in `linkedinCompany`: footer e schema.org la
   *  useranno al posto di questo. */
  linkedin: 'https://www.linkedin.com/in/ciro-capelletta/',
  linkedinCompany: null as string | null,
  /** CIF nazionale spagnolo. */
  vatId: 'B93254803',
  /** NIF-IVA intracomunitario (per fatturazione UE / operazioni transfrontaliere).
   *  Da verificare con la gestoría (iscrizione al ROI) prima di considerarlo definitivo. */
  vatIdEU: 'ESB93254803',
  /** Dati di iscrizione al Registro Mercantil (art. 10 LSSI-CE), dalla escritura.
   *  Es.: 'Registro Mercantil de Valencia, Tomo 0000, Folio 00, Hoja V-000000, Inscripción 1ª'.
   *  Finché è null la riga non compare nella pagina Aviso Legal / Impressum. */
  registry: null as string | null,
  /** Amministratore / rappresentante legale, mostrato in Aviso Legal / Impressum. */
  legalRepresentative: 'Ciro Capelletta',
} as const;

/** Profilo pubblico usato nella pagina About. `photo` è un path sotto /public
 *  (es. '/images/team/ciro-capelletta.jpg'): finché è null si mostra il monogramma. */
export const CEO = {
  name: 'Ciro Capelletta',
  initials: 'CC',
  jobTitle: 'CEO',
  photo: null as string | null,
  automationSince: 1997,
  countries: 9,
} as const;

/** Formazione certificata dal costruttore: solo attestati effettivamente posseduti. */
export const CERTIFIED_TRAINING = ['ABB', 'FANUC', 'KUKA', 'Cognex'] as const;

/** Piattaforme robot su cui MA.R.S. programma. Testo, non loghi: evita il nodo licenze marchi. */
export const ROBOT_PLATFORMS = [
  'ABB', 'KUKA', 'FANUC', 'COMAU', 'Yaskawa',
  'Mitsubishi', 'Panasonic', 'Universal Robots',
] as const;

export const CONTROL_PLATFORMS = ['Siemens', 'Allen-Bradley'] as const;
export const VISION_PLATFORMS = ['Cognex', 'ISRA', 'VMT', 'INOS'] as const;

export type ApplicationKey =
  | 'sealing' | 'welding' | 'hemming' | 'motorAssembly';

/** Nome città: stringa se uguale in tutte le lingue, altrimenti una per lingua. */
export type CityName = string | Readonly<Record<Locale, string>>;

export function cityName(city: CityName, locale: Locale): string {
  return typeof city === 'string' ? city : city[locale];
}

/** Deployment log, in ordine cronologico. Città e periodo devono coincidere con il
 *  profilo LinkedIn; il nome dell'OEM resta fuori finché non arriva autorizzazione
 *  scritta (vedi nota marchi). */
export const DEPLOYMENTS: ReadonlyArray<{
  city: CityName; country: string; app: ApplicationKey; from: number; to: number;
}> = [
  { city: { en: 'Brussels', es: 'Bruselas', it: 'Bruxelles', de: 'Brüssel' },
                                       country: 'BE', app: 'sealing',       from: 2017, to: 2019 },
  { city: 'Sant’Agata Bolognese', country: 'IT', app: 'sealing',       from: 2018, to: 2018 },
  { city: 'Liverpool',                 country: 'GB', app: 'welding',       from: 2018, to: 2019 },
  { city: 'Zwickau',                   country: 'DE', app: 'welding',       from: 2021, to: 2022 },
  { city: 'Stuttgart',                 country: 'DE', app: 'hemming',       from: 2022, to: 2023 },
  { city: 'Floby',                     country: 'SE', app: 'motorAssembly', from: 2025, to: 2026 },
];
