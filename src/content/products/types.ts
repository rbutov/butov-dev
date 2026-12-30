export type StoreName = 'App Store' | 'Google Play';

/** Where a product stands in one store. A live listing must have its URL. */
export type StoreListing =
  | { store: StoreName; state: 'available'; url: `https://${string}` }
  | { store: StoreName; state: 'coming-soon' };

export type Screen = {
  /** File name in public/products/<slug>/, without the extension. */
  file: string;
  width: number;
  height: number;
  /** What the picture shows, for people who can't see it. */
  alt: string;
  caption?: string;
};

export type Feature = { title: string; text: string };

/** A feature that is worth its own picture on the product page. */
export type Highlight = Feature & { screen: Screen };

export type SocialLink = {
  network: 'TikTok' | 'Instagram' | 'YouTube';
  handle: string;
  url: `https://${string}`;
};

export type Product = {
  slug: string;
  name: string;
  /** What it is in a few words: "Trading card collection app". */
  kind: string;
  /** One line for lists and for the showcase. */
  tagline: string;
  /** One or two sentences, also used as the page description. */
  summary: string;
  /** Two or three short paragraphs for the product page. */
  description: string[];
  audience: string;
  /** A comma-separated line for the products page. */
  mainFeatures: string;
  /** The current state in plain words, checked against public sources. */
  status: string;
  listings: StoreListing[];
  /** Devices and minimum system versions, as the product's site states them. */
  platforms: string;
  /** Shorter form of `platforms` for lists. */
  platformsShort: string;
  price: string;
  languages?: string;
  /** Colors of the product's stage. `ink` must reach 4.5:1 on both. */
  theme: { stage: string; glow: string; ink: string };
  /** Three screens for the stage: left, centre, right. */
  stage: [Screen, Screen, Screen];
  /** The screen on the product wall, if not the centre of the stage. */
  wall?: Screen;
  /** Where the pictures come from, when they aren't plain app screenshots. */
  screensNote?: string;
  /**
   * Words for the playable demo, if src/components/demos/demo.tsx has one for
   * this slug. Without it, pages show the product's screens instead.
   */
  demo?: { title: string; text: string; note: string };
  /** Two to four, so the grid stays even. */
  highlights: Highlight[];
  features: Feature[];
  gallery?: { title: string; screens: Screen[] };
  faq: { question: string; answer: string }[];
  links: {
    website: `https://${string}`;
    support?: `https://${string}`;
    privacy: `https://${string}`;
    terms?: `https://${string}`;
    deleteAccount?: `https://${string}`;
  };
  /** The address the product itself publishes, or the general one. */
  supportEmail: string;
  social?: SocialLink[];
  /** Trademark and similar notices. */
  notice?: string;
  schema: {
    category:
      | 'GameApplication'
      | 'LifestyleApplication'
      | 'FinanceApplication'
      | 'EducationalApplication'
      | 'UtilitiesApplication';
    operatingSystem: string;
  };
};
