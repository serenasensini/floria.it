// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.FLORIA_PREVIEW === 'true' ? 'https://serenasensini.github.io' : 'https://floria.garden',
  base: process.env.FLORIA_PREVIEW === 'true' ? '/floria.it' : '/',
  integrations: [
    // Le pagine di ordinamento duplicano /collezione/ e sono noindex: restano fuori dalla sitemap.
    sitemap({ filter: (page) => !page.includes('/collezione/ordine/') }),
  ],
});
