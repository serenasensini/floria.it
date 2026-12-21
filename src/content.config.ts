import { defineCollection, z } from 'astro:content';
import { file } from 'astro/loaders';

const products = defineCollection({
  loader: file('src/content/products.json'),
  schema: z.object({
    id: z.string(), slug: z.string(), title: z.string(),
    code: z.string().regex(/^[A-Z0-9-]+$/), photoModels: z.array(z.string()).optional(),
    category: z.enum(['borse', 'grembiuli', 'sacchetti']),
    shortDescription: z.string(), description: z.string().optional(), materials: z.string().optional(),
    dimensions: z.string().optional(), care: z.string().optional(), availability: z.string(),
    variants: z.array(z.string()).optional(), price: z.number().positive().optional(),
    images: z.array(z.object({ src: z.string(), alt: z.string() })).min(1),
    featured: z.boolean(), publishedAt: z.coerce.date(),
  }),
});
const events = defineCollection({
  loader: file('src/content/events.json'),
  schema: z.object({
    id: z.string(), slug: z.string(), title: z.string(), date: z.coerce.date(),
    dateLabel: z.string().optional(), location: z.string().optional(), description: z.string(),
    images: z.array(z.object({ src: z.string(), alt: z.string() })).default([]),
    url: z.string().url().optional(), confirmed: z.boolean().default(false),
  }),
});
export const collections = { products, events };
