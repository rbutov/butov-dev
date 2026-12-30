import { type Product, type Screen } from './types';

const board: Screen = {
  file: 'board',
  width: 640,
  height: 1240,
  alt: 'A mahjong board in the Lantern layout, with the Midnight tiles.',
};
const home: Screen = {
  file: 'home',
  width: 640,
  height: 1243,
  alt: 'The home screen with a large Play button, the daily board and free play.',
};
const levels: Screen = {
  file: 'levels',
  width: 640,
  height: 1240,
  alt: 'The list of levels, each with its layout and stars.',
};

const store = (n: number, caption: string): Screen => ({
  file: `store-${n}`,
  width: 640,
  height: 1390,
  alt: `App Store picture: ${caption}`,
  caption,
});

export const mahjongGuru: Product = {
  slug: 'mahjong-guru',
  name: 'Mahjong Guru',
  kind: 'Mahjong solitaire game',
  tagline: 'Calm mahjong solitaire with large tiles and no clock.',
  summary:
    'Mahjong Guru is classic mahjong solitaire made to be calm and easy to read. The tiles are large, there’s no clock, and every board can be solved.',
  description: [
    'Take matching tiles in pairs until the board is clear. Mahjong Guru keeps the classic rules and leaves out the hurry. There’s no timer, undo never runs out, and the board waits exactly as you left it.',
    'Every board is dealt from a solution, so there’s always a way through. When you’re stuck, a hint or a shuffle gets you moving again.',
    'It plays without an account and without a connection.',
  ],
  audience:
    'Anyone who likes a quiet puzzle, including players who want large, high-contrast tiles.',
  mainFeatures:
    '100 levels, a daily board, 26 layouts, four tile sets, hints and endless undo',
  status: 'On the App Store and Google Play',
  listings: [
    {
      store: 'App Store',
      state: 'available',
      url: 'https://apps.apple.com/us/app/mahjong-guru-solitaire/id6850850912',
    },
    {
      store: 'Google Play',
      state: 'available',
      url: 'https://play.google.com/store/apps/details?id=app.mahjongguru',
    },
  ],
  platforms: 'iPhone and iPad with iOS 16 or later, and Android 8 or later',
  platformsShort: 'iPhone, iPad, Android',
  price:
    'Free with ads. Remove ads is an optional one-time purchase, not a subscription.',
  languages: 'English, Russian and Simplified Chinese',
  theme: { stage: '#0d4a45', glow: '#1b7265', ink: '#f3efe2' },
  stage: [home, board, levels],
  screensNote: 'Previews from mahjongguru.app, in the winter look.',
  demo: {
    title: 'Clear the table',
    text: 'Match two of a kind. A tile is free when nothing lies on it and its left or right side is open.',
    note: 'A small demo for this page. The game has 26 layouts, and every board can be solved.',
  },
  highlights: [
    {
      title: 'Every board can be solved',
      text: 'So can every shuffle. The game also tells you when no pair is left, so you never search for nothing.',
      screen: board,
    },
    {
      title: 'Levels, a daily board and free play',
      text: 'Play 100 levels that slowly get harder, then keep going. There’s one new board a day for everyone, and new tiles whenever you want them.',
      screen: levels,
    },
  ],
  features: [
    {
      title: '26 layouts',
      text: 'From the small Terrace to the classic Turtle. Wide ones suit a tablet or a phone held sideways.',
    },
    {
      title: 'Tiles your eyes like',
      text: 'Clear Print has large numbers and doesn’t rely on color. It’s free from the start.',
    },
    {
      title: 'Endless undo',
      text: 'Go back as far as you like, right to the first move. It never costs a star.',
    },
    {
      title: 'Built for accessibility',
      text: 'It works with screen readers, follows your setting for less motion and offers even larger tiles.',
    },
    {
      title: 'No ads during a board',
      text: 'Ads can appear between boards, or when you choose to watch one for a hint. There are no banners.',
    },
    {
      title: 'Quiet sound',
      text: 'Soft effects, gentle music and light vibration. Each has its own switch.',
    },
  ],
  gallery: {
    title: 'On the App Store',
    screens: [
      store(1, 'Relax, one pair at a time'),
      store(2, 'Big tiles, easy on the eyes'),
      store(3, 'Quick eyes get a cheer'),
      store(4, 'A fresh board every day'),
      store(5, 'Make it your own'),
      store(6, '100 levels and beyond'),
      store(7, '26 layouts to explore'),
      store(8, 'Every board can be solved'),
    ],
  },
  faq: [
    {
      question: 'Is it free?',
      answer:
        'Yes, with ads between some boards. Remove ads is one purchase that takes away every ad and gives you endless hints and shuffles.',
    },
    {
      question: 'Is it on Android?',
      answer:
        'Yes. It’s on Google Play for phones and tablets with Android 8 or later.',
    },
    {
      question: 'Does it work offline?',
      answer:
        'Yes. You don’t need an account or a connection, and every match is saved as you make it.',
    },
    {
      question: 'Is this four-player mahjong?',
      answer:
        'No, it’s mahjong solitaire: one player matching pairs of tiles until the board is clear.',
    },
  ],
  links: {
    website: 'https://mahjongguru.app',
    support: 'https://mahjongguru.app/support',
    privacy: 'https://mahjongguru.app/privacy',
  },
  supportEmail: 'support@mahjongguru.app',
  schema: {
    category: 'GameApplication',
    operatingSystem: 'iOS 16 or later, iPadOS 16 or later, Android 8 or later',
  },
};
