/**
 * All static, user-facing UI copy lives here so it can be translated later
 * (e.g. add a `strings.nl.ts` and switch on locale). Content that is meant to
 * be edited frequently (products, packages, FAQ, testimonials) lives in the
 * content collections instead.
 */
export const strings = {
  skipToContent: 'Skip to content',

  nav: {
    home: 'Home',
    events: 'Workshops & events',
    howItWorks: 'How it works',
    gallery: 'Gallery',
    occasions: 'Occasions',
    pricing: 'Sizes & pricing',
    kits: 'Buy a kit',
    faq: 'FAQ',
    bookEvent: 'Book an event',
    primary: 'Primary',
  },

  pages: {
    events: {
      eyebrow: 'For teams, parties & groups',
      title: 'Workshops & events',
      description:
        'We bring the tiles, frames, paint and a friendly host to your location. Pick a package and send an inquiry to get a quote.',
    },
    kits: {
      eyebrow: 'Paint at home',
      title: 'Buy a kit online',
      description:
        'Order a complete kit with tiles, a matching frame and paint. Check out securely via Stripe — iDEAL and Wero are supported.',
    },
  },

  hero: {
    eyebrow: 'Group painting experience',
    title: 'Paint a piece, frame a memory',
    description:
      'Everyone paints a tile, and together the tiles become one framed piece. For teams, parties and anyone who wants to hang a shared memory on the wall.',
    ctaEvent: 'Book an event',
    ctaKit: 'Order a kit',
    imageAlt: 'A framed grid of hand-painted tiles in warm colours',
  },

  howItWorks: {
    eyebrow: 'Three simple steps',
    title: 'How it works',
    steps: [
      {
        title: 'Choose a grid',
        description: 'Pick a size that fits your group — from a single tile to a 5x10 wall piece.',
      },
      {
        title: 'Paint together',
        description: 'Everyone paints their own tile. No skill needed, just a little imagination.',
      },
      {
        title: 'Frame the memory',
        description: 'We frame the tiles as one piece — a shared artwork and a lasting keepsake.',
      },
    ],
  },

  gallery: {
    eyebrow: 'Finished frames',
    title: 'Gallery',
  },

  testimonials: {
    eyebrow: 'Kind words',
    title: 'What people say',
  },

  occasions: {
    eyebrow: 'Made for your moment',
    title: 'Occasions & packages',
    description:
      'We bring the tiles, frames, paint and a friendly host to your location. Send an inquiry and we will reply with a quote.',
    suggestedSizes: 'Suggested sizes',
    startingAt: 'From',
    onRequest: 'On request',
  },

  pricing: {
    eyebrow: 'Pick your grid',
    title: 'Sizes & pricing',
    description:
      'Kit prices include the tiles, a matching frame and paint. Shipping is calculated at checkout.',
    cols: {
      grid: 'Grid',
      tiles: 'Tiles',
      group: 'Group size',
      price: 'Kit price',
    },
    perKit: 'per kit',
  },

  buyKit: {
    eyebrow: 'Paint at home',
    title: 'Buy a kit',
    description:
      'Choose a size and frame color, then check out securely via Stripe — iDEAL and Wero are supported.',
    frameColor: 'Frame color',
    tiles: 'tiles',
    orderKit: 'Order kit',
  },

  form: {
    eyebrow: 'Get a quote',
    title: 'Book an event',
    description:
      'Tell us about your event and we will reply with a quote — usually within one business day.',
    name: 'Name',
    namePlaceholder: 'Your name',
    email: 'Email',
    emailPlaceholder: 'you@example.com',
    phone: 'Phone (optional)',
    phonePlaceholder: '+31 6 1234 5678',
    eventType: 'Event type',
    eventTypePlaceholder: 'Select an occasion',
    eventTypes: {
      corporate: 'Corporate',
      bachelorette: 'Bachelorette',
      retirement: 'Retirement',
      other: 'Other',
    },
    date: 'Date (optional)',
    groupSize: 'Group size',
    groupSizePlaceholder: 'e.g. 12',
    location: 'Location',
    locationPlaceholder: 'City or venue',
    gridSize: 'Preferred grid size (optional)',
    gridSizePlaceholder: 'Select a size',
    message: 'Your message',
    messagePlaceholder: 'Tell us a bit about the occasion…',
    consent: 'I agree that my details may be used to respond to my inquiry.',
    errors: {
      name: 'Please enter your name.',
      email: 'Please enter a valid email address.',
      eventType: 'Please choose an event type.',
      groupSize: 'Please enter your group size.',
      location: 'Please enter a location.',
      message: 'Please tell us a bit more (at least 10 characters).',
      consent: 'Please accept the consent checkbox.',
      generic: 'Please fix the highlighted fields.',
    },
    submit: 'Send inquiry',
    sending: 'Sending…',
    success: 'Thanks! Your inquiry has been sent. We will reply by email soon.',
    error: 'Something went wrong. Please check the form and try again.',
    notConfigured:
      'The inquiry form is not configured yet — set PUBLIC_WEB3FORMS_ACCESS_KEY in .env.',
    honeypot: 'Leave this field empty',
  },

  faq: {
    eyebrow: 'Good to know',
    title: 'Frequently asked questions',
  },

  footer: {
    tagline: 'Group painting experiences and at-home kits, framed as one memory.',
    contact: 'Contact',
    legal: 'Legal',
    privacy: 'Privacy policy',
    terms: 'Terms & returns',
    payments: 'Secure payments via',
    followUs: 'Follow us',
  },

  seo: {
    defaultTitle: 'Paint a Piece, Frame a Memory — group painting experiences & kits',
  },
} as const;
