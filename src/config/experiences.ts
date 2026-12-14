export interface Experience {
  slug: string;
  number: string;
  title: string;
  summary: string;
  description: string[];
  activities: string[];
  metaDescription: string;
}

export const experiencesIntro = {
  title: 'Coltivare lo stupore, allenare lo sguardo.',
  lead: 'La natura è tutta da scoprire.',
  paragraphs: [
    'Incontri e laboratori dedicati a chi desidera avvicinarsi al mondo vegetale con curiosità e meraviglia.',
    'Attraverso l’osservazione diretta, il riconoscimento delle piante e semplici esperienze pratiche, impariamo a leggere le forme della natura, a comprenderne i meccanismi e a scoprirne la straordinaria diversità.',
    'Un’occasione per condividere conoscenze, allenare lo sguardo e riscoprire il piacere di imparare attraverso il fare.',
  ],
};

export const experiences: Experience[] = [
  {
    slug: 'imparare-a-leggere-le-piante',
    number: '01',
    title: 'Imparare a leggere le piante',
    summary: "Riconoscere specie arboree e arbustive osservando foglie, gemme, cortecce, ramificazione e portamento.",
    description: [
      "Un laboratorio dedicato al riconoscimento delle specie arboree e arbustive attraverso l'osservazione di foglie, gemme, cortecce, ramificazione e portamento.",
      'I partecipanti imparano a utilizzare semplici chiavi di determinazione botanica.',
    ],
    activities: [
      'Osservazione diretta di foglie, gemme e cortecce',
      'Lettura della ramificazione e del portamento delle piante',
      'Riconoscimento di specie arboree e arbustive',
      'Uso di semplici chiavi di determinazione botanica',
    ],
    metaDescription: 'Laboratorio di botanica a Roma: impara a riconoscere alberi e arbusti da foglie, gemme, cortecce e portamento con semplici chiavi di determinazione. Esperienze Floriá.',
  },
  {
    slug: 'i-segreti-dei-fiori',
    number: '02',
    title: 'I segreti dei fiori',
    summary: 'La struttura dei fiori, le principali famiglie botaniche e la determinazione di piante erbacee spontanee.',
    description: [
      'Un laboratorio dedicato alla struttura dei fiori e al riconoscimento delle principali famiglie botaniche.',
      'Osservazione con lenti, dissezione dei fiori, confronto tra specie e determinazione di alcune piante erbacee spontanee.',
    ],
    activities: [
      'Osservazione dei fiori con le lenti',
      'Dissezione dei fiori per scoprirne la struttura',
      'Confronto tra specie diverse',
      'Determinazione di alcune piante erbacee spontanee',
      'Riconoscimento delle principali famiglie botaniche',
    ],
    metaDescription: 'Laboratorio di botanica a Roma sulla struttura dei fiori: lenti, dissezione, confronto tra specie e riconoscimento delle principali famiglie botaniche. Esperienze Floriá.',
  },
];

// Esperienze non laboratoriali: testi sintetici da confermare con Floriá (nessun dettaglio su date, luoghi o prezzi).
export interface Outing { slug: string; number: string; title: string; summary: string; }
export const outings: Outing[] = [
  { slug: 'passeggiate', number: '03', title: 'Passeggiate', summary: 'Camminate lente tra alberi, arbusti e fiori spontanei, per imparare a riconoscere le piante lungo il percorso.' },
  { slug: 'visite-su-richiesta', number: '04', title: 'Visite su richiesta', summary: 'Visite guidate pensate per gruppi, scuole e occasioni speciali, da concordare insieme.' },
];
