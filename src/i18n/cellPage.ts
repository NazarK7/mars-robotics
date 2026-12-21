// src/i18n/cellPage.ts
//
// Pagina "Diagnosi e allineamento celle robotizzate" (/it/diagnosi-celle-robotizzate/ ...).
// Fonte: documento "Capacità tecniche e metodo MA.R.S." di Ciro Capelletta, 21/12/2026.
// Regole:
// - solo fatti presenti nel documento o confermati da Ciro;
// - casi anonimi: niente cliente, stabilimento, integratore, numero di stazione (OPxx)
//   o nomi di routine del cliente. I nomi OEM richiedono autorizzazione scritta.
// Se cambiano i testi, aggiornare CELL_PAGE_DATES.modified e public/llms*.txt.
import type { Locale } from './ui';

export const CELL_PAGE_DATES = { published: '2026-12-21', modified: '2026-12-21' } as const;

/** schema.org serviceType (inglese, uguale in tutte le lingue). */
export const CELL_SERVICE_TYPE = 'Robot cell troubleshooting, alignment and calibration';

interface NamedText { name: string; body: string }

interface CellCopy {
  /** Testo breve per link interni (footer, pagine marca). */
  linkLabel: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  bylineLabel: string;
  updatedLabel: string;
  symptomsTitle: string;
  colSymptom: string;
  colCause: string;
  symptoms: { symptom: string; cause: string }[];
  chainTitle: string;
  chainIntro: string;
  chain: NamedText[];
  chainOutro: string;
  scopeTitle: string;
  scope: string[];
  methodTitle: string;
  method: NamedText[];
  casesTitle: string;
  casesNote: string;
  problem: string;
  work: string;
  result: string;
  cases: { name: string; problem: string; work: string; result: string }[];
  moreCasesTitle: string;
  moreCases: string[];
  faqTitle: string;
  faq: { q: string; a: string }[];
  ctaTitle: string;
  /** Riquadro con link nella pagina Servizi. */
  teaserTitle: string;
  teaserBody: string;
}

