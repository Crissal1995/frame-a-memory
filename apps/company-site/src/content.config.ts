import { defineCollection } from 'astro:content';
import { z } from 'zod';
import { glob } from 'astro/loaders';

/**
 * Content collections.
 *
 * Entries are edited as JSON files. The file name is the entry id; products
 * also carry an explicit `id` field so links and ordering stay stable.
 */
const products = defineCollection({
  loader: glob({ base: './src/content/products', pattern: '**/*.json' }),
  schema: ({ image }) =>
    z.object({
      id: z.string().regex(/^[a-z0-9-]+$/, 'Use lowercase letters, numbers and hyphens only.'),
      title: z.string(),
      /** One line, shown on the hero product card. */
      description: z.string(),
      image: image(),
      imageAlt: z.string(),
      /** Appended to `site.productUrl`, e.g. `/events` or `/kits`. */
      linkPath: z.string().startsWith('/'),
      sortOrder: z.number().int(),
      /** Featured products appear in the hero (max 4). */
      featured: z.boolean(),
    }),
});

const team = defineCollection({
  loader: glob({ base: './src/content/team', pattern: '**/*.json' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      bio: z.string(),
      photo: image().optional(),
      sortOrder: z.number().int(),
    }),
});

const values = defineCollection({
  loader: glob({ base: './src/content/values', pattern: '**/*.json' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    icon: z.enum(['people', 'sparkles', 'heart']),
    sortOrder: z.number().int(),
  }),
});

export const collections = { products, team, values };
