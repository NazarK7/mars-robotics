// src/i18n/brandPages.ts
//
// Pagine servizio per marca robot (/en/services/abb-robot-programming/ ecc.).
// Ogni pagina risponde a una ricerca precisa ("ABB robot programming commissioning")
// in tutte e 4 le lingue. Regola: solo fatti confermati. Nomi di funzioni o software
// specifici del costruttore (es. FANUC DCS, KUKA SafeOperation, Roboguide, WorkVisual)
// vanno aggiunti solo dopo conferma di Ciro.
import type { Locale } from './ui';

export const BRAND_KEYS = ['abb', 'fanuc', 'kuka', 'comau', 'siemens'] as const;
export type BrandKey = (typeof BRAND_KEYS)[number];

export const BRAND_NAMES: Record<BrandKey, string> = {
  abb: 'ABB',
  fanuc: 'FANUC',
  kuka: 'KUKA',
  comau: 'COMAU',
  siemens: 'Siemens',
};

/** Slug della pagina marca, sotto la route "services" di ogni lingua. */
export const BRAND_SLUGS: Record<BrandKey, Record<Locale, string>> = {
  abb: {
    en: 'abb-robot-programming',
    es: 'programacion-robots-abb',
    it: 'programmazione-robot-abb',
    de: 'abb-roboterprogrammierung',
  },
  fanuc: {
    en: 'fanuc-robot-programming',
    es: 'programacion-robots-fanuc',
    it: 'programmazione-robot-fanuc',
    de: 'fanuc-roboterprogrammierung',
  },
  kuka: {
    en: 'kuka-robot-programming',
    es: 'programacion-robots-kuka',
    it: 'programmazione-robot-kuka',
    de: 'kuka-roboterprogrammierung',
  },
  comau: {
    en: 'comau-robot-programming',
    es: 'programacion-robots-comau',
    it: 'programmazione-robot-comau',
    de: 'comau-roboterprogrammierung',
  },
  siemens: {
    en: 'siemens-plc-programming',
    es: 'programacion-plc-siemens',
    it: 'programmazione-plc-siemens',
    de: 'siemens-sps-programmierung',
  },
};

/** schema.org serviceType (inglese, uguale in tutte le lingue). */
export const BRAND_SERVICE_TYPE: Record<BrandKey, string> = {
  abb: 'ABB industrial robot programming and commissioning',
  fanuc: 'FANUC industrial robot programming and commissioning',
  kuka: 'KUKA industrial robot programming and commissioning',
  comau: 'COMAU industrial robot programming and commissioning',
  siemens: 'Siemens PLC programming and commissioning',
};

/** Segmenti di path per hreflang/canonical/switcher di una pagina marca. */
export function brandPathRest(brand: BrandKey): Record<Locale, string[]> {
  const s = BRAND_SLUGS[brand];
  return { en: [s.en], es: [s.es], it: [s.it], de: [s.de] };
}

interface BrandCopy {
  title: string;
  description: string;
  h1: string;
  lede: string;
  /** Punti specifici della marca; seguono i punti comuni (PLC, visione, ciclo, documentazione). */
  items: string[];
  /** Sostituisce i punti comuni (es. pagina PLC: niente "integrazione con PLC Siemens"). */
  commonItems?: string[];
  /** Sostituisce l'eyebrow comune ("Programmazione robot"). */
  eyebrow?: string;
}

interface LocaleCopy {
  eyebrow: string;
  whatTitle: string;
  commonItems: string[];
  stepsTitle: string;
  steps: { name: string; body: string }[];
  faqTitle: string;
  /** {brand} viene sostituito con il nome della marca. */
  faq: { q: string; a: string }[];
  otherBrandsTitle: string;
  allServices: string;
  ctaTitle: string;
  /** Sezione nella pagina Servizi con i link alle pagine marca. */
  servicesSectionTitle: string;
  servicesSectionBody: string;
  brands: Record<BrandKey, BrandCopy>;
}

