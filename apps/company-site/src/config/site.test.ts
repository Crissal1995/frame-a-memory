import { describe, expect, it } from 'vitest';
import { site } from './site';

describe('site config', () => {
  it('uses an absolute https product URL without a trailing slash', () => {
    expect(site.productUrl).toMatch(/^https:\/\//);
    expect(site.productUrl.endsWith('/')).toBe(false);
  });

  it('has the public company details needed for the footer and JSON-LD', () => {
    expect(site.name.length).toBeGreaterThan(0);
    expect(site.contact.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    expect(site.legal.kvk.length).toBeGreaterThan(0);
    expect(site.legal.vat.length).toBeGreaterThan(0);
    expect(new URL(site.social.instagram).protocol).toBe('https:');
    expect(new URL(site.social.facebook).protocol).toBe('https:');
  });

  it('keeps analytics off by default', () => {
    expect(site.analytics.plausible.enabled).toBe(false);
  });
});
