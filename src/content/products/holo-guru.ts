import { type Product, type Screen } from './types';

const screen = (
  file: string,
  alt: string,
  height = 1383,
  caption?: string
): Screen => ({ file, width: 640, height, alt, caption });

const scan = screen(
  'scan',
  'The camera recognizing a trading card called Dragon’s Eye.'
);
const collection = screen(
  'collection',
  'The collection screen with nine cards, an estimate for each one and a total.',
  1379
);
const binder = screen(
  'binder',
  'A binder page with eight cards in nine pockets.'
);

export const holoGuru: Product = {
  slug: 'holo-guru',
  name: 'Holo Guru',
  kind: 'Trading card collection app',
  tagline:
    'Scan your trading cards and keep the whole collection in one place.',
  summary:
    'Holo Guru turns a shoebox of trading cards into a tidy collection. Scan a card, see what it’s roughly worth and keep it in a digital binder.',
  description: [
    'Holo Guru is for people who own more cards than they can remember. Hold a card in front of the camera, or lay out a few, and the app finds them in the picture and tells you which ones they are.',
    'Each card joins a collection on your phone with its details and, where one is available, an estimated value. Binder pages keep their layout, so you always know which pocket a card is in.',
    'The phone recognizes the card by itself, and you can collect without an account.',
  ],
  audience:
    'Trading card collectors aged 13 and up, from people with one binder to people with a closet of them.',
  mainFeatures:
    'Card scanning and identification, estimated values, digital binders, collection export',
  status: 'Coming soon',
  listings: [
    { store: 'App Store', state: 'coming-soon' },
    { store: 'Google Play', state: 'coming-soon' },
  ],
  platforms: 'iPhone and Android',
  platformsShort: 'iPhone, Android',
  price:
    'Free with 22 scans a month. Holo Guru Premium is an optional subscription for scanning without a limit.',
  theme: { stage: '#c9b8fb', glow: '#e9e1ff', ink: '#17102b' },
  stage: [collection, scan, binder],
  screensNote:
    'Previews from hologuru.app. The cards and their values are made up.',
  demo: {
    title: 'One stamp, a very different card',
    text: 'Move across the card to catch the light. Then switch the print and see why it matters to tell them apart.',
    note: 'A small demo for this page. The card and both values are made up.',
  },
  highlights: [
    {
      title: 'Point the camera, get the card',
      text: 'There’s no button to press and nothing to type. Today the scanner knows English Pokémon cards and some Japanese ones. Any other card can be added by hand with a photo.',
      screen: scan,
    },
    {
      title: 'An estimate for each card',
      text: 'See an estimated value for ungraded cards in great condition, and tell a first print from a later one. If you know better, enter your own value.',
      screen: screen(
        'value',
        'The page of one card, with separate estimates for a first print and a later print.',
        1379
      ),
    },
    {
      title: 'Binders that match your binders',
      text: 'Take a picture of a binder page and every card gets its pocket. Look for a card in the app, then open the real binder to the right page.',
      screen: binder,
    },
  ],
  features: [
    {
      title: 'Card identification',
      text: 'When two cards look the same, you see them side by side and pick the number printed on yours.',
    },
    {
      title: 'Your whole collection',
      text: 'There’s no limit on cards or binder pages, and you can export the list for free at any time.',
    },
    {
      title: 'Treasure Hunt',
      text: 'Say which cards you’re after and show the app a pile. It speaks up when it sees one.',
    },
    {
      title: 'Card Memories',
      text: 'Keep who you traded with, where it happened and a photo of the day you pulled it.',
    },
    {
      title: 'Cards on no list',
      text: 'Photograph a promo, a baseball card or one a cousin drew, and it sits with the rest.',
    },
    {
      title: 'Friends',
      text: 'Compare how many new cards you found this week. Friends see values only if you share them.',
    },
  ],
  faq: [
    {
      question: 'When can I download Holo Guru?',
      answer:
        'It’s coming soon to the App Store and Google Play. The download links will be on the official website.',
    },
    {
      question: 'Which cards can it recognize?',
      answer:
        'English Pokémon cards and some Japanese Pokémon cards today. You can add any other card yourself, by name or with a photo.',
    },
    {
      question: 'How accurate are the values?',
      answer:
        'They’re estimates for ungraded cards in great condition. Edition, language and condition all change a price, so check recent sales before you trade or sell.',
    },
    {
      question: 'Are my photos uploaded when I scan?',
      answer:
        'No. Your phone recognizes the card, and scanning doesn’t upload your photos to Holo Guru. The privacy policy has the details.',
    },
  ],
  links: {
    website: 'https://hologuru.app',
    support: 'https://hologuru.app/support',
    privacy: 'https://hologuru.app/privacy',
    terms: 'https://hologuru.app/terms',
    deleteAccount: 'https://hologuru.app/delete-account',
  },
  supportEmail: 'support@hologuru.app',
  social: [
    {
      network: 'TikTok',
      handle: '@hologuru.app',
      url: 'https://www.tiktok.com/@hologuru.app',
    },
    {
      network: 'Instagram',
      handle: '@hologuru.app',
      url: 'https://www.instagram.com/hologuru.app/',
    },
    {
      network: 'YouTube',
      handle: 'Holo Guru',
      url: 'https://www.youtube.com/channel/UC3lzaOj7S_tVdoaSycUakQQ',
    },
  ],
  notice:
    'Holo Guru is independent. Card names and pictures belong to the companies that make the cards, and none of them makes or endorses the app.',
  schema: { category: 'LifestyleApplication', operatingSystem: 'iOS, Android' },
};
