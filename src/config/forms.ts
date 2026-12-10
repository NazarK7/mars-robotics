// src/config/forms.ts

/** Access key pubblica di Web3Forms (https://web3forms.com). Non è un segreto:
 *  è pensata per stare nel bundle client-side. Creane una gratuita con l'email
 *  a cui vuoi ricevere le richieste, poi incollala qui. */
export const WEB3FORMS_ACCESS_KEY = ''; // TODO: incollare la access key da web3forms.com

/** Site key pubblica hCaptcha per l'integrazione zero-config di Web3Forms
 *  (fissa sul piano free, la stessa per tutti gli utenti Web3Forms — non è
 *  legata al vostro account). Va sostituita solo se passate a un piano Pro
 *  con sitekey propria. */
export const HCAPTCHA_SITE_KEY = '50b2fe65-b00b-4b9e-ad62-3ba471098be2';
/** Dimensione massima del CV. Vercel rifiuta le richieste oltre 4,5 MB (limite
 *  delle Functions, file + altri campi): con 4 MB il file arriva sempre al
 *  server, che può rispondere con un errore chiaro. Aggiornare anche i testi
 *  "max 4 MB" in src/i18n/ui.ts. */
export const CV_MAX_MB = 4;
