import { describe, expect, it } from 'vitest';
import { site } from '../config/site';
import { productLink } from './links';

describe('productLink', () => {
  it('returns the product home when no path is given', () => {
    expect(productLink()).toBe(site.productUrl);
  });

  it('appends absolute paths', () => {
    expect(productLink('/events')).toBe(`${site.productUrl}/events`);
    expect(productLink('/kits')).toBe(`${site.productUrl}/kits`);
    expect(productLink('/events#event-inquiry')).toBe(`${site.productUrl}/events#event-inquiry`);
  });

  it('normalises paths without a leading slash', () => {
    expect(productLink('privacy')).toBe(`${site.productUrl}/privacy`);
  });

  it('never adds tracking parameters', () => {
    expect(productLink('/kits')).not.toMatch(/[?&](utm_|ref=|source=)/);
  });
});
