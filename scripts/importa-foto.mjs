// Importa le foto dei prodotti nel sito: rinomina i file in formato web (minuscolo, senza accenti né spazi)
// e li rimpicciolisce (lato lungo 1600 px). Uso:
//   npm run foto -- "percorso/della/cartella/con/le/foto"
// Poi basta rilanciare il sito: le foto vengono associate ai prodotti e ai codici in automatico (vedi src/lib/photos.ts).
import { readdir, mkdir } from 'node:fs/promises';
import { join, extname, basename, resolve } from 'node:path';
import sharp from 'sharp'; // già presente tra le dipendenze di Astro

const source = resolve(process.argv[2] ?? 'assets/da_ordinare/prodotti floria/PP');
const target = resolve('src/assets/products/foto');

// Correzioni a nomi di file che non seguono lo schema (nome originale senza estensione, in minuscolo).
// Quando si aggiungono nuove foto di solito non serve toccare nulla: basta nominarle bene.
const rename = {
  'grembiule modello 3': 'grembiule modello corto 3',
  'grembiule modello coltiva lungo': 'grembiule modello lungo 6',
  'modello nomane dettaglio': 'modello nomade dettaglio',
  // Giardinetta: «dettaglio N» non indicava la variante; assegnate guardando le foto.
  'modello giardinetta dettaglio': 'modello giardinetta 1 dettaglio',
  'modello giardinetta dettaglio 2': 'modello giardinetta 1 dettaglio 2',
  'modello giardinetta dettaglio 3': 'modello giardinetta 1 dettaglio 3',
  'modello giardinetta dettaglio 4': 'modello giardinetta 3 dettaglio',
  'modello giardinetta dettaglio 5': 'modello giardinetta 5 dettaglio',
  'modello giardinetta dettaglio 6': 'modello giardinetta 2 dettaglio',
};

const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

await mkdir(target, { recursive: true });
const files = (await readdir(source)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
for (const file of files) {
  const base = basename(file, extname(file)).toLowerCase().replace(/\s+/g, ' ').trim();
  const out = `${slug(rename[base] ?? base)}.jpg`;
  await sharp(join(source, file)).rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 80, mozjpeg: true }).toFile(join(target, out));
  console.log(`${file}  →  ${out}`);
}
console.log(`\n${files.length} foto importate in ${target}`);
