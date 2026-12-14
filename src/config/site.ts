export const site = {
  name: 'Floriá',
  alternateName: 'Floria',
  url: import.meta.env.SITE || 'https://floria.garden',
  locality: 'Roma',
  // Recapiti: impostare qui i valori reali quando disponibili (verranno usati ovunque, JSON-LD incluso).
  email: 'flavia@floria.garden' as string | null,
  whatsapp: '393397658907' as string | null, // solo cifre con prefisso, es. 393331234567
  phoneDisplay: '+39 339 765 8907',
  instagram: 'https://www.instagram.com/fiori_e_giardinaggio/' as string | null, // URL completo del profilo
  address: null as string | null, // indirizzo di atelier o punto di ritrovo, se pubblico
};

// Testi mostrati se un recapito viene tolto dalla configurazione.
export const placeholders = {
  email: '[indirizzo email da inserire]',
  whatsapp: '[numero WhatsApp da inserire]',
  instagram: '[profilo Instagram da inserire]',
};

export const pathFor = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;
export const absoluteUrl = (path: string) => new URL(pathFor(path), site.url).href;
export const catalogPdf = '/catalogo-floria.pdf';
// Cataloghi: l'edizione 2025-2026 è quella attuale; per il 2027 caricare il PDF e impostare `file`.
export const catalogs = [
  { edition: '2025-2026', file: catalogPdf as string | null, download: 'Catalogo-Floria-2025-2026.pdf' },
  { edition: '2027', file: null as string | null, download: 'Catalogo-Floria-2027.pdf' },
];

export const categories = {
  borse: 'Borse e accessori', grembiuli: 'Coltiva · Grembiuli', sacchetti: 'Fiorirà · Sacchetti dipinti',
} as const;
export type Category = keyof typeof categories;

export const categoryInfo: Record<Category, { h1: string; tagline: string; metaTitle: string; metaDescription: string; intro: string[] }> = {
  borse: {
    h1: 'Borse e accessori artigianali ispirati alle piante',
    tagline: 'Piccoli oggetti che raccontano la natura.',
    metaTitle: 'Borse e accessori artigianali a Roma | Floriá',
    metaDescription: 'Tote, Campo, Sfera, Nomade, Giardinetta, Lampo, Sentiero e Cargo: borse e accessori Floriá disegnati da una botanica e realizzati a Roma, anche con materiali di recupero.',
    intro: [
      "Le borse Floriá si ispirano ai ritmi e alle forme della natura. Sono disegnate da Flavia Caló, botanica all'Orto Botanico di Roma, e realizzate a Roma insieme a due sarte, una per una.",
      'Dalla borsa sportiva in tela Campo alla trasformabile Sfera, dalla Nomade che diventa grembiule alla Giardinetta con interno in plastica di recupero, fino alla pochette Lampo, allo zaino Sentiero e al borsello Cargo: ogni modello parte da un gesto che chi coltiva conosce bene.',
      'Tutte le borse Floriá hanno una targhetta in materiale vegetale riciclato da cactus.',
    ],
  },
  grembiuli: {
    h1: 'Grembiuli da giardino e da laboratorio: la linea Coltiva',
    tagline: 'Indossa la tua curiosità.',
    metaTitle: 'Grembiuli da giardino e floral design | Floriá Coltiva',
    metaDescription: 'Coltiva Lungo, Corto e Junior: grembiuli con tasche per attrezzi e semi, pensati per giardinaggio, floral design e attività creative. Unisex e per bambini.',
    intro: [
      'Coltiva è la linea di grembiuli Floriá: tre modelli con comode tasche per tenere a portata di mano attrezzi, semi e piccoli accessori.',
      'Coltiva Lungo e Coltiva Corto sono unisex e pensati per il giardinaggio, il floral design e le attività creative; Coltiva Junior è per i bambini, per seminare, piantare ed esplorare fin da piccoli.',
    ],
  },
  sacchetti: {
    h1: 'Sacchetti dipinti a mano per bulbi e semi: la linea Fiorirà',
    tagline: 'Piccoli doni che fioriscono.',
    metaTitle: 'Sacchetti dipinti a mano per bulbi e semi | Floriá Fiorirà',
    metaDescription: 'Sacchetti in tessuti antichi dipinti a mano con bulbi, per custodire bulbi, semi o piccoli kit di semina. Ogni pezzo è unico. Floriá, Roma.',
    intro: [
      'Fiorirà è la linea di sacchetti Floriá realizzati recuperando tessuti antichi e dipinti a mano, pensati per custodire bulbi, semi o piccoli kit di semina.',
      'Ogni sacchetto è unico e racconta una storia: quella di un tessuto che ritrova una nuova vita e di una pianta che deve ancora nascere.',
    ],
  },
};