export const CELL_PAGE: Record<Locale, CellCopy> = {
  en: {
    linkLabel: 'Robot cell troubleshooting',
    title: 'Robot Cell Troubleshooting & Calibration',
    description: 'Robot collisions, scrap or frequent stops? We find the root cause: TCP, work objects, payload, camera calibration, PLC signal scaling and SafeMove.',
    h1: 'Robot cell troubleshooting, alignment and calibration',
    lede: 'Frequent stops, collisions, scrap, open issues: many cells reach us in this state. MA.R.S. measures the cell, finds the root cause and removes it. We correct the system, not the single point.',
    bylineLabel: 'By',
    updatedLabel: 'Updated',
    symptomsTitle: 'Robot cell problems and the causes we find',
    colSymptom: 'What you see',
    colCause: 'Cause we found',
    symptoms: [
      { symptom: 'Offline programs do not fit the real cell', cause: 'The cell was never aligned: robot calibration, TCP and work objects were not checked before programming.' },
      { symptom: 'The robot collides during handling', cause: 'Payload not defined correctly (mass, centre of gravity, inertia) and arm deflection under load not compensated.' },
      { symptom: 'Vision offsets send the robot to the wrong position', cause: 'Wrong TCP or frame, or a camera calibrated in millimetres but not oriented to the robot directions.' },
      { symptom: 'The glue bead changes when the robot speed changes', cause: 'Wrong scaling between TCP speed and flow rate, plus communication delay between robot, PLC and dispensing system.' },
      { symptom: 'The robot is not supervised correctly near operators', cause: 'SafeMove zones and speeds configured incorrectly.' },
    ],
    chainTitle: 'Why does a wrong TCP make everything else wrong?',
    chainIntro: 'Because each calibration in a robot cell depends on the one before it. The correct order is:',
    chain: [
      { name: 'Robot calibration', body: 'Correct axis zero positions and calibration offsets.' },
      { name: 'TCP', body: 'Well defined and checked in motion.' },
      { name: 'Work objects / frames', body: 'Correct only if the TCP is correct. Each working plane needs its own frame: one cell can need 14 or 28.' },
      { name: 'Camera-to-robot calibration', body: 'Not only the scale in mm, but also the orientation relative to the robot directions.' },
      { name: 'Vision offsets', body: 'Correct only if the four steps before are correct.' },
    ],
    chainOutro: 'Wrong TCP → wrong frame → wrong calibration → wrong product. The errors add up. That is why we align the cell first and program afterwards.',
    scopeTitle: 'What does robot cell alignment include?',
    scope: [
      'Physical structure of the robot: external axes, seventh axis, track',
      'Position of the robot and the objects around it: world, base and work objects',
      'Connected devices (PLCs, cameras, process systems): protocol, such as PROFINET or EtherNet/IP, and units and scaling of every signal',
      'Calibration of each device relative to the robot, not only the communication',
    ],
    methodTitle: 'The MA.R.S. method in 5 steps',
    method: [
      { name: 'Measure', body: 'Real data, Python and 3D analysis, controller logs.' },
      { name: 'Find the cause', body: 'The physical or geometric cause, not the symptom.' },
      { name: 'Correct the system', body: 'TCP, frames, load and scaling, not the single point.' },
      { name: 'Standardise', body: 'Parametric, self-teaching solutions you can reuse.' },
      { name: 'Document and train', body: 'Bilingual report with numerical evidence, and training for your staff.' },
    ],
    casesTitle: 'Real cases',
    casesNote: 'Cases are anonymous. Customer names are available under NDA.',
    problem: 'Problem', work: 'What we did', result: 'Result',
    cases: [
      {
        name: 'Robot handling: daily collisions',
        problem: 'Collisions several times a day. The load was not defined correctly, so the controller miscalculated speeds, accelerations and ramps. Arm deflection under load was not compensated.',
        work: 'New software with correct load data for each state (empty gripper, gripper with part), payload change at the right moment in pick and place, and deflection compensation. One taught point per buffer group, applied automatically to all silos and layers.',
        result: 'No collisions after the new software and staff training. Maintenance re-teaches a buffer in a few minutes.',
      },
      {
        name: 'Glue dispensing: Atlas Copco system',
        problem: 'The volumetric pump must know how many cc to dispense per millimetre. The scaling between TCP speed and flow rate was wrong and the signal arrived late, through two PLCs.',
        work: 'Correction of the speed and flow scaling and of the data exchange between robot, cell PLC and dispensing PLC. Dedicated recovery sequence after a dispensing error.',
        result: 'Stable process at constant parameters. We also recommended keeping the speed-dependent parameters in one place, to make later speed changes simpler.',
      },
      {
        name: 'Robot safety: ABB SafeMove',
        problem: 'Incorrect SafeMove configuration near extraction drawers and pick-up benches, where the operator can come close to the robot.',
        work: 'Correction and optimisation of the zones where the robot must slow down or run at supervised reduced speed. Correction of zone interlocks that were released before the robot had physically left the zone.',
        result: 'Zones validated, with signed approval reports.',
      },
    ],
    moreCasesTitle: 'Other work',
    moreCases: [
      'TCP and tool orientation corrected, automatic offsets from vision and guided teaching: reliable positions',
      'Parametric 4 × 6 grid with plane selector: optimised cycle time',
      '30° rotation without reprogramming the Cognex camera: interference removed',
      'Three causes found by numerical analysis on a rotor line, verified on real pallets',
      'Z difference of about 124 mm found in a multi-camera TCP recalculation',
      'ABB IRB 6700: controller log analysis that revealed a gap of 20,564 events',
      'ABB IRC5, axes 5 and 6: software cause ruled out by analysis, case escalated to the manufacturer as a hardware issue',
    ],
    faqTitle: 'Frequently asked questions',
    faq: [
      { q: 'Why do offline robot programs not work on the real cell?', a: 'In most projects we see, the cause is not the offline program: the cell is not aligned. Robot calibration, TCP and work objects must be checked on the real cell before the programs are used.' },
      { q: 'Why does a robot collide if the points are correct?', a: 'One frequent cause is the payload. If mass, centre of gravity and inertia are wrong, the controller miscalculates speeds, accelerations and ramps. The load must also change when the robot picks up or releases the part.' },
      { q: 'Is it enough to re-teach the points?', a: 'No, not if the TCP, frame or load is wrong. New points hide the symptom and the problem comes back. We correct the cause, then check the positions.' },
      { q: 'Can you work on a cell programmed by another company?', a: 'Yes. Many projects reach us after other interventions. We start from measured data and controller logs, and we explain the cause in a written report.' },
      { q: 'What do we receive at the end?', a: 'A report that explains the cause with numerical evidence, and training for your staff, so the same error does not happen again.' },
    ],
    ctaTitle: 'Is your cell stopping? Tell us what you see.',
    teaserTitle: 'Collisions, scrap or frequent stops?',
    teaserBody: 'We find the root cause in robot cells that are already installed: TCP, work objects, payload, camera calibration, PLC signals and SafeMove.',
  },

  es: {
    linkLabel: 'Diagnóstico de células robotizadas',
    title: 'Diagnóstico de células robotizadas',
    description: '¿Colisiones, rechazos o paradas frecuentes del robot? Buscamos la causa raíz: TCP, work object, carga, calibración de cámara, señales PLC y SafeMove.',
    h1: 'Diagnóstico, alineación y calibración de células robotizadas',
    lede: 'Paradas frecuentes, colisiones, rechazos, incidencias abiertas: muchas células nos llegan en este estado. MA.R.S. mide la célula, encuentra la causa raíz y la elimina. Corregimos el sistema, no el punto.',
    bylineLabel: 'Por',
    updatedLabel: 'Actualizado el',
    symptomsTitle: 'Problemas de células robotizadas y causas que encontramos',
    colSymptom: 'Qué ves',
    colCause: 'Causa encontrada',
    symptoms: [
      { symptom: 'Los programas offline no encajan en la célula real', cause: 'La célula no se alineó: calibración del robot, TCP y work objects no se comprobaron antes de programar.' },
      { symptom: 'El robot colisiona durante la manipulación', cause: 'Carga mal definida (masa, centro de gravedad, inercia) y flexión de los brazos bajo carga sin compensar.' },
      { symptom: 'Los offsets de visión llevan el robot a una posición errónea', cause: 'TCP o frame incorrecto, o cámara calibrada en milímetros pero no orientada según las direcciones del robot.' },
      { symptom: 'El cordón de adhesivo cambia cuando cambia la velocidad', cause: 'Escalas erróneas entre velocidad del TCP y caudal, y retraso de comunicación entre robot, PLC y sistema de dosificación.' },
      { symptom: 'El robot no se supervisa bien cerca de los operarios', cause: 'Zonas y velocidades SafeMove mal configuradas.' },
    ],
    chainTitle: '¿Por qué un TCP incorrecto hace fallar todo lo demás?',
    chainIntro: 'Porque en una célula robotizada cada calibración depende de la anterior. El orden correcto es:',
    chain: [
      { name: 'Calibración del robot', body: 'Puesta a cero de los ejes y offsets de calibración correctos.' },
      { name: 'TCP', body: 'Bien definido y comprobado en movimiento.' },
      { name: 'Work object / frame', body: 'Correctos solo si el TCP es correcto. Cada plano de trabajo necesita su frame: una célula puede necesitar 14 o 28.' },
      { name: 'Calibración cámara-robot', body: 'No solo la escala en mm, también la orientación respecto a las direcciones del robot.' },
      { name: 'Offsets de visión', body: 'Correctos solo si los cuatro pasos anteriores lo son.' },
    ],
    chainOutro: 'TCP incorrecto → frame incorrecto → calibración incorrecta → producto incorrecto. Los errores se suman. Por eso primero alineamos la célula y después programamos.',
    scopeTitle: '¿Qué incluye la alineación de una célula robotizada?',
    scope: [
      'Estructura física del robot: ejes externos, séptimo eje, track',
      'Posición del robot y de los objetos que lo rodean: world, base y work objects',
      'Dispositivos conectados (PLC, cámaras, sistemas de proceso): protocolo, como PROFINET o EtherNet/IP, y unidades y escalas de cada señal',
      'Calibración de cada dispositivo respecto al robot, no solo la comunicación',
    ],
    methodTitle: 'El método MA.R.S. en 5 pasos',
    method: [
      { name: 'Medir', body: 'Datos reales, análisis en Python y 3D, logs del controlador.' },
      { name: 'Encontrar la causa', body: 'La causa física o geométrica, no el síntoma.' },
      { name: 'Corregir el sistema', body: 'TCP, frames, carga y escalas, no el punto aislado.' },
      { name: 'Estandarizar', body: 'Soluciones paramétricas y de autoaprendizaje, reutilizables.' },
      { name: 'Documentar y formar', body: 'Informe bilingüe con pruebas numéricas y formación de tu personal.' },
    ],
    casesTitle: 'Casos reales',
    casesNote: 'Los casos son anónimos. Los nombres de los clientes están disponibles bajo NDA.',
    problem: 'Problema', work: 'Qué hicimos', result: 'Resultado',
    cases: [
      {
        name: 'Manipulación con robot: colisiones diarias',
        problem: 'Colisiones varias veces al día. La carga no estaba bien definida y el controlador calculaba mal velocidades, aceleraciones y rampas. La flexión de los brazos bajo carga no se compensaba.',
        work: 'Nuevo software con datos de carga correctos para cada estado (pinza vacía, pinza con pieza), cambio de carga en el momento justo al coger y dejar, y compensación de la flexión. Un solo punto enseñado por grupo de buffer, aplicado automáticamente a todos los silos y capas.',
        result: 'Ninguna colisión tras el nuevo software y la formación del personal. Mantenimiento vuelve a enseñar un buffer en pocos minutos.',
      },
      {
        name: 'Dosificación de adhesivo: sistema Atlas Copco',
        problem: 'La bomba volumétrica debe saber cuántos cc dosificar por milímetro. Las escalas entre velocidad del TCP y caudal eran erróneas y la señal llegaba con retraso, a través de dos PLC.',
        work: 'Corrección de las escalas de velocidad y caudal y del intercambio de datos entre robot, PLC de célula y PLC de dosificación. Secuencia propia de recuperación tras un error de dosificación.',
        result: 'Proceso estable con parámetros constantes. También recomendamos centralizar los parámetros que dependen de la velocidad, para simplificar cambios futuros.',
      },
      {
        name: 'Seguridad del robot: ABB SafeMove',
        problem: 'Configuración SafeMove incorrecta junto a cajones de extracción y bancos de recogida, donde el operario puede acercarse al robot.',
        work: 'Corrección y optimización de las zonas donde el robot debe frenar o trabajar a velocidad reducida supervisada. Corrección de enclavamientos de zona que se liberaban antes de la salida física del robot.',
        result: 'Zonas validadas, con actas de aprobación firmadas.',
      },
    ],
    moreCasesTitle: 'Otros trabajos',
    moreCases: [
      'TCP y orientación de herramienta corregidos, offsets automáticos de visión y enseñanza guiada: posiciones fiables',
      'Rejilla paramétrica 4 × 6 con selector de plano: tiempo de ciclo optimizado',
      'Rotación de 30° sin reprogramar la cámara Cognex: interferencia eliminada',
      'Tres causas encontradas con análisis numérico en una línea de rotores, verificadas en palés reales',
      'Diferencia en Z de unos 124 mm detectada en el recálculo de un TCP multicámara',
      'ABB IRB 6700: análisis del log del controlador que reveló un hueco de 20.564 eventos',
      'ABB IRC5, ejes 5 y 6: causa de software descartada con análisis y caso escalado al fabricante como problema de hardware',
    ],
    faqTitle: 'Preguntas frecuentes',
    faq: [
      { q: '¿Por qué los programas offline no funcionan en la célula real?', a: 'En la mayoría de los proyectos que vemos, la causa no es el programa offline: la célula no está alineada. Hay que comprobar la calibración del robot, el TCP y los work objects en la célula real antes de usar los programas.' },
      { q: '¿Por qué colisiona un robot si los puntos son correctos?', a: 'Una causa frecuente es la carga. Si masa, centro de gravedad e inercia son erróneos, el controlador calcula mal velocidades, aceleraciones y rampas. La carga también debe cambiar cuando el robot coge o deja la pieza.' },
      { q: '¿Basta con volver a enseñar los puntos?', a: 'No, si el TCP, el frame o la carga son incorrectos. Los puntos nuevos esconden el síntoma y el problema vuelve. Corregimos la causa y después comprobamos las posiciones.' },
      { q: '¿Podéis intervenir en una célula programada por otra empresa?', a: 'Sí. Muchos proyectos nos llegan después de otras intervenciones. Partimos de datos medidos y de los logs del controlador, y explicamos la causa en un informe escrito.' },
      { q: '¿Qué recibimos al final?', a: 'Un informe que explica la causa con pruebas numéricas y formación para tu personal, para que el mismo error no se repita.' },
    ],
    ctaTitle: '¿Tu célula se para? Cuéntanos qué ves.',
    teaserTitle: '¿Colisiones, rechazos o paradas frecuentes?',
    teaserBody: 'Buscamos la causa raíz en células robotizadas ya instaladas: TCP, work objects, carga, calibración de cámara, señales PLC y SafeMove.',
  },

  it: {
    linkLabel: 'Diagnosi celle robotizzate',
    title: 'Diagnosi celle robotizzate e calibrazione TCP',
    description: 'Collisioni robot, scarti o fermi frequenti? Troviamo la causa all’origine: TCP, work object, payload, calibrazione telecamera, segnali PLC e SafeMove.',
    h1: 'Diagnosi, allineamento e calibrazione di celle robotizzate',
    lede: 'Fermi frequenti, collisioni, scarti, issue aperte: molte celle ci arrivano in queste condizioni. MA.R.S. misura la cella, trova la causa all’origine e la elimina. Correggiamo il sistema, non il punto.',
    bylineLabel: 'Di',
    updatedLabel: 'Aggiornato il',
    symptomsTitle: 'Problemi delle celle robotizzate e cause che troviamo',
    colSymptom: 'Cosa vedi',
    colCause: 'Causa trovata',
    symptoms: [
      { symptom: 'I programmi offline non vanno bene sulla cella reale', cause: 'La cella non è stata allineata: calibrazione robot, TCP e work object non verificati prima di programmare.' },
      { symptom: 'Il robot va in collisione durante la manipolazione', cause: 'Payload definito male (massa, baricentro, inerzia) e flessione dei bracci sotto carico non compensata.' },
      { symptom: 'Gli offset della visione portano il robot nel punto sbagliato', cause: 'TCP o frame sbagliato, oppure telecamera calibrata in millimetri ma non orientata secondo le direzioni del robot.' },
      { symptom: 'Il cordone di colla cambia quando cambia la velocità', cause: 'Scale errate tra velocità TCP e portata, e ritardo di comunicazione tra robot, PLC e sistema di erogazione.' },
      { symptom: 'Il robot non è sorvegliato bene vicino agli operatori', cause: 'Zone e velocità SafeMove configurate in modo errato.' },
    ],
    chainTitle: 'Perché se il TCP è sbagliato tutto il resto è sbagliato?',
    chainIntro: 'Perché in una cella robotizzata ogni calibrazione dipende da quella precedente. L’ordine corretto è:',
    chain: [
      { name: 'Calibrazione del robot', body: 'Azzeramento assi e offset di calibrazione corretti.' },
      { name: 'TCP', body: 'Definito bene e verificato in movimento.' },
      { name: 'Work object / frame', body: 'Corretti solo se il TCP è corretto. Serve un frame per ogni piano di lavoro: in una cella possono essere 14 o 28.' },
      { name: 'Calibrazione telecamera–robot', body: 'Non solo la scala in mm, ma anche l’orientamento rispetto alle direzioni del robot.' },
      { name: 'Offset dalla visione', body: 'Corretti solo se i quattro passi precedenti sono corretti.' },
    ],
    chainOutro: 'TCP sbagliato → frame sbagliato → calibrazione sbagliata → prodotto sbagliato. Gli errori si sommano. Per questo prima allineiamo la cella, poi programmiamo.',
    scopeTitle: 'Cosa comprende l’allineamento di una cella robotizzata?',
    scope: [
      'Struttura fisica del robot: assi esterni, settimo asse, track',
      'Posizione del robot e degli oggetti intorno: world, base e work object',
      'Dispositivi collegati (PLC, telecamere, sistemi di processo): protocollo, come PROFINET o EtherNet/IP, unità di misura e scale di ogni segnale',
      'Calibrazione di ogni dispositivo rispetto al robot, non solo la comunicazione',
    ],
    methodTitle: 'Il metodo MA.R.S. in 5 fasi',
    method: [
      { name: 'Misurare', body: 'Dati reali, analisi Python e 3D, log del controller.' },
      { name: 'Trovare la causa', body: 'La causa fisica o geometrica, non il sintomo.' },
      { name: 'Correggere il sistema', body: 'TCP, frame, carico e scale, non il singolo punto.' },
      { name: 'Standardizzare', body: 'Soluzioni parametriche e ad autoapprendimento, riutilizzabili.' },
      { name: 'Documentare e formare', body: 'Report bilingue con prove numeriche e formazione del tuo personale.' },
    ],
    casesTitle: 'Casi reali',
    casesNote: 'I casi sono anonimi. I nomi dei clienti sono disponibili sotto NDA.',
    problem: 'Problema', work: 'Cosa abbiamo fatto', result: 'Risultato',
    cases: [
      {
        name: 'Manipolazione robot: collisioni ogni giorno',
        problem: 'Collisioni più volte al giorno. Il carico non era definito bene e il controller calcolava male velocità, accelerazioni e rampe. La flessione dei bracci sotto carico non era compensata.',
        work: 'Nuovo software con loaddata corretti per ogni stato (pinza vuota, pinza con pezzo), cambio payload al momento giusto in presa e rilascio, compensazione della flessione. Un solo punto da insegnare per gruppo di buffer, propagato in automatico su silos e strati.',
        result: 'Nessuna collisione dopo il nuovo software e la formazione del personale. La manutenzione reinsegna un buffer in pochi minuti.',
      },
      {
        name: 'Incollaggio: sistema Atlas Copco',
        problem: 'La pompa volumetrica deve sapere quanti cc erogare per ogni millimetro. Le scale tra velocità TCP e portata erano errate e il segnale arrivava in ritardo, passando da due PLC.',
        work: 'Correzione delle scale velocità/portata e dello scambio dati tra robot, PLC di cella e PLC di erogazione. Sequenza dedicata di recupero dopo un errore di erogazione.',
        result: 'Processo stabile a parametri costanti. Abbiamo anche raccomandato di centralizzare i parametri che dipendono dalla velocità, per semplificare le modifiche future.',
      },
      {
        name: 'Sicurezza robot: ABB SafeMove',
        problem: 'Configurazione SafeMove errata vicino a cassetti di estrazione e banchi di prelievo, dove l’operatore può avvicinarsi al robot.',
        work: 'Correzione e ottimizzazione delle zone in cui il robot deve rallentare o lavorare a velocità ridotta sorvegliata. Correzione di interblocchi di zona rilasciati prima dell’uscita fisica del robot.',
        result: 'Zone validate, con verbali di approvazione firmati.',
      },
    ],
    moreCasesTitle: 'Altri interventi',
    moreCases: [
      'TCP e orientamento utensile corretti, offset automatici da visione e teach guidato: posizioni affidabili',
      'Griglia parametrica 4 × 6 con selettore di piano: tempo ciclo ottimizzato',
      'Rotazione di 30° senza riprogrammare la telecamera Cognex: interferenza eliminata',
      'Tre cause trovate con analisi numerica su una linea rotori, verificate su pallet reali',
      'Differenza Z di circa 124 mm trovata nel ricalcolo di un TCP multicamera',
      'ABB IRB 6700: analisi del log del controller, che ha rivelato un buco di 20.564 eventi',
      'ABB IRC5, assi 5 e 6: causa software esclusa con analisi, caso passato al costruttore come problema hardware',
    ],
    faqTitle: 'Domande frequenti',
    faq: [
      { q: 'Perché i programmi offline non funzionano sulla cella reale?', a: 'Nella maggior parte dei progetti che vediamo la causa non è il programma offline: la cella non è allineata. Calibrazione robot, TCP e work object vanno verificati sulla cella reale prima di usare i programmi.' },
      { q: 'Perché il robot va in collisione se i punti sono corretti?', a: 'Una causa frequente è il payload. Se massa, baricentro e inerzia sono sbagliati, il controller calcola male velocità, accelerazioni e rampe. Il carico deve anche cambiare quando il robot prende o rilascia il pezzo.' },
      { q: 'Basta reinsegnare i punti?', a: 'No, se TCP, frame o carico sono sbagliati. I nuovi punti nascondono il sintomo e il problema ritorna. Correggiamo la causa, poi verifichiamo le posizioni.' },
      { q: 'Potete intervenire su una cella programmata da un’altra azienda?', a: 'Sì. Molti progetti ci arrivano dopo altri interventi. Partiamo da dati misurati e log del controller, e spieghiamo la causa in un report scritto.' },
      { q: 'Cosa riceviamo alla fine?', a: 'Un report che spiega la causa con prove numeriche e la formazione del tuo personale, così lo stesso errore non si ripete.' },
    ],
    ctaTitle: 'La tua cella si ferma? Raccontaci cosa vedi.',
    teaserTitle: 'Collisioni, scarti o fermi frequenti?',
    teaserBody: 'Troviamo la causa all’origine nelle celle robotizzate già installate: TCP, work object, payload, calibrazione telecamera, segnali PLC e SafeMove.',
  },

  de: {
    linkLabel: 'Fehlersuche an Roboterzellen',
    title: 'Fehlersuche an Roboterzellen & Kalibrierung',
    description: 'Kollisionen, Ausschuss oder häufige Stopps? Wir finden die Ursache: TCP, Werkobjekte, Lastdaten, Kamerakalibrierung, SPS-Signale und SafeMove.',
    h1: 'Fehlersuche, Ausrichtung und Kalibrierung von Roboterzellen',
    lede: 'Häufige Stopps, Kollisionen, Ausschuss, offene Punkte: Viele Zellen kommen in diesem Zustand zu uns. MA.R.S. misst die Zelle, findet die Ursache und beseitigt sie. Wir korrigieren das System, nicht den einzelnen Punkt.',
    bylineLabel: 'Von',
    updatedLabel: 'Aktualisiert am',
    symptomsTitle: 'Probleme an Roboterzellen und ihre Ursachen',
    colSymptom: 'Was Sie sehen',
    colCause: 'Gefundene Ursache',
    symptoms: [
      { symptom: 'Offline-Programme passen nicht zur realen Zelle', cause: 'Die Zelle wurde nicht ausgerichtet: Roboterkalibrierung, TCP und Werkobjekte wurden vor dem Programmieren nicht geprüft.' },
      { symptom: 'Der Roboter kollidiert beim Handling', cause: 'Falsche Lastdaten (Masse, Schwerpunkt, Trägheit) und nicht kompensierte Durchbiegung der Arme unter Last.' },
      { symptom: 'Vision-Offsets führen den Roboter an die falsche Position', cause: 'Falscher TCP oder Frame, oder eine Kamera, die in Millimetern kalibriert, aber nicht zu den Roboterrichtungen ausgerichtet ist.' },
      { symptom: 'Die Klebstoffraupe ändert sich mit der Geschwindigkeit', cause: 'Falsche Skalierung zwischen TCP-Geschwindigkeit und Durchfluss sowie Kommunikationsverzögerung zwischen Roboter, SPS und Dosiersystem.' },
      { symptom: 'Der Roboter wird in Bedienernähe nicht richtig überwacht', cause: 'Falsch konfigurierte SafeMove-Zonen und -Geschwindigkeiten.' },
    ],
    chainTitle: 'Warum macht ein falscher TCP alles andere falsch?',
    chainIntro: 'Weil in einer Roboterzelle jede Kalibrierung von der vorherigen abhängt. Die richtige Reihenfolge ist:',
    chain: [
      { name: 'Roboterkalibrierung', body: 'Korrekte Nullstellung der Achsen und Kalibrieroffsets.' },
      { name: 'TCP', body: 'Sauber definiert und in Bewegung geprüft.' },
      { name: 'Werkobjekte / Frames', body: 'Nur korrekt, wenn der TCP korrekt ist. Jede Arbeitsebene braucht ihren Frame: In einer Zelle können es 14 oder 28 sein.' },
      { name: 'Kamera-Roboter-Kalibrierung', body: 'Nicht nur der Maßstab in mm, sondern auch die Orientierung zu den Roboterrichtungen.' },
      { name: 'Vision-Offsets', body: 'Nur korrekt, wenn die vier vorherigen Schritte korrekt sind.' },
    ],
    chainOutro: 'Falscher TCP → falscher Frame → falsche Kalibrierung → falsches Produkt. Die Fehler summieren sich. Deshalb richten wir zuerst die Zelle aus und programmieren danach.',
    scopeTitle: 'Was gehört zur Ausrichtung einer Roboterzelle?',
    scope: [
      'Physischer Aufbau des Roboters: externe Achsen, siebte Achse, Verfahrachse',
      'Position des Roboters und der Objekte in seiner Umgebung: World, Base und Werkobjekte',
      'Angeschlossene Geräte (SPS, Kameras, Prozesssysteme): Protokoll, etwa PROFINET oder EtherNet/IP, sowie Einheiten und Skalierung jedes Signals',
      'Kalibrierung jedes Geräts zum Roboter, nicht nur die Kommunikation',
    ],
    methodTitle: 'Die MA.R.S.-Methode in 5 Schritten',
    method: [
      { name: 'Messen', body: 'Reale Daten, Python- und 3D-Analyse, Logs der Steuerung.' },
      { name: 'Ursache finden', body: 'Die physische oder geometrische Ursache, nicht das Symptom.' },
      { name: 'System korrigieren', body: 'TCP, Frames, Last und Skalierung, nicht der einzelne Punkt.' },
      { name: 'Standardisieren', body: 'Parametrische, selbstlernende Lösungen zur Wiederverwendung.' },
      { name: 'Dokumentieren und schulen', body: 'Zweisprachiger Bericht mit Messwerten und Schulung Ihres Personals.' },
    ],
    casesTitle: 'Praxisfälle',
    casesNote: 'Die Fälle sind anonymisiert. Kundennamen sind unter NDA verfügbar.',
    problem: 'Problem', work: 'Was wir getan haben', result: 'Ergebnis',
    cases: [
      {
        name: 'Roboterhandling: tägliche Kollisionen',
        problem: 'Mehrere Kollisionen pro Tag. Die Last war nicht richtig definiert, daher berechnete die Steuerung Geschwindigkeiten, Beschleunigungen und Rampen falsch. Die Durchbiegung der Arme unter Last wurde nicht kompensiert.',
        work: 'Neue Software mit korrekten Lastdaten für jeden Zustand (Greifer leer, Greifer mit Teil), Lastwechsel im richtigen Moment beim Greifen und Ablegen sowie Kompensation der Durchbiegung. Nur ein geteachter Punkt pro Puffergruppe, automatisch auf alle Silos und Lagen übertragen.',
        result: 'Keine Kollisionen mehr nach der neuen Software und der Schulung des Personals. Die Instandhaltung teacht einen Puffer in wenigen Minuten neu.',
      },
      {
        name: 'Klebstoffauftrag: Atlas-Copco-System',
        problem: 'Die volumetrische Pumpe muss wissen, wie viele cm³ sie pro Millimeter dosieren soll. Die Skalierung zwischen TCP-Geschwindigkeit und Durchfluss war falsch, und das Signal kam über zwei SPS verzögert an.',
        work: 'Korrektur der Skalierung von Geschwindigkeit und Durchfluss sowie des Datenaustauschs zwischen Roboter, Zellen-SPS und Dosier-SPS. Eigene Wiederanlaufsequenz nach einem Dosierfehler.',
        result: 'Stabiler Prozess bei konstanten Parametern. Zusätzlich haben wir empfohlen, die geschwindigkeitsabhängigen Parameter zentral abzulegen, um spätere Änderungen zu vereinfachen.',
      },
      {
        name: 'Robotersicherheit: ABB SafeMove',
        problem: 'Falsche SafeMove-Konfiguration an Entnahmeschubladen und Entnahmeplätzen, wo der Bediener dem Roboter nahe kommen kann.',
        work: 'Korrektur und Optimierung der Zonen, in denen der Roboter abbremsen oder mit überwachter reduzierter Geschwindigkeit arbeiten muss. Korrektur von Zonenverriegelungen, die vor dem physischen Verlassen der Zone freigegeben wurden.',
        result: 'Zonen validiert, mit unterschriebenen Abnahmeprotokollen.',
      },
    ],
    moreCasesTitle: 'Weitere Einsätze',
    moreCases: [
      'TCP und Werkzeugorientierung korrigiert, automatische Vision-Offsets und geführtes Teachen: zuverlässige Positionen',
      'Parametrisches 4 × 6-Raster mit Ebenenwahl: optimierte Taktzeit',
      'Drehung um 30° ohne Neuprogrammierung der Cognex-Kamera: Störkontur beseitigt',
      'Drei Ursachen durch numerische Analyse an einer Rotorlinie gefunden, an realen Paletten verifiziert',
      'Z-Differenz von rund 124 mm bei der Neuberechnung eines Mehrkamera-TCP gefunden',
      'ABB IRB 6700: Analyse des Steuerungslogs, die eine Lücke von 20.564 Ereignissen aufdeckte',
      'ABB IRC5, Achsen 5 und 6: Softwareursache durch Analyse ausgeschlossen, Fall als Hardwareproblem an den Hersteller übergeben',
    ],
    faqTitle: 'Häufige Fragen',
    faq: [
      { q: 'Warum funktionieren Offline-Programme an der realen Zelle nicht?', a: 'In den meisten Projekten, die wir sehen, liegt es nicht am Offline-Programm: Die Zelle ist nicht ausgerichtet. Roboterkalibrierung, TCP und Werkobjekte müssen an der realen Zelle geprüft werden, bevor die Programme verwendet werden.' },
      { q: 'Warum kollidiert ein Roboter, obwohl die Punkte stimmen?', a: 'Eine häufige Ursache sind die Lastdaten. Sind Masse, Schwerpunkt und Trägheit falsch, berechnet die Steuerung Geschwindigkeiten, Beschleunigungen und Rampen falsch. Die Last muss außerdem wechseln, wenn der Roboter das Teil greift oder ablegt.' },
      { q: 'Reicht es, die Punkte neu zu teachen?', a: 'Nein, nicht wenn TCP, Frame oder Last falsch sind. Neue Punkte verdecken das Symptom, und das Problem kommt zurück. Wir korrigieren die Ursache und prüfen danach die Positionen.' },
      { q: 'Können Sie an einer Zelle arbeiten, die eine andere Firma programmiert hat?', a: 'Ja. Viele Projekte kommen nach anderen Einsätzen zu uns. Wir gehen von Messdaten und Steuerungslogs aus und erklären die Ursache in einem schriftlichen Bericht.' },
      { q: 'Was erhalten wir am Ende?', a: 'Einen Bericht, der die Ursache mit Messwerten erklärt, und eine Schulung für Ihr Personal, damit sich derselbe Fehler nicht wiederholt.' },
    ],
    ctaTitle: 'Ihre Zelle steht? Sagen Sie uns, was Sie sehen.',
    teaserTitle: 'Kollisionen, Ausschuss oder häufige Stopps?',
    teaserBody: 'Wir finden die Ursache in bereits installierten Roboterzellen: TCP, Werkobjekte, Lastdaten, Kamerakalibrierung, SPS-Signale und SafeMove.',
  },
};
