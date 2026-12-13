// src/i18n/projectsPage.ts
//
// Pagina "Progetti" (/en/projects/, /it/progetti/ ...). Elenca il deployment log
// (config/site.ts DEPLOYMENTS) e, quando c'è, il case study di ogni impianto.
//
// Come aggiungere un case study: in CASE_STUDIES, con la chiave `id` del deployment,
// scrivere per ogni lingua sfida, lavoro svolto e risultato. Regole:
// - solo fatti confermati da Ciro, con numeri dove possibile (tempo ciclo, giorni di
//   avviamento, robot in cella, OEE);
// - nessun nome OEM o cliente senza autorizzazione scritta: "costruttore premium
//   tedesco", "integratore europeo", ecc.;
// - `brands`: marche robot/PLC/visione usate sull'impianto (nomi come in config/site.ts).
// Se un nuovo impianto cambia l'elenco dei paesi, aggiornare anche `description`.
import type { Locale } from './ui';

export interface CaseStudyCopy {
  challenge: string;
  work: string[];
  result: string[];
}

export interface CaseStudy {
  brands?: string[];
  copy: Partial<Record<Locale, CaseStudyCopy>>;
}

/** Case study per id del deployment. Vuoto finché Ciro non descrive gli impianti. */
export const CASE_STUDIES: Record<string, CaseStudy> = {};

export const PROJECTS_PAGE: Record<Locale, {
  title: string;
  description: string;
  h1: string;
  lede: string;
  challenge: string;
  work: string;
  result: string;
  application: string;
  period: string;
  platforms: string;
  heroLink: string;
}> = {
  en: {
    title: 'Automotive Robot Commissioning Projects',
    description: 'Robot, PLC and vision commissioning projects on automotive lines in Belgium, Italy, the UK, Germany and Sweden: plant, application and period.',
    h1: 'Recent projects on automotive lines',
    lede: 'Plants where our team programmed and commissioned robots, PLCs and vision systems. Customer names stay out of our marketing and are available under NDA.',
    challenge: 'The challenge',
    work: 'What we did',
    result: 'Result',
    application: 'Application',
    period: 'Period',
    platforms: 'Platforms',
    heroLink: 'All projects',
  },
  es: {
    title: 'Proyectos de puesta en marcha en automoción',
    description: 'Proyectos de puesta en marcha de robots, PLC y visión en líneas de automoción en Bélgica, Italia, Reino Unido, Alemania y Suecia: planta, aplicación y periodo.',
    h1: 'Proyectos recientes en líneas de automoción',
    lede: 'Plantas donde nuestro equipo programó y puso en marcha robots, PLC y sistemas de visión. Los nombres de los clientes no aparecen en nuestra comunicación y están disponibles bajo NDA.',
    challenge: 'El reto',
    work: 'Qué hicimos',
    result: 'Resultado',
    application: 'Aplicación',
    period: 'Periodo',
    platforms: 'Plataformas',
    heroLink: 'Todos los proyectos',
  },
  it: {
    title: 'Progetti di messa in servizio automotive',
    description: 'Progetti di messa in servizio di robot, PLC e visione su linee automotive in Belgio, Italia, Regno Unito, Germania e Svezia: stabilimento, applicazione e periodo.',
    h1: 'Progetti recenti su linee automotive',
    lede: 'Stabilimenti in cui la nostra squadra ha programmato e messo in servizio robot, PLC e sistemi di visione. I nomi dei clienti restano fuori dalla nostra comunicazione e sono disponibili sotto NDA.',
    challenge: 'La sfida',
    work: 'Cosa abbiamo fatto',
    result: 'Risultato',
    application: 'Applicazione',
    period: 'Periodo',
    platforms: 'Piattaforme',
    heroLink: 'Tutti i progetti',
  },
  de: {
    title: 'Inbetriebnahme-Projekte im Automobilbau',
    description: 'Inbetriebnahme-Projekte für Roboter, SPS und Bildverarbeitung an Automobillinien in Belgien, Italien, Großbritannien, Deutschland und Schweden.',
    h1: 'Aktuelle Projekte an Automobillinien',
    lede: 'Werke, in denen unser Team Roboter, SPS und Bildverarbeitungssysteme programmiert und in Betrieb genommen hat. Kundennamen bleiben aus unserer Kommunikation heraus und sind unter NDA verfügbar.',
    challenge: 'Die Aufgabe',
    work: 'Was wir getan haben',
    result: 'Ergebnis',
    application: 'Anwendung',
    period: 'Zeitraum',
    platforms: 'Plattformen',
    heroLink: 'Alle Projekte',
  },
};
