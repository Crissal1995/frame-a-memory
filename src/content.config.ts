import { defineCollection } from 'astro:content';
import { z } from 'zod';
import { glob } from 'astro/loaders';

/**
 * Content collections.
 *
 * The entry `id` is derived from the file name (e.g. `5x5-square.json` → id
 * `5x5-square`), so keep file names stable — they are the public identifiers
 * used by the future webshop.
 */
const products = defineCollection({
  loader: glob({ base: './src/content/products', pattern: '**/*.json' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      /** Display value, e.g. "5x5". */
      gridSize: z.string(),
      /** Number of tiles in the kit. */
      tileCount: z.number().int().positive(),
      /** Human-readable suggested group size, e.g. "5–10". */
      suggestedGroupSize: z.string(),
      /** Available frame color variants, e.g. ["Natural oak", "Black"]. */
      frameColors: z.array(z.string()).min(1),
      /** Kit price in EUR (excl. shipping). */
      price: z.number().nonnegative(),
      /** Maps each frame color to its Stripe Payment Link. */
      stripePaymentLinks: z.record(z.string(), z.url()),
      images: z.array(image()).min(1),
      description: z.string(),
      sortOrder: z.number().int(),
    }),
});

const packages = defineCollection({
  loader: glob({ base: './src/content/packages', pattern: '**/*.json' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      occasion: z.string(),
      description: z.string(),
      suggestedGridSizes: z.array(z.string()).min(1),
      /** Starting price in EUR. Omit for "price on request". */
      startingPrice: z.number().nonnegative().optional(),
      image: image(),
    }),
});

const faq = defineCollection({
  loader: glob({ base: './src/content/faq', pattern: '**/*.json' }),
  schema: z.object({
    question: z.string(),
    answer: z.string(),
    sortOrder: z.number().int(),
  }),
});

const testimonials = defineCollection({
  loader: glob({ base: './src/content/testimonials', pattern: '**/*.json' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      context: z.string(),
      quote: z.string(),
      image: image().optional(),
    }),
});

export const collections = { products, packages, faq, testimonials };
