// src/config/site.ts

/** ⚠️ DA VERIFICARE CON CIRO: l'anno si riferisce alla S.L. o alla carriera del fondatore?
 *  Il claim "25 anni" sul sito pubblico dev'essere sostenibile. */
export const FOUNDED_YEAR = 2013;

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
  street: 'Calle José Burguera 37',
  postalCode: '46400',
  city: 'Cullera',
  region: 'Valencia',
  country: 'ES',
  linkedin: 'https://www.linkedin.com/in/ciro-capelletta/',
  /** TODO: CIF della S.L. — obbligatorio nel footer per una società spagnola */
  vatId: '',
} as const;

/** Piattaforme robot su cui MA.R.S. programma. Testo, non loghi: evita il nodo licenze marchi. */
export const ROBOT_PLATFORMS = [
  'ABB', 'KUKA', 'FANUC', 'COMAU', 'Yaskawa',
  'Mitsubishi', 'Panasonic', 'Universal Robots',
] as const;

export const CONTROL_PLATFORMS = ['Siemens', 'Allen-Bradley'] as const;
export const VISION_PLATFORMS = ['Cognex', 'ISRA', 'VMT', 'INOS'] as const;

export type ApplicationKey =
  | 'sealing' | 'welding' | 'hemming' | 'motorAssembly';

/** Deployment log. Città e periodo sono verificabili; il nome dell'OEM resta fuori
 *  finché non arriva autorizzazione scritta (vedi nota marchi). */
export const DEPLOYMENTS: ReadonlyArray<{
  city: string; country: string; app: ApplicationKey; from: number; to: number;
}> = [
  { city: 'Sant\u2019Agata Bolognese', country: 'IT', app: 'sealing',       from: 2018, to: 2018 },
  { city: 'Brussels',                  country: 'BE', app: 'sealing',       from: 2018, to: 2019 },
  { city: 'Liverpool',                 country: 'GB', app: 'welding',       from: 2018, to: 2021 },
  { city: 'Stuttgart',                 country: 'DE', app: 'hemming',       from: 2021, to: 2023 },
  { city: 'Rastatt',                   country: 'DE', app: 'welding',       from: 2023, to: 2025 },
  { city: 'Floby',                     country: 'SE', app: 'motorAssembly', from: 2025, to: 2026 },
];