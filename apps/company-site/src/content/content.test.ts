import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const contentDir = join(process.cwd(), 'src', 'content');

function readJsonCollection(name: string): Array<Record<string, unknown>> {
  const dir = join(contentDir, name);
  return readdirSync(dir)
    .filter((file) => file.endsWith('.json'))
    .map((file) => JSON.parse(readFileSync(join(dir, file), 'utf8')) as Record<string, unknown>);
}

describe('products content', () => {
  const products = readJsonCollection('products');

  it('has at least two products and no more than four featured hero cards', () => {
    expect(products.length).toBeGreaterThanOrEqual(2);
    expect(products.filter((product) => product.featured === true).length).toBeLessThanOrEqual(4);
  });

  it('links to absolute paths on the product site', () => {
    for (const product of products) {
      expect(product.linkPath).toMatch(/^\//);
      expect(product.imageAlt).toBeTruthy();
      expect(product.description).toBeTruthy();
    }
  });

  it('does not contain prices (prices live on the product site only)', () => {
    for (const product of products) {
      expect(product).not.toHaveProperty('price');
      expect(JSON.stringify(product)).not.toMatch(/€|\bEUR\b/);
    }
  });
});

describe('team and values content', () => {
  it('has team members and values to render', () => {
    expect(readJsonCollection('team').length).toBeGreaterThan(0);
    expect(readJsonCollection('values').length).toBeGreaterThan(0);
  });
});
