// src/i18n/ui.ts

export const LOCALES = ['en', 'es', 'it', 'de'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_META: Record<Locale, {
  label: string; short: string; htmlLang: string; ogLocale: string;
}> = {
  en: { label: 'English', short: 'EN', htmlLang: 'en', ogLocale: 'en_GB' },
  es: { label: 'Español', short: 'ES', htmlLang: 'es-ES', ogLocale: 'es_ES' },
  it: { label: 'Italiano', short: 'IT', htmlLang: 'it-IT', ogLocale: 'it_IT' },
  de: { label: 'Deutsch', short: 'DE', htmlLang: 'de-DE', ogLocale: 'de_DE' },
};

export const ui = {
  en: {
    cookieBanner: {
      title: 'We respect your privacy',
      linkText: 'Read the full privacy policy',
      necessaryLabel: 'Necessary',
      necessaryDescription: 'Required for the site and the admin area to function. Always on.',
      acceptAll: 'Accept all',
      rejectAll: 'Reject non-essential',
      savePreferences: 'Save preferences',
      managePreferences: 'Cookie preferences',
      body: 'We use only the cookies required to run this site, plus optional traffic statistics. Statistics only activate if you accept them below.',
      analyticsLabel: 'Statistics (Vercel Analytics & Google Analytics)',
      analyticsDescription: 'Vercel Analytics collects anonymous, aggregated page views with no cookies. Google Analytics sets its own cookies (_ga, _ga_*) to measure visits and traffic sources; this data is processed by Google.',
    },
    nav: {
      services: 'Services', applications: 'Applications', projects: 'Projects',
      about: 'Company', careers: 'Careers', contact: 'Contact',
      skipToContent: 'Skip to content', menu: 'Menu', close: 'Close',
      language: 'Language', switchTo: 'Switch to',
    },
    meta: {
      homeTitle: 'Robot programming and commissioning across Europe',
      homeDescription: 'On-site robot programming, commissioning and machine vision for automotive lines across Europe. ABB, KUKA, FANUC, COMAU, Yaskawa. Based in Cullera, Spain.',
      contactTitle: 'Contact — On-site Robot Programming Engineers',
      contactDescription: 'Send your cell layout, application and dates. On-site robot programming, commissioning and machine vision engineers across Europe, based in Cullera, Spain.',
      notFoundTitle: 'Page Not Found',
      careersTitle: 'Careers — Robot Programmers Wanted',
      careersDescription: 'MA.R.S. Robotic Systems is hiring on-site robot programming and commissioning engineers across Europe. Send your CV — ABB, KUKA, FANUC, COMAU, Yaskawa experience welcome.',
    },
    hero: {
      eyebrow: `On site since ${'\u200B'}`,
      eyebrowTail: 'Cullera (ES) \u2192 Europe',
      title: 'Robot programming and commissioning, on your line.',
      lede: 'MA.R.S. Robotic Systems sends certified engineers into your plant \u2014 ABB, KUKA, FANUC, COMAU, Yaskawa \u2014 for welding, dispensing, machine vision and PLC integration. We arrive when the line is down and leave when it runs at cycle time.',
      ctaPrimary: 'Request a quote',
      ctaSecondary: 'Work with us',
      logTitle: 'Deployment log',
      logNote: 'Plant, application and period. Customer names available under NDA.',
      colPlant: 'Plant', colApplication: 'Application', colPeriod: 'Period',
    },
    apps: {
      sealing: 'Sealing / PVC',
      welding: 'Body-in-white welding',
      hemming: 'Welding, roller hemming',
      motorAssembly: 'Electric motor assembly',
    },
    platforms: {
      title: 'Platforms we program',
      note: 'Trade names are the property of their respective owners. MA.R.S. Robotic Systems is an independent service provider and is not affiliated with these manufacturers.',
    },
    services: {
      eyebrow: 'What we do',
      title: 'Six things, done properly.',
      lede: 'We do not sell hardware and we do not build lines. We make the ones you already have run.',
      items: [
        {
          name: 'Robot programming',
          body: 'ABB, KUKA, FANUC, COMAU, Yaskawa, Mitsubishi, Panasonic, Universal Robots. Native languages, your customer\u2019s standards, no shortcuts.'
        },
        {
          name: 'Commissioning & start-up',
          body: 'Power-on to production. Robots, PLCs and field devices configured to the standard your customer signed off on.'
        },
        {
          name: 'Machine vision',
          body: 'Cognex, ISRA, VMT, INOS. Part location, robot guidance and inline quality control that survives a real production shift.'
        },
        {
          name: 'PLC programming',
          body: 'Siemens and Allen-Bradley, to your house standard or to ours. Fieldbus and device configuration included.'
        },
        {
          name: 'Offline programming & virtual commissioning',
          body: 'Simulation before steel. Reach, cycle and collisions validated while the cell is still a CAD model.'
        },
        {
          name: 'Cycle time optimisation',
          body: 'Motion and communication tuned together. The capacity gain that costs nothing but knowing where to look.'
        },
      ],
    },
    applications: {
      eyebrow: 'Applications',
      title: 'Processes we have run in production.',
      items: [
        'Spot welding', 'MIG / MAG', 'Laser welding', 'Plasma', 'Stud & nut welding',
        'Structural glue', 'Anti-flutter', 'Underbody coating', 'Seam sealing',
        'Sound deadener', 'Painting', 'Roller hemming', 'Riveting',
        '3D measurement', 'Palletizing & handling', 'Conveyor tracking',
        'Fieldbus configuration', 'Cobot integration',
      ],
    },
    careers: {
      eyebrow: 'Careers',
      title: 'We are hiring robot programmers.',
      body: 'Commissioning takes people who can read a plant, not just a manual. If that is you, send your CV. We work across Europe and we answer every application.',
      cta: 'Send your CV',
      form: {
        heading: 'Send your CV',
        nameLabel: 'Name', emailLabel: 'Email', phoneLabel: 'Phone',
        emailOrPhoneHint: 'Provide at least an email or a phone number.',
        messageLabel: 'Message (optional)', messagePlaceholder: 'Role you are looking for, availability, relevant experience…',
        cvLabel: 'CV (PDF or Word, max 5 MB)',
        requiredHint: '* Required field',
        consentPre: 'I have read and accept the ', consentLinkText: 'privacy policy', consentPost: '.',
        submitCta: 'Send application', submitting: 'Sending…',
        successTitle: 'Application sent', successBody: 'We received your CV and will get back to you.',
        errorTitle: 'Something went wrong', errorBody: 'The application could not be sent. Please try again or write to us directly by email.',
        errorFileType: 'File must be a PDF or Word document (no macros).',
        errorFileSize: 'File must be smaller than 5 MB.',
      },
    },
    contact: {
      eyebrow: 'Contact', title: 'Tell us what the line has to do.',
      body: 'Send the cell layout, the application and the dates. You get a scoped answer, not a brochure.',
      cta: 'Request a quote', emailLabel: 'Email', phoneLabel: 'Phone', addressLabel: 'Office',
      form: {
        heading: 'Send your request',
        nameLabel: 'Name', emailLabel: 'Email', phoneLabel: 'Phone (optional)', companyLabel: 'Company (optional)',
        messageLabel: 'Message', messagePlaceholder: 'Cell layout, application, plant location, target dates\u2026',
        requiredHint: '* Required field',
        consentPre: 'I have read and accept the ', consentLinkText: 'privacy policy', consentPost: '.',
        submitCta: 'Send request', submitting: 'Sending\u2026',
        successTitle: 'Request sent', successBody: 'We received your request and will get back to you.',
        errorTitle: 'Something went wrong', errorBody: 'The request could not be sent. Please try again or write to us directly by email.',
        emailSubject: 'New contact request \u2014 marsroboticsystems.com',
        emailOrPhoneHint: 'Provide at least an email or a phone number.'
      },
      map: { heading: 'Where we are', cta: 'Open in Google Maps' },
    },
    footer: {
      tagline: 'On-site robot programming, commissioning and machine vision.',
      rights: 'All rights reserved.',
      privacy: 'Privacy', legal: 'Legal notice',
      sections: 'Sections', company: 'Company',
    },
    notFound: { heading: 'Page not found', body: 'The page you\u2019re looking for doesn\u2019t exist or has moved.', cta: 'Back to homepage' }
  },

  es: {
    cookieBanner: {
      title: 'Respetamos tu privacidad',
      linkText: 'Lee la política de privacidad completa',
      necessaryLabel: 'Necesarias',
      necessaryDescription: 'Imprescindibles para el sitio y el panel de administración. Siempre activas.',
      acceptAll: 'Aceptar todo',
      rejectAll: 'Rechazar no necesarias',
      savePreferences: 'Guardar preferencias',
      managePreferences: 'Preferencias de cookies',
      body: 'Usamos solo las cookies necesarias para el funcionamiento del sitio, más estadísticas de tráfico opcionales. Las estadísticas solo se activan si las aceptas a continuación.',
      analyticsLabel: 'Estadísticas (Vercel Analytics y Google Analytics)',
      analyticsDescription: 'Vercel Analytics recoge visitas anónimas y agregadas, sin cookies. Google Analytics instala cookies propias (_ga, _ga_*) para medir visitas y origen del tráfico; estos datos los procesa Google.',
    },
    nav: {
      services: 'Servicios', applications: 'Aplicaciones', projects: 'Proyectos',
      about: 'Empresa', careers: 'Empleo', contact: 'Contacto',
      skipToContent: 'Ir al contenido', menu: 'Menú', close: 'Cerrar',
      language: 'Idioma', switchTo: 'Cambiar a',
    },
    meta: {
      homeTitle: 'Programación y puesta en marcha de robots en toda Europa',
      homeDescription: 'Programación de robots, puesta en marcha y visión artificial en planta para líneas de automoción en toda Europa. ABB, KUKA, FANUC, COMAU, Yaskawa. Sede en Cullera, España.',
      contactTitle: 'Contacto — Ingenieros de Programación de Robots',
      contactDescription: 'Envía el layout de la célula, la aplicación y las fechas. Programación de robots, puesta en marcha y visión artificial en toda Europa. Sede en Cullera, España.',
      notFoundTitle: 'Página No Encontrada',
      careersTitle: 'Empleo — Buscamos programadores de robots',
      careersDescription: 'MA.R.S. Robotic Systems busca ingenieros de programación de robots y puesta en marcha en toda Europa. Envía tu CV — experiencia en ABB, KUKA, FANUC, COMAU, Yaskawa valorada.',
    },
    hero: {
      eyebrow: 'En planta desde ',
      eyebrowTail: 'Cullera (ES) \u2192 Europa',
      title: 'Programación y puesta en marcha de robots, en tu línea.',
      lede: 'MA.R.S. Robotic Systems envía ingenieros certificados a tu planta \u2014 ABB, KUKA, FANUC, COMAU, Yaskawa \u2014 para soldadura, dispensación, visión artificial e integración de PLC. Llegamos con la línea parada y nos vamos cuando produce a tiempo de ciclo.',
      ctaPrimary: 'Solicitar presupuesto',
      ctaSecondary: 'Trabaja con nosotros',
      logTitle: 'Registro de intervenciones',
      logNote: 'Planta, aplicación y periodo. Nombres de cliente disponibles bajo NDA.',
      colPlant: 'Planta', colApplication: 'Aplicación', colPeriod: 'Periodo',
    },
    apps: {
      sealing: 'Sellado / PVC',
      welding: 'Soldadura de carrocería',
      hemming: 'Soldadura, engatillado',
      motorAssembly: 'Montaje de motor eléctrico',
    },
    platforms: {
      title: 'Plataformas que programamos',
      note: 'Las marcas citadas pertenecen a sus respectivos propietarios. MA.R.S. Robotic Systems es un proveedor de servicios independiente y no está afiliado a estos fabricantes.',
    },
    services: {
      eyebrow: 'Qué hacemos',
      title: 'Seis cosas, bien hechas.',
      lede: 'No vendemos hardware ni construimos líneas. Hacemos funcionar las que ya tienes.',
      items: [
        {
          name: 'Programación de robots',
          body: 'ABB, KUKA, FANUC, COMAU, Yaskawa, Mitsubishi, Panasonic, Universal Robots. Lenguajes nativos, el estándar de tu cliente, sin atajos.'
        },
        {
          name: 'Puesta en marcha',
          body: 'Del encendido a producción. Robots, PLC y dispositivos de campo configurados según el estándar que tu cliente ha aprobado.'
        },
        {
          name: 'Visión artificial',
          body: 'Cognex, ISRA, VMT, INOS. Localización de pieza, guiado de robot y control de calidad en línea que aguanta un turno real.'
        },
        {
          name: 'Programación de PLC',
          body: 'Siemens y Allen-Bradley, con tu estándar o con el nuestro. Configuración de bus de campo y dispositivos incluida.'
        },
        {
          name: 'Programación offline y virtual commissioning',
          body: 'Simulación antes que acero. Alcance, ciclo y colisiones validados mientras la célula es todavía un modelo CAD.'
        },
        {
          name: 'Optimización de tiempo de ciclo',
          body: 'Movimiento y comunicaciones ajustados a la vez. La capacidad que no cuesta nada salvo saber dónde mirar.'
        },
      ],
    },
    applications: {
      eyebrow: 'Aplicaciones',
      title: 'Procesos que hemos llevado a producción.',
      items: [
        'Soldadura por puntos', 'MIG / MAG', 'Soldadura láser', 'Plasma', 'Soldadura de espárragos',
        'Adhesivo estructural', 'Anti-flutter', 'Bajos de carrocería', 'Sellado de costuras',
        'Insonorizante', 'Pintura', 'Engatillado', 'Remachado',
        'Medición 3D', 'Paletizado y manipulación', 'Seguimiento de línea',
        'Configuración de bus de campo', 'Integración de cobots',
      ],
    },
    careers: {
      eyebrow: 'Empleo',
      title: 'Buscamos programadores de robots.',
      body: 'La puesta en marcha necesita gente que sepa leer una planta, no solo un manual. Si eres de esos, envía tu CV. Trabajamos en toda Europa y respondemos a todas las candidaturas.',
      cta: 'Enviar mi CV',
      form: {
        heading: 'Envía tu CV',
        nameLabel: 'Nombre', emailLabel: 'Correo', phoneLabel: 'Teléfono',
        emailOrPhoneHint: 'Indica al menos un email o un teléfono.',
        messageLabel: 'Mensaje (opcional)', messagePlaceholder: 'Puesto que buscas, disponibilidad, experiencia relevante…',
        cvLabel: 'CV (PDF o Word, máx. 5 MB)',
        requiredHint: '* Campo obligatorio',
        consentPre: 'He leído y acepto la ', consentLinkText: 'política de privacidad', consentPost: '.',
        submitCta: 'Enviar candidatura', submitting: 'Enviando…',
        successTitle: 'Candidatura enviada', successBody: 'Hemos recibido tu CV y te responderemos en breve.',
        errorTitle: 'Algo ha fallado', errorBody: 'No se ha podido enviar la candidatura. Inténtalo de nuevo o escríbenos directamente por correo.',
        errorFileType: 'El archivo debe ser un PDF o un documento Word (sin macros).',
        errorFileSize: 'El archivo debe ser menor de 5 MB.',
      },
    },
    contact: {
      eyebrow: 'Contacto', title: 'Cuéntanos qué tiene que hacer la línea.',
      body: 'Envía el layout de la célula, la aplicación y las fechas. Recibes una respuesta concreta, no un folleto.',
      cta: 'Solicitar presupuesto', emailLabel: 'Correo', phoneLabel: 'Teléfono', addressLabel: 'Oficina',
      form: {
        heading: 'Envía tu solicitud',
        nameLabel: 'Nombre', emailLabel: 'Correo', phoneLabel: 'Teléfono (opcional)', companyLabel: 'Empresa (opcional)',
        messageLabel: 'Mensaje', messagePlaceholder: 'Layout de la célula, aplicación, ubicación de la planta, fechas previstas\u2026',
        requiredHint: '* Campo obligatorio',
        consentPre: 'He leído y acepto la ', consentLinkText: 'política de privacidad', consentPost: '.',
        submitCta: 'Enviar solicitud', submitting: 'Enviando\u2026',
        successTitle: 'Solicitud enviada', successBody: 'Hemos recibido tu solicitud y te responderemos en breve.',
        errorTitle: 'Algo ha fallado', errorBody: 'No se ha podido enviar la solicitud. Inténtalo de nuevo o escríbenos directamente por correo.',
        emailSubject: 'Nueva solicitud de contacto \u2014 marsroboticsystems.com',
        emailOrPhoneHint: 'Indica al menos un email o un teléfono.'
      },
      map: { heading: 'Dónde estamos', cta: 'Abrir en Google Maps' },
    },
    footer: {
      tagline: 'Programación de robots, puesta en marcha y visión artificial en planta.',
      rights: 'Todos los derechos reservados.',
      privacy: 'Privacidad', legal: 'Aviso legal',
      sections: 'Secciones', company: 'Empresa',
    },
    notFound: { heading: 'Página no encontrada', body: 'La página que buscas no existe o se ha movido.', cta: 'Volver al inicio' }
  },

  it: {
    cookieBanner: {
      title: 'Rispettiamo la tua privacy',
      linkText: "Leggi l'informativa privacy completa",
      necessaryLabel: 'Necessari',
      necessaryDescription: 'Indispensabili per il sito e per il pannello admin. Sempre attivi.',
      acceptAll: 'Accetta tutto',
      rejectAll: 'Rifiuta non necessari',
      savePreferences: 'Salva preferenze',
      managePreferences: 'Preferenze cookie',
      body: 'Usiamo solo i cookie necessari al funzionamento del sito, più statistiche di traffico facoltative. Le statistiche si attivano solo se le accetti qui sotto.',
      analyticsLabel: 'Statistiche (Vercel Analytics e Google Analytics)',
      analyticsDescription: 'Vercel Analytics raccoglie visite anonime e aggregate, senza cookie. Google Analytics installa cookie propri (_ga, _ga_*) per misurare visite e provenienza del traffico; questi dati sono trattati da Google.',
    },
    nav: {
      services: 'Servizi', applications: 'Applicazioni', projects: 'Progetti',
      about: 'Azienda', careers: 'Lavora con noi', contact: 'Contatti',
      skipToContent: 'Vai al contenuto', menu: 'Menu', close: 'Chiudi',
      language: 'Lingua', switchTo: 'Passa a',
    },
    meta: {
      homeTitle: 'Programmazione robot e messa in servizio in tutta Europa',
      homeDescription: 'Programmazione robot, messa in servizio e visione artificiale in stabilimento per linee automotive in tutta Europa. ABB, KUKA, FANUC, COMAU, Yaskawa. Sede a Cullera, Spagna.',
      contactTitle: 'Contatti — Ingegneri di Programmazione Robot',
      contactDescription: 'Manda il layout cella, l\u2019applicazione e le date. Programmazione robot, messa in servizio e visione artificiale in tutta Europa. Sede a Cullera, Spagna.',
      notFoundTitle: 'Pagina Non Trovata',

      careersTitle: 'Lavora con noi — Cerchiamo programmatori robot',
      careersDescription: 'MA.R.S. Robotic Systems cerca ingegneri per programmazione robot e messa in servizio in tutta Europa. Invia il tuo CV — esperienza ABB, KUKA, FANUC, COMAU, Yaskawa gradita.',
    },
    hero: {
      eyebrow: 'In linea dal ',
      eyebrowTail: 'Cullera (ES) \u2192 Europa',
      title: 'Programmazione robot e messa in servizio, sulla tua linea.',
      lede: 'MA.R.S. Robotic Systems porta in stabilimento tecnici certificati \u2014 ABB, KUKA, FANUC, COMAU, Yaskawa \u2014 per saldatura, dispensing, visione artificiale e integrazione PLC. Arriviamo a linea ferma e ripartiamo quando produce a tempo ciclo.',
      ctaPrimary: 'Richiedi un preventivo',
      ctaSecondary: 'Lavora con noi',
      logTitle: 'Registro interventi',
      logNote: 'Stabilimento, applicazione e periodo. Nomi cliente disponibili sotto NDA.',
      colPlant: 'Stabilimento', colApplication: 'Applicazione', colPeriod: 'Periodo',
    },
    apps: {
      sealing: 'Sigillatura / PVC',
      welding: 'Saldatura scocca',
      hemming: 'Saldatura, aggraffatura',
      motorAssembly: 'Assemblaggio motore elettrico',
    },
    platforms: {
      title: 'Piattaforme che programmiamo',
      note: 'I marchi citati appartengono ai rispettivi proprietari. MA.R.S. Robotic Systems è un fornitore di servizi indipendente e non è affiliato a questi costruttori.',
    },
    services: {
      eyebrow: 'Cosa facciamo',
      title: 'Sei cose, fatte bene.',
      lede: 'Non vendiamo hardware e non costruiamo linee. Facciamo funzionare quelle che hai già.',
      items: [
        {
          name: 'Programmazione robot',
          body: 'ABB, KUKA, FANUC, COMAU, Yaskawa, Mitsubishi, Panasonic, Universal Robots. Linguaggi nativi, lo standard del tuo cliente, senza scorciatoie.'
        },
        {
          name: 'Messa in servizio e avviamento',
          body: 'Dall\u2019accensione alla produzione. Robot, PLC e dispositivi di campo configurati secondo lo standard che il tuo cliente ha approvato.'
        },
        {
          name: 'Visione artificiale',
          body: 'Cognex, ISRA, VMT, INOS. Localizzazione pezzo, guida robot e controllo qualità in linea che regge un turno vero.'
        },
        {
          name: 'Programmazione PLC',
          body: 'Siemens e Allen-Bradley, con il tuo standard o con il nostro. Configurazione bus di campo e dispositivi inclusa.'
        },
        {
          name: 'Programmazione offline e virtual commissioning',
          body: 'Simulazione prima dell\u2019acciaio. Raggiungibilità, ciclo e collisioni validati quando la cella è ancora un modello CAD.'
        },
        {
          name: 'Ottimizzazione tempo ciclo',
          body: 'Movimento e comunicazioni tarati insieme. La capacità che non costa nulla se non sapere dove guardare.'
        },
      ],
    },
    applications: {
      eyebrow: 'Applicazioni',
      title: 'Processi che abbiamo portato in produzione.',
      items: [
        'Saldatura a punti', 'MIG / MAG', 'Saldatura laser', 'Plasma', 'Saldatura prigionieri',
        'Colla strutturale', 'Anti-flutter', 'Sottoscocca', 'Sigillatura giunzioni',
        'Insonorizzante', 'Verniciatura', 'Aggraffatura', 'Rivettatura',
        'Misura 3D', 'Pallettizzazione e handling', 'Inseguimento linea',
        'Configurazione bus di campo', 'Integrazione cobot',
      ],
    },
    careers: {
      eyebrow: 'Lavora con noi',
      title: 'Cerchiamo programmatori robot.',
      body: 'La messa in servizio richiede gente che sappia leggere uno stabilimento, non solo un manuale. Se sei così, mandaci il CV. Lavoriamo in tutta Europa e rispondiamo a ogni candidatura.',
      cta: 'Invia il tuo CV',
      form: {
        heading: 'Invia il tuo CV',
        nameLabel: 'Nome', emailLabel: 'Email', phoneLabel: 'Telefono',
        emailOrPhoneHint: 'Indica almeno email o telefono.',
        messageLabel: 'Messaggio (facoltativo)', messagePlaceholder: 'Ruolo che cerchi, disponibilità, esperienza rilevante…',
        cvLabel: 'CV (PDF o Word, max 5 MB)',
        requiredHint: '* Campo obbligatorio',
        consentPre: 'Ho letto e accetto l\u2019', consentLinkText: 'informativa privacy', consentPost: '.',
        submitCta: 'Invia candidatura', submitting: 'Invio in corso…',
        successTitle: 'Candidatura inviata', successBody: 'Abbiamo ricevuto il tuo CV, ti risponderemo a breve.',
        errorTitle: 'Qualcosa non ha funzionato', errorBody: 'Non è stato possibile inviare la candidatura. Riprova o scrivici direttamente via email.',
        errorFileType: 'Il file deve essere un PDF o un documento Word (senza macro).',
        errorFileSize: 'Il file deve essere inferiore a 5 MB.',
      },
    },
    contact: {
      eyebrow: 'Contatti', title: 'Dicci cosa deve fare la linea.',
      body: 'Manda il layout cella, l\u2019applicazione e le date. Ricevi una risposta concreta, non una brochure.',
      cta: 'Richiedi un preventivo', emailLabel: 'Email', phoneLabel: 'Telefono', addressLabel: 'Sede',
      form: {
        heading: 'Invia la tua richiesta',
        nameLabel: 'Nome', emailLabel: 'Email', phoneLabel: 'Telefono (facoltativo)', companyLabel: 'Azienda (facoltativo)',
        messageLabel: 'Messaggio', messagePlaceholder: 'Layout cella, applicazione, sede stabilimento, date previste\u2026',
        requiredHint: '* Campo obbligatorio',
        consentPre: 'Ho letto e accetto l\u2019', consentLinkText: 'informativa privacy', consentPost: '.',
        submitCta: 'Invia richiesta', submitting: 'Invio in corso\u2026',
        successTitle: 'Richiesta inviata', successBody: 'Abbiamo ricevuto la tua richiesta, ti risponderemo a breve.',
        errorTitle: 'Qualcosa non ha funzionato', errorBody: 'Non è stato possibile inviare la richiesta. Riprova o scrivici direttamente via email.',
        emailSubject: 'Nuova richiesta di contatto \u2014 marsroboticsystems.com',
        emailOrPhoneHint: 'Indica almeno email o telefono.'
      },
      map: { heading: 'Dove siamo', cta: 'Apri in Google Maps' },
    },
    footer: {
      tagline: 'Programmazione robot, messa in servizio e visione artificiale in stabilimento.',
      rights: 'Tutti i diritti riservati.',
      privacy: 'Privacy', legal: 'Note legali',
      sections: 'Sezioni', company: 'Azienda',
    },
    notFound: { heading: 'Pagina non trovata', body: 'La pagina che cerchi non esiste o è stata spostata.', cta: 'Torna alla home' }
  },

  de: {
    cookieBanner: {
      title: 'Wir respektieren Ihre Privatsphäre',
      linkText: 'Vollständige Datenschutzerklärung lesen',
      necessaryLabel: 'Notwendig',
      necessaryDescription: 'Erforderlich für die Website und den Admin-Bereich. Immer aktiv.',
      acceptAll: 'Alle akzeptieren',
      rejectAll: 'Nicht notwendige ablehnen',
      savePreferences: 'Einstellungen speichern',
      managePreferences: 'Cookie-Einstellungen',
      body: 'Wir verwenden nur die für den Betrieb der Website notwendigen Cookies sowie optionale Besucherstatistiken. Die Statistiken werden nur aktiv, wenn Sie ihnen unten zustimmen.',
      analyticsLabel: 'Statistiken (Vercel Analytics und Google Analytics)',
      analyticsDescription: 'Vercel Analytics erfasst anonyme, aggregierte Seitenaufrufe ohne Cookies. Google Analytics setzt eigene Cookies (_ga, _ga_*), um Besuche und Zugriffsquellen zu messen; diese Daten werden von Google verarbeitet.',
    },
    nav: {
      services: 'Leistungen', applications: 'Anwendungen', projects: 'Projekte',
      about: 'Unternehmen', careers: 'Karriere', contact: 'Kontakt',
      skipToContent: 'Zum Inhalt springen', menu: 'Menü', close: 'Schließen',
      language: 'Sprache', switchTo: 'Wechseln zu',
    },
    meta: {
      homeTitle: 'Roboterprogrammierung und Inbetriebnahme in ganz Europa',
      homeDescription: 'Roboterprogrammierung, Inbetriebnahme und Bildverarbeitung vor Ort für Automotive-Linien in ganz Europa. ABB, KUKA, FANUC, COMAU, Yaskawa. Sitz in Cullera, Spanien.',
      contactTitle: 'Kontakt — Ingenieure für Roboterprogrammierung',
      contactDescription: 'Senden Sie Zellenlayout, Anwendung und Termine. Roboterprogrammierung, Inbetriebnahme und Bildverarbeitung in ganz Europa. Sitz in Cullera, Spanien.',
      notFoundTitle: 'Seite Nicht Gefunden',
      careersTitle: 'Karriere — Roboterprogrammierer gesucht',
      careersDescription: 'MA.R.S. Robotic Systems sucht Ingenieure für Roboterprogrammierung und Inbetriebnahme in ganz Europa. Senden Sie Ihren Lebenslauf — Erfahrung mit ABB, KUKA, FANUC, COMAU, Yaskawa von Vorteil.',
    },
    hero: {
      eyebrow: 'Vor Ort seit ',
      eyebrowTail: 'Cullera (ES) \u2192 Europa',
      title: 'Roboterprogrammierung und Inbetriebnahme \u2013 an Ihrer Linie.',
      lede: 'MA.R.S. Robotic Systems bringt zertifizierte Ingenieure in Ihr Werk \u2014 ABB, KUKA, FANUC, COMAU, Yaskawa \u2014 für Schweißen, Dosiertechnik, Bildverarbeitung und SPS-Integration. Wir kommen, wenn die Linie steht, und gehen, wenn sie in Taktzeit produziert.',
      ctaPrimary: 'Angebot anfordern',
      ctaSecondary: 'Mit uns arbeiten',
      logTitle: 'Einsatzprotokoll',
      logNote: 'Werk, Anwendung und Zeitraum. Kundennamen auf Anfrage unter NDA.',
      colPlant: 'Werk', colApplication: 'Anwendung', colPeriod: 'Zeitraum',
    },
    apps: {
      sealing: 'Abdichtung / PVC',
      welding: 'Karosserieschweißen',
      hemming: 'Schweißen, Rollfalzen',
      motorAssembly: 'Elektromotorenmontage',
    },
    platforms: {
      title: 'Plattformen, die wir programmieren',
      note: 'Genannte Marken sind Eigentum der jeweiligen Inhaber. MA.R.S. Robotic Systems ist ein unabhängiger Dienstleister und steht in keiner Verbindung zu diesen Herstellern.',
    },
    services: {
      eyebrow: 'Was wir tun',
      title: 'Sechs Dinge, richtig gemacht.',
      lede: 'Wir verkaufen keine Hardware und bauen keine Linien. Wir bringen die zum Laufen, die Sie bereits haben.',
      items: [
        {
          name: 'Roboterprogrammierung',
          body: 'ABB, KUKA, FANUC, COMAU, Yaskawa, Mitsubishi, Panasonic, Universal Robots. Native Sprachen, der Standard Ihres Kunden, keine Abkürzungen.'
        },
        {
          name: 'Inbetriebnahme und Hochlauf',
          body: 'Vom Einschalten bis zur Produktion. Roboter, SPS und Feldgeräte nach dem von Ihrem Kunden freigegebenen Standard konfiguriert.'
        },
        {
          name: 'Bildverarbeitung',
          body: 'Cognex, ISRA, VMT, INOS. Bauteillokalisierung, Roboterführung und Inline-Qualitätskontrolle, die eine echte Schicht übersteht.'
        },
        {
          name: 'SPS-Programmierung',
          body: 'Siemens und Allen-Bradley, nach Ihrem oder unserem Standard. Feldbus- und Gerätekonfiguration inklusive.'
        },
        {
          name: 'Offline-Programmierung und virtuelle Inbetriebnahme',
          body: 'Simulation vor Stahl. Reichweite, Takt und Kollisionen validiert, solange die Zelle noch ein CAD-Modell ist.'
        },
        {
          name: 'Taktzeitoptimierung',
          body: 'Bewegung und Kommunikation gemeinsam abgestimmt. Der Kapazitätsgewinn, der nichts kostet außer zu wissen, wo man hinschaut.'
        },
      ],
    },
    applications: {
      eyebrow: 'Anwendungen',
      title: 'Prozesse, die wir in Produktion gebracht haben.',
      items: [
        'Punktschweißen', 'MIG / MAG', 'Laserschweißen', 'Plasma', 'Bolzenschweißen',
        'Strukturkleber', 'Anti-Flutter', 'Unterbodenschutz', 'Nahtabdichtung',
        'Dämmmaterial', 'Lackierung', 'Rollfalzen', 'Nieten',
        '3D-Messtechnik', 'Palettieren und Handling', 'Conveyor-Tracking',
        'Feldbuskonfiguration', 'Cobot-Integration',
      ],
    },
    careers: {
      eyebrow: 'Karriere',
      title: 'Wir suchen Roboterprogrammierer.',
      body: 'Inbetriebnahme braucht Leute, die ein Werk lesen können, nicht nur ein Handbuch. Wenn das auf Sie zutrifft, senden Sie uns Ihren Lebenslauf. Wir arbeiten europaweit und beantworten jede Bewerbung.',
      cta: 'Lebenslauf senden',
      form: {
        heading: 'Lebenslauf senden',
        nameLabel: 'Name', emailLabel: 'E-Mail', phoneLabel: 'Telefon',
        emailOrPhoneHint: 'Geben Sie mindestens eine E-Mail-Adresse oder Telefonnummer an.',
        messageLabel: 'Nachricht (optional)', messagePlaceholder: 'Gesuchte Position, Verfügbarkeit, relevante Erfahrung…',
        cvLabel: 'Lebenslauf (PDF oder Word, max. 5 MB)',
        requiredHint: '* Pflichtfeld',
        consentPre: 'Ich habe die ', consentLinkText: 'Datenschutzerklärung', consentPost: ' gelesen und akzeptiere sie.',
        submitCta: 'Bewerbung senden', submitting: 'Wird gesendet…',
        successTitle: 'Bewerbung gesendet', successBody: 'Wir haben Ihren Lebenslauf erhalten und melden uns bei Ihnen.',
        errorTitle: 'Etwas ist schiefgelaufen', errorBody: 'Die Bewerbung konnte nicht gesendet werden. Versuchen Sie es erneut oder schreiben Sie uns direkt per E-Mail.',
        errorFileType: 'Die Datei muss ein PDF oder ein Word-Dokument sein (ohne Makros).',
        errorFileSize: 'Die Datei muss kleiner als 5 MB sein.',
      },
    },
    contact: {
      eyebrow: 'Kontakt', title: 'Sagen Sie uns, was die Linie leisten soll.',
      body: 'Senden Sie Zellenlayout, Anwendung und Termine. Sie bekommen eine konkrete Antwort, keine Broschüre.',
      cta: 'Angebot anfordern', emailLabel: 'E-Mail', phoneLabel: 'Telefon', addressLabel: 'Büro',
      form: {
        heading: 'Anfrage senden',
        nameLabel: 'Name', emailLabel: 'E-Mail', phoneLabel: 'Telefon (optional)', companyLabel: 'Unternehmen (optional)',
        messageLabel: 'Nachricht', messagePlaceholder: 'Zellenlayout, Anwendung, Werksstandort, geplante Termine\u2026',
        requiredHint: '* Pflichtfeld',
        consentPre: 'Ich habe die ', consentLinkText: 'Datenschutzerklärung', consentPost: ' gelesen und akzeptiere sie.',
        submitCta: 'Anfrage senden', submitting: 'Wird gesendet\u2026',
        successTitle: 'Anfrage gesendet', successBody: 'Wir haben Ihre Anfrage erhalten und melden uns bei Ihnen.',
        errorTitle: 'Etwas ist schiefgelaufen', errorBody: 'Die Anfrage konnte nicht gesendet werden. Versuchen Sie es erneut oder schreiben Sie uns direkt per E-Mail.',
        emailSubject: 'Neue Kontaktanfrage \u2014 marsroboticsystems.com',
        emailOrPhoneHint: 'Geben Sie mindestens eine E-Mail-Adresse oder Telefonnummer an.'
      },
      map: { heading: 'Wo wir sind', cta: 'In Google Maps öffnen' },
    },
    footer: {
      tagline: 'Roboterprogrammierung, Inbetriebnahme und Bildverarbeitung vor Ort.',
      rights: 'Alle Rechte vorbehalten.',
      privacy: 'Datenschutz', legal: 'Impressum',
      sections: 'Bereiche', company: 'Unternehmen',
    },
    notFound: { heading: 'Seite nicht gefunden', body: 'Die gesuchte Seite existiert nicht oder wurde verschoben.', cta: 'Zur Startseite' }
  },
} as const;

export type Translations = (typeof ui)[Locale];