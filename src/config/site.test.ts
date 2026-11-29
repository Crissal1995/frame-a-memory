import { describe, expect, it } from 'vitest';
import { site } from './site';

describe('site config', () => {
  it('has a name, short name and description', () => {
    expect(site.name.length).toBeGreaterThan(0);
    expect(site.shortName.length).toBeGreaterThan(0);
    expect(site.description.length).toBeGreaterThan(0);
  });

  it('points the form at an https endpoint', () => {
    expect(site.form.endpoint).toMatch(/^https:\/\//);
    expect(site.form.accessKeyEnv).toBe('PUBLIC_WEB3FORMS_ACCESS_KEY');
  });

  it('offers at least one payment method and a provider', () => {
    expect(site.payments.methods.length).toBeGreaterThan(0);
    expect(site.payments.provider.length).toBeGreaterThan(0);
  });

  it('uses a root-relative Open Graph image', () => {
    expect(site.seo.ogImage).toMatch(/^\//);
  });
});
