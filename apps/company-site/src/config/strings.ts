/**
 * All static, user-facing UI copy lives here so it can be translated later
 * (e.g. add `strings.nl.ts` and switch on locale). Frequently edited content
 * (products, team, values) lives in the Astro content collections instead.
 */
export const strings = {
  skipToContent: 'Skip to content',

  nav: {
    primary: 'Primary',
    home: 'Home',
    about: 'About',
    howItWorks: 'How it works',
    contact: 'Contact',
    exploreProducts: 'Explore our products',
  },

  hero: {
    eyebrow: 'A small creative studio',
    mission:
      'We bring people together to paint tiles, then frame them as one shared piece — a memory you can hang on the wall.',
    cta: 'Explore our products',
    productsNote: 'Events and kits live on our product site.',
    productsLabel: 'Our products',
    view: 'View',
  },

  about: {
    eyebrow: 'About us',
    title: 'Made by people who like making things together',
    story: [
      'We started with a kitchen table, a box of tiles and a group of friends who all claimed they could not paint. By the end of the evening every tile was different, and the whole thing looked like it had always belonged together.',
      'That is still the idea: give everyone a small square, keep the pressure low, and let the group make the picture. We bring the materials, the guidance and the frame; you bring the people and the stories.',
      'Our pieces are made for team days, celebrations, family afternoons and anyone who wants to mark a moment together.',
    ],
    valuesTitle: 'What we believe in',
    teamTitle: 'The people behind the paint',
    teamPhotoAlt: 'Portrait of',
  },

  howItWorks: {
    eyebrow: 'How it works',
    title: 'Three simple steps',
    description:
      'The format is flexible; the feeling is always the same. Pick what suits your group and we take care of the rest.',
    cta: 'See events & kits',
    steps: [
      {
        title: 'Pick your format',
        description:
          'Choose a group event or an at-home kit, and a grid size that fits your people.',
      },
      {
        title: 'Paint your tile',
        description:
          'Everyone gets a tile and a little guidance. No experience needed — the mix is the point.',
      },
      {
        title: 'Frame the memory',
        description: 'We bring the tiles together in one frame, ready to hang and keep.',
      },
    ],
  },

  gallery: {
    eyebrow: 'Finished pieces',
    title: 'A wall of shared memories',
  },

  contact: {
    eyebrow: 'Contact',
    title: 'Say hello',
    description:
      'Questions about a group event, a kit or a collaboration? Email us — we usually reply within a couple of days.',
    emailLabel: 'Email us',
    phoneLabel: 'Call us',
    cityLabel: 'Find us',
    socialLabel: 'Follow us',
    eventNote:
      'Planning an event or a group session? The inquiry form on our product site is the quickest route.',
    eventCta: 'Go to the event inquiry form',
  },

  footer: {
    tagline: 'Group painting experiences and at-home kits, framed as one shared memory.',
    contact: 'Contact',
    legal: 'Legal',
    explore: 'Explore',
    productSite: 'Product site',
    privacy: 'Privacy policy',
    terms: 'Terms & returns',
    followUs: 'Follow us',
    kvk: 'KVK',
    vat: 'VAT',
    rights: 'All rights reserved.',
  },

  notFound: {
    title: 'Page not found',
    description: 'This page has wandered off. The paint is still wet, though.',
    home: 'Back to home',
    products: 'Explore our products',
  },
} as const;
