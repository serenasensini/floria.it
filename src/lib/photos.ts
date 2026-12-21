import type { CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';

// Le foto dei prodotti stanno in src/assets/products/foto/ e si associano da sole ai prodotti
// in base al nome del file:  «[tipo] modello [nome modello] [numero] [dettaglio] [numero]»
//   tote.jpg                   → Tote, variante 1 (foto principale)
//   tote 7.jpg                 → Tote, variante 7        → codice TOTE-07
//   tote 7 dettaglio.jpg       → dettaglio della variante 7 (altri dettagli: «7 dettaglio 2», «7 dettaglio 3»…)
//   tote varianti.jpg          → foto d'insieme con tutte le varianti (senza codice)
// Il «tipo» (borsa, grembiule…) e la parola «modello» sono facoltativi; il nome del modello deve
// coincidere con lo slug del prodotto (o con uno dei `photoModels` in products.json).
const photoFiles = import.meta.glob<{ default: ImageMetadata }>('../assets/products/foto/*.{jpg,jpeg,png,webp}', { eager: true });

export interface Shot { src: ImageMetadata; alt: string; }
export interface Variant { code: string | null; number: number; label: string; main: Shot; details: Shot[]; }
export interface ProductGallery { variants: Variant[]; overview?: Variant; all: Variant[]; }

const TYPES = new Set(['borsa', 'borse', 'grembiule', 'grembiuli', 'sacchetto', 'sacchetti']);
const normalize = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const isNumber = (s?: string) => !!s && /^\d+$/.test(s);

interface Parsed { file: string; model: string; overview: boolean; variant: number; detail: number; image: ImageMetadata; }
const parsed: Parsed[] = Object.entries(photoFiles).map(([path, mod]) => {
  const file = path.split('/').pop()!;
  const tokens = normalize(file.replace(/\.[^.]+$/, '')).split(/[\s_-]+/).filter(Boolean);
  if (TYPES.has(tokens[0])) tokens.shift();
  if (tokens[0] === 'modello') tokens.shift();
  const split = tokens.findIndex((t) => isNumber(t) || t === 'dettaglio' || t === 'varianti');
  const model = (split < 0 ? tokens : tokens.slice(0, split)).join(' ');
  const rest = split < 0 ? [] : tokens.slice(split);
  if (rest[0] === 'varianti') return { file, model, overview: true, variant: 0, detail: 0, image: mod.default };
  let variant = 1, detail = 0;
  if (isNumber(rest[0])) variant = Number(rest.shift());
  if (rest[0] === 'dettaglio') { rest.shift(); detail = isNumber(rest[0]) ? Number(rest.shift()) : 1; }
  if (rest.length) throw new Error(`Nome foto non riconosciuto: «${file}». Schema: [tipo] modello [nome] [numero] [dettaglio [numero]]`);
  return { file, model, overview: false, variant, detail, image: mod.default };
}).sort((a, b) => a.variant - b.variant || a.detail - b.detail || a.file.localeCompare(b.file, 'it', { numeric: true }));

const pad = (n: number) => String(n).padStart(2, '0');
export const photoModelsOf = (p: CollectionEntry<'products'>['data']) => (p.photoModels ?? [p.slug]).map(normalize);

export function productGallery(product: CollectionEntry<'products'>): ProductGallery {
  const p = product.data;
  const models = photoModelsOf(p);
  const mine = parsed.filter((f) => models.includes(f.model));
  const shot = (f: Parsed, what: string): Shot => ({ src: f.image, alt: `${p.title}, ${what}` });

  const variants: Variant[] = [];
  for (const number of [...new Set(mine.filter((f) => !f.overview).map((f) => f.variant))]) {
    const files = mine.filter((f) => !f.overview && f.variant === number);
    const code = `${p.code}-${pad(number)}`;
    const main = files.find((f) => f.detail === 0);
    if (!main) throw new Error(`${p.title}: c'è il dettaglio della variante ${number} ma manca la sua foto principale (${code}).`);
    if (files.filter((f) => f.detail === 0).length > 1) throw new Error(`${p.title}: più foto per la variante ${code} (${files.filter((f) => f.detail === 0).map((f) => f.file).join(', ')}).`);
    variants.push({ code, number, label: code, main: shot(main, `variante ${code}`), details: files.filter((f) => f.detail > 0).map((f) => shot(f, `dettaglio della variante ${code}`)) });
  }
  const overviewFiles = mine.filter((f) => f.overview);
  const overview = overviewFiles.length ? { code: null, number: 0, label: 'Tutte le varianti', main: shot(overviewFiles[0], 'tutte le varianti'), details: overviewFiles.slice(1).map((f) => shot(f, 'tutte le varianti')) } : undefined;
  return { variants, overview, all: overview ? [...variants, overview] : variants };
}

// Segnala subito (in fase di build) le foto il cui nome non corrisponde a nessun prodotto, ad esempio per un refuso.
export function assertPhotosMatched(products: CollectionEntry<'products'>[]) {
  const known = new Set(products.flatMap((p) => photoModelsOf(p.data)));
  const orphans = parsed.filter((f) => !known.has(f.model));
  if (orphans.length) throw new Error(`Foto senza prodotto: ${orphans.map((f) => f.file).join(', ')}. Controlla il nome del modello o aggiungilo a products.json.`);
}
