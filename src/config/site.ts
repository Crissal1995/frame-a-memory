/**
 * Central site configuration.
 *
 * Replace every value marked `TODO` before going live. The production domain
 * is configured separately in `astro.config.mjs` (it is the single source of
 * truth for `Astro.site`, used for canonical URLs, Open Graph, sitemap and
 * robots.txt).
 */
export const site = {
  name: 'Paint a Piece, Frame a Memory',
  shortName: 'Paint a Piece',
  tagline: 'Paint a piece, frame a memory',
  description:
    'A group painting experience: paint tiles together and frame them as one shared memory. Book an event or order a kit to paint at home.',

  contact: {
    email: 'hello@example.com', // TODO: real contact email
    phone: '+31 6 1234 5678', // TODO: real phone (optional)
    city: 'Amsterdam, Netherlands', // TODO: real city
  },

  legal: {
    kvk: '12345678', // TODO: KVK (Chamber of Commerce) number
    vat: 'NL123456789B01', // TODO: VAT number
  },

  social: {
    instagram: 'https://instagram.com/your-handle', // TODO
    facebook: 'https://facebook.com/your-page', // TODO
  },

  form: {
    service: 'Web3Forms',
    endpoint: 'https://api.web3forms.com/submit',
    /** Public key, read from `.env` — never commit secrets. */
    accessKeyEnv: 'PUBLIC_WEB3FORMS_ACCESS_KEY',
  },

  analytics: {
    plausible: {
      /** Off by default for privacy. */
      enabled: false,
      domain: 'your-domain.example', // TODO
      src: 'https://plausible.io/js/script.js',
    },
  },

  payments: {
    methods: ['iDEAL', 'Wero'],
    provider: 'Stripe Payment Links',
  },

  seo: {
    ogImage: '/og.png',
  },
} as const;
