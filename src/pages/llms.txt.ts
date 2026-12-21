import type { APIRoute } from 'astro';
import { absoluteUrl } from '../config/site';

export const GET: APIRoute = () => new Response(`# Floriá (Floria)

Floriá è un brand artigianale ispirato al giardino e all'orto botanico. L'artigiana, Flavia Caló, botanica all'Orto Botanico di Roma, crea borse, accessori, grembiuli e sacchetti dipinti a mano.

Ogni modello ha più varianti, ciascuna con un proprio codice prodotto (ad esempio TOTE-07) da citare nelle richieste.

Le informazioni e gli acquisti saranno gestiti tramite contatto diretto via email o WhatsApp quando i recapiti saranno disponibili. Il sito non è un negozio online.

- Home: ${absoluteUrl('/')}
- Collezione: ${absoluteUrl('/collezione/')}
- Esperienze e laboratori: ${absoluteUrl('/esperienze/')}
- Eventi e sfilate: ${absoluteUrl('/eventi/')}
- Domande frequenti: ${absoluteUrl('/faq/')}
- Catalogo 2025-2026 (PDF): ${absoluteUrl('/catalogo-floria.pdf')} (il catalogo 2027 è in arrivo)
- Chi sono: ${absoluteUrl('/chi-sono/')}
- Contatti: ${absoluteUrl('/contatti/')}
- Privacy: ${absoluteUrl('/privacy/')}
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
