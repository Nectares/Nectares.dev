/**
 * Nectares — unica fonte di verità per i contenuti del sito.
 *
 * Testi, stato dei prodotti e dati dello studio stanno tutti qui, così si
 * aggiornano in un posto solo.
 */

export type StatusTone = 'live' | 'soon' | 'rollout' | 'lab';

export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface Project {
  slug: string;
  name: string;
  kind: string;
  tagline: string;
  summary: string;
  statusTone: StatusTone;
  statusLabel: string;
  accent: string;
  platforms: string[];
  stack: string[];
  highlights: string[];
  links: ProjectLink[];
  bundle?: string;
  companions?: string;
  icon: 'spunto' | 'beatter' | 'vetrina' | 'sentinel';
}

export const site = {
  name: 'Nectares',
  legalName: 'Nectares Devlabs',
  url: 'https://nectares.dev',
  email: 'nectares.devlabs@gmail.com',
  tagline: 'Software essenziale, fatto con cura.',
  description:
    'Nectares Devlabs è uno studio software indipendente. Facciamo app e siti nostri: li progettiamo, li scriviamo e continuiamo a seguirli dopo la pubblicazione.',
};

export const projects: Project[] = [
  {
    slug: 'spunto',
    name: 'Spunto',
    kind: 'App mobile · iOS e Android',
    tagline: 'Vivi la tua città, a metà prezzo.',
    summary:
      'Un’app per trovare le offerte dei bar e dei locali vicino a te. Apri la mappa e vedi cosa c’è stasera in zona. I gestori dei locali pubblicano promozioni ed eventi da un pannello dedicato, con abbonamento.',
    statusTone: 'live',
    statusLabel: 'Su App Store e Google Play',
    accent: '#E9965B',
    platforms: ['iOS', 'Android'],
    stack: [
      'Flutter',
      'Firebase Auth',
      'Firestore',
      'Cloud Functions',
      'FCM',
      'Google Maps Platform',
      'Play Billing',
      'Astro',
    ],
    highlights: [
      'Mappa con cluster e locali ordinati per vicinanza',
      'Abbonamenti verificati lato server, non nell’app',
      'Italiano e inglese, notifiche push nella lingua giusta',
      'Ambienti di sviluppo e produzione separati fin dalla build',
    ],
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/us/app/spuntoapp/id6762153988', external: true },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.nectares.spunto', external: true },
      { label: 'spunto-app.com', href: 'https://spunto-app.com', external: true },
    ],
    bundle: 'com.nectares.spunto',
    companions:
      'Intorno all’app ci sono il sito pubblico, che gestisce anche le email di verifica e di reset password, e una dashboard di amministrazione.',
    icon: 'spunto',
  },
  {
    slug: 'beatter',
    name: 'Beatter',
    kind: 'App mobile · Allenamento ritmico',
    tagline: 'Il ritmo non si impara ascoltando. Si allena.',
    summary:
      'Un’app per allenare il ritmo, pensata per batteristi e musicisti. Genera esercizi sempre nuovi, mostra i poliritmi come poligoni che ruotano a tempo e fa leggere su pentagramma. Il motore audio e la notazione sono scritti da noi.',
    statusTone: 'soon',
    statusLabel: 'In arrivo sugli store',
    accent: '#FF8A1F',
    platforms: ['iOS', 'Android'],
    stack: ['Flutter', 'Motore audio scritto da noi', 'Notazione su CustomPainter', 'Firebase'],
    highlights: [
      'Flow Mode: frasi ritmiche generate dalle figurazioni che scegli',
      'Polyrhythm Lab: 3:4, 5:4 e altri, resi in forma geometrica',
      'Sheet Mode e Reading Mode, con esportazione in PDF',
      'Composer Mode ed Ear Training già in lavorazione',
    ],
    links: [{ label: 'beatter.it', href: 'https://beatter.it', external: true }],
    icon: 'beatter',
  },
  {
    slug: 'nicosia-in-vetrina',
    name: 'Nicosia in Vetrina',
    kind: 'App e web · Commercio locale',
    tagline: 'Il volantino del paese, in tasca.',
    summary:
      'Una vetrina digitale per i negozi di Nicosia. Chi abita in paese sfoglia offerte, volantini e negozi dall’app. I negozianti aggiornano da soli il proprio punto vendita, senza passare da noi ogni volta.',
    statusTone: 'rollout',
    statusLabel: 'In distribuzione a Nicosia',
    accent: '#F2545B',
    platforms: ['Android', 'iOS', 'Web'],
    stack: ['Flutter', 'Riverpod', 'go_router', 'Firebase (Auth · Firestore · Storage · Functions)'],
    highlights: [
      'Area pubblica senza login, area negozianti con accesso',
      'Volantini con quota mensile, creati solo lato server',
      'Regole di sicurezza scritte insieme a ogni nuova collection',
      'Registro di tutte le azioni da amministratore',
    ],
    links: [],
    bundle: 'com.nectares.nicosiainvetrina',
    companions: 'L’idea è di poterla riportare anche in altri comuni della stessa dimensione.',
    icon: 'vetrina',
  },
];

