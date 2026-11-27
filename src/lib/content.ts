import type { CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { categories, pathFor, absoluteUrl, site } from '../config/site';
import borseImage from '../assets/products/placeholder-borse.png';
import grembiuliImage from '../assets/products/placeholder-grembiuli.png';
import sacchettiImage from '../assets/products/placeholder-sacchetti.png';
import brandImage from '../assets/brand/placeholder.png';

const productImages: Record<string, ImageMetadata> = { borsa: borseImage, grembiule: grembiuliImage, sacchetto: sacchettiImage };
const eventPhotos = import.meta.glob<{ default: ImageMetadata }>('../assets/events/*/*.jpg', { eager: true });
export { brandImage };
export function productImageFor(key: string) {
  if (!productImages[key]) throw new Error(`Immagine prodotto non configurata: ${key}`);
  return productImages[key];
}
export function eventImageFor(key: string) {
  const photo = eventPhotos[`../assets/events/${key}`];
  if (!photo) throw new Error(`Immagine evento non trovata: ${key}`);
  return photo.default;
}
export const productUrl = (p: CollectionEntry<'products'>) => pathFor(`/collezione/${p.data.category}/${p.data.slug}/`);
export const eventUrl = (e: CollectionEntry<'events'>) => pathFor(`/eventi/${e.data.slug}/`);
export const categoryName = (category: keyof typeof categories) => categories[category];
export const eventDate = (e: { date: Date; dateLabel?: string }) => e.dateLabel ?? formatDate(e.date);
export const formatDate = (date: Date) => new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

const org = () => absoluteUrl('/#organization');
const person = () => absoluteUrl('/chi-sono/#flavia-calo');
export const organizationSchema = (logoUrl?: string) => ({
  '@context': 'https://schema.org', '@type': 'Organization', '@id': org(),
  name: site.name, alternateName: site.alternateName, url: absoluteUrl('/'),
  ...(logoUrl ? { logo: logoUrl } : {}),
  description: 'Borse, grembiuli e accessori artigianali ispirati alle piante e all\'orto botanico, disegnati a Roma da una botanica.',
  address: { '@type': 'PostalAddress', addressLocality: site.locality, addressCountry: 'IT', ...(site.address ? { streetAddress: site.address } : {}) },
  areaServed: site.locality,
  founder: { '@id': person() },
  ...(site.instagram ? { sameAs: [site.instagram] } : {}),
  ...(site.email || site.whatsapp ? { contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', availableLanguage: 'it', ...(site.email ? { email: site.email } : {}), ...(site.whatsapp ? { telephone: `+${site.whatsapp}` } : {}) } } : {}),
});
export const websiteSchema = () => ({ '@context': 'https://schema.org', '@type': 'WebSite', '@id': absoluteUrl('/#website'), name: site.name, alternateName: site.alternateName, url: absoluteUrl('/'), inLanguage: 'it', publisher: { '@id': org() } });
export const personSchema = () => ({
  '@context': 'https://schema.org', '@type': 'Person', '@id': person(), name: 'Flavia Caló',
  jobTitle: 'Botanica e curatrice delle collezioni di piante succulente',
  worksFor: { '@type': 'Organization', name: 'Orto Botanico di Roma' },
  workLocation: { '@type': 'Place', name: site.locality },
  url: absoluteUrl('/chi-sono/'),
  description: 'Botanica, disegna e fa realizzare a Roma le borse, i grembiuli e gli accessori Floriá.',
  brand: { '@id': org() },
});
export const breadcrumbSchema = (items: { name: string; url: string }[]) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: item.url })) });
