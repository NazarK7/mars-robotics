// src/i18n/ui.ts

export const LOCALES = ['en', 'es', 'it', 'de'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_META: Record<Locale, {
  /** hreflang usa la sola lingua (senza paese): la pagina ES vale anche per il Messico,
   *  la DE per Austria e Svizzera, la EN per tutto il mondo. */
  label: string; short: string; htmlLang: string; hreflang: string; ogLocale: string;
}> = {
  en: { label: 'English', short: 'EN', htmlLang: 'en', hreflang: 'en', ogLocale: 'en_GB' },
  es: { label: 'Español', short: 'ES', htmlLang: 'es-ES', hreflang: 'es', ogLocale: 'es_ES' },
  it: { label: 'Italiano', short: 'IT', htmlLang: 'it-IT', hreflang: 'it', ogLocale: 'it_IT' },
  de: { label: 'Deutsch', short: 'DE', htmlLang: 'de-DE', hreflang: 'de', ogLocale: 'de_DE' },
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
      body: 'We use only the cookies required to run this site, plus two optional extras: traffic statistics and the Trustpilot review widget. Neither is activated unless you accept it.',
      externalLabel: 'External content (Trustpilot)',
      externalDescription: 'Shows the Trustpilot review widget in the footer. It is loaded from trustpilot.com, which receives your IP address and may set its own cookies.',
      customize: 'Customise',
      analyticsLabel: 'Statistics (Vercel, Google & Ahrefs Analytics)',
      analyticsDescription: 'Vercel Analytics collects anonymous, aggregated page views with no cookies. Google Analytics sets its own cookies (_ga, _ga_*) to measure visits and traffic sources; this data is processed by Google. Ahrefs Web Analytics measures visits and traffic sources without cookies; this data is processed by Ahrefs.',
    },
    nav: {
      services: 'Services', applications: 'Applications', projects: 'Projects',
      about: 'Company', careers: 'Careers', contact: 'Contact',
      skipToContent: 'Skip to content', menu: 'Menu', close: 'Close',
      language: 'Language', switchTo: 'Switch to',
    },
    meta: {
      homeTitle: 'Robot & PLC Commissioning',
      homeDescription: 'On-site robot programming (ABB, FANUC, KUKA, COMAU), Siemens PLC, Cognex and Keyence vision for automotive lines. Europe and worldwide.',
      contactTitle: 'Contact — On-site Robot Programming Engineers',
      contactDescription: 'Send your cell layout, application and dates. On-site robot programming, commissioning and machine vision engineers across Europe, based in Cullera, Spain.',
      notFoundTitle: 'Page Not Found',
      careersTitle: 'Jobs: Robot & PLC Programmers (Travel)',
      careersDescription: 'Robot and PLC programmers wanted for on-site commissioning of automotive lines in Europe and worldwide. Apply in two minutes.',
      privacyTitle: 'Privacy Policy — How We Handle Your Data',
      privacyDescription: 'How MA.R.S. Robotic Systems S.L. collects, uses and protects personal data submitted through this website, under the GDPR.',
      cookiesTitle: 'Cookie Policy',
      cookiesDescription: 'Which cookies and similar technologies this site uses, why, and how to manage your consent.',
      servicesTitle: 'Robot, PLC & Vision Services for Automotive',
      servicesDescription: 'Robot programming, Siemens TIA Portal PLC, machine vision, safety and commissioning for automotive lines. One team, on site.',
      aboutTitle: 'Our Team: Robot, PLC & Vision Programmers',
      aboutDescription: 'Team of 5 robot, PLC and vision programmers from Cullera, Spain. Automotive lines in 9 countries. Founded in 2013.',
      legalTitle: 'Legal Notice',
      legalDescription: 'Legal notice of marsroboticsystems.com: company details of MA.R.S. Robotic Systems S.L., intellectual property and terms of use.',
    },
    hero: {
      eyebrow: `On site since ${'\u200B'}`,
      eyebrowTail: 'Cullera (ES) \u2192 Europe',
      title: 'Robot, PLC and vision commissioning for automotive lines.',
      lede: 'MA.R.S. Robotic Systems brings on-site robot, PLC and vision engineering into automotive plants \u2014 ABB, KUKA, FANUC, COMAU and Yaskawa robots, Siemens TIA Portal PLCs, Cognex and Keyence vision \u2014 for welding, dispensing, assembly and safety (ABB SafeMove). We arrive when the line is down and leave when it runs at cycle time.',
      teamLine: 'Team of {team}: robot, PLC and vision programmers \u00b7 {countries} countries',
      certifiedTraining: 'Certified training',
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
          body: 'ABB, KUKA, FANUC, COMAU, Yaskawa, Mitsubishi, Panasonic, Universal Robots. Native languages, safety (ABB SafeMove) set up and tested, your customer\u2019s standards, no shortcuts.'
        },
        {
          name: 'Commissioning & start-up',
          body: 'Power-on to production. Robots, PLCs and field devices configured to the standard your customer signed off on.'
        },
        {
          name: 'Machine vision',
          body: 'Cognex, Keyence, ISRA, VMT, INOS. Part location, robot guidance and inline quality control that survives a real production shift.'
        },
        {
          name: 'PLC programming',
          body: 'Siemens S7-1200/1500 in TIA Portal (SCL, Safety, PROFINET) and Allen-Bradley, to your house standard or to ours. Fieldbus and device configuration included.'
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
    servicesPage: {
      title: 'Robot, PLC and vision services for automotive lines',
      lede: 'Six services, one job: making the automation you already have run at the standard your customer signed off on. No hardware sales, no line building — on-site engineering only.',
      items: [
        {
          name: 'Robot programming',
          question: 'Which robot brands does MA.R.S. program on-site?',
          answer: 'MA.R.S. programs ABB, KUKA, FANUC, COMAU, Yaskawa, Mitsubishi, Panasonic and Universal Robots, each in its native language rather than a generic workaround. Programming happens on the physical robot on your line, built to the standard your customer has already approved, with no shortcuts on safety zones or I/O logic. Safety functions such as ABB SafeMove are configured and tested on the real cell.',
        },
        {
          name: 'Commissioning & start-up',
          question: 'What does on-site commissioning include?',
          answer: 'Commissioning takes a cell from power-on to production: robots, PLCs and field devices are configured, networked and tuned against the approved standard until the line runs its target cycle, including I/O and safety checks and TCP and work object calibration. It ends when the customer signs off, not when the equipment simply switches on.',
        },
        {
          name: 'Machine vision',
          question: 'Which machine vision systems does MA.R.S. integrate?',
          answer: 'MA.R.S. integrates Cognex, Keyence, ISRA, VMT and INOS systems for part location, robot guidance and in-line quality inspection. Vision jobs are built and tuned against the actual part variation on your line, not a lab sample, so they hold up across a full production shift.',
        },
        {
          name: 'PLC programming',
          question: 'Which PLC platforms does MA.R.S. support?',
          answer: 'Siemens S7-1200/1500 in TIA Portal (SCL, Safety, PROFINET) and Allen-Bradley, to your house standard or ours, including fieldbus and field device configuration. Logic is written to run alongside the robot cell it controls, not developed in isolation and integrated later.',
        },
        {
          name: 'Offline programming & virtual commissioning',
          question: 'What is offline programming and virtual commissioning?',
          answer: 'It is robot and cell simulation done before any steel is cut: reach, cycle time and collisions are validated on a CAD model, while the cell still exists only as a design. Problems found this way cost a simulation re-run — the same problems found on-site cost line downtime.',
        },
        {
          name: 'Cycle time optimisation',
          question: 'How does cycle time optimization work on a running line?',
          answer: 'Robot motion and PLC/field communication are tuned together, not one after the other, because most cycle time is lost at the handoff between them. The result is capacity gained on equipment you already own, without new hardware.',
        },
      ],
      faqTitle: 'Frequently asked questions',
      faq: [
        {
          q: 'Do you supply the robots or PLCs yourselves?',
          a: 'No. MA.R.S. is a technical subcontractor, not a hardware vendor or system integrator — we program and commission equipment your integrator or plant has already installed.',
        },
        {
          q: 'Do you work with every robot brand?',
          a: 'We program ABB, KUKA, FANUC, COMAU, Yaskawa, Mitsubishi, Panasonic and Universal Robots. If your line runs a different platform, ask — coverage depends on the specific controller generation.',
        },
        {
          q: 'Is the work carried out on-site or remotely?',
          a: 'Programming and commissioning happen on-site, on the physical line, because reach, cycle time and safety validation need the real cell. Offline programming and virtual commissioning are prepared remotely beforehand, then validated on-site.',
        },
        {
          q: 'Do you configure and test robot safety functions?',
          a: 'Yes. We configure and test safety functions on the real cell \u2014 for example ABB SafeMove zones and speed supervision, and Siemens Safety programs \u2014 working to ISO 13849-1 and ISO 10218. We do not issue CE certification: that stays with the line builder.',
        },
      ],
      ctaTitle: 'Have a cell that needs to run?',
    },
    careers: {
      eyebrow: 'Careers',
      title: 'Join a robot and PLC commissioning team.',
      body: 'We commission robots, PLCs and vision systems on automotive lines in Europe and worldwide. We hire robot and PLC programmers who like the shop floor and want to learn from senior colleagues. Send your CV: we answer every application.',
      cta: 'Send your CV',
      form: {
        heading: 'Send your CV',
        nameLabel: 'Name', emailLabel: 'Email', phoneLabel: 'Phone',
        emailOrPhoneHint: 'Provide at least an email or a phone number.',
        messageLabel: 'Message (optional)', messagePlaceholder: 'Role you are looking for, availability, relevant experience…',
        cvLabel: 'CV (PDF or Word, max 4 MB)',
        requiredHint: '* Required field',
        consentPre: 'I have read and accept the ', consentLinkText: 'privacy policy', consentPost: '.',
        submitCta: 'Send application', submitting: 'Sending…',
        successTitle: 'Application sent', successBody: 'We received your CV and will get back to you.',
        errorTitle: 'Something went wrong', errorBody: 'The application could not be sent. Please try again or write to us directly by email.',
        errorFileType: 'File must be a PDF or Word document (no macros).',
        errorFileSize: 'File must be smaller than 4 MB.',
      },
    },
    contact: {
      eyebrow: 'Contact', title: 'Tell us what the line has to do.',
      body: 'Send the cell layout, the application and the dates. You get a scoped answer, not a brochure.',
      cta: 'Request a quote', emailLabel: 'Email', phoneLabel: 'Phone', addressLabel: 'Office',
      form: {
        heading: 'Send your request',
        nameLabel: 'Name', emailLabel: 'Email', phoneLabel: 'Phone (optional)', companyLabel: 'Company (optional)',
        sourceLabel: 'How did you find us? (optional)', sourcePlaceholder: 'Select\u2026',
        sourceOptions: { google: 'Google', bing: 'Bing', ai: 'ChatGPT / AI assistant', linkedin: 'LinkedIn', referral: 'Recommendation', fair: 'Trade fair', other: 'Other' },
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
      cookies: 'Cookies', cookiePreferences: 'Cookie preferences',
    },
    notFound: { heading: 'Page not found', body: 'The page you\u2019re looking for doesn\u2019t exist or has moved.', cta: 'Back to homepage' },
    legalNotice: {
      eyebrow: 'Legal',
      title: 'Legal notice',
      intro: 'In accordance with Article 10 of Spanish Law 34/2002 on Information Society Services and Electronic Commerce (LSSI-CE), the details of the owner of this website are set out below.',
      updatedLabel: 'Last updated',
      ownerHeading: 'Website owner',
      labels: {
        name: 'Company name',
        address: 'Registered office',
        taxId: 'Tax ID (CIF)',
        vatId: 'EU VAT number',
        representative: 'Legal representative',
        email: 'Email',
        phone: 'Phone',
      },
      sections: [
        {
          heading: 'Purpose of this website',
          body: [
            'This website presents the technical services of MA.R.S. Robotic Systems S.L. \u2014 on-site robot programming, commissioning, machine vision and PLC programming \u2014 and lets visitors send quote requests and job applications. Using the website is free of charge and does not require registration.',
          ],
        },
        {
          heading: 'Intellectual and industrial property',
          body: [
            'The texts, graphic design, logo and source code of this website belong to MA.R.S. Robotic Systems S.L. or are used under licence. They may not be reproduced, distributed or publicly communicated without prior written permission.',
            'Names of robot, PLC and machine vision manufacturers are trademarks of their respective owners and are used for descriptive purposes only. MA.R.S. Robotic Systems is an independent service provider and is not affiliated with these manufacturers.',
          ],
        },
        {
          heading: 'Liability',
          body: [
            'We take care to keep the content of this website accurate and up to date, but it is provided for general information and is not a binding offer: the scope, price and timing of each service are agreed in writing for each job. We are not responsible for the content of external websites linked from this site.',
          ],
        },
        {
          heading: 'Applicable law',
          body: [
            'This legal notice is governed by Spanish law.',
          ],
        },
      ],
      dataProtectionPre: 'Personal data collected through this website is processed as described in ',
      privacyLinkText: 'our Privacy Policy',
      dataProtectionMid: ' and ',
      cookiesLinkText: 'our Cookie Policy',
      dataProtectionPost: '.',
    },
    aboutPage: {
      title: 'One team for robots, PLCs and vision on automotive lines.',
      lede: 'MA.R.S. Robotic Systems S.L. is an engineering company in Cullera (Valencia, Spain). A team of 5 robot, PLC and machine vision programmers commissions automotive production lines on site, in Europe and worldwide. We do not sell hardware and we do not build lines: automotive manufacturers, Tier-1 suppliers and line integrators bring us in to make installed lines run at the target cycle time.',
      facts: {
        experience: 'Years of experience in industrial automation',
        countries: 'Countries with on-site projects',
        onSiteSince: 'On site as MA.R.S. since',
        team: 'Robot, PLC & vision programmers',
        sectors: 'Sectors',
        sectorsValue: 'Automotive \u00b7 Tier-1',
      },
      certifiedTitle: 'Certified training',
      supplierTitle: 'Registered supplier',
      supplierBody: 'MA.R.S. Robotic Systems S.L. is a registered supplier of COMAU and the Volkswagen Group and can take part in their tenders.',
      certifiedBody: 'Manufacturer-certified training on these systems:',
      ceoEyebrow: 'Management',
      ceoBio: 'More than 37 years of experience in industrial automation, with robot programming and commissioning projects for automotive manufacturers and Tier-1 suppliers in nine countries.',
      ceoLinkedIn: 'LinkedIn profile',
      teamTitle: 'The team',
      teamBody: 'Five programmers who commission the robot, the PLC and the camera together, on the same line.',
      teamRoles: {
        lead: 'Senior lead programmer: robot, PLC and vision',
        robot: 'Robot programmers',
        plc: 'PLC programmers',
      },
      principlesTitle: 'How we work',
      principles: [
        {
          name: 'Subcontractor, not vendor',
          body: 'We do not sell hardware or build lines. We program and commission the equipment your integrator or plant has already installed.',
        },
        {
          name: 'On site, on your line',
          body: 'Reach, cycle time and safety are validated on the real cell. Offline work is prepared beforehand, then proven on the shop floor.',
        },
        {
          name: 'Discretion by default',
          body: 'Customer names stay out of our marketing. References are available under NDA.',
        },
        {
          name: 'One team, three disciplines',
          body: 'We commission the robot, the PLC and the camera together. Fewer handovers, faster ramp-up.',
        },
        {
          name: 'Safety on the real cell',
          body: 'We configure and test safety functions, such as ABB SafeMove and Siemens Safety programs, on the real cell, working to ISO 13849-1 and ISO 10218.',
        },
      ],
    },
    cookiePolicy: {
      eyebrow: 'Cookies',
      title: 'Cookie Policy',
      intro: 'This page lists every cookie and similar technology (such as local storage) used on marsroboticsystems.com, why we use it, how long it lasts, and whether it requires your consent.',
      updatedLabel: 'Last updated',
      privacyLinkText: 'our Privacy Policy',
      whatAreCookies: {
        heading: 'What cookies (and similar technologies) are',
        body: [
          'Cookies are small text files a website stores on your device. We also use browser local storage for the same purpose \u2014 to remember your cookie preference. Both are treated the same way under this policy and under the ePrivacy rules that apply to them.',
        ],
      },
      legalBasis: {
        heading: 'Legal basis and categories',
        body: [
          'Strictly necessary technologies do not require consent, as they are essential to provide a service you explicitly requested. Everything else \u2014 in our case, analytics and the Trustpilot review widget \u2014 is only activated after you actively accept it in the cookie banner. You can accept or reject each category with equal ease; nothing is pre-checked in your favour.',
        ],
      },
      table: {
        heading: 'Cookies and technologies used on this site',
        colName: 'Name', colType: 'Type', colPurpose: 'Purpose', colDuration: 'Duration', colConsent: 'Consent',
        rows: [
          { name: 'mars_cookie_consent', type: 'Local storage, first-party', purpose: 'Remembers your cookie choice', duration: '\u2248 24 months, then asked again', consent: 'Not required' },
          { name: 'mars_admin_session', type: 'Cookie, first-party, HttpOnly', purpose: 'Authenticates the staff-only admin area', duration: '8 hours', consent: 'Not required' },
          { name: 'Vercel Web Analytics', type: 'No cookie set', purpose: 'Aggregated, anonymous traffic statistics', duration: 'Not applicable', consent: 'Grouped under \u201cStatistics\u201d as a precaution, though no personal data or cookie is involved' },
          { name: '_ga', type: 'Cookie, third-party (Google)', purpose: 'Distinguishes visitors for analytics', duration: '\u2248 2 years', consent: 'Required \u2014 Statistics' },
          { name: '_ga_<container-id>', type: 'Cookie, third-party (Google)', purpose: 'Persists analytics session state', duration: '\u2248 2 years', consent: 'Required \u2014 Statistics' },
          { name: 'Ahrefs Web Analytics', type: 'No cookie set', purpose: 'Measures visits, traffic sources, link clicks and form submissions (not their content)', duration: 'Visitor identifier renewed every 24 hours', consent: 'Required \u2014 Statistics' },
          { name: 'Trustpilot widget', type: 'Third-party content (Trustpilot A/S)', purpose: 'Shows the Trustpilot review widget in the footer', duration: 'Set by Trustpilot \u2014 see the Trustpilot cookie policy', consent: 'Required \u2014 External content' },
        ],
      },
      manage: {
        heading: 'Managing your choice',
        body: [
          'You can change or withdraw your consent at any time using the button below, or through your browser settings, which let you delete existing cookies and block new ones. Blocking strictly necessary cookies may prevent parts of the site \u2014 such as the admin area \u2014 from working.',
        ],
        reopenCta: 'Manage cookie preferences',
      },
    },
    privacyPage: {
      eyebrow: 'Privacy',
      title: 'Privacy Policy',
      intro: 'This page explains what personal data MA.R.S. Robotic Systems S.L. collects through marsroboticsystems.com, why, for how long, and who it is shared with. It applies to the contact form, the job application form, and the site\u2019s technical logs.',
      updatedLabel: 'Last updated',
      cookieLinkText: 'our Cookie Policy',
      controller: {
        heading: 'Data controller',
        body: [
          'The data controller is MA.R.S. Robotic Systems S.L., with registered office at Calle José Burguera 37, P. 1-1, 46400 Cullera (Valencia), Spain, CIF B93254803.',
          'No Data Protection Officer has been appointed: under Article 37 GDPR and Article 34 of Spanish Organic Law 3/2018 (LOPDGDD), our activity does not fall within the categories for which a DPO is mandatory.',
        ],
      },
      purposes: {
        heading: 'Purposes and legal basis',
        intro: 'We only process the data strictly needed to answer your request. No data is used for advertising or sold to third parties.',
        table: {
          colPurpose: 'Purpose', colData: 'Data', colBasis: 'Legal basis',
        },
        rows: [
          { purpose: 'Answering a quote or contact request', data: 'Name, email and/or phone, company, message', basis: 'Art. 6(1)(b) GDPR \u2014 steps taken at your request prior to a possible contract' },
          { purpose: 'Handling a job application', data: 'Name, contact details, message, CV file', basis: 'Art. 6(1)(b) GDPR for a specific vacancy; Art. 6(1)(f) legitimate interest for unsolicited applications' },
          { purpose: 'Preventing abuse of the forms (rate limiting)', data: 'Hashed IP address', basis: 'Art. 6(1)(f) GDPR \u2014 legitimate interest in service security' },
          { purpose: 'Administering the site (staff-only area)', data: 'Signed session cookie', basis: 'Art. 6(1)(f) GDPR \u2014 necessary to provide the service you requested (login)' },
          { purpose: 'Website analytics', data: 'Client identifier, browsing behaviour', basis: 'Art. 6(1)(a) GDPR \u2014 consent, given through the cookie banner' },
          { purpose: 'Showing the Trustpilot review widget', data: 'IP address, browser data', basis: 'Art. 6(1)(a) GDPR \u2014 consent, given through the cookie banner' },
        ],
      },
      sensitiveData: {
        heading: 'Special category data in your CV',
        body: [
          'Please avoid including in your CV or message any information revealing racial or ethnic origin, health, religious beliefs, trade union membership or sexual orientation, unless directly relevant to the role. If you choose to include such information, we will treat it as data you have voluntarily and explicitly provided for the sole purpose of evaluating your application, and for no other purpose.',
        ],
      },
      recipients: {
        heading: 'Who processes your data',
        intro: 'We use a small number of service providers strictly to run the site. None of them may use your data for their own purposes.',
        items: [
          { name: 'Vercel, Inc.', role: 'Hosting, serverless functions, file storage (Vercel Blob)', body: 'Runs the site and stores CV files. A Data Processing Addendum with Standard Contractual Clauses is in place for any transfer outside the EEA.' },
          { name: 'Neon, Inc.', role: 'Database (contact and application records)', body: 'Stores the structured data submitted through the forms. Neon relies on the EU-U.S. Data Privacy Framework and Standard Contractual Clauses as transfer safeguards.' },
          { name: 'Sendinblue SAS (Brevo)', role: 'Transactional email notifications', body: 'A French company that processes and stores this data within the EU; no transfer outside the EEA takes place for this purpose.' },
          { name: 'Google Workspace', role: 'Business mailbox (info@ and ciro@marsroboticsystems.com)', body: 'The content of form notifications is also accessible in our own mailbox, hosted on Google Workspace.' },
          { name: 'Google Analytics (Google LLC)', role: 'Website analytics, only if you consent', body: 'Google LLC is certified under the EU-U.S. Data Privacy Framework (Commission Implementing Decision (EU) 2023/1795).' },
          { name: 'Ahrefs Web Analytics (Ahrefs Pte. Ltd.)', role: 'Website analytics, only if you consent', body: 'A Singapore company that, according to its privacy policy, stores data in the United States. Your IP address is used to derive an approximate location and a daily identifier; Ahrefs states that it does not store it. Its data processing addendum provides Standard Contractual Clauses for transfers outside the EEA.' },
          { name: 'Trustpilot A/S', role: 'Review widget, only if you consent', body: 'A Danish company (Copenhagen). The widget is loaded from trustpilot.com only after you consent to \u201cExternal content\u201d.' },
        ],
      },
      transfers: {
        heading: 'International transfers',
        body: [
          'Some of the providers above are based in the US (Vercel, Neon, Google) or in Singapore (Ahrefs), in some cases even where the underlying infrastructure runs on servers located in the EU. Where a transfer of personal data outside the European Economic Area occurs, we rely on the safeguards listed above \u2014 Standard Contractual Clauses and/or the EU-U.S. Data Privacy Framework \u2014 as recognised transfer mechanisms under Chapter V GDPR.',
          'Sendinblue SAS (Brevo) processes data entirely within the EU for the purposes described here, with no international transfer involved.',
        ],
      },
      retention: {
        heading: 'Retention periods',
        body: [
          'Contact requests and job applications, including CV files, are kept for 12 months from submission and then automatically and permanently deleted by an automated process.',
          'Rate-limiting logs (hashed IP addresses) are kept for 24 hours. Admin session cookies expire after 8 hours.',
          'You may request earlier deletion at any time \u2014 see \u201cYour rights\u201d below.',
        ],
      },
      rights: {
        heading: 'Your rights',
        intro: 'Under the GDPR, you may exercise the following rights regarding your personal data:',
        list: [
          'Access \u2014 obtain confirmation of whether we process your data, and a copy of it',
          'Rectification \u2014 correct inaccurate or incomplete data',
          'Erasure \u2014 request deletion where there is no legitimate reason for us to keep it',
          'Restriction \u2014 limit how we use your data in specific circumstances',
          'Portability \u2014 receive data you provided in a structured, commonly used format',
          'Objection \u2014 object to processing based on our legitimate interest',
          'Withdraw consent \u2014 for analytics and the Trustpilot widget, at any time, without affecting past processing',
        ],
        contact: 'To exercise any of these rights, write to info@marsroboticsystems.com, including proof of identity. You also have the right to lodge a complaint with the Spanish Data Protection Agency (aepd.es) or with the supervisory authority of your own country of residence.',
      },
      security: {
        heading: 'Security measures',
        intro: 'We apply the following technical measures to protect your data:',
        list: [
          'Encrypted transport (HTTPS/TLS) across the entire site',
          'CV files stored privately, never publicly accessible',
          'File content validated on upload; files carrying active or executable content are rejected',
          'IP addresses used for anti-abuse checks are cryptographically hashed, never stored in plain text',
          'Staff login sessions use signed, HttpOnly cookies with an 8-hour expiry',
          'Automated, scheduled deletion of data past its retention period',
        ],
      },
      minors: {
        heading: 'Minors',
        body: [
          'This website is a B2B site addressed to industry professionals and is not directed at minors. We do not knowingly collect data from anyone under 18. If you believe a minor has submitted data to us, contact us and we will delete it promptly.',
        ],
      },
      automatedDecisions: {
        heading: 'Automated decision-making',
        body: [
          'We do not carry out automated decision-making or profiling that produces legal effects or similarly significantly affects you.',
        ],
      },
      changes: {
        heading: 'Changes to this policy',
        body: [
          'We may update this policy as the service evolves or the law changes. The date at the top of this page reflects the latest revision; we encourage you to check it periodically.',
        ],
      },
    },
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
      body: 'Usamos solo las cookies necesarias para el funcionamiento del sitio, más dos extras opcionales: estadísticas de tráfico y el widget de opiniones de Trustpilot. Ninguno se activa si no lo aceptas.',
      externalLabel: 'Contenido externo (Trustpilot)',
      externalDescription: 'Muestra el widget de opiniones de Trustpilot en el pie de página. Se carga desde trustpilot.com, que recibe tu dirección IP y puede instalar sus propias cookies.',
      customize: 'Configurar',
      analyticsLabel: 'Estadísticas (Vercel, Google y Ahrefs Analytics)',
      analyticsDescription: 'Vercel Analytics recoge visitas anónimas y agregadas, sin cookies. Google Analytics instala cookies propias (_ga, _ga_*) para medir visitas y origen del tráfico; estos datos los procesa Google. Ahrefs Web Analytics mide visitas y origen del tráfico sin cookies; estos datos los procesa Ahrefs.',
    },
    nav: {
      services: 'Servicios', applications: 'Aplicaciones', projects: 'Proyectos',
      about: 'Empresa', careers: 'Empleo', contact: 'Contacto',
      skipToContent: 'Ir al contenido', menu: 'Menú', close: 'Cerrar',
      language: 'Idioma', switchTo: 'Cambiar a',
    },
    meta: {
      homeTitle: 'Programación de robots y PLC para automoción',
      homeDescription: 'Programación de robots ABB, FANUC, KUKA y COMAU, PLC Siemens, visión Cognex y Keyence para líneas de automoción. Europa y todo el mundo.',
      contactTitle: 'Contacto — Ingenieros de Programación de Robots',
      contactDescription: 'Envía el layout de la célula, la aplicación y las fechas. Programación de robots, puesta en marcha y visión artificial en toda Europa. Sede en Cullera, España.',
      notFoundTitle: 'Página No Encontrada',
      careersTitle: 'Empleo: programadores de robots y PLC',
      careersDescription: 'Buscamos programadores de robots y PLC para puestas en marcha de líneas de automoción en Europa y en todo el mundo. Candidatura en 2 minutos.',
      privacyTitle: 'Política de Privacidad — Cómo tratamos tus datos',
      privacyDescription: 'Cómo MA.R.S. Robotic Systems S.L. recoge, utiliza y protege los datos personales enviados a través de este sitio, conforme al RGPD.',
      cookiesTitle: 'Política de Cookies',
      cookiesDescription: 'Qué cookies y tecnologías similares utiliza este sitio, para qué, y cómo gestionar tu consentimiento.',
      servicesTitle: 'Servicios: robots, PLC y visión artificial',
      servicesDescription: 'Programación de robots, PLC Siemens TIA Portal, visión artificial, seguridad y puesta en marcha en planta para líneas de automoción.',
      aboutTitle: 'Equipo de programadores de robots y PLC',
      aboutDescription: 'Equipo de 5 programadores de robots, PLC y visión con sede en Cullera (Valencia). Líneas de automoción en 9 países. Fundada en 2013.',
      legalTitle: 'Aviso Legal',
      legalDescription: 'Aviso legal de marsroboticsystems.com: datos identificativos de MA.R.S. Robotic Systems S.L., propiedad intelectual y condiciones de uso.',
    },
    hero: {
      eyebrow: 'En planta desde ',
      eyebrowTail: 'Cullera (ES) \u2192 Europa',
      title: 'Puesta en marcha de robots, PLC y visión para líneas de automoción.',
      lede: 'MA.R.S. Robotic Systems lleva la ingeniería de robots, PLC y visión a plantas de automoción \u2014 robots ABB, KUKA, FANUC, COMAU y Yaskawa, PLC Siemens con TIA Portal, visión Cognex y Keyence \u2014 para soldadura, dispensación, montaje y seguridad (ABB SafeMove). Llegamos con la línea parada y nos vamos cuando produce a tiempo de ciclo.',
      teamLine: 'Equipo de {team}: programadores de robots, PLC y visión \u00b7 {countries} países',
      certifiedTraining: 'Formación certificada',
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
          body: 'ABB, KUKA, FANUC, COMAU, Yaskawa, Mitsubishi, Panasonic, Universal Robots. Lenguajes nativos, seguridad (ABB SafeMove) configurada y probada, el estándar de tu cliente, sin atajos.'
        },
        {
          name: 'Puesta en marcha',
          body: 'Del encendido a producción. Robots, PLC y dispositivos de campo configurados según el estándar que tu cliente ha aprobado.'
        },
        {
          name: 'Visión artificial',
          body: 'Cognex, Keyence, ISRA, VMT, INOS. Localización de pieza, guiado de robot y control de calidad en línea que aguanta un turno real.'
        },
        {
          name: 'Programación de PLC',
          body: 'Siemens S7-1200/1500 con TIA Portal (SCL, Safety, PROFINET) y Allen-Bradley, con tu estándar o con el nuestro. Configuración de bus de campo y dispositivos incluida.'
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
    servicesPage: {
      title: 'Servicios de robots, PLC y visión para líneas de automoción',
      lede: 'Seis servicios, un solo objetivo: hacer funcionar la automatización que ya tienes, según el estándar aprobado por tu cliente. Sin venta de hardware, sin construcción de líneas — solo ingeniería en planta.',
      items: [
        {
          name: 'Programación de robots',
          question: '¿Con qué marcas de robots programa MA.R.S. en planta?',
          answer: 'MA.R.S. programa ABB, KUKA, FANUC, COMAU, Yaskawa, Mitsubishi, Panasonic y Universal Robots, cada uno en su lenguaje nativo, sin soluciones genéricas. La programación se realiza sobre el robot físico, en tu línea, según el estándar ya aprobado por el cliente, sin atajos en zonas de seguridad ni en la lógica de E/S. Las funciones de seguridad, como ABB SafeMove, se configuran y prueban en la célula real.',
        },
        {
          name: 'Puesta en marcha',
          question: '¿Qué incluye la puesta en marcha en planta?',
          answer: 'La puesta en marcha lleva una célula del encendido a producción: robots, PLC y dispositivos de campo se configuran, conectan en red y ajustan según el estándar aprobado hasta alcanzar el tiempo de ciclo objetivo, incluidas las pruebas de E/S y de seguridad y la calibración de TCP y work object. Termina cuando el cliente da su aprobación, no cuando el equipo simplemente se enciende.',
        },
        {
          name: 'Visión artificial',
          question: '¿Qué sistemas de visión artificial integra MA.R.S.?',
          answer: 'MA.R.S. integra sistemas Cognex, Keyence, ISRA, VMT e INOS para localización de pieza, guiado de robot y control de calidad en línea. Los jobs de visión se ajustan a la variación real de las piezas de tu línea, no a una muestra de laboratorio, para aguantar un turno de producción real.',
        },
        {
          name: 'Programación de PLC',
          question: '¿Qué plataformas de PLC soporta MA.R.S.?',
          answer: 'Siemens S7-1200/1500 con TIA Portal (SCL, Safety, PROFINET) y Allen-Bradley, con tu estándar o con el nuestro, configuración de bus de campo y dispositivos incluida. La lógica se escribe para funcionar junto con la célula robotizada que controla, no se desarrolla aparte para integrarla después.',
        },
        {
          name: 'Programación offline y virtual commissioning',
          question: '¿Qué son la programación offline y el virtual commissioning?',
          answer: 'Es la simulación de robot y célula antes de que se corte acero: alcance, tiempo de ciclo y colisiones se validan sobre un modelo CAD, cuando la célula todavía existe solo como proyecto. Un problema detectado así cuesta una nueva simulación — el mismo problema detectado en planta cuesta parada de línea.',
        },
        {
          name: 'Optimización de tiempo de ciclo',
          question: '¿Cómo funciona la optimización de tiempo de ciclo en una línea ya en producción?',
          answer: 'Movimiento del robot y comunicación PLC/campo se ajustan juntos, no uno después del otro, porque la mayor parte del tiempo de ciclo se pierde precisamente en ese paso intermedio. El resultado es capacidad ganada en un equipo que ya tienes, sin hardware nuevo.',
        },
      ],
      faqTitle: 'Preguntas frecuentes',
      faq: [
        {
          q: '¿Suministráis vosotros los robots o los PLC?',
          a: 'No. MA.R.S. es un subcontratista técnico, no un proveedor de hardware ni un system integrator — programamos y ponemos en marcha equipos que tu integrador o tu planta ya han instalado.',
        },
        {
          q: '¿Trabajáis con todas las marcas de robots?',
          a: 'Programamos ABB, KUKA, FANUC, COMAU, Yaskawa, Mitsubishi, Panasonic y Universal Robots. Si tu línea usa una plataforma distinta, pregunta — la cobertura depende de la generación concreta del controlador.',
        },
        {
          q: '¿El trabajo se realiza en planta o en remoto?',
          a: 'Programación y puesta en marcha se realizan en planta, sobre la línea física, porque alcance, tiempo de ciclo y validación de seguridad requieren la célula real. La programación offline y el virtual commissioning se preparan en remoto de antemano, y luego se validan en planta.',
        },
        {
          q: '¿Configuráis y probáis las funciones de seguridad del robot?',
          a: 'Sí. Configuramos y probamos las funciones de seguridad en la célula real \u2014 por ejemplo zonas y supervisión de velocidad con ABB SafeMove y programas Safety de Siemens \u2014 según ISO 13849-1 e ISO 10218. No emitimos la certificación CE: corresponde al constructor de la línea.',
        },
      ],
      ctaTitle: '¿Tienes una célula que tiene que producir?',
    },
    careers: {
      eyebrow: 'Empleo',
      title: 'Únete a un equipo de puesta en marcha de robots y PLC.',
      body: 'Ponemos en marcha robots, PLC y sistemas de visión en líneas de automoción en Europa y en todo el mundo. Buscamos programadores de robots y PLC a los que les guste la planta y quieran aprender de compañeros senior. Envía tu CV: respondemos a todas las candidaturas.',
      cta: 'Enviar mi CV',
      form: {
        heading: 'Envía tu CV',
        nameLabel: 'Nombre', emailLabel: 'Correo', phoneLabel: 'Teléfono',
        emailOrPhoneHint: 'Indica al menos un email o un teléfono.',
        messageLabel: 'Mensaje (opcional)', messagePlaceholder: 'Puesto que buscas, disponibilidad, experiencia relevante…',
        cvLabel: 'CV (PDF o Word, máx. 4 MB)',
        requiredHint: '* Campo obligatorio',
        consentPre: 'He leído y acepto la ', consentLinkText: 'política de privacidad', consentPost: '.',
        submitCta: 'Enviar candidatura', submitting: 'Enviando…',
        successTitle: 'Candidatura enviada', successBody: 'Hemos recibido tu CV y te responderemos en breve.',
        errorTitle: 'Algo ha fallado', errorBody: 'No se ha podido enviar la candidatura. Inténtalo de nuevo o escríbenos directamente por correo.',
        errorFileType: 'El archivo debe ser un PDF o un documento Word (sin macros).',
        errorFileSize: 'El archivo debe ser menor de 4 MB.',
      },
    },
    contact: {
      eyebrow: 'Contacto', title: 'Cuéntanos qué tiene que hacer la línea.',
      body: 'Envía el layout de la célula, la aplicación y las fechas. Recibes una respuesta concreta, no un folleto.',
      cta: 'Solicitar presupuesto', emailLabel: 'Correo', phoneLabel: 'Teléfono', addressLabel: 'Oficina',
      form: {
        heading: 'Envía tu solicitud',
        nameLabel: 'Nombre', emailLabel: 'Correo', phoneLabel: 'Teléfono (opcional)', companyLabel: 'Empresa (opcional)',
        sourceLabel: '¿Cómo nos has conocido? (opcional)', sourcePlaceholder: 'Selecciona\u2026',
        sourceOptions: { google: 'Google', bing: 'Bing', ai: 'ChatGPT / asistente de IA', linkedin: 'LinkedIn', referral: 'Recomendación', fair: 'Feria', other: 'Otro' },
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
      cookies: 'Cookies', cookiePreferences: 'Preferencias de cookies',
    },
    notFound: { heading: 'Página no encontrada', body: 'La página que buscas no existe o se ha movido.', cta: 'Volver al inicio' },
    legalNotice: {
      eyebrow: 'Legal',
      title: 'Aviso legal',
      intro: 'En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se facilitan a continuación los datos del titular de este sitio web.',
      updatedLabel: 'Última actualización',
      ownerHeading: 'Titular del sitio web',
      labels: {
        name: 'Denominación social',
        address: 'Domicilio social',
        taxId: 'CIF',
        vatId: 'NIF-IVA',
        representative: 'Representante legal',
        email: 'Correo electrónico',
        phone: 'Teléfono',
      },
      sections: [
        {
          heading: 'Objeto del sitio web',
          body: [
            'Este sitio web presenta los servicios técnicos de MA.R.S. Robotic Systems S.L. \u2014 programación de robots en planta, puesta en marcha, visión artificial y programación de PLC \u2014 y permite enviar solicitudes de presupuesto y candidaturas. El uso del sitio es gratuito y no requiere registro.',
          ],
        },
        {
          heading: 'Propiedad intelectual e industrial',
          body: [
            'Los textos, el diseño gráfico, el logotipo y el código fuente de este sitio web pertenecen a MA.R.S. Robotic Systems S.L. o se utilizan bajo licencia. No está permitida su reproducción, distribución o comunicación pública sin autorización previa por escrito.',
            'Los nombres de fabricantes de robots, PLC y visión artificial son marcas de sus respectivos titulares y se citan solo con fines descriptivos. MA.R.S. Robotic Systems es un proveedor de servicios independiente y no está afiliado a estos fabricantes.',
          ],
        },
        {
          heading: 'Responsabilidad',
          body: [
            'Procuramos que el contenido de este sitio sea correcto y esté actualizado, pero tiene carácter meramente informativo y no constituye una oferta vinculante: el alcance, el precio y los plazos de cada servicio se acuerdan por escrito para cada trabajo. No nos hacemos responsables del contenido de los sitios web externos enlazados desde este sitio.',
          ],
        },
        {
          heading: 'Legislación aplicable',
          body: [
            'Este aviso legal se rige por la legislación española.',
          ],
        },
      ],
      dataProtectionPre: 'Los datos personales recogidos a través de este sitio se tratan según lo descrito en ',
      privacyLinkText: 'nuestra Política de Privacidad',
      dataProtectionMid: ' y en ',
      cookiesLinkText: 'nuestra Política de Cookies',
      dataProtectionPost: '.',
    },
    aboutPage: {
      title: 'Un equipo para robots, PLC y visión en líneas de automoción.',
      lede: 'MA.R.S. Robotic Systems S.L. es una empresa de ingeniería con sede en Cullera (Valencia). Un equipo de 5 programadores de robots, PLC y visión artificial pone en marcha líneas de automoción en planta, en Europa y en todo el mundo. No vendemos hardware ni construimos líneas: fabricantes de automoción, proveedores Tier-1 e integradores de líneas cuentan con nosotros para que las líneas ya instaladas produzcan a tiempo de ciclo.',
      facts: {
        experience: 'Años de experiencia en automatización industrial',
        countries: 'Países con proyectos en planta',
        onSiteSince: 'En planta como MA.R.S. desde',
        team: 'Programadores de robots, PLC y visión',
        sectors: 'Sectores',
        sectorsValue: 'Automoción \u00b7 Tier-1',
      },
      certifiedTitle: 'Formación certificada',
      supplierTitle: 'Proveedor registrado',
      supplierBody: 'MA.R.S. Robotic Systems S.L. está registrada como proveedor de COMAU y del Grupo Volkswagen y puede participar en sus licitaciones.',
      certifiedBody: 'Formación certificada por el fabricante en estos sistemas:',
      ceoEyebrow: 'Dirección',
      ceoBio: 'Más de 37 años de experiencia en automatización industrial, con proyectos de programación y puesta en marcha de robots para fabricantes de automoción y proveedores Tier-1 en nueve países.',
      ceoLinkedIn: 'Perfil de LinkedIn',
      teamTitle: 'El equipo',
      teamBody: 'Cinco programadores que ponen en marcha el robot, el PLC y la cámara juntos, en la misma línea.',
      teamRoles: {
        lead: 'Programador jefe sénior: robot, PLC y visión',
        robot: 'Programadores de robots',
        plc: 'Programadores de PLC',
      },
      principlesTitle: 'Cómo trabajamos',
      principles: [
        {
          name: 'Subcontratista, no vendedor',
          body: 'No vendemos hardware ni construimos líneas. Programamos y ponemos en marcha los equipos que tu integrador o tu planta ya han instalado.',
        },
        {
          name: 'En planta, en tu línea',
          body: 'Alcance, tiempo de ciclo y seguridad se validan en la célula real. El trabajo offline se prepara antes y se comprueba a pie de línea.',
        },
        {
          name: 'Discreción por defecto',
          body: 'Los nombres de nuestros clientes no aparecen en nuestra comunicación. Referencias disponibles bajo NDA.',
        },
        {
          name: 'Un equipo, tres disciplinas',
          body: 'Ponemos en marcha el robot, el PLC y la cámara a la vez. Menos traspasos, arranque más rápido.',
        },
        {
          name: 'Seguridad en la célula real',
          body: 'Configuramos y probamos las funciones de seguridad, como ABB SafeMove y los programas Safety de Siemens, en la célula real, según ISO 13849-1 e ISO 10218.',
        },
      ],
    },
    cookiePolicy: {
      eyebrow: 'Cookies',
      title: 'Política de Cookies',
      intro: 'Esta página enumera todas las cookies y tecnologías similares (como el almacenamiento local) utilizadas en marsroboticsystems.com, para qué las usamos, cuánto duran y si requieren tu consentimiento.',
      updatedLabel: 'Última actualización',
      privacyLinkText: 'nuestra Política de Privacidad',
      whatAreCookies: {
        heading: 'Qué son las cookies (y tecnologías similares)',
        body: [
          'Las cookies son pequeños archivos de texto que un sitio web almacena en tu dispositivo. También utilizamos el almacenamiento local del navegador con la misma finalidad: recordar tu preferencia de cookies. Ambas tecnologías reciben el mismo tratamiento en esta política y bajo la normativa de cookies que les resulta aplicable (art. 22.2 LSSI).',
        ],
      },
      legalBasis: {
        heading: 'Base jurídica y categorías',
        body: [
          'Las tecnologías estrictamente necesarias no requieren consentimiento, ya que son imprescindibles para prestar un servicio que has solicitado expresamente. El resto \u2014 en nuestro caso, la analítica y el widget de opiniones de Trustpilot \u2014 solo se activa cuando la aceptas de forma activa en el banner de cookies. Puedes aceptar o rechazar cada categoría con la misma facilidad; nada aparece premarcado a tu favor.',
        ],
      },
      table: {
        heading: 'Cookies y tecnologías utilizadas en este sitio',
        colName: 'Nombre', colType: 'Tipo', colPurpose: 'Finalidad', colDuration: 'Duración', colConsent: 'Consentimiento',
        rows: [
          { name: 'mars_cookie_consent', type: 'Almacenamiento local, propia', purpose: 'Recuerda tu elección sobre cookies', duration: '\u2248 24 meses, después se solicita de nuevo', consent: 'No requerido' },
          { name: 'mars_admin_session', type: 'Cookie, propia, HttpOnly', purpose: 'Autentica el área de administración (solo personal)', duration: '8 horas', consent: 'No requerido' },
          { name: 'Vercel Web Analytics', type: 'No instala cookie', purpose: 'Estadísticas de tráfico agregadas y anónimas', duration: 'No aplica', consent: 'Agrupada en \u201cEstadísticas\u201d por precaución, aunque no implica datos personales ni cookies' },
          { name: '_ga', type: 'Cookie, de terceros (Google)', purpose: 'Distingue a los visitantes con fines analíticos', duration: '\u2248 2 años', consent: 'Requerido \u2014 Estadísticas' },
          { name: '_ga_<container-id>', type: 'Cookie, de terceros (Google)', purpose: 'Mantiene el estado de la sesión de analítica', duration: '\u2248 2 años', consent: 'Requerido \u2014 Estadísticas' },
          { name: 'Ahrefs Web Analytics', type: 'No instala cookie', purpose: 'Mide visitas, origen del tráfico, clics en enlaces y envíos de formularios (no su contenido)', duration: 'Identificador de visitante renovado cada 24 horas', consent: 'Requerido \u2014 Estadísticas' },
          { name: 'Widget de Trustpilot', type: 'Contenido de terceros (Trustpilot A/S)', purpose: 'Muestra el widget de opiniones de Trustpilot en el pie de página', duration: 'Definida por Trustpilot \u2014 ver su política de cookies', consent: 'Requerido \u2014 Contenido externo' },
        ],
      },
      manage: {
        heading: 'Gestionar tu elección',
        body: [
          'Puedes cambiar o retirar tu consentimiento en cualquier momento con el botón de abajo, o desde la configuración de tu navegador, que te permite eliminar las cookies existentes y bloquear las nuevas. Bloquear las cookies estrictamente necesarias puede impedir que funcionen partes del sitio, como el área de administración.',
        ],
        reopenCta: 'Gestionar preferencias de cookies',
      },
    },
    privacyPage: {
      eyebrow: 'Privacidad',
      title: 'Política de Privacidad',
      intro: 'Esta página explica qué datos personales recoge MA.R.S. Robotic Systems S.L. a través de marsroboticsystems.com, con qué finalidad, durante cuánto tiempo y con quién se comparten. Se aplica al formulario de contacto, al formulario de candidatura y a los registros técnicos del sitio.',
      updatedLabel: 'Última actualización',
      cookieLinkText: 'nuestra Política de Cookies',
      controller: {
        heading: 'Responsable del tratamiento',
        body: [
          'El responsable del tratamiento es MA.R.S. Robotic Systems S.L., con domicilio social en Calle José Burguera 37, P. 1-1, 46400 Cullera (Valencia), CIF B93254803.',
          'No se ha designado un Delegado de Protección de Datos (DPD): conforme al artículo 37 del RGPD y al artículo 34 de la LOPDGDD, nuestra actividad no se encuentra entre los supuestos de designación obligatoria.',
        ],
      },
      purposes: {
        heading: 'Finalidades y bases jurídicas',
        intro: 'Solo tratamos los datos estrictamente necesarios para responder a tu solicitud. Ningún dato se utiliza con fines publicitarios ni se vende a terceros.',
        table: { colPurpose: 'Finalidad', colData: 'Datos', colBasis: 'Base jurídica' },
        rows: [
          { purpose: 'Responder a una solicitud de presupuesto o contacto', data: 'Nombre, email y/o teléfono, empresa, mensaje', basis: 'Art. 6.1.b RGPD \u2014 medidas precontractuales a solicitud tuya' },
          { purpose: 'Gestionar una candidatura', data: 'Nombre, contacto, mensaje, archivo del CV', basis: 'Art. 6.1.b RGPD si existe vacante concreta; interés legítimo (art. 6.1.f) para candidaturas espontáneas' },
          { purpose: 'Prevenir abusos en los formularios (rate limiting)', data: 'Dirección IP cifrada (hash)', basis: 'Art. 6.1.f RGPD \u2014 interés legítimo en la seguridad del servicio' },
          { purpose: 'Administrar el sitio (área reservada)', data: 'Cookie de sesión firmada', basis: 'Art. 6.1.f RGPD \u2014 necesario para prestar el servicio solicitado (acceso)' },
          { purpose: 'Analítica del sitio web', data: 'Identificador de cliente, comportamiento de navegación', basis: 'Art. 6.1.a RGPD \u2014 consentimiento, otorgado mediante el banner de cookies' },
          { purpose: 'Mostrar el widget de opiniones de Trustpilot', data: 'Dirección IP, datos del navegador', basis: 'Art. 6.1.a RGPD \u2014 consentimiento, otorgado mediante el banner de cookies' },
        ],
      },
      sensitiveData: {
        heading: 'Datos de categoría especial en tu CV',
        body: [
          'Te pedimos que evites incluir en tu CV o mensaje información que revele origen racial o étnico, salud, creencias religiosas, afiliación sindical u orientación sexual, salvo que sea directamente relevante para el puesto. Si decides incluir dicha información, la trataremos como datos aportados voluntaria y explícitamente por ti, únicamente para valorar tu candidatura y para ningún otro fin.',
        ],
      },
      recipients: {
        heading: 'Destinatarios de los datos',
        intro: 'Utilizamos un número reducido de proveedores, estrictamente para el funcionamiento del sitio. Ninguno puede usar tus datos para fines propios.',
        items: [
          { name: 'Vercel, Inc.', role: 'Alojamiento, funciones serverless, almacenamiento de archivos (Vercel Blob)', body: 'Ejecuta el sitio y almacena los CV. Existe un Data Processing Addendum con Cláusulas Contractuales Tipo para cualquier transferencia fuera del EEE.' },
          { name: 'Neon, Inc.', role: 'Base de datos (registros de contacto y candidaturas)', body: 'Almacena los datos estructurados enviados a través de los formularios. Neon se apoya en el Marco de Privacidad de Datos UE-EE.UU. y en Cláusulas Contractuales Tipo como garantías de transferencia.' },
          { name: 'Sendinblue SAS (Brevo)', role: 'Notificaciones de correo transaccional', body: 'Empresa francesa que procesa y almacena estos datos dentro de la UE; para esta finalidad no existe transferencia fuera del EEE.' },
          { name: 'Google Workspace', role: 'Buzón de correo corporativo (info@ y ciro@marsroboticsystems.com)', body: 'El contenido de las notificaciones de los formularios también es accesible en nuestro propio buzón, alojado en Google Workspace.' },
          { name: 'Google Analytics (Google LLC)', role: 'Analítica del sitio, solo si das tu consentimiento', body: 'Google LLC está certificada bajo el Marco de Privacidad de Datos UE-EE.UU. (Decisión de Ejecución (UE) 2023/1795 de la Comisión).' },
          { name: 'Ahrefs Web Analytics (Ahrefs Pte. Ltd.)', role: 'Analítica del sitio, solo si das tu consentimiento', body: 'Empresa de Singapur que, según su política de privacidad, almacena los datos en Estados Unidos. Tu dirección IP se usa para obtener una ubicación aproximada y un identificador diario; Ahrefs declara que no la almacena. Su acuerdo de tratamiento de datos prevé Cláusulas Contractuales Tipo para las transferencias fuera del EEE.' },
          { name: 'Trustpilot A/S', role: 'Widget de opiniones, solo si das tu consentimiento', body: 'Empresa danesa (Copenhague). El widget se carga desde trustpilot.com solo después de que aceptes \u201cContenido externo\u201d.' },
        ],
      },
      transfers: {
        heading: 'Transferencias internacionales',
        body: [
          'Algunos de los proveedores anteriores son empresas con sede en EE.UU. (Vercel, Neon, Google) o en Singapur (Ahrefs), en algunos casos incluso cuando la infraestructura subyacente se ejecuta en servidores ubicados en la UE. Cuando se produce una transferencia de datos personales fuera del Espacio Económico Europeo, nos apoyamos en las garantías indicadas más arriba \u2014 Cláusulas Contractuales Tipo y/o el Marco de Privacidad de Datos UE-EE.UU. \u2014 como mecanismos de transferencia reconocidos por el Capítulo V del RGPD.',
          'Sendinblue SAS (Brevo) procesa los datos íntegramente dentro de la UE para las finalidades aquí descritas, sin transferencia internacional.',
        ],
      },
      retention: {
        heading: 'Plazos de conservación',
        body: [
          'Las solicitudes de contacto y las candidaturas, incluidos los archivos de CV, se conservan durante 12 meses desde su envío y después se eliminan automática y permanentemente mediante un proceso automatizado.',
          'Los registros de rate limiting (IP cifrada) se conservan 24 horas. Las cookies de sesión del panel de administración caducan a las 8 horas.',
          'Puedes solicitar la supresión anticipada en cualquier momento \u2014 ver "Tus derechos" más abajo.',
        ],
      },
      rights: {
        heading: 'Tus derechos',
        intro: 'De acuerdo con el RGPD, puedes ejercer los siguientes derechos sobre tus datos personales:',
        list: [
          'Acceso \u2014 confirmación de si tratamos tus datos, y copia de los mismos',
          'Rectificación \u2014 corrección de datos inexactos o incompletos',
          'Supresión \u2014 solicitar su eliminación cuando no exista motivo legítimo para conservarlos',
          'Limitación \u2014 restringir el uso de tus datos en circunstancias concretas',
          'Portabilidad \u2014 recibir los datos que nos facilitaste en un formato estructurado y de uso común',
          'Oposición \u2014 oponerte al tratamiento basado en nuestro interés legítimo',
          'Retirar el consentimiento \u2014 para la analítica y el widget de Trustpilot, en cualquier momento, sin afectar al tratamiento anterior',
        ],
        contact: 'Para ejercer cualquiera de estos derechos, escribe a info@marsroboticsystems.com, adjuntando prueba de identidad. También tienes derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (aepd.es) o ante la autoridad de control de tu país de residencia.',
      },
      security: {
        heading: 'Medidas de seguridad',
        intro: 'Aplicamos las siguientes medidas técnicas para proteger tus datos:',
        list: [
          'Transporte cifrado (HTTPS/TLS) en todo el sitio',
          'Archivos de CV almacenados de forma privada, nunca accesibles públicamente',
          'Validación del contenido real de los archivos al subirlos; se rechazan los que contienen contenido activo o ejecutable',
          'Las direcciones IP usadas en los controles antiabuso se cifran (hash), nunca se almacenan en texto plano',
          'Las sesiones de acceso del personal usan cookies firmadas HttpOnly con caducidad de 8 horas',
          'Eliminación automática y programada de los datos una vez superado su plazo de conservación',
        ],
      },
      minors: {
        heading: 'Menores',
        body: [
          'Este sitio es un espacio B2B dirigido a profesionales del sector y no está destinado a menores. No recogemos conscientemente datos de personas menores de 18 años. Si crees que un menor nos ha facilitado datos, contáctanos y los eliminaremos sin demora.',
        ],
      },
      automatedDecisions: {
        heading: 'Decisiones automatizadas',
        body: [
          'No realizamos decisiones automatizadas ni elaboración de perfiles que produzcan efectos jurídicos o te afecten significativamente de forma similar.',
        ],
      },
      changes: {
        heading: 'Cambios en esta política',
        body: [
          'Podemos actualizar esta política a medida que el servicio evoluciona o cambia la normativa. La fecha indicada al inicio de esta página refleja la última revisión; te recomendamos consultarla periódicamente.',
        ],
      },
    },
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
      body: 'Usiamo solo i cookie necessari al funzionamento del sito, più due extra facoltativi: statistiche di traffico e il widget recensioni di Trustpilot. Nessuno dei due si attiva senza il tuo consenso.',
      externalLabel: 'Contenuti esterni (Trustpilot)',
      externalDescription: 'Mostra il widget recensioni di Trustpilot nel footer. Viene caricato da trustpilot.com, che riceve il tuo indirizzo IP e può installare cookie propri.',
      customize: 'Personalizza',
      analyticsLabel: 'Statistiche (Vercel, Google e Ahrefs Analytics)',
      analyticsDescription: 'Vercel Analytics raccoglie visite anonime e aggregate, senza cookie. Google Analytics installa cookie propri (_ga, _ga_*) per misurare visite e provenienza del traffico; questi dati sono trattati da Google. Ahrefs Web Analytics misura visite e provenienza del traffico senza cookie; questi dati sono trattati da Ahrefs.',
    },
    nav: {
      services: 'Servizi', applications: 'Applicazioni', projects: 'Progetti',
      about: 'Azienda', careers: 'Lavora con noi', contact: 'Contatti',
      skipToContent: 'Vai al contenuto', menu: 'Menu', close: 'Chiudi',
      language: 'Lingua', switchTo: 'Passa a',
    },
    meta: {
      homeTitle: 'Programmazione robot e PLC per l’automotive',
      homeDescription: 'Programmazione robot ABB, FANUC, KUKA e COMAU, PLC Siemens, visione Cognex e Keyence per linee automotive. Europa e resto del mondo.',
      contactTitle: 'Contatti — Ingegneri di Programmazione Robot',
      contactDescription: 'Manda il layout cella, l\u2019applicazione e le date. Programmazione robot, messa in servizio e visione artificiale in tutta Europa. Sede a Cullera, Spagna.',
      notFoundTitle: 'Pagina Non Trovata',
      privacyTitle: 'Informativa Privacy — Come trattiamo i tuoi dati',
      privacyDescription: 'Come MA.R.S. Robotic Systems S.L. raccoglie, utilizza e protegge i dati personali inviati tramite questo sito, ai sensi del GDPR.',
      cookiesTitle: 'Cookie Policy',
      cookiesDescription: 'Quali cookie e tecnologie simili utilizza questo sito, per quali finalità, e come gestire il consenso.',
      careersTitle: 'Lavora con noi: programmatori robot e PLC',
      careersDescription: 'Cerchiamo programmatori robot e PLC per la messa in servizio di linee automotive in Europa e nel mondo. Candidatura in 2 minuti.',
      servicesTitle: 'Servizi: robot, PLC e visione artificiale',
      servicesDescription: 'Programmazione robot e PLC Siemens TIA Portal, visione artificiale, sicurezza e messa in servizio in stabilimento per linee automotive.',
      aboutTitle: 'Squadra di programmatori robot e PLC',
      aboutDescription: 'Squadra di 5 programmatori robot, PLC e visione con sede a Cullera (Valencia). Linee automotive in 9 paesi. Fondata nel 2013.',
      legalTitle: 'Note Legali',
      legalDescription: 'Note legali di marsroboticsystems.com: dati identificativi di MA.R.S. Robotic Systems S.L., proprietà intellettuale e condizioni d\u2019uso.',
    },
    hero: {
      eyebrow: 'In linea dal ',
      eyebrowTail: 'Cullera (ES) \u2192 Europa',
      title: 'Messa in servizio di robot, PLC e visione per linee automotive.',
      lede: 'MA.R.S. Robotic Systems porta l\u2019ingegneria di robot, PLC e visione negli stabilimenti automotive \u2014 robot ABB, KUKA, FANUC, COMAU e Yaskawa, PLC Siemens con TIA Portal, visione Cognex e Keyence \u2014 per saldatura, dispensing, assemblaggio e sicurezza (ABB SafeMove). Arriviamo a linea ferma e ripartiamo quando produce a tempo ciclo.',
      teamLine: 'Squadra di {team}: programmatori robot, PLC e visione \u00b7 {countries} paesi',
      certifiedTraining: 'Formazione certificata',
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
          body: 'ABB, KUKA, FANUC, COMAU, Yaskawa, Mitsubishi, Panasonic, Universal Robots. Linguaggi nativi, sicurezza (ABB SafeMove) configurata e testata, lo standard del tuo cliente, senza scorciatoie.'
        },
        {
          name: 'Messa in servizio e avviamento',
          body: 'Dall\u2019accensione alla produzione. Robot, PLC e dispositivi di campo configurati secondo lo standard che il tuo cliente ha approvato.'
        },
        {
          name: 'Visione artificiale',
          body: 'Cognex, Keyence, ISRA, VMT, INOS. Localizzazione pezzo, guida robot e controllo qualità in linea che regge un turno vero.'
        },
        {
          name: 'Programmazione PLC',
          body: 'Siemens S7-1200/1500 con TIA Portal (SCL, Safety, PROFINET) e Allen-Bradley, con il tuo standard o con il nostro. Configurazione bus di campo e dispositivi inclusa.'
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
    servicesPage: {
      title: 'Servizi robot, PLC e visione per linee automotive',
      lede: 'Sei servizi, un solo obiettivo: far funzionare l\u2019automazione che hai già, secondo lo standard approvato dal tuo cliente. Niente vendita di hardware, niente costruzione di linee — solo ingegneria in stabilimento.',
      items: [
        {
          name: 'Programmazione robot',
          question: 'Su quali marche di robot programma MA.R.S. in stabilimento?',
          answer: 'MA.R.S. programma ABB, KUKA, FANUC, COMAU, Yaskawa, Mitsubishi, Panasonic e Universal Robots, ognuno nel proprio linguaggio nativo, senza soluzioni generiche. La programmazione avviene sul robot fisico, sulla tua linea, secondo lo standard già approvato dal cliente, senza scorciatoie su zone di sicurezza o logica I/O. Le funzioni di sicurezza, come ABB SafeMove, vengono configurate e testate sulla cella reale.',
        },
        {
          name: 'Messa in servizio e avviamento',
          question: 'Cosa comprende la messa in servizio in stabilimento?',
          answer: 'La messa in servizio porta una cella dall\u2019accensione alla produzione: robot, PLC e dispositivi di campo vengono configurati, messi in rete e tarati sullo standard approvato finché la linea non raggiunge il tempo ciclo target, compresi i test di I/O e sicurezza e la calibrazione di TCP e work object. Finisce quando il cliente firma l\u2019accettazione, non quando l\u2019impianto si accende.',
        },
        {
          name: 'Visione artificiale',
          question: 'Quali sistemi di visione artificiale integra MA.R.S.?',
          answer: 'MA.R.S. integra sistemi Cognex, Keyence, ISRA, VMT e INOS per localizzazione pezzo, guida robot e controllo qualità in linea. I job di visione vengono tarati sulla variazione reale dei pezzi della tua linea, non su un campione da laboratorio, per reggere un turno di produzione vero.',
        },
        {
          name: 'Programmazione PLC',
          question: 'Quali piattaforme PLC supporta MA.R.S.?',
          answer: 'Siemens S7-1200/1500 con TIA Portal (SCL, Safety, PROFINET) e Allen-Bradley, con il tuo standard o con il nostro, configurazione bus di campo e dispositivi inclusa. La logica viene scritta per funzionare insieme alla cella robot che controlla, non sviluppata a parte e integrata dopo.',
        },
        {
          name: 'Programmazione offline e virtual commissioning',
          question: 'Cosa sono la programmazione offline e il virtual commissioning?',
          answer: 'È la simulazione di robot e cella prima che si tagli l\u2019acciaio: raggiungibilità, tempo ciclo e collisioni vengono validati su un modello CAD, quando la cella esiste ancora solo come progetto. Un problema trovato così costa una nuova simulazione — lo stesso problema trovato in stabilimento costa fermo linea.',
        },
        {
          name: 'Ottimizzazione tempo ciclo',
          question: 'Come funziona l\u2019ottimizzazione del tempo ciclo su una linea già in produzione?',
          answer: 'Movimento del robot e comunicazione PLC/campo vengono tarati insieme, non uno dopo l\u2019altro, perché la maggior parte del tempo ciclo si perde proprio nel passaggio tra i due. Il risultato è capacità guadagnata su un impianto che hai già, senza nuovo hardware.',
        },
      ],
      faqTitle: 'Domande frequenti',
      faq: [
        {
          q: 'Fornite voi i robot o i PLC?',
          a: 'No. MA.R.S. è un subfornitore tecnico, non un venditore di hardware né un system integrator — programmiamo e mettiamo in servizio impianti che il tuo integratore o il tuo stabilimento hanno già installato.',
        },
        {
          q: 'Lavorate con tutte le marche di robot?',
          a: 'Programmiamo ABB, KUKA, FANUC, COMAU, Yaskawa, Mitsubishi, Panasonic e Universal Robots. Se la tua linea usa una piattaforma diversa, chiedi — la copertura dipende dalla generazione specifica del controllore.',
        },
        {
          q: 'Il lavoro si svolge in stabilimento o da remoto?',
          a: 'Programmazione e messa in servizio avvengono in stabilimento, sulla linea fisica, perché raggiungibilità, tempo ciclo e validazione di sicurezza richiedono la cella reale. Programmazione offline e virtual commissioning vengono preparati da remoto in anticipo, poi validati in stabilimento.',
        },
        {
          q: 'Configurate e testate le funzioni di sicurezza dei robot?',
          a: 'Sì. Configuriamo e testiamo le funzioni di sicurezza sulla cella reale \u2014 per esempio zone e controllo velocità con ABB SafeMove e programmi Safety Siemens \u2014 secondo ISO 13849-1 e ISO 10218. Non rilasciamo la certificazione CE: resta al costruttore della linea.',
        },
      ],
      ctaTitle: 'Hai una cella che deve produrre?',
    },
    careers: {
      eyebrow: 'Lavora con noi',
      title: 'Entra in una squadra di messa in servizio robot e PLC.',
      body: 'Mettiamo in servizio robot, PLC e sistemi di visione su linee automotive in Europa e nel resto del mondo. Cerchiamo programmatori robot e PLC a cui piace lo stabilimento e che vogliono imparare da colleghi senior. Mandaci il CV: rispondiamo a ogni candidatura.',
      cta: 'Invia il tuo CV',
      form: {
        heading: 'Invia il tuo CV',
        nameLabel: 'Nome', emailLabel: 'Email', phoneLabel: 'Telefono',
        emailOrPhoneHint: 'Indica almeno email o telefono.',
        messageLabel: 'Messaggio (facoltativo)', messagePlaceholder: 'Ruolo che cerchi, disponibilità, esperienza rilevante…',
        cvLabel: 'CV (PDF o Word, max 4 MB)',
        requiredHint: '* Campo obbligatorio',
        consentPre: 'Ho letto e accetto l\u2019', consentLinkText: 'informativa privacy', consentPost: '.',
        submitCta: 'Invia candidatura', submitting: 'Invio in corso…',
        successTitle: 'Candidatura inviata', successBody: 'Abbiamo ricevuto il tuo CV, ti risponderemo a breve.',
        errorTitle: 'Qualcosa non ha funzionato', errorBody: 'Non è stato possibile inviare la candidatura. Riprova o scrivici direttamente via email.',
        errorFileType: 'Il file deve essere un PDF o un documento Word (senza macro).',
        errorFileSize: 'Il file deve essere inferiore a 4 MB.',
      },
    },
    contact: {
      eyebrow: 'Contatti', title: 'Dicci cosa deve fare la linea.',
      body: 'Manda il layout cella, l\u2019applicazione e le date. Ricevi una risposta concreta, non una brochure.',
      cta: 'Richiedi un preventivo', emailLabel: 'Email', phoneLabel: 'Telefono', addressLabel: 'Sede',
      form: {
        heading: 'Invia la tua richiesta',
        nameLabel: 'Nome', emailLabel: 'Email', phoneLabel: 'Telefono (facoltativo)', companyLabel: 'Azienda (facoltativo)',
        sourceLabel: 'Come ci hai trovato? (facoltativo)', sourcePlaceholder: 'Seleziona\u2026',
        sourceOptions: { google: 'Google', bing: 'Bing', ai: 'ChatGPT / assistente AI', linkedin: 'LinkedIn', referral: 'Passaparola', fair: 'Fiera', other: 'Altro' },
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
      cookies: 'Cookie', cookiePreferences: 'Preferenze cookie',
    },
    notFound: { heading: 'Pagina non trovata', body: 'La pagina che cerchi non esiste o è stata spostata.', cta: 'Torna alla home' },
    legalNotice: {
      eyebrow: 'Note legali',
      title: 'Note legali',
      intro: 'Ai sensi dell\u2019articolo 10 della legge spagnola 34/2002 sui servizi della società dell\u2019informazione e il commercio elettronico (LSSI-CE), di seguito sono riportati i dati del titolare di questo sito web.',
      updatedLabel: 'Ultimo aggiornamento',
      ownerHeading: 'Titolare del sito',
      labels: {
        name: 'Ragione sociale',
        address: 'Sede legale',
        taxId: 'CIF (codice fiscale spagnolo)',
        vatId: 'Partita IVA UE',
        representative: 'Rappresentante legale',
        email: 'Email',
        phone: 'Telefono',
      },
      sections: [
        {
          heading: 'Finalità del sito',
          body: [
            'Questo sito presenta i servizi tecnici di MA.R.S. Robotic Systems S.L. \u2014 programmazione robot in stabilimento, messa in servizio, visione artificiale e programmazione PLC \u2014 e permette di inviare richieste di preventivo e candidature. L\u2019uso del sito è gratuito e non richiede registrazione.',
          ],
        },
        {
          heading: 'Proprietà intellettuale e industriale',
          body: [
            'I testi, la grafica, il logo e il codice sorgente di questo sito appartengono a MA.R.S. Robotic Systems S.L. o sono utilizzati su licenza. Non ne è consentita la riproduzione, distribuzione o comunicazione al pubblico senza autorizzazione scritta preventiva.',
            'I nomi dei costruttori di robot, PLC e sistemi di visione sono marchi dei rispettivi titolari e sono citati solo a scopo descrittivo. MA.R.S. Robotic Systems è un fornitore di servizi indipendente e non è affiliato a questi costruttori.',
          ],
        },
        {
          heading: 'Responsabilità',
          body: [
            'Ci impegniamo a mantenere i contenuti di questo sito corretti e aggiornati, ma hanno carattere puramente informativo e non costituiscono un\u2019offerta vincolante: perimetro, prezzo e tempi di ogni servizio vengono concordati per iscritto per ciascun lavoro. Non siamo responsabili dei contenuti dei siti esterni collegati da questo sito.',
          ],
        },
        {
          heading: 'Legge applicabile',
          body: [
            'Queste note legali sono regolate dalla legge spagnola.',
          ],
        },
      ],
      dataProtectionPre: 'I dati personali raccolti tramite questo sito sono trattati come descritto nell\u2019',
      privacyLinkText: 'Informativa Privacy',
      dataProtectionMid: ' e nella ',
      cookiesLinkText: 'Cookie Policy',
      dataProtectionPost: '.',
    },
    aboutPage: {
      title: 'Una squadra per robot, PLC e visione sulle linee automotive.',
      lede: 'MA.R.S. Robotic Systems S.L. è un\u2019azienda di ingegneria con sede a Cullera (Valencia, Spagna). Una squadra di 5 programmatori robot, PLC e visione artificiale mette in servizio linee automotive in stabilimento, in Europa e nel resto del mondo. Non vendiamo hardware e non costruiamo linee: costruttori automotive, fornitori Tier-1 e integratori di linea ci chiamano per far produrre a tempo ciclo le linee già installate.',
      facts: {
        experience: 'Anni di esperienza in automazione industriale',
        countries: 'Paesi con progetti in stabilimento',
        onSiteSince: 'In stabilimento come MA.R.S. dal',
        team: 'Programmatori robot, PLC e visione',
        sectors: 'Settori',
        sectorsValue: 'Automotive \u00b7 Tier-1',
      },
      certifiedTitle: 'Formazione certificata',
      supplierTitle: 'Fornitore codificato',
      supplierBody: 'MA.R.S. Robotic Systems S.L. è fornitore codificato COMAU e Gruppo Volkswagen e può partecipare alle loro gare d\u2019appalto.',
      certifiedBody: 'Formazione certificata dal costruttore su questi sistemi:',
      ceoEyebrow: 'Direzione',
      ceoBio: 'Oltre 37 anni di esperienza in automazione industriale, con progetti di programmazione e messa in servizio robot per costruttori automotive e fornitori Tier-1 in nove paesi.',
      ceoLinkedIn: 'Profilo LinkedIn',
      teamTitle: 'La squadra',
      teamBody: 'Cinque programmatori che mettono in servizio robot, PLC e telecamera insieme, sulla stessa linea.',
      teamRoles: {
        lead: 'Programmatore capo senior: robot, PLC e visione',
        robot: 'Programmatori robot',
        plc: 'Programmatori PLC',
      },
      principlesTitle: 'Come lavoriamo',
      principles: [
        {
          name: 'Subfornitore, non venditore',
          body: 'Non vendiamo hardware e non costruiamo linee. Programmiamo e mettiamo in servizio gli impianti che il tuo integratore o il tuo stabilimento hanno già installato.',
        },
        {
          name: 'In stabilimento, sulla tua linea',
          body: 'Raggiungibilità, tempo ciclo e sicurezza si validano sulla cella reale. Il lavoro offline si prepara prima e si verifica a bordo linea.',
        },
        {
          name: 'Riservatezza di default',
          body: 'I nomi dei clienti restano fuori dalla nostra comunicazione. Referenze disponibili sotto NDA.',
        },
        {
          name: 'Una squadra, tre discipline',
          body: 'Mettiamo in servizio robot, PLC e telecamera insieme. Meno passaggi di consegne, avviamento più rapido.',
        },
        {
          name: 'Sicurezza sulla cella reale',
          body: 'Configuriamo e testiamo le funzioni di sicurezza, come ABB SafeMove e i programmi Safety Siemens, sulla cella reale, secondo ISO 13849-1 e ISO 10218.',
        },
      ],
    },
    cookiePolicy: {
      eyebrow: 'Cookie',
      title: 'Cookie Policy',
      intro: 'Questa pagina elenca ogni cookie e tecnologia simile (come il local storage) utilizzata su marsroboticsystems.com, perché la usiamo, quanto dura e se richiede il tuo consenso.',
      updatedLabel: 'Ultimo aggiornamento',
      privacyLinkText: 'la nostra Informativa Privacy',
      whatAreCookies: {
        heading: 'Cosa sono i cookie (e le tecnologie simili)',
        body: [
          'I cookie sono piccoli file di testo che un sito web salva sul tuo dispositivo. Usiamo anche il local storage del browser con la stessa finalità: ricordare la tua preferenza sui cookie. Entrambe le tecnologie ricevono lo stesso trattamento in questa policy e nella normativa sui cookie a cui sono soggette.',
        ],
      },
      legalBasis: {
        heading: 'Base giuridica e categorie',
        body: [
          'Le tecnologie strettamente necessarie non richiedono consenso, perché indispensabili per fornire un servizio da te esplicitamente richiesto. Tutto il resto \u2014 nel nostro caso, l\u2019analisi statistica e il widget recensioni di Trustpilot \u2014 si attiva solo quando lo accetti attivamente nel banner cookie. Puoi accettare o rifiutare ciascuna categoria con la stessa facilità; nulla è pre-selezionato a tuo sfavore.',
        ],
      },
      table: {
        heading: 'Cookie e tecnologie utilizzate su questo sito',
        colName: 'Nome', colType: 'Tipo', colPurpose: 'Finalità', colDuration: 'Durata', colConsent: 'Consenso',
        rows: [
          { name: 'mars_cookie_consent', type: 'Local storage, prima parte', purpose: 'Ricorda la tua scelta sui cookie', duration: '\u2248 24 mesi, poi richiesta di nuovo', consent: 'Non richiesto' },
          { name: 'mars_admin_session', type: 'Cookie, prima parte, HttpOnly', purpose: 'Autentica l\u2019area admin (solo staff)', duration: '8 ore', consent: 'Non richiesto' },
          { name: 'Vercel Web Analytics', type: 'Nessun cookie installato', purpose: 'Statistiche di traffico aggregate e anonime', duration: 'Non applicabile', consent: 'Raggruppata sotto \u201cStatistiche\u201d per prudenza, pur non comportando dati personali né cookie' },
          { name: '_ga', type: 'Cookie, terze parti (Google)', purpose: 'Distingue i visitatori a fini statistici', duration: '\u2248 2 anni', consent: 'Richiesto \u2014 Statistiche' },
          { name: '_ga_<container-id>', type: 'Cookie, terze parti (Google)', purpose: 'Mantiene lo stato della sessione di analisi', duration: '\u2248 2 anni', consent: 'Richiesto \u2014 Statistiche' },
          { name: 'Ahrefs Web Analytics', type: 'Nessun cookie installato', purpose: 'Misura visite, provenienza del traffico, clic sui link e invii dei moduli (non il loro contenuto)', duration: 'Identificativo visitatore rinnovato ogni 24 ore', consent: 'Richiesto \u2014 Statistiche' },
          { name: 'Widget Trustpilot', type: 'Contenuto di terze parti (Trustpilot A/S)', purpose: 'Mostra il widget recensioni di Trustpilot nel footer', duration: 'Stabilita da Trustpilot \u2014 vedi la sua cookie policy', consent: 'Richiesto \u2014 Contenuti esterni' },
        ],
      },
      manage: {
        heading: 'Gestire la tua scelta',
        body: [
          'Puoi modificare o revocare il consenso in qualsiasi momento tramite il pulsante qui sotto, oppure dalle impostazioni del tuo browser, che permettono di eliminare i cookie esistenti e bloccarne di nuovi. Bloccare i cookie strettamente necessari può impedire il funzionamento di alcune parti del sito, come l\u2019area admin.',
        ],
        reopenCta: 'Gestisci preferenze cookie',
      },
    },
    privacyPage: {
      eyebrow: 'Privacy',
      title: 'Informativa Privacy',
      intro: 'Questa pagina spiega quali dati personali raccoglie MA.R.S. Robotic Systems S.L. tramite marsroboticsystems.com, con quali finalità, per quanto tempo e con chi vengono condivisi. Si applica al modulo di contatto, al modulo di candidatura e ai log tecnici del sito.',
      updatedLabel: 'Ultimo aggiornamento',
      cookieLinkText: 'la nostra Cookie Policy',
      controller: {
        heading: 'Titolare del trattamento',
        body: [
          'Il Titolare del trattamento è MA.R.S. Robotic Systems S.L., con sede legale in Calle José Burguera 37, P. 1-1, 46400 Cullera (Valencia), Spagna, CIF B93254803.',
          'Non è stato nominato un Responsabile della Protezione dei Dati (DPO): ai sensi dell\u2019art. 37 GDPR e dell\u2019art. 34 della LOPDGDD spagnola, la nostra attività non rientra tra i casi di nomina obbligatoria.',
        ],
      },
      purposes: {
        heading: 'Finalità e basi giuridiche',
        intro: 'Trattiamo solo i dati strettamente necessari a rispondere alla tua richiesta. Nessun dato è utilizzato a fini pubblicitari o ceduto a terzi.',
        table: { colPurpose: 'Finalità', colData: 'Dati', colBasis: 'Base giuridica' },
        rows: [
          { purpose: 'Rispondere a una richiesta di preventivo o contatto', data: 'Nome, email e/o telefono, azienda, messaggio', basis: 'Art. 6(1)(b) GDPR \u2014 misure precontrattuali su tua richiesta' },
          { purpose: 'Gestire una candidatura', data: 'Nome, contatti, messaggio, file CV', basis: 'Art. 6(1)(b) GDPR se riferita a una posizione aperta; legittimo interesse (art. 6(1)(f)) per candidature spontanee' },
          { purpose: 'Prevenire abusi sui moduli (rate limiting)', data: 'Indirizzo IP sottoposto a hash', basis: 'Art. 6(1)(f) GDPR \u2014 legittimo interesse alla sicurezza del servizio' },
          { purpose: 'Amministrare il sito (area riservata)', data: 'Cookie di sessione firmato', basis: 'Art. 6(1)(f) GDPR \u2014 necessario per fornire il servizio richiesto (accesso)' },
          { purpose: 'Analisi statistica del sito', data: 'Identificativo client, comportamento di navigazione', basis: 'Art. 6(1)(a) GDPR \u2014 consenso, prestato tramite il banner cookie' },
          { purpose: 'Visualizzazione del widget recensioni Trustpilot', data: 'Indirizzo IP, dati del browser', basis: 'Art. 6(1)(a) GDPR \u2014 consenso, prestato tramite il banner cookie' },
        ],
      },
      sensitiveData: {
        heading: 'Dati particolari nel tuo CV',
        body: [
          'Ti chiediamo di evitare di inserire nel CV o nel messaggio informazioni che rivelino origine razziale o etnica, stato di salute, convinzioni religiose, appartenenza sindacale o orientamento sessuale, a meno che non siano direttamente rilevanti per la posizione. Se decidi comunque di includerle, le tratteremo come dati forniti volontariamente ed esplicitamente da te, al solo fine di valutare la tua candidatura e per nessun altro scopo.',
        ],
      },
      recipients: {
        heading: 'Destinatari dei dati',
        intro: 'Ci affidiamo a un numero limitato di fornitori, strettamente per il funzionamento del sito. Nessuno di essi può usare i tuoi dati per finalità proprie.',
        items: [
          { name: 'Vercel, Inc.', role: 'Hosting, funzioni serverless, storage dei file (Vercel Blob)', body: 'Fa girare il sito e conserva i file dei CV. È in essere un Data Processing Addendum con Clausole Contrattuali Standard per eventuali trasferimenti fuori dal SEE.' },
          { name: 'Neon, Inc.', role: 'Database (dati di contatto e candidature)', body: 'Conserva i dati strutturati inviati tramite i moduli. Neon si basa sull\u2019EU-U.S. Data Privacy Framework e su Clausole Contrattuali Standard come garanzie di trasferimento.' },
          { name: 'Sendinblue SAS (Brevo)', role: 'Notifiche email transazionali', body: 'Società francese che tratta e conserva questi dati all\u2019interno dell\u2019UE; per questa finalità non avviene alcun trasferimento fuori dal SEE.' },
          { name: 'Google Workspace', role: 'Casella di posta aziendale (info@ e ciro@marsroboticsystems.com)', body: 'Il contenuto delle notifiche dei moduli è accessibile anche nella nostra casella di posta, ospitata su Google Workspace.' },
          { name: 'Google Analytics (Google LLC)', role: 'Analisi statistica del sito, solo se presti il consenso', body: 'Google LLC è certificata nell\u2019ambito dell\u2019EU-U.S. Data Privacy Framework (Decisione di esecuzione (UE) 2023/1795 della Commissione).' },
          { name: 'Ahrefs Web Analytics (Ahrefs Pte. Ltd.)', role: 'Analisi statistica del sito, solo se presti il consenso', body: 'Società di Singapore che, secondo la propria informativa privacy, conserva i dati negli Stati Uniti. Il tuo indirizzo IP serve a ricavare una posizione approssimativa e un identificativo giornaliero; Ahrefs dichiara di non conservarlo. Il suo accordo sul trattamento dei dati prevede Clausole Contrattuali Standard per i trasferimenti fuori dal SEE.' },
          { name: 'Trustpilot A/S', role: 'Widget recensioni, solo se presti il consenso', body: 'Società danese (Copenaghen). Il widget viene caricato da trustpilot.com solo dopo il tuo consenso a \u201cContenuti esterni\u201d.' },
        ],
      },
      transfers: {
        heading: 'Trasferimenti internazionali',
        body: [
          'Alcuni dei fornitori sopra indicati sono società con sede negli Stati Uniti (Vercel, Neon, Google) o a Singapore (Ahrefs), in alcuni casi anche quando l\u2019infrastruttura sottostante gira su server fisicamente ubicati nell\u2019UE. Quando avviene un trasferimento di dati personali al di fuori dello Spazio Economico Europeo, ci affidiamo alle garanzie indicate sopra \u2014 Clausole Contrattuali Standard e/o EU-U.S. Data Privacy Framework \u2014 quali meccanismi di trasferimento riconosciuti dal Capo V del GDPR.',
          'Sendinblue SAS (Brevo) tratta i dati interamente all\u2019interno dell\u2019UE per le finalità qui descritte, senza alcun trasferimento internazionale.',
        ],
      },
      retention: {
        heading: 'Periodi di conservazione',
        body: [
          'Richieste di contatto e candidature, compresi i file CV, sono conservate per 12 mesi dall\u2019invio e poi cancellate automaticamente e definitivamente tramite una procedura automatizzata.',
          'I log di rate limiting (IP sottoposto a hash) sono conservati 24 ore. I cookie di sessione dell\u2019area admin scadono dopo 8 ore.',
          'Puoi richiedere la cancellazione anticipata in qualsiasi momento \u2014 vedi \u201cI tuoi diritti\u201d qui sotto.',
        ],
      },
      rights: {
        heading: 'I tuoi diritti',
        intro: 'Ai sensi del GDPR, puoi esercitare i seguenti diritti sui tuoi dati personali:',
        list: [
          'Accesso \u2014 ottenere conferma che trattiamo i tuoi dati, e una copia degli stessi',
          'Rettifica \u2014 correggere dati inesatti o incompleti',
          'Cancellazione \u2014 richiederne la rimozione quando non vi sia un motivo legittimo per conservarli',
          'Limitazione \u2014 limitare l\u2019uso dei tuoi dati in circostanze specifiche',
          'Portabilità \u2014 ricevere i dati forniti in un formato strutturato e di uso comune',
          'Opposizione \u2014 opporti al trattamento basato sul nostro legittimo interesse',
          'Revoca del consenso \u2014 per l\u2019analisi statistica e il widget Trustpilot, in ogni momento, senza effetto sul trattamento pregresso',
        ],
        contact: 'Per esercitare uno di questi diritti scrivi a info@marsroboticsystems.com, allegando prova d\u2019identità. Hai inoltre diritto di proporre reclamo all\u2019Agencia Española de Protección de Datos (aepd.es) o all\u2019autorità di controllo del tuo paese di residenza.',
      },
      security: {
        heading: 'Misure di sicurezza',
        intro: 'Applichiamo le seguenti misure tecniche per proteggere i tuoi dati:',
        list: [
          'Trasporto cifrato (HTTPS/TLS) su tutto il sito',
          'File dei CV conservati in modo privato, mai accessibili pubblicamente',
          'Validazione del contenuto reale dei file in fase di upload; i file con contenuto attivo o eseguibile vengono rifiutati',
          'Gli indirizzi IP usati per i controlli anti-abuso sono sottoposti a hash crittografico, mai conservati in chiaro',
          'Le sessioni di accesso dello staff usano cookie firmati HttpOnly con scadenza a 8 ore',
          'Cancellazione automatica e programmata dei dati oltre il periodo di conservazione',
        ],
      },
      minors: {
        heading: 'Minori',
        body: [
          'Questo sito è uno spazio B2B rivolto a professionisti del settore e non è indirizzato a minori. Non raccogliamo consapevolmente dati da persone sotto i 18 anni. Se ritieni che un minore ci abbia fornito dati, contattaci: provvederemo a cancellarli tempestivamente.',
        ],
      },
      automatedDecisions: {
        heading: 'Processi decisionali automatizzati',
        body: [
          'Non effettuiamo processi decisionali automatizzati né profilazione che produca effetti giuridici o ti riguardi in modo analogamente significativo.',
        ],
      },
      changes: {
        heading: 'Modifiche alla presente informativa',
        body: [
          'Possiamo aggiornare questa informativa con l\u2019evolversi del servizio o della normativa. La data in cima a questa pagina riflette l\u2019ultima revisione; ti invitiamo a consultarla periodicamente.',
        ],
      },
    },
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
      body: 'Wir verwenden nur die für den Betrieb der Website notwendigen Cookies sowie zwei optionale Extras: Besucherstatistiken und das Trustpilot-Bewertungswidget. Beides wird nur aktiv, wenn Sie zustimmen.',
      externalLabel: 'Externe Inhalte (Trustpilot)',
      externalDescription: 'Zeigt das Trustpilot-Bewertungswidget in der Fußzeile. Es wird von trustpilot.com geladen; dabei wird Ihre IP-Adresse übermittelt, und Trustpilot kann eigene Cookies setzen.',
      customize: 'Einstellungen',
      analyticsLabel: 'Statistiken (Vercel, Google und Ahrefs Analytics)',
      analyticsDescription: 'Vercel Analytics erfasst anonyme, aggregierte Seitenaufrufe ohne Cookies. Google Analytics setzt eigene Cookies (_ga, _ga_*), um Besuche und Zugriffsquellen zu messen; diese Daten werden von Google verarbeitet. Ahrefs Web Analytics misst Besuche und Zugriffsquellen ohne Cookies; diese Daten werden von Ahrefs verarbeitet.',
    },
    nav: {
      services: 'Leistungen', applications: 'Anwendungen', projects: 'Projekte',
      about: 'Unternehmen', careers: 'Karriere', contact: 'Kontakt',
      skipToContent: 'Zum Inhalt springen', menu: 'Menü', close: 'Schließen',
      language: 'Sprache', switchTo: 'Wechseln zu',
    },
    meta: {
      homeTitle: 'Roboterprogrammierung & SPS für Automotive',
      homeDescription: 'Roboterprogrammierung (ABB, FANUC, KUKA, COMAU), Siemens-SPS und Bildverarbeitung für Automobillinien. Europa und weltweit.',
      contactTitle: 'Kontakt — Ingenieure für Roboterprogrammierung',
      contactDescription: 'Senden Sie Zellenlayout, Anwendung und Termine. Roboterprogrammierung, Inbetriebnahme und Bildverarbeitung in ganz Europa. Sitz in Cullera, Spanien.',
      notFoundTitle: 'Seite Nicht Gefunden',
      careersTitle: 'Karriere: Roboter- und SPS-Programmierer',
      careersDescription: 'Roboter- und SPS-Programmierer (m/w/d) für Inbetriebnahmen von Automobillinien in Europa und weltweit gesucht. Bewerbung in 2 Minuten.',
      privacyTitle: 'Datenschutzerklärung — Wie wir Ihre Daten behandeln',
      privacyDescription: 'Wie MA.R.S. Robotic Systems S.L. personenbezogene Daten, die über diese Website übermittelt werden, gemäß DSGVO erhebt, verwendet und schützt.',
      cookiesTitle: 'Cookie-Richtlinie',
      cookiesDescription: 'Welche Cookies und ähnliche Technologien diese Website verwendet, wozu, und wie Sie Ihre Einwilligung verwalten.',
      servicesTitle: 'Leistungen: Roboter, SPS, Bildverarbeitung',
      servicesDescription: 'Roboter- und SPS-Programmierung (TIA Portal), Bildverarbeitung, Safety und Inbetriebnahme vor Ort für Automobil-Fertigungslinien.',
      aboutTitle: 'Team für Roboter, SPS und Bildverarbeitung',
      aboutDescription: 'Team aus 5 Roboter-, SPS- und Bildverarbeitungs-Programmierern aus Cullera (Spanien). Projekte in 9 Ländern. Gegründet 2013.',
      legalTitle: 'Impressum',
      legalDescription: 'Impressum von marsroboticsystems.com: Anbieterangaben der MA.R.S. Robotic Systems S.L., Urheberrecht und Nutzungsbedingungen.',
    },
    hero: {
      eyebrow: 'Vor Ort seit ',
      eyebrowTail: 'Cullera (ES) \u2192 Europa',
      title: 'Inbetriebnahme von Robotern, SPS und Bildverarbeitung für Automobillinien.',
      lede: 'MA.R.S. Robotic Systems bringt Roboter-, SPS- und Bildverarbeitungs-Engineering direkt in Automobilwerke \u2014 ABB-, KUKA-, FANUC-, COMAU- und Yaskawa-Roboter, Siemens-SPS mit TIA Portal, Cognex- und Keyence-Bildverarbeitung \u2014 für Schweißen, Dosiertechnik, Montage und Safety (ABB SafeMove). Wir kommen, wenn die Linie steht, und gehen, wenn sie in Taktzeit produziert.',
      teamLine: 'Team aus {team}: Roboter-, SPS- und Vision-Programmierer \u00b7 {countries} Länder',
      certifiedTraining: 'Zertifizierte Schulungen',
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
          body: 'ABB, KUKA, FANUC, COMAU, Yaskawa, Mitsubishi, Panasonic, Universal Robots. Native Sprachen, Safety (ABB SafeMove) eingerichtet und getestet, der Standard Ihres Kunden, keine Abkürzungen.'
        },
        {
          name: 'Inbetriebnahme und Hochlauf',
          body: 'Vom Einschalten bis zur Produktion. Roboter, SPS und Feldgeräte nach dem von Ihrem Kunden freigegebenen Standard konfiguriert.'
        },
        {
          name: 'Bildverarbeitung',
          body: 'Cognex, Keyence, ISRA, VMT, INOS. Bauteillokalisierung, Roboterführung und Inline-Qualitätskontrolle, die eine echte Schicht übersteht.'
        },
        {
          name: 'SPS-Programmierung',
          body: 'Siemens S7-1200/1500 mit TIA Portal (SCL, Safety, PROFINET) und Allen-Bradley, nach Ihrem oder unserem Standard. Feldbus- und Gerätekonfiguration inklusive.'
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
    servicesPage: {
      title: 'Leistungen: Roboter, SPS und Bildverarbeitung für Automobillinien',
      lede: 'Sechs Leistungen, ein Ziel: die Automatisierung, die Sie bereits haben, nach dem von Ihrem Kunden freigegebenen Standard zum Laufen zu bringen. Kein Hardwareverkauf, kein Linienbau — nur Engineering vor Ort.',
      items: [
        {
          name: 'Roboterprogrammierung',
          question: 'Für welche Robotermarken programmiert MA.R.S. vor Ort?',
          answer: 'MA.R.S. programmiert ABB, KUKA, FANUC, COMAU, Yaskawa, Mitsubishi, Panasonic und Universal Robots jeweils in der herstellereigenen Sprache, statt mit einer generischen Notlösung. Programmiert wird am physischen Roboter auf Ihrer Linie, nach dem vom Kunden bereits freigegebenen Standard, ohne Abstriche bei Schutzzonen oder E/A-Logik. Sicherheitsfunktionen wie ABB SafeMove werden an der realen Zelle konfiguriert und getestet.',
        },
        {
          name: 'Inbetriebnahme und Hochlauf',
          question: 'Was umfasst die Inbetriebnahme vor Ort?',
          answer: 'Die Inbetriebnahme bringt eine Zelle vom Einschalten bis zur Produktion: Roboter, SPS und Feldgeräte werden konfiguriert, vernetzt und abgestimmt, bis die Linie die Ziel-Taktzeit erreicht \u2013 einschließlich E/A- und Sicherheitstests sowie TCP- und Werkobjekt-Kalibrierung. Abgeschlossen ist sie erst mit der Freigabe durch den Kunden, nicht mit dem bloßen Einschalten der Anlage.',
        },
        {
          name: 'Bildverarbeitung',
          question: 'Welche Bildverarbeitungssysteme integriert MA.R.S.?',
          answer: 'MA.R.S. integriert Cognex-, Keyence-, ISRA-, VMT- und INOS-Systeme für Bauteillokalisierung, Roboterführung und Inline-Qualitätskontrolle. Die Vision-Jobs werden auf die reale Bauteilstreuung Ihrer Linie abgestimmt, nicht auf ein Labormuster, damit sie eine echte Produktionsschicht überstehen.',
        },
        {
          name: 'SPS-Programmierung',
          question: 'Welche SPS-Plattformen unterstützt MA.R.S.?',
          answer: 'Siemens S7-1200/1500 mit TIA Portal (SCL, Safety, PROFINET) und Allen-Bradley, nach Ihrem oder unserem Standard, Feldbus- und Gerätekonfiguration inklusive. Die Logik wird so geschrieben, dass sie mit der Roboterzelle zusammenspielt, die sie steuert, statt getrennt entwickelt und später integriert zu werden.',
        },
        {
          name: 'Offline-Programmierung und virtuelle Inbetriebnahme',
          question: 'Was sind Offline-Programmierung und virtuelle Inbetriebnahme?',
          answer: 'Das ist Roboter- und Zellsimulation, bevor Stahl geschnitten wird: Reichweite, Taktzeit und Kollisionen werden an einem CAD-Modell validiert, während die Zelle noch reine Planung ist. Ein so gefundenes Problem kostet einen neuen Simulationslauf — dasselbe Problem vor Ort kostet Linienstillstand.',
        },
        {
          name: 'Taktzeitoptimierung',
          question: 'Wie funktioniert Taktzeitoptimierung an einer laufenden Linie?',
          answer: 'Roboterbewegung und SPS-/Feldkommunikation werden gemeinsam abgestimmt, nicht nacheinander, denn gerade an dieser Schnittstelle geht der Großteil der Taktzeit verloren. Das Ergebnis ist Kapazitätsgewinn auf einer Anlage, die Sie bereits besitzen, ganz ohne neue Hardware.',
        },
      ],
      faqTitle: 'Häufige Fragen',
      faq: [
        {
          q: 'Liefern Sie die Roboter oder SPS selbst?',
          a: 'Nein. MA.R.S. ist ein technischer Subunternehmer, kein Hardwarelieferant und kein Systemintegrator — wir programmieren und nehmen Anlagen in Betrieb, die Ihr Integrator oder Ihr Werk bereits installiert hat.',
        },
        {
          q: 'Arbeiten Sie mit jeder Robotermarke?',
          a: 'Wir programmieren ABB, KUKA, FANUC, COMAU, Yaskawa, Mitsubishi, Panasonic und Universal Robots. Läuft Ihre Linie auf einer anderen Plattform, fragen Sie nach — die Abdeckung hängt von der jeweiligen Steuerungsgeneration ab.',
        },
        {
          q: 'Findet die Arbeit vor Ort oder remote statt?',
          a: 'Programmierung und Inbetriebnahme finden vor Ort an der physischen Linie statt, weil Reichweite, Taktzeit und Sicherheitsvalidierung die reale Zelle brauchen. Offline-Programmierung und virtuelle Inbetriebnahme werden vorab remote vorbereitet und anschließend vor Ort validiert.',
        },
        {
          q: 'Konfigurieren und testen Sie Sicherheitsfunktionen am Roboter?',
          a: 'Ja. Wir konfigurieren und testen Sicherheitsfunktionen an der realen Zelle \u2014 zum Beispiel Schutzzonen und Geschwindigkeitsüberwachung mit ABB SafeMove sowie Siemens-Safety-Programme \u2014 nach ISO 13849-1 und ISO 10218. Eine CE-Zertifizierung stellen wir nicht aus: Sie bleibt beim Linienbauer.',
        },
      ],
      ctaTitle: 'Haben Sie eine Zelle, die produzieren muss?',
    },
    careers: {
      eyebrow: 'Karriere',
      title: 'Werden Sie Teil eines Inbetriebnahme-Teams für Roboter und SPS.',
      body: 'Wir nehmen Roboter, SPS und Bildverarbeitungssysteme an Automobillinien in Europa und weltweit in Betrieb. Wir suchen Roboter- und SPS-Programmierer (m/w/d), die gern in der Fertigung arbeiten und von erfahrenen Kollegen lernen wollen. Senden Sie uns Ihren Lebenslauf: Wir beantworten jede Bewerbung.',
      cta: 'Lebenslauf senden',
      form: {
        heading: 'Lebenslauf senden',
        nameLabel: 'Name', emailLabel: 'E-Mail', phoneLabel: 'Telefon',
        emailOrPhoneHint: 'Geben Sie mindestens eine E-Mail-Adresse oder Telefonnummer an.',
        messageLabel: 'Nachricht (optional)', messagePlaceholder: 'Gesuchte Position, Verfügbarkeit, relevante Erfahrung…',
        cvLabel: 'Lebenslauf (PDF oder Word, max. 4 MB)',
        requiredHint: '* Pflichtfeld',
        consentPre: 'Ich habe die ', consentLinkText: 'Datenschutzerklärung', consentPost: ' gelesen und akzeptiere sie.',
        submitCta: 'Bewerbung senden', submitting: 'Wird gesendet…',
        successTitle: 'Bewerbung gesendet', successBody: 'Wir haben Ihren Lebenslauf erhalten und melden uns bei Ihnen.',
        errorTitle: 'Etwas ist schiefgelaufen', errorBody: 'Die Bewerbung konnte nicht gesendet werden. Versuchen Sie es erneut oder schreiben Sie uns direkt per E-Mail.',
        errorFileType: 'Die Datei muss ein PDF oder ein Word-Dokument sein (ohne Makros).',
        errorFileSize: 'Die Datei muss kleiner als 4 MB sein.',
      },
    },
    contact: {
      eyebrow: 'Kontakt', title: 'Sagen Sie uns, was die Linie leisten soll.',
      body: 'Senden Sie Zellenlayout, Anwendung und Termine. Sie bekommen eine konkrete Antwort, keine Broschüre.',
      cta: 'Angebot anfordern', emailLabel: 'E-Mail', phoneLabel: 'Telefon', addressLabel: 'Büro',
      form: {
        heading: 'Anfrage senden',
        nameLabel: 'Name', emailLabel: 'E-Mail', phoneLabel: 'Telefon (optional)', companyLabel: 'Unternehmen (optional)',
        sourceLabel: 'Wie haben Sie uns gefunden? (optional)', sourcePlaceholder: 'Bitte wählen\u2026',
        sourceOptions: { google: 'Google', bing: 'Bing', ai: 'ChatGPT / KI-Assistent', linkedin: 'LinkedIn', referral: 'Empfehlung', fair: 'Messe', other: 'Sonstiges' },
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
      cookies: 'Cookies', cookiePreferences: 'Cookie-Einstellungen',
    },
    notFound: { heading: 'Seite nicht gefunden', body: 'Die gesuchte Seite existiert nicht oder wurde verschoben.', cta: 'Zur Startseite' },
    legalNotice: {
      eyebrow: 'Rechtliches',
      title: 'Impressum',
      intro: 'Anbieterkennzeichnung für marsroboticsystems.com. Der Anbieter hat seinen Sitz in Spanien; die folgenden Angaben entsprechen Art. 10 des spanischen Gesetzes 34/2002 (LSSI-CE).',
      updatedLabel: 'Letzte Aktualisierung',
      ownerHeading: 'Anbieter',
      labels: {
        name: 'Firma',
        address: 'Sitz',
        taxId: 'Steuernummer (CIF)',
        vatId: 'USt-IdNr.',
        representative: 'Vertreten durch',
        email: 'E-Mail',
        phone: 'Telefon',
      },
      sections: [
        {
          heading: 'Zweck dieser Website',
          body: [
            'Diese Website stellt die technischen Dienstleistungen der MA.R.S. Robotic Systems S.L. vor \u2014 Roboterprogrammierung vor Ort, Inbetriebnahme, Bildverarbeitung und SPS-Programmierung \u2014 und ermöglicht Angebotsanfragen und Bewerbungen. Die Nutzung ist kostenlos und erfordert keine Registrierung.',
          ],
        },
        {
          heading: 'Urheber- und Markenrechte',
          body: [
            'Texte, Gestaltung, Logo und Quellcode dieser Website gehören der MA.R.S. Robotic Systems S.L. oder werden unter Lizenz genutzt. Vervielfältigung, Verbreitung oder öffentliche Wiedergabe ohne vorherige schriftliche Zustimmung sind nicht gestattet.',
            'Namen von Roboter-, SPS- und Bildverarbeitungsherstellern sind Marken ihrer jeweiligen Inhaber und werden nur beschreibend verwendet. MA.R.S. Robotic Systems ist ein unabhängiger Dienstleister und mit diesen Herstellern nicht verbunden.',
          ],
        },
        {
          heading: 'Haftung',
          body: [
            'Wir achten darauf, dass die Inhalte dieser Website korrekt und aktuell sind; sie dienen jedoch nur der allgemeinen Information und sind kein verbindliches Angebot: Umfang, Preis und Termine jeder Leistung werden für jeden Auftrag schriftlich vereinbart. Für die Inhalte verlinkter externer Websites übernehmen wir keine Verantwortung.',
          ],
        },
        {
          heading: 'Anwendbares Recht',
          body: [
            'Für dieses Impressum gilt spanisches Recht.',
          ],
        },
      ],
      dataProtectionPre: 'Personenbezogene Daten, die über diese Website erhoben werden, verarbeiten wir wie in ',
      privacyLinkText: 'unserer Datenschutzerklärung',
      dataProtectionMid: ' und ',
      cookiesLinkText: 'unserer Cookie-Richtlinie',
      dataProtectionPost: ' beschrieben.',
    },
    aboutPage: {
      title: 'Ein Team für Roboter, SPS und Bildverarbeitung an Automobillinien.',
      lede: 'MA.R.S. Robotic Systems S.L. ist ein Engineering-Unternehmen mit Sitz in Cullera (Valencia, Spanien). Ein Team aus 5 Roboter-, SPS- und Bildverarbeitungsprogrammierern nimmt Automobil-Fertigungslinien vor Ort in Betrieb \u2013 in Europa und weltweit. Wir verkaufen keine Hardware und bauen keine Linien: Automobilhersteller, Tier-1-Zulieferer und Linienintegratoren holen uns, damit bereits installierte Linien in Taktzeit produzieren.',
      facts: {
        experience: 'Jahre Erfahrung in der Industrieautomation',
        countries: 'Länder mit Projekten vor Ort',
        onSiteSince: 'Als MA.R.S. vor Ort seit',
        team: 'Roboter-, SPS- und Vision-Programmierer',
        sectors: 'Branchen',
        sectorsValue: 'Automotive \u00b7 Tier-1',
      },
      certifiedTitle: 'Zertifizierte Schulungen',
      supplierTitle: 'Registrierter Lieferant',
      supplierBody: 'MA.R.S. Robotic Systems S.L. ist als Lieferant bei COMAU und im Volkswagen-Konzern registriert und kann an deren Ausschreibungen teilnehmen.',
      certifiedBody: 'Vom Hersteller zertifizierte Schulungen für diese Systeme:',
      ceoEyebrow: 'Geschäftsführung',
      ceoBio: 'Über 37 Jahre Erfahrung in der Industrieautomation, mit Projekten zur Roboterprogrammierung und Inbetriebnahme für Automobilhersteller und Tier-1-Zulieferer in neun Ländern.',
      ceoLinkedIn: 'LinkedIn-Profil',
      teamTitle: 'Das Team',
      teamBody: 'Fünf Programmierer, die Roboter, SPS und Kamera gemeinsam an derselben Linie in Betrieb nehmen.',
      teamRoles: {
        lead: 'Leitender Senior-Programmierer: Roboter, SPS und Bildverarbeitung',
        robot: 'Roboterprogrammierer',
        plc: 'SPS-Programmierer',
      },
      principlesTitle: 'Wie wir arbeiten',
      principles: [
        {
          name: 'Subunternehmer, kein Verkäufer',
          body: 'Wir verkaufen keine Hardware und bauen keine Linien. Wir programmieren die Anlagen, die Ihr Integrator oder Ihr Werk bereits installiert hat, und nehmen sie in Betrieb.',
        },
        {
          name: 'Vor Ort, an Ihrer Linie',
          body: 'Reichweite, Taktzeit und Sicherheit werden an der realen Zelle validiert. Offline-Arbeit wird vorab vorbereitet und an der Linie bestätigt.',
        },
        {
          name: 'Diskretion als Standard',
          body: 'Kundennamen bleiben aus unserer Kommunikation heraus. Referenzen auf Anfrage unter NDA.',
        },
        {
          name: 'Ein Team, drei Disziplinen',
          body: 'Wir nehmen Roboter, SPS und Kamera gemeinsam in Betrieb. Weniger Schnittstellen, schnellerer Hochlauf.',
        },
        {
          name: 'Sicherheit an der realen Zelle',
          body: 'Wir konfigurieren und testen Sicherheitsfunktionen wie ABB SafeMove und Siemens-Safety-Programme an der realen Zelle, nach ISO 13849-1 und ISO 10218.',
        },
      ],
    },
    cookiePolicy: {
      eyebrow: 'Cookies',
      title: 'Cookie-Richtlinie',
      intro: 'Diese Seite listet jedes Cookie und jede ähnliche Technologie (wie Local Storage) auf, die auf marsroboticsystems.com verwendet wird, wozu wir sie nutzen, wie lange sie gültig ist und ob Ihre Einwilligung erforderlich ist.',
      updatedLabel: 'Letzte Aktualisierung',
      privacyLinkText: 'unserer Datenschutzerklärung',
      whatAreCookies: {
        heading: 'Was Cookies (und ähnliche Technologien) sind',
        body: [
          'Cookies sind kleine Textdateien, die eine Website auf Ihrem Gerät speichert. Wir nutzen auch den lokalen Speicher (Local Storage) des Browsers zum gleichen Zweck \u2014 um Ihre Cookie-Präferenz zu speichern. Beide Technologien werden in dieser Richtlinie und nach den dafür geltenden ePrivacy-Vorschriften gleich behandelt.',
        ],
      },
      legalBasis: {
        heading: 'Rechtsgrundlage und Kategorien',
        body: [
          'Unbedingt erforderliche Technologien bedürfen keiner Einwilligung, da sie zur Erbringung eines von Ihnen ausdrücklich angeforderten Dienstes notwendig sind. Alles Übrige \u2014 in unserem Fall die Statistik und das Trustpilot-Bewertungswidget \u2014 wird erst aktiv, nachdem Sie es im Cookie-Banner aktiv akzeptiert haben. Sie können jede Kategorie mit gleicher Leichtigkeit annehmen oder ablehnen; nichts ist zu Ihren Ungunsten vorausgewählt.',
        ],
      },
      table: {
        heading: 'Auf dieser Website verwendete Cookies und Technologien',
        colName: 'Name', colType: 'Typ', colPurpose: 'Zweck', colDuration: 'Dauer', colConsent: 'Einwilligung',
        rows: [
          { name: 'mars_cookie_consent', type: 'Local Storage, Erstanbieter', purpose: 'Speichert Ihre Cookie-Auswahl', duration: '\u2248 24 Monate, danach erneute Abfrage', consent: 'Nicht erforderlich' },
          { name: 'mars_admin_session', type: 'Cookie, Erstanbieter, HttpOnly', purpose: 'Authentifiziert den internen Admin-Bereich', duration: '8 Stunden', consent: 'Nicht erforderlich' },
          { name: 'Vercel Web Analytics', type: 'Kein Cookie gesetzt', purpose: 'Aggregierte, anonyme Zugriffsstatistiken', duration: 'Nicht zutreffend', consent: 'Vorsorglich unter \u201eStatistik\u201c eingeordnet, obwohl keine personenbezogenen Daten oder Cookies betroffen sind' },
          { name: '_ga', type: 'Cookie, Drittanbieter (Google)', purpose: 'Unterscheidet Besucher für die Statistik', duration: '\u2248 2 Jahre', consent: 'Erforderlich \u2014 Statistik' },
          { name: '_ga_<container-id>', type: 'Cookie, Drittanbieter (Google)', purpose: 'Speichert den Statistik-Sitzungsstatus', duration: '\u2248 2 Jahre', consent: 'Erforderlich \u2014 Statistik' },
          { name: 'Ahrefs Web Analytics', type: 'Kein Cookie gesetzt', purpose: 'Misst Besuche, Zugriffsquellen, Link-Klicks und Formularübermittlungen (nicht deren Inhalt)', duration: 'Besucherkennung wird alle 24 Stunden erneuert', consent: 'Erforderlich \u2014 Statistik' },
          { name: 'Trustpilot-Widget', type: 'Inhalt eines Drittanbieters (Trustpilot A/S)', purpose: 'Zeigt das Trustpilot-Bewertungswidget in der Fußzeile', duration: 'Von Trustpilot festgelegt \u2014 siehe deren Cookie-Richtlinie', consent: 'Erforderlich \u2014 Externe Inhalte' },
        ],
      },
      manage: {
        heading: 'Ihre Auswahl verwalten',
        body: [
          'Sie können Ihre Einwilligung jederzeit über die Schaltfläche unten ändern oder widerrufen, oder über Ihre Browsereinstellungen, mit denen Sie bestehende Cookies löschen und neue blockieren können. Das Blockieren unbedingt erforderlicher Cookies kann dazu führen, dass Teile der Website \u2014 etwa der Admin-Bereich \u2014 nicht funktionieren.',
        ],
        reopenCta: 'Cookie-Einstellungen verwalten',
      },
    },
    privacyPage: {
      eyebrow: 'Datenschutz',
      title: 'Datenschutzerklärung',
      intro: 'Diese Seite erklärt, welche personenbezogenen Daten MA.R.S. Robotic Systems S.L. über marsroboticsystems.com erhebt, zu welchem Zweck, wie lange und mit wem sie geteilt werden. Sie gilt für das Kontaktformular, das Bewerbungsformular und die technischen Protokolle der Website.',
      updatedLabel: 'Letzte Aktualisierung',
      cookieLinkText: 'unserer Cookie-Richtlinie',
      controller: {
        heading: 'Verantwortlicher',
        body: [
          'Verantwortlicher im Sinne der DSGVO ist MA.R.S. Robotic Systems S.L. mit Sitz in Calle José Burguera 37, P. 1-1, 46400 Cullera (Valencia), Spanien, CIF B93254803.',
          'Es wurde kein Datenschutzbeauftragter bestellt: Gemäß Art. 37 DSGVO und Art. 34 des spanischen LOPDGDD fällt unsere Tätigkeit nicht unter die Fälle einer verpflichtenden Bestellung.',
        ],
      },
      purposes: {
        heading: 'Zwecke und Rechtsgrundlagen',
        intro: 'Wir verarbeiten nur die Daten, die zur Beantwortung Ihrer Anfrage unbedingt erforderlich sind. Keine Daten werden zu Werbezwecken genutzt oder an Dritte verkauft.',
        table: { colPurpose: 'Zweck', colData: 'Daten', colBasis: 'Rechtsgrundlage' },
        rows: [
          { purpose: 'Beantwortung einer Angebots- oder Kontaktanfrage', data: 'Name, E-Mail und/oder Telefon, Unternehmen, Nachricht', basis: 'Art. 6 Abs. 1 lit. b DSGVO \u2014 vorvertragliche Maßnahmen auf Ihre Anfrage' },
          { purpose: 'Bearbeitung einer Bewerbung', data: 'Name, Kontaktdaten, Nachricht, Lebenslauf-Datei', basis: 'Art. 6 Abs. 1 lit. b DSGVO bei konkreter Stelle; berechtigtes Interesse (Art. 6 Abs. 1 lit. f) bei Initiativbewerbungen' },
          { purpose: 'Missbrauchsschutz bei den Formularen (Rate Limiting)', data: 'Gehashte IP-Adresse', basis: 'Art. 6 Abs. 1 lit. f DSGVO \u2014 berechtigtes Interesse an der Sicherheit des Dienstes' },
          { purpose: 'Verwaltung der Website (interner Bereich)', data: 'Signiertes Sitzungscookie', basis: 'Art. 6 Abs. 1 lit. f DSGVO \u2014 erforderlich zur Bereitstellung des angeforderten Dienstes (Login)' },
          { purpose: 'Website-Statistik', data: 'Client-Kennung, Nutzungsverhalten', basis: 'Art. 6 Abs. 1 lit. a DSGVO \u2014 Einwilligung über das Cookie-Banner' },
          { purpose: 'Anzeige des Trustpilot-Bewertungswidgets', data: 'IP-Adresse, Browserdaten', basis: 'Art. 6 Abs. 1 lit. a DSGVO \u2014 Einwilligung über das Cookie-Banner' },
        ],
      },
      sensitiveData: {
        heading: 'Besondere Kategorien personenbezogener Daten in Ihrem Lebenslauf',
        body: [
          'Bitte vermeiden Sie es, in Ihrem Lebenslauf oder Ihrer Nachricht Angaben zu machen, die Rückschlüsse auf ethnische Herkunft, Gesundheit, religiöse Überzeugungen, Gewerkschaftszugehörigkeit oder sexuelle Orientierung zulassen, sofern diese nicht unmittelbar für die Stelle relevant sind. Falls Sie solche Angaben dennoch machen, behandeln wir sie als von Ihnen freiwillig und ausdrücklich bereitgestellte Daten, ausschließlich zur Bewertung Ihrer Bewerbung und für keinen anderen Zweck.',
        ],
      },
      recipients: {
        heading: 'Empfänger der Daten',
        intro: 'Wir nutzen eine kleine Anzahl von Dienstleistern, ausschließlich zum Betrieb der Website. Keiner von ihnen darf Ihre Daten für eigene Zwecke verwenden.',
        items: [
          { name: 'Vercel, Inc.', role: 'Hosting, Serverless-Funktionen, Dateispeicher (Vercel Blob)', body: 'Betreibt die Website und speichert die Lebenslauf-Dateien. Für etwaige Übermittlungen außerhalb des EWR besteht eine Data Processing Addendum mit Standardvertragsklauseln.' },
          { name: 'Neon, Inc.', role: 'Datenbank (Kontakt- und Bewerbungsdatensätze)', body: 'Speichert die über die Formulare übermittelten strukturierten Daten. Neon stützt sich auf das EU-U.S. Data Privacy Framework und Standardvertragsklauseln als Übermittlungsgarantien.' },
          { name: 'Sendinblue SAS (Brevo)', role: 'Transaktionale E-Mail-Benachrichtigungen', body: 'Ein französisches Unternehmen, das diese Daten innerhalb der EU verarbeitet und speichert; für diesen Zweck findet keine Übermittlung außerhalb des EWR statt.' },
          { name: 'Google Workspace', role: 'Geschäftliches Postfach (info@ und ciro@marsroboticsystems.com)', body: 'Der Inhalt der Formularbenachrichtigungen ist auch in unserem eigenen, bei Google Workspace gehosteten Postfach einsehbar.' },
          { name: 'Google Analytics (Google LLC)', role: 'Website-Statistik, nur bei Einwilligung', body: 'Google LLC ist im Rahmen des EU-U.S. Data Privacy Framework zertifiziert (Durchführungsbeschluss (EU) 2023/1795 der Kommission).' },
          { name: 'Ahrefs Web Analytics (Ahrefs Pte. Ltd.)', role: 'Website-Statistik, nur bei Einwilligung', body: 'Ein Unternehmen aus Singapur, das Daten laut eigener Datenschutzerklärung in den USA speichert. Aus Ihrer IP-Adresse werden ein ungefährer Standort und eine tägliche Kennung abgeleitet; nach Angaben von Ahrefs wird sie nicht gespeichert. Der Auftragsverarbeitungsvertrag von Ahrefs sieht Standardvertragsklauseln für Übermittlungen außerhalb des EWR vor.' },
          { name: 'Trustpilot A/S', role: 'Bewertungswidget, nur bei Einwilligung', body: 'Ein dänisches Unternehmen (Kopenhagen). Das Widget wird erst nach Ihrer Einwilligung in \u201eExterne Inhalte\u201c von trustpilot.com geladen.' },
        ],
      },
      transfers: {
        heading: 'Internationale Datenübermittlungen',
        body: [
          'Einige der oben genannten Anbieter sind in den USA (Vercel, Neon, Google) oder in Singapur (Ahrefs) ansässige Unternehmen, teilweise auch dann, wenn die zugrunde liegende Infrastruktur auf Servern innerhalb der EU läuft. Findet eine Übermittlung personenbezogener Daten außerhalb des Europäischen Wirtschaftsraums statt, stützen wir uns auf die oben genannten Garantien \u2014 Standardvertragsklauseln und/oder das EU-U.S. Data Privacy Framework \u2014 als nach Kapitel V DSGVO anerkannte Übermittlungsmechanismen.',
          'Sendinblue SAS (Brevo) verarbeitet die Daten für die hier beschriebenen Zwecke vollständig innerhalb der EU, ohne internationale Übermittlung.',
        ],
      },
      retention: {
        heading: 'Speicherfristen',
        body: [
          'Kontaktanfragen und Bewerbungen, einschließlich Lebenslauf-Dateien, werden 12 Monate ab Übermittlung gespeichert und danach automatisch und endgültig durch ein automatisiertes Verfahren gelöscht.',
          'Rate-Limiting-Protokolle (gehashte IP-Adressen) werden 24 Stunden gespeichert. Admin-Sitzungscookies laufen nach 8 Stunden ab.',
          'Sie können jederzeit eine vorzeitige Löschung verlangen \u2014 siehe \u201eIhre Rechte\u201c unten.',
        ],
      },
      rights: {
        heading: 'Ihre Rechte',
        intro: 'Gemäß DSGVO können Sie folgende Rechte hinsichtlich Ihrer personenbezogenen Daten geltend machen:',
        list: [
          'Auskunft \u2014 Bestätigung, ob wir Ihre Daten verarbeiten, sowie eine Kopie davon',
          'Berichtigung \u2014 Korrektur unrichtiger oder unvollständiger Daten',
          'Löschung \u2014 Antrag auf Löschung, sofern kein berechtigter Grund zur weiteren Speicherung besteht',
          'Einschränkung \u2014 Einschränkung der Verarbeitung Ihrer Daten unter bestimmten Umständen',
          'Datenübertragbarkeit \u2014 Erhalt der von Ihnen bereitgestellten Daten in einem strukturierten, gängigen Format',
          'Widerspruch \u2014 Widerspruch gegen eine auf unser berechtigtes Interesse gestützte Verarbeitung',
          'Widerruf der Einwilligung \u2014 für die Statistik und das Trustpilot-Widget, jederzeit, ohne Auswirkung auf die bisherige Verarbeitung',
        ],
        contact: 'Zur Ausübung dieser Rechte schreiben Sie an info@marsroboticsystems.com und fügen Sie einen Identitätsnachweis bei. Sie haben zudem das Recht, sich bei der spanischen Datenschutzbehörde (aepd.es) oder bei der Aufsichtsbehörde Ihres Wohnsitzlandes zu beschweren.',
      },
      security: {
        heading: 'Sicherheitsmaßnahmen',
        intro: 'Wir wenden folgende technische Maßnahmen zum Schutz Ihrer Daten an:',
        list: [
          'Verschlüsselte Übertragung (HTTPS/TLS) auf der gesamten Website',
          'Private Speicherung der Lebenslauf-Dateien, nie öffentlich zugänglich',
          'Prüfung des tatsächlichen Dateiinhalts beim Upload; Dateien mit aktivem oder ausführbarem Inhalt werden abgelehnt',
          'Für Missbrauchsschutz genutzte IP-Adressen werden kryptografisch gehasht, nie im Klartext gespeichert',
          'Anmeldesitzungen des Personals nutzen signierte, HttpOnly-Cookies mit 8-stündiger Gültigkeit',
          'Automatisierte, planmäßige Löschung von Daten nach Ablauf der Speicherfrist',
        ],
      },
      minors: {
        heading: 'Minderjährige',
        body: [
          'Diese Website richtet sich im B2B-Kontext an Fachleute der Branche und nicht an Minderjährige. Wir erheben wissentlich keine Daten von Personen unter 18 Jahren. Sollten Sie glauben, dass ein Minderjähriger uns Daten übermittelt hat, kontaktieren Sie uns \u2014 wir löschen diese umgehend.',
        ],
      },
      automatedDecisions: {
        heading: 'Automatisierte Entscheidungsfindung',
        body: [
          'Wir treffen keine automatisierten Entscheidungen und betreiben kein Profiling, das rechtliche Wirkung entfaltet oder Sie in ähnlicher Weise erheblich beeinträchtigt.',
        ],
      },
      changes: {
        heading: 'Änderungen dieser Erklärung',
        body: [
          'Wir können diese Erklärung im Zuge der Weiterentwicklung des Dienstes oder bei Rechtsänderungen aktualisieren. Das Datum oben auf dieser Seite spiegelt die letzte Überarbeitung wider; wir empfehlen, es regelmäßig zu prüfen.',
        ],
      },
    },
  },
} as const;

export type Translations = (typeof ui)[Locale];