/**
 * Il quarto prodotto esiste, ma per ora se ne mostra solo il nome.
 */
export const teaser = {
  name: 'Sentinel',
  accent: '#6C8DEA',
  statusLabel: 'Prossimamente',
  slug: 'sentinel',
};

export interface LabItem {
  title: string;
  project: string;
  body: string;
}

export const lab: LabItem[] = [
  {
    title: 'Composer Mode ed Ear Training',
    project: 'Beatter',
    body:
      'Due modalità in più: scrivere le proprie idee sul pentagramma e allenare l’orecchio. L’editor esiste già in una versione interna, ma va reso più semplice prima di pubblicarlo.',
  },
  {
    title: 'La vetrina, oltre Nicosia',
    project: 'Nicosia in Vetrina',
    body:
      'Portare la stessa app in altri comuni. La parte difficile non è il codice, ma capire cosa cambia da paese a paese e quanto conviene tenere uguale.',
  },
];

export interface Step {
  n: string;
  title: string;
  body: string;
}

export const process: Step[] = [
  {
    n: '01',
    title: 'Ascolto',
    body:
      'Prima di scrivere codice cerchiamo di capire bene il problema. Se pensiamo che l’idea non funzioni, lo diciamo subito.',
  },
  {
    n: '02',
    title: 'Prototipo',
    body:
      'Una prima versione ridotta ma funzionante, da far provare a qualcuno. Serve per capire cosa manca davvero prima di andare avanti.',
  },
  {
    n: '03',
    title: 'Costruzione',
    body:
      'Architetture semplici e codice leggibile. Le regole di sicurezza e gli ambienti separati li mettiamo dall’inizio, non alla fine.',
  },
  {
    n: '04',
    title: 'Rilascio e manutenzione',
    body:
      'Firma delle build, pubblicazione sugli store, aggiornamenti. Dopo l’uscita continuiamo a seguire l’app: di solito è la parte più lunga.',
  },
];

export interface Principle {
  title: string;
  body: string;
}

export const principles: Principle[] = [
  {
    title: 'Siamo un team piccolo',
    body: 'Parli direttamente con chi scrive il codice, senza passaggi intermedi.',
  },
  {
    title: 'Diciamo cosa è pronto',
    body: 'Se una funzione è ancora simulata lo scriviamo dentro l’app, dove chi la usa la trova.',
  },
  {
    title: 'Usiamo quello che facciamo',
    body: 'I nostri prodotti li usiamo per primi, così i problemi li troviamo prima noi.',
  },
];

export const stackGroups: { label: string; items: string[] }[] = [
  { label: 'Mobile', items: ['Flutter', 'Dart', 'Kotlin', 'Swift', 'Riverpod', 'go_router'] },
  { label: 'Backend', items: ['Firebase Auth', 'Firestore', 'Cloud Functions', 'Cloud Storage', 'FCM', 'Security Rules'] },
  { label: 'Web', items: ['Astro', 'TypeScript', 'HTML statico'] },
  { label: 'Rilascio', items: ['GitHub Actions', 'Firebase Hosting', 'Netlify', 'App Store Connect', 'Google Play Console'] },
];
