/**
 * Central site configuration.
 *
 * Everything here is a PLACEHOLDER unless stated otherwise. Replace the
 * values marked `TODO(placeholder)` before going live. See README.md for the
 * full list of placeholders.
 *
 * The product site URL lives here and ONLY here. Build every outbound product
 * link with `productLink()` from `src/lib/links.ts` — never hard-code it.
 */

const description =
  'A small creative studio that turns shared painting sessions into framed keepsakes. Discover our group painting experiences and at-home kits.';

export const site = {
  name: 'My Placeholder Company',
  shortName: 'My Placeholder Co.',
  tagline: 'Paint together, keep the memory',

  description,

  /**
   * The product site (events, kits, inquiry form and checkout) is a separate
   * deployment. TODO(placeholder): once the product is served from the
   * `frame-a-memory` subdomain of the real domain, change this one line to
   * e.g. `https://frame-a-memory.example.com`.
   */
  productUrl: 'https://frame-a-memory.cristianosalerno1.workers.dev',

  contact: {
    email: 'hello@example.com', // TODO(placeholder): real contact email
    /**
     * PLACEHOLDER: set a public phone number if you want one shown. It is
     * intentionally `undefined` so the public repo contains no personal data.
     */
    phone: undefined as string | undefined,
    city: 'Amsterdam, Netherlands', // TODO(placeholder): real city/region
    countryCode: 'NL', // TODO(placeholder): ISO 3166-1 alpha-2 country code
  },

  legal: {
    kvk: '12345678', // TODO(placeholder): real KVK number
    vat: 'NL123456789B01', // TODO(placeholder): real VAT number
  },

  social: {
    instagram: 'https://instagram.com/your-handle', // TODO(placeholder)
    facebook: 'https://facebook.com/your-page', // TODO(placeholder)
  },

  analytics: {
    plausible: {
      /** Off by default. Setting `PUBLIC_PLAUSIBLE_DOMAIN` also enables it. */
      enabled: false,
      domain: 'my-placeholder-domain.cristianosalerno1.workers.dev', // TODO(placeholder)
      src: 'https://plausible.io/js/script.js',
    },
  },

  seo: {
    defaultTitle: 'My Placeholder Company — group painting experiences & kits',
    ogImage: '/og.png',
  },
} as const;
