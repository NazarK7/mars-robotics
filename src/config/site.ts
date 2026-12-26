// src/config/site.ts
import type { Locale } from '../i18n/ui';

export const FOUNDED_YEAR = 2013;
export const GA_MEASUREMENT_ID = 'G-BZNL3BLNEJ';
/** Chiave pubblica del progetto Ahrefs Web Analytics (data-key dello snippet). */
export const AHREFS_ANALYTICS_KEY = '71OcmihbyONSoq+chJMlbw';
export const POLICY_EFFECTIVE_DATE = '2026-12-26';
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
  linkedinCompany: 'https://www.linkedin.com/company/ma.r.s.-robotic-systems/' as string | null,
  /** Scheda Google Business Profile (URL "Condividi" della scheda, es. https://maps.app.goo.gl/...
   *  oppure https://www.google.com/maps?cid=...). Finché è null non compare nel JSON-LD. */
  googleBusinessProfile: null as string | null,
  /** CIF nazionale spagnolo. */
  vatId: 'B93254803',
  /** NIF-IVA intracomunitario (fatturazione UE / operazioni transfrontaliere). Verificato. */
  vatIdEU: 'ESB93254803',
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
  /** Dato confermato da Ciro (21/12/2026). Se cambia: ceoBio in i18n/ui.ts e llms*.txt. */
  experienceYears: '37+',
  countries: 9,
} as const;

/** Formazione certificata dal costruttore: solo attestati effettivamente posseduti. */
/** Dimensione e composizione della squadra: alimenta Home (riga sotto la lede), About e JSON-LD
 *  (numberOfEmployees). Se cambia, aggiornare anche i testi con "5" in i18n/ui.ts
 *  (meta aboutDescription, aboutPage.lede) e public/llms.txt / llms-full.txt. */
export const TEAM = {
  size: 5,
  composition: '1 senior lead programmer (robot, PLC, vision), 2 robot programmers, 2 PLC programmers',
  /** Ruoli mostrati nella pagina About (etichette in i18n aboutPage.teamRoles). La somma deve fare `size`. */
  roles: [
    { key: 'lead', count: 1 },
    { key: 'robot', count: 2 },
    { key: 'plc', count: 2 },
  ],
} as const;

/** Lingue in cui la squadra lavora con i clienti (JSON-LD knowsLanguage / contactPoint). */
export const TEAM_LANGUAGES = ['en', 'es', 'it', 'pl', 'de'] as const;
/** Lingue del CEO (nodo Person). */
export const CEO_LANGUAGES = ['it', 'es', 'en', 'pl'] as const;

/** Testo fisso dell'entità per JSON-LD: deve restare identico su tutte le pagine
 *  e coerente con LinkedIn, Google Business Profile e directory. */
export const ORG_DESCRIPTION =
  'Engineering company in Cullera (Valencia, Spain). A team of 5 robot, PLC and machine vision programmers commissions automotive production lines on site, in Europe and worldwide. Founded in 2013.';

/** Area servita in schema.org: Europa + resto del mondo (non solo UE). */
export const AREA_SERVED_SCHEMA = [
  { '@type': 'Place', name: 'Europe' },
  { '@type': 'Place', name: 'Worldwide' },
];

/** Competenze dichiarate in JSON-LD (knowsAbout) e llms.txt, oltre alle marche. */
export const SKILLS = [
  'Industrial robot programming', 'Robot commissioning', 'Automotive production lines',
  'ABB RAPID', 'ABB SafeMove', 'KUKA KRL', 'Siemens S7-1500', 'Siemens S7-1200', 'TIA Portal',
  'SCL', 'Siemens Safety', 'PROFINET', 'Cognex In-Sight', 'Machine vision',
  'TCP calibration', 'Work object calibration', 'ISO 13849-1', 'ISO 10218',
  'Robot cell troubleshooting', 'Robot cell alignment', 'Root cause analysis', 'Robot payload definition',
  'Camera-to-robot calibration',
  'PLC programming', 'Offline programming', 'Virtual commissioning', 'Cycle time optimization',
  'Resistance spot welding', 'Sealing and dispensing', 'Roller hemming', 'Electric motor assembly',
] as const;

export const CERTIFIED_TRAINING = ['ABB', 'FANUC', 'KUKA', 'Cognex'] as const;

/** Piattaforme robot su cui MA.R.S. programma. Testo, non loghi: evita il nodo licenze marchi. */
export const ROBOT_PLATFORMS = [
  'ABB', 'KUKA', 'FANUC', 'COMAU', 'Yaskawa',
  'Mitsubishi', 'Panasonic', 'Universal Robots',
] as const;

export const CONTROL_PLATFORMS = ['Siemens', 'Allen-Bradley'] as const;
export const VISION_PLATFORMS = ['Cognex', 'Keyence', 'ISRA', 'VMT', 'INOS'] as const;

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
  /** Chiave stabile: collega il progetto al case study in i18n/projectsPage.ts. */
  id: string;
  city: CityName; country: string; app: ApplicationKey; from: number; to: number;
}> = [
  { id: 'brussels-sealing', city: { en: 'Brussels', es: 'Bruselas', it: 'Bruxelles', de: 'Brüssel' },
                                       country: 'BE', app: 'sealing',       from: 2017, to: 2019 },
  { id: 'santagata-sealing', city: 'Sant’Agata Bolognese', country: 'IT', app: 'sealing',       from: 2018, to: 2018 },
  { id: 'liverpool-welding', city: 'Liverpool',                 country: 'GB', app: 'welding',       from: 2018, to: 2019 },
  { id: 'zwickau-welding', city: 'Zwickau',                   country: 'DE', app: 'welding',       from: 2021, to: 2022 },
  { id: 'stuttgart-hemming', city: 'Stuttgart',                 country: 'DE', app: 'hemming',       from: 2022, to: 2023 },
  { id: 'floby-motor-assembly', city: 'Floby',                     country: 'SE', app: 'motorAssembly', from: 2025, to: 2026 },
];