export const BRAND_PAGES: Record<Locale, LocaleCopy> = {
  en: {
    eyebrow: 'Robot programming',
    whatTitle: 'What we do',
    commonItems: [
      'Integration with Siemens S7-1200/1500 PLCs over PROFINET',
      'Robot guidance and inspection with Cognex and Keyence vision',
      'Cycle time analysis and optimisation',
      'Documentation, hand-over to operators and production support',
    ],
    stepsTitle: 'How a project runs',
    steps: [
      { name: 'Scope', body: 'Layout, application, programming standard and dates.' },
      { name: 'Preparation', body: 'Offline programs and checklists, ready before we travel.' },
      { name: 'On site', body: 'Power-on, I/O and safety checks, programming on the real cell.' },
      { name: 'Validation', body: 'Safety tests, cycle time and quality against the approved standard.' },
      { name: 'Hand-over', body: 'Backups, documentation and operator training.' },
    ],
    faqTitle: 'Frequently asked questions',
    faq: [
      {
        q: 'Do you work to our {brand} programming standard?',
        a: 'Yes. We follow your standard or your customer’s OEM standard. If you have no standard, we propose ours.',
      },
      {
        q: 'Is the {brand} work done on site?',
        a: 'Yes. Programs are prepared offline beforehand, then programmed and validated on the real cell at your plant, in Europe and worldwide.',
      },
      {
        q: 'Can the same team handle the PLC and the vision system?',
        a: 'Yes. Our team of 5 includes robot and PLC programmers, and we integrate Cognex and Keyence vision. One team commissions the whole cell.',
      },
    ],
    otherBrandsTitle: 'Other brands',
    allServices: 'All services',
    ctaTitle: 'Send us the cell layout and the dates.',
    servicesSectionTitle: 'Robot and PLC programming by brand',
    servicesSectionBody: 'What we do on each robot brand, from programming to safety and cycle time.',
    brands: {
      abb: {
        title: 'ABB Robot Programming & SafeMove Commissioning',
        description: 'On-site ABB robot programming in RAPID, SafeMove set-up and tests, TCP and work object calibration and PLC integration for automotive lines.',
        h1: 'ABB robot programming and SafeMove commissioning',
        lede: 'We program ABB robots in RAPID on your line. We configure and test SafeMove, calibrate tools and work objects, then tune the cell with the PLC until it runs at the target cycle time.',
        items: [
          'RAPID programming to your standard or your customer’s standard',
          'Offline preparation in RobotStudio, then proof on the real cell',
          'SafeMove: configuration and validation tests of safety zones, speed and tool supervision',
          'TCP and work object calibration',
        ],
      },
      fanuc: {
        title: 'FANUC Robot Programming & Commissioning',
        description: 'On-site FANUC robot programming, safety function tests, TCP and frame calibration and Siemens PLC integration for automotive lines.',
        h1: 'FANUC robot programming and commissioning',
        lede: 'We program FANUC robots on your line. We calibrate tools and frames, test the safety functions, then tune the cell with the PLC until it runs at the target cycle time.',
        items: [
          'FANUC robot programming to your standard or your customer’s standard',
          'Offline preparation, then proof on the real cell',
          'Configuration and testing of the robot safety functions, working to ISO 10218',
          'TCP and user frame calibration',
        ],
      },
      kuka: {
        title: 'KUKA Robot Programming & Commissioning',
        description: 'On-site KUKA robot programming in KRL, safety function tests, TCP and base calibration and Siemens PLC integration for automotive lines.',
        h1: 'KUKA robot programming and commissioning',
        lede: 'We program KUKA robots in KRL on your line. We calibrate tools and bases, test the safety functions, then tune the cell with the PLC until it runs at the target cycle time.',
        items: [
          'KRL programming to your standard or your customer’s standard',
          'Offline preparation, then proof on the real cell',
          'Configuration and testing of the robot safety functions, working to ISO 10218',
          'TCP and base calibration',
        ],
      },
      comau: {
        title: "COMAU Robot Programming & Commissioning",
        description: "On-site COMAU robot programming, safety function tests, TCP and frame calibration and Siemens PLC integration for automotive lines.",
        h1: "COMAU robot programming and commissioning",
        lede: "We program COMAU robots on your line. We calibrate tools and frames, test the safety functions, then tune the cell with the PLC until it runs at the target cycle time.",
        items: ["COMAU robot programming to your standard or your customer’s standard", "Offline preparation, then proof on the real cell", "Configuration and testing of the robot safety functions, working to ISO 10218", "TCP and frame calibration"],
      },
      siemens: {
        eyebrow: "PLC programming",
        title: "Siemens PLC Programming in TIA Portal",
        description: "On-site Siemens S7-1200/1500 PLC programming in TIA Portal: SCL, Safety programs, PROFINET, robot and vision integration for automotive lines.",
        h1: "Siemens PLC programming and commissioning in TIA Portal",
        lede: "We program Siemens S7-1200 and S7-1500 PLCs in TIA Portal on your line. We write the cell logic and the safety program, connect robots and cameras over PROFINET, then tune the sequence until the cell runs at the target cycle time.",
        items: ["S7-1200/1500 programming in TIA Portal (SCL), to your standard or your customer’s standard", "Safety programs (Siemens Safety) configured and tested on the real cell, working to ISO 13849-1", "PROFINET configuration of robots, drives, valves and field devices", "I/O checks and commissioning from power-on to production"],
        commonItems: ["Robot integration: ABB, FANUC, KUKA, COMAU and other brands", "Vision integration with Cognex and Keyence", "Sequence and cycle time optimisation", "Documentation, hand-over to operators and production support"],
      },
    },
  },

  es: {
    eyebrow: 'Programación de robots',
    whatTitle: 'Qué hacemos',
    commonItems: [
      'Integración con PLC Siemens S7-1200/1500 por PROFINET',
      'Guiado de robots e inspección con visión Cognex y Keyence',
      'Análisis y optimización del tiempo de ciclo',
      'Documentación, entrega a los operarios y soporte a producción',
    ],
    stepsTitle: 'Cómo se desarrolla un proyecto',
    steps: [
      { name: 'Alcance', body: 'Layout, aplicación, estándar de programación y fechas.' },
      { name: 'Preparación', body: 'Programas offline y checklists, listos antes del viaje.' },
      { name: 'En planta', body: 'Arranque, pruebas de E/S y de seguridad, programación en la célula real.' },
      { name: 'Validación', body: 'Pruebas de seguridad, tiempo de ciclo y calidad según el estándar aprobado.' },
      { name: 'Entrega', body: 'Copias de seguridad, documentación y formación de operarios.' },
    ],
    faqTitle: 'Preguntas frecuentes',
    faq: [
      {
        q: '¿Trabajáis con nuestro estándar de programación {brand}?',
        a: 'Sí. Seguimos tu estándar o el estándar del OEM de tu cliente. Si no tienes uno, te proponemos el nuestro.',
      },
      {
        q: '¿El trabajo con robots {brand} se hace en planta?',
        a: 'Sí. Preparamos los programas offline y después programamos y validamos en la célula real, en tu planta, en Europa y en todo el mundo.',
      },
      {
        q: '¿El mismo equipo puede encargarse del PLC y de la visión?',
        a: 'Sí. Nuestro equipo de 5 incluye programadores de robots y de PLC, e integramos visión Cognex y Keyence. Un solo equipo pone en marcha toda la célula.',
      },
    ],
    otherBrandsTitle: 'Otras marcas',
    allServices: 'Todos los servicios',
    ctaTitle: 'Envíanos el layout de la célula y las fechas.',
    servicesSectionTitle: 'Programación de robots y PLC por marca',
    servicesSectionBody: 'Qué hacemos con cada marca de robot, de la programación a la seguridad y el tiempo de ciclo.',
    brands: {
      abb: {
        title: 'Programación de robots ABB y SafeMove',
        description: 'Programación de robots ABB en RAPID en planta, configuración y pruebas SafeMove, calibración de TCP y work object e integración PLC para automoción.',
        h1: 'Programación de robots ABB y puesta en marcha de SafeMove',
        lede: 'Programamos robots ABB en RAPID en tu línea. Configuramos y probamos SafeMove, calibramos herramientas y work objects y ajustamos la célula con el PLC hasta alcanzar el tiempo de ciclo objetivo.',
        items: [
          'Programación RAPID según tu estándar o el de tu cliente',
          'Preparación offline en RobotStudio y validación en la célula real',
          'SafeMove: configuración y pruebas de validación de zonas de seguridad, velocidad y supervisión de herramienta',
          'Calibración de TCP y work object',
        ],
      },
      fanuc: {
        title: 'Programación de robots FANUC en planta',
        description: 'Programación de robots FANUC en planta, pruebas de funciones de seguridad, calibración de TCP y frames e integración con PLC Siemens para automoción.',
        h1: 'Programación y puesta en marcha de robots FANUC',
        lede: 'Programamos robots FANUC en tu línea. Calibramos herramientas y frames, probamos las funciones de seguridad y ajustamos la célula con el PLC hasta alcanzar el tiempo de ciclo objetivo.',
        items: [
          'Programación de robots FANUC según tu estándar o el de tu cliente',
          'Preparación offline y validación en la célula real',
          'Configuración y pruebas de las funciones de seguridad del robot según ISO 10218',
          'Calibración de TCP y user frames',
        ],
      },
      kuka: {
        title: 'Programación de robots KUKA en planta',
        description: 'Programación de robots KUKA en KRL en planta, pruebas de funciones de seguridad, calibración de TCP y bases e integración con PLC Siemens para automoción.',
        h1: 'Programación y puesta en marcha de robots KUKA',
        lede: 'Programamos robots KUKA en KRL en tu línea. Calibramos herramientas y bases, probamos las funciones de seguridad y ajustamos la célula con el PLC hasta alcanzar el tiempo de ciclo objetivo.',
        items: [
          'Programación KRL según tu estándar o el de tu cliente',
          'Preparación offline y validación en la célula real',
          'Configuración y pruebas de las funciones de seguridad del robot según ISO 10218',
          'Calibración de TCP y bases',
        ],
      },
      comau: {
        title: "Programación de robots COMAU en planta",
        description: "Programación de robots COMAU en planta, pruebas de funciones de seguridad, calibración de TCP y frames e integración con PLC Siemens para automoción.",
        h1: "Programación y puesta en marcha de robots COMAU",
        lede: "Programamos robots COMAU en tu línea. Calibramos herramientas y frames, probamos las funciones de seguridad y ajustamos la célula con el PLC hasta alcanzar el tiempo de ciclo objetivo.",
        items: ["Programación de robots COMAU según tu estándar o el de tu cliente", "Preparación offline y validación en la célula real", "Configuración y pruebas de las funciones de seguridad del robot según ISO 10218", "Calibración de TCP y frames"],
      },
      siemens: {
        eyebrow: "Programación de PLC",
        title: "Programación de PLC Siemens en TIA Portal",
        description: "Programación de PLC Siemens S7-1200/1500 en TIA Portal en planta: SCL, programas de seguridad, PROFINET, integración de robots y visión para automoción.",
        h1: "Programación y puesta en marcha de PLC Siemens en TIA Portal",
        lede: "Programamos PLC Siemens S7-1200 y S7-1500 en TIA Portal en tu línea. Escribimos la lógica de la célula y el programa de seguridad, conectamos robots y cámaras por PROFINET y ajustamos la secuencia hasta alcanzar el tiempo de ciclo objetivo.",
        items: ["Programación S7-1200/1500 en TIA Portal (SCL) según tu estándar o el de tu cliente", "Programas de seguridad (Siemens Safety) configurados y probados en la célula real según ISO 13849-1", "Configuración PROFINET de robots, accionamientos, válvulas y dispositivos de campo", "Pruebas de E/S y puesta en marcha, del arranque a la producción"],
        commonItems: ["Integración de robots: ABB, FANUC, KUKA, COMAU y otras marcas", "Integración de visión Cognex y Keyence", "Optimización de secuencia y tiempo de ciclo", "Documentación, entrega a los operarios y soporte a producción"],
      },
    },
  },

  it: {
    eyebrow: 'Programmazione robot',
    whatTitle: 'Cosa facciamo',
    commonItems: [
      'Integrazione con PLC Siemens S7-1200/1500 su PROFINET',
      'Guida robot e ispezione con visione Cognex e Keyence',
      'Analisi e ottimizzazione del tempo ciclo',
      'Documentazione, consegna agli operatori e supporto alla produzione',
    ],
    stepsTitle: 'Come si svolge un progetto',
    steps: [
      { name: 'Perimetro', body: 'Layout, applicazione, standard di programmazione e date.' },
      { name: 'Preparazione', body: 'Programmi offline e checklist, pronti prima della trasferta.' },
      { name: 'In stabilimento', body: 'Accensione, verifiche I/O e sicurezza, programmazione sulla cella reale.' },
      { name: 'Validazione', body: 'Test di sicurezza, tempo ciclo e qualità rispetto allo standard approvato.' },
      { name: 'Consegna', body: 'Backup, documentazione e formazione degli operatori.' },
    ],
    faqTitle: 'Domande frequenti',
    faq: [
      {
        q: 'Lavorate con il nostro standard di programmazione {brand}?',
        a: 'Sì. Seguiamo il tuo standard o lo standard dell’OEM del tuo cliente. Se non ne hai uno, ti proponiamo il nostro.',
      },
      {
        q: 'Il lavoro sui robot {brand} si fa in stabilimento?',
        a: 'Sì. Prepariamo i programmi offline, poi programmiamo e validiamo sulla cella reale, nel tuo stabilimento, in Europa e nel resto del mondo.',
      },
      {
        q: 'La stessa squadra può occuparsi anche di PLC e visione?',
        a: 'Sì. La nostra squadra di 5 comprende programmatori robot e PLC, e integriamo visione Cognex e Keyence. Una sola squadra mette in servizio tutta la cella.',
      },
    ],
    otherBrandsTitle: 'Altre marche',
    allServices: 'Tutti i servizi',
    ctaTitle: 'Mandaci il layout della cella e le date.',
    servicesSectionTitle: 'Programmazione robot e PLC per marca',
    servicesSectionBody: 'Cosa facciamo su ogni marca robot, dalla programmazione alla sicurezza e al tempo ciclo.',
    brands: {
      abb: {
        title: 'Programmazione robot ABB e SafeMove',
        description: 'Programmazione robot ABB in RAPID in stabilimento, configurazione e test SafeMove, calibrazione TCP e work object e integrazione PLC per linee automotive.',
        h1: 'Programmazione robot ABB e messa in servizio SafeMove',
        lede: 'Programmiamo robot ABB in RAPID sulla tua linea. Configuriamo e testiamo SafeMove, calibriamo utensili e work object, poi mettiamo a punto la cella con il PLC fino al tempo ciclo obiettivo.',
        items: [
          'Programmazione RAPID secondo il tuo standard o quello del tuo cliente',
          'Preparazione offline in RobotStudio, poi verifica sulla cella reale',
          'SafeMove: configurazione e test di validazione di zone di sicurezza, velocità e supervisione utensile',
          'Calibrazione TCP e work object',
        ],
      },
      fanuc: {
        title: 'Programmazione robot FANUC in stabilimento',
        description: 'Programmazione robot FANUC in stabilimento, test delle funzioni di sicurezza, calibrazione TCP e frame e integrazione con PLC Siemens per linee automotive.',
        h1: 'Programmazione e messa in servizio robot FANUC',
        lede: 'Programmiamo robot FANUC sulla tua linea. Calibriamo utensili e frame, testiamo le funzioni di sicurezza, poi mettiamo a punto la cella con il PLC fino al tempo ciclo obiettivo.',
        items: [
          'Programmazione robot FANUC secondo il tuo standard o quello del tuo cliente',
          'Preparazione offline, poi verifica sulla cella reale',
          'Configurazione e test delle funzioni di sicurezza del robot secondo ISO 10218',
          'Calibrazione TCP e user frame',
        ],
      },
      kuka: {
        title: 'Programmazione robot KUKA in stabilimento',
        description: 'Programmazione robot KUKA in KRL in stabilimento, test delle funzioni di sicurezza, calibrazione TCP e base e integrazione con PLC Siemens per linee automotive.',
        h1: 'Programmazione e messa in servizio robot KUKA',
        lede: 'Programmiamo robot KUKA in KRL sulla tua linea. Calibriamo utensili e base, testiamo le funzioni di sicurezza, poi mettiamo a punto la cella con il PLC fino al tempo ciclo obiettivo.',
        items: [
          'Programmazione KRL secondo il tuo standard o quello del tuo cliente',
          'Preparazione offline, poi verifica sulla cella reale',
          'Configurazione e test delle funzioni di sicurezza del robot secondo ISO 10218',
          'Calibrazione TCP e base',
        ],
      },
      comau: {
        title: "Programmazione robot COMAU in stabilimento",
        description: "Programmazione robot COMAU in stabilimento, test delle funzioni di sicurezza, calibrazione TCP e frame e integrazione con PLC Siemens per linee automotive.",
        h1: "Programmazione e messa in servizio robot COMAU",
        lede: "Programmiamo robot COMAU sulla tua linea. Calibriamo utensili e frame, testiamo le funzioni di sicurezza, poi mettiamo a punto la cella con il PLC fino al tempo ciclo obiettivo.",
        items: ["Programmazione robot COMAU secondo il tuo standard o quello del tuo cliente", "Preparazione offline, poi verifica sulla cella reale", "Configurazione e test delle funzioni di sicurezza del robot secondo ISO 10218", "Calibrazione TCP e frame"],
      },
      siemens: {
        eyebrow: "Programmazione PLC",
        title: "Programmazione PLC Siemens in TIA Portal",
        description: "Programmazione PLC Siemens S7-1200/1500 in TIA Portal in stabilimento: SCL, programmi di sicurezza, PROFINET, integrazione robot e visione per linee automotive.",
        h1: "Programmazione e messa in servizio PLC Siemens in TIA Portal",
        lede: "Programmiamo PLC Siemens S7-1200 e S7-1500 in TIA Portal sulla tua linea. Scriviamo la logica di cella e il programma di sicurezza, colleghiamo robot e telecamere su PROFINET, poi mettiamo a punto la sequenza fino al tempo ciclo obiettivo.",
        items: ["Programmazione S7-1200/1500 in TIA Portal (SCL) secondo il tuo standard o quello del tuo cliente", "Programmi di sicurezza (Siemens Safety) configurati e testati sulla cella reale secondo ISO 13849-1", "Configurazione PROFINET di robot, azionamenti, valvole e dispositivi di campo", "Verifiche I/O e messa in servizio, dall’accensione alla produzione"],
        commonItems: ["Integrazione robot: ABB, FANUC, KUKA, COMAU e altre marche", "Integrazione visione Cognex e Keyence", "Ottimizzazione di sequenza e tempo ciclo", "Documentazione, consegna agli operatori e supporto alla produzione"],
      },
    },
  },

  de: {
    eyebrow: 'Roboterprogrammierung',
    whatTitle: 'Was wir tun',
    commonItems: [
      'Anbindung an Siemens S7-1200/1500 über PROFINET',
      'Roboterführung und Prüfung mit Cognex- und Keyence-Bildverarbeitung',
      'Taktzeitanalyse und -optimierung',
      'Dokumentation, Übergabe an die Bediener und Produktionsbetreuung',
    ],
    stepsTitle: 'So läuft ein Projekt ab',
    steps: [
      { name: 'Umfang', body: 'Layout, Anwendung, Programmierstandard und Termine.' },
      { name: 'Vorbereitung', body: 'Offline-Programme und Checklisten, fertig vor der Anreise.' },
      { name: 'Vor Ort', body: 'Einschalten, E/A- und Sicherheitsprüfungen, Programmierung an der realen Zelle.' },
      { name: 'Validierung', body: 'Sicherheitstests, Taktzeit und Qualität nach dem freigegebenen Standard.' },
      { name: 'Übergabe', body: 'Backups, Dokumentation und Bedienerschulung.' },
    ],
    faqTitle: 'Häufige Fragen',
    faq: [
      {
        q: 'Arbeiten Sie nach unserem {brand}-Programmierstandard?',
        a: 'Ja. Wir arbeiten nach Ihrem Standard oder dem OEM-Standard Ihres Kunden. Wenn Sie keinen haben, schlagen wir unseren vor.',
      },
      {
        q: 'Erfolgt die {brand}-Programmierung vor Ort?',
        a: 'Ja. Die Programme werden offline vorbereitet und dann an der realen Zelle in Ihrem Werk programmiert und validiert, in Europa und weltweit.',
      },
      {
        q: 'Kann dasselbe Team auch SPS und Bildverarbeitung übernehmen?',
        a: 'Ja. Unser 5-köpfiges Team umfasst Roboter- und SPS-Programmierer, und wir integrieren Cognex- und Keyence-Bildverarbeitung. Ein Team nimmt die ganze Zelle in Betrieb.',
      },
    ],
    otherBrandsTitle: 'Weitere Marken',
    allServices: 'Alle Leistungen',
    ctaTitle: 'Senden Sie uns das Zellenlayout und die Termine.',
    servicesSectionTitle: 'Roboter- und SPS-Programmierung nach Marke',
    servicesSectionBody: 'Was wir für jede Robotermarke tun, von der Programmierung bis zu Safety und Taktzeit.',
    brands: {
      abb: {
        title: 'ABB-Roboterprogrammierung & SafeMove',
        description: 'ABB-Roboterprogrammierung in RAPID vor Ort, SafeMove-Konfiguration und -Tests, TCP- und Werkobjekt-Kalibrierung und SPS-Anbindung für Automobillinien.',
        h1: 'ABB-Roboterprogrammierung und SafeMove-Inbetriebnahme',
        lede: 'Wir programmieren ABB-Roboter in RAPID an Ihrer Linie. Wir konfigurieren und testen SafeMove, kalibrieren Werkzeuge und Werkobjekte und optimieren die Zelle mit der SPS, bis sie die Zieltaktzeit erreicht.',
        items: [
          'RAPID-Programmierung nach Ihrem Standard oder dem Ihres Kunden',
          'Offline-Vorbereitung in RobotStudio, dann Nachweis an der realen Zelle',
          'SafeMove: Konfiguration und Validierungstests von Sicherheitszonen, Geschwindigkeits- und Werkzeugüberwachung',
          'TCP- und Werkobjekt-Kalibrierung',
        ],
      },
      fanuc: {
        title: 'FANUC-Roboterprogrammierung vor Ort',
        description: 'FANUC-Roboterprogrammierung vor Ort, Tests der Sicherheitsfunktionen, TCP- und Frame-Kalibrierung und Siemens-SPS-Anbindung für Automobillinien.',
        h1: 'FANUC-Roboterprogrammierung und Inbetriebnahme',
        lede: 'Wir programmieren FANUC-Roboter an Ihrer Linie. Wir kalibrieren Werkzeuge und Frames, testen die Sicherheitsfunktionen und optimieren die Zelle mit der SPS, bis sie die Zieltaktzeit erreicht.',
        items: [
          'FANUC-Roboterprogrammierung nach Ihrem Standard oder dem Ihres Kunden',
          'Offline-Vorbereitung, dann Nachweis an der realen Zelle',
          'Konfiguration und Test der Robotersicherheitsfunktionen nach ISO 10218',
          'TCP- und User-Frame-Kalibrierung',
        ],
      },
      kuka: {
        title: 'KUKA-Roboterprogrammierung vor Ort',
        description: 'KUKA-Roboterprogrammierung in KRL vor Ort, Tests der Sicherheitsfunktionen, TCP- und Basis-Kalibrierung und Siemens-SPS-Anbindung für Automobillinien.',
        h1: 'KUKA-Roboterprogrammierung und Inbetriebnahme',
        lede: 'Wir programmieren KUKA-Roboter in KRL an Ihrer Linie. Wir kalibrieren Werkzeuge und Basen, testen die Sicherheitsfunktionen und optimieren die Zelle mit der SPS, bis sie die Zieltaktzeit erreicht.',
        items: [
          'KRL-Programmierung nach Ihrem Standard oder dem Ihres Kunden',
          'Offline-Vorbereitung, dann Nachweis an der realen Zelle',
          'Konfiguration und Test der Robotersicherheitsfunktionen nach ISO 10218',
          'TCP- und Basis-Kalibrierung',
        ],
      },
      comau: {
        title: "COMAU-Roboterprogrammierung vor Ort",
        description: "COMAU-Roboterprogrammierung vor Ort, Tests der Sicherheitsfunktionen, TCP- und Frame-Kalibrierung und Siemens-SPS-Anbindung für Automobillinien.",
        h1: "COMAU-Roboterprogrammierung und Inbetriebnahme",
        lede: "Wir programmieren COMAU-Roboter an Ihrer Linie. Wir kalibrieren Werkzeuge und Frames, testen die Sicherheitsfunktionen und optimieren die Zelle mit der SPS, bis sie die Zieltaktzeit erreicht.",
        items: ["COMAU-Roboterprogrammierung nach Ihrem Standard oder dem Ihres Kunden", "Offline-Vorbereitung, dann Nachweis an der realen Zelle", "Konfiguration und Test der Robotersicherheitsfunktionen nach ISO 10218", "TCP- und Frame-Kalibrierung"],
      },
      siemens: {
        eyebrow: "SPS-Programmierung",
        title: "Siemens-SPS-Programmierung in TIA Portal",
        description: "Siemens S7-1200/1500 SPS-Programmierung in TIA Portal vor Ort: SCL, Safety-Programme, PROFINET, Roboter- und Bildverarbeitungsanbindung für Automobillinien.",
        h1: "Siemens-SPS-Programmierung und Inbetriebnahme in TIA Portal",
        lede: "Wir programmieren Siemens S7-1200 und S7-1500 in TIA Portal an Ihrer Linie. Wir schreiben die Zellenlogik und das Sicherheitsprogramm, binden Roboter und Kameras über PROFINET an und optimieren die Ablauffolge, bis die Zelle die Zieltaktzeit erreicht.",
        items: ["S7-1200/1500-Programmierung in TIA Portal (SCL) nach Ihrem Standard oder dem Ihres Kunden", "Safety-Programme (Siemens Safety), an der realen Zelle konfiguriert und getestet, nach ISO 13849-1", "PROFINET-Konfiguration von Robotern, Antrieben, Ventilen und Feldgeräten", "E/A-Prüfungen und Inbetriebnahme vom Einschalten bis zur Produktion"],
        commonItems: ["Roboteranbindung: ABB, FANUC, KUKA, COMAU und weitere Marken", "Anbindung von Cognex- und Keyence-Bildverarbeitung", "Ablauf- und Taktzeitoptimierung", "Dokumentation, Übergabe an die Bediener und Produktionsbetreuung"],
      },
    },
  },
};

export function brandFaq(locale: Locale, brand: BrandKey) {
  const name = BRAND_NAMES[brand];
  return BRAND_PAGES[locale].faq.map((f) => ({
    q: f.q.replaceAll('{brand}', name),
    a: f.a.replaceAll('{brand}', name),
  }));
}
