import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';

/**
 * These tests validate the raw JSON files behind the Astro content collections.
 * They mirror `src/content.config.ts`, but treat `image`/`images` as file paths
 * (Astro resolves them into image objects at build time) so they can run
 * without the Astro runtime.
 */
const here = dirname(fileURLToPath(import.meta.url));
const assetsDir = resolve(here, '..', 'assets');

const productSchema = z.object({
  name: z.string().min(1),
  gridSize: z.string().min(1),
  tileCount: z.number().int().positive(),
  suggestedGroupSize: z.string().min(1),
  frameColors: z.array(z.string()).min(1),
  price: z.number().nonnegative(),
  stripePaymentLinks: z.record(z.string(), z.url()),
  images: z.array(z.string()).min(1),
  description: z.string().min(1),
  sortOrder: z.number().int(),
});

const packageSchema = z.object({
  title: z.string().min(1),
  occasion: z.string().min(1),
  description: z.string().min(1),
  suggestedGridSizes: z.array(z.string()).min(1),
  startingPrice: z.number().nonnegative().optional(),
  image: z.string(),
});

const faqSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
  sortOrder: z.number().int(),
});

const testimonialSchema = z.object({
  name: z.string().min(1),
  context: z.string().min(1),
  quote: z.string().min(1),
  image: z.string().optional(),
});

function readJsonFiles(dir: string): { name: string; path: string; data: unknown }[] {
  return readdirSync(dir)
    .filter((file) => file.endsWith('.json'))
    .map((file) => {
      const path = join(dir, file);
      return { name: file, path, data: JSON.parse(readFileSync(path, 'utf8')) };
    });
}

/** Resolve an image path stored in a content file relative to that file's directory. */
function resolveAsset(contentPath: string, imagePath: string): string {
  return resolve(dirname(contentPath), imagePath);
}

describe('content collections', () => {
  const products = readJsonFiles(join(here, 'products'));
  const packages = readJsonFiles(join(here, 'packages'));
  const faqs = readJsonFiles(join(here, 'faq'));
  const testimonials = readJsonFiles(join(here, 'testimonials'));

  const productGridSizes = new Set<string>();
  for (const product of products) {
    const parsed = productSchema.safeParse(product.data);
    if (parsed.success) productGridSizes.add(parsed.data.gridSize);
  }

  it('has at least one entry in every collection', () => {
    expect(products.length).toBeGreaterThan(0);
    expect(packages.length).toBeGreaterThan(0);
    expect(faqs.length).toBeGreaterThan(0);
    expect(testimonials.length).toBeGreaterThan(0);
  });

  it('products match the schema and reference existing images', () => {
    const sortOrders = new Set<number>();

    for (const product of products) {
      const parsed = productSchema.safeParse(product.data);
      expect(
        parsed.success,
        `invalid product ${product.name}: ${JSON.stringify(parsed.error?.issues)}`,
      ).toBe(true);
      if (!parsed.success) continue;

      const data = parsed.data;
      expect(sortOrders.has(data.sortOrder), `duplicate sortOrder in products`).toBe(false);
      sortOrders.add(data.sortOrder);

      // tileCount must match the width x height encoded in gridSize.
      const match = data.gridSize.match(/^(\d+)x(\d+)$/);
      expect(match, `gridSize "${data.gridSize}" should look like "5x5"`).not.toBeNull();
      if (match) {
        const expected = Number(match[1]) * Number(match[2]);
        expect(data.tileCount, `tileCount mismatch for ${data.gridSize}`).toBe(expected);
      }

      // frameColors and stripePaymentLinks must describe the same variants.
      expect(Object.keys(data.stripePaymentLinks).sort()).toEqual([...data.frameColors].sort());
      for (const link of Object.values(data.stripePaymentLinks)) {
        expect(link.startsWith('https://'), `Stripe link must be https: ${link}`).toBe(true);
      }

      for (const image of data.images) {
        expect(existsSync(resolveAsset(product.path, image)), `missing image ${image}`).toBe(true);
      }
    }
  });

  it('packages match the schema and reference existing products and images', () => {
    for (const pkg of packages) {
      const parsed = packageSchema.safeParse(pkg.data);
      expect(
        parsed.success,
        `invalid package ${pkg.name}: ${JSON.stringify(parsed.error?.issues)}`,
      ).toBe(true);
      if (!parsed.success) continue;

      for (const size of parsed.data.suggestedGridSizes) {
        expect(productGridSizes.has(size), `package references unknown grid size "${size}"`).toBe(
          true,
        );
      }
      expect(existsSync(resolveAsset(pkg.path, parsed.data.image)), `missing image`).toBe(true);
    }
  });

  it('faq entries match the schema and have unique sort orders', () => {
    const sortOrders = new Set<number>();
    for (const faq of faqs) {
      const parsed = faqSchema.safeParse(faq.data);
      expect(
        parsed.success,
        `invalid faq ${faq.name}: ${JSON.stringify(parsed.error?.issues)}`,
      ).toBe(true);
      if (!parsed.success) continue;
      expect(sortOrders.has(parsed.data.sortOrder), `duplicate sortOrder in faq`).toBe(false);
      sortOrders.add(parsed.data.sortOrder);
    }
  });

  it('testimonials match the schema and reference existing images when set', () => {
    for (const testimonial of testimonials) {
      const parsed = testimonialSchema.safeParse(testimonial.data);
      expect(
        parsed.success,
        `invalid testimonial ${testimonial.name}: ${JSON.stringify(parsed.error?.issues)}`,
      ).toBe(true);
      if (!parsed.success) continue;
      if (parsed.data.image) {
        expect(existsSync(resolveAsset(testimonial.path, parsed.data.image)), `missing image`).toBe(
          true,
        );
      }
    }
  });

  it('every product, package and testimonial asset is referenced by its content', () => {
    const referenced = new Set<string>();

    for (const product of products) {
      const parsed = productSchema.safeParse(product.data);
      if (parsed.success) {
        for (const image of parsed.data.images) referenced.add(resolveAsset(product.path, image));
      }
    }
    for (const pkg of packages) {
      const parsed = packageSchema.safeParse(pkg.data);
      if (parsed.success) referenced.add(resolveAsset(pkg.path, parsed.data.image));
    }
    for (const testimonial of testimonials) {
      const parsed = testimonialSchema.safeParse(testimonial.data);
      if (parsed.success && parsed.data.image) {
        referenced.add(resolveAsset(testimonial.path, parsed.data.image));
      }
    }

    for (const kind of ['products', 'packages', 'testimonials']) {
      const dir = join(assetsDir, kind);
      for (const file of readdirSync(dir)) {
        const full = join(dir, file);
        expect(referenced.has(full), `unused asset: ${kind}/${file}`).toBe(true);
      }
    }
  });
});
