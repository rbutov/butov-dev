import { type Product, type Screen } from './types';

const screen = (file: string, alt: string): Screen => ({
  file,
  width: 640,
  height: 1391,
  alt,
});
const portfolio = screen(
  'portfolio',
  'A virtual portfolio with its chart for the month and a list of positions.'
);
const chart = screen(
  'chart',
  'A year of Apple’s share price, with the player’s position under it.'
);
const academy = screen(
  'academy',
  'The Academy screen with short lessons about markets and orders.'
);

export const tradingSims: Product = {
  slug: 'tradingsims',
  name: 'TradingSims',
  kind: 'Stock and crypto trading simulator',
  tagline: 'Practice trading with real prices and play money.',
  summary:
    'TradingSims is a trading game with real market prices and virtual cash. Start with $5,000 of play money, build a portfolio and learn how orders work.',
  description: [
    'Start with $5,000 in virtual cash and choose from over 200 stocks, ETFs and crypto pairs. Prices come from real markets and refresh about once a minute.',
    'Read up to five years of price history, place market orders, and set a stop-loss and a take-profit. Limit orders open as your rank grows. Only closed trades move your rating, and virtual cash can’t buy it.',
    'No order ever reaches a real market. There’s nothing to deposit and nothing to withdraw.',
  ],
  audience:
    'People who are curious about investing and want to try it before using real money.',
  mainFeatures:
    'Over 200 stocks, ETFs and crypto pairs, limit orders, lessons, a leaderboard',
  status: 'Coming soon',
  listings: [
    { store: 'App Store', state: 'coming-soon' },
    { store: 'Google Play', state: 'coming-soon' },
  ],
  platforms:
    'iPhone and iPad with iOS or iPadOS 26 or later, and Android 8 or later',
  platformsShort: 'iPhone, iPad, Android',
  price:
    'Free with ads. A Pro subscription and extra virtual cash are optional purchases.',
  theme: { stage: '#d2fb3c', glow: '#efffb0', ink: '#131a02' },
  stage: [chart, portfolio, academy],
  screensNote:
    'App screens with a demo game: the players and results are made up.',
  demo: {
    title: 'Pick your moment',
    text: 'Choose a week to buy and a week to sell, and see what $5,000 of play money turns into.',
    note: 'A small demo for this page. These prices are made up. The app uses real ones.',
  },
  highlights: [
    {
      title: 'Orders that work like the real ones',
      text: 'Buy by dollars or by shares, with a stop-loss and a take-profit if you want them. A higher rank adds limit orders.',
      screen: screen(
        'trade',
        'The order form, buying $500 of NVIDIA with virtual cash.'
      ),
    },
    {
      title: 'Lessons you can use at once',
      text: 'Each lesson takes a few minutes, starting with what a stock is. It ends with a quiz and a practice trade.',
      screen: academy,
    },
    {
      title: 'Ranked by your trades',
      text: 'The leaderboard compares closed trades. Money spent in the app doesn’t count as profit.',
      screen: screen(
        'leaderboard',
        'The leaderboard, with players ranked by trader rating.'
      ),
    },
  ],
  features: [
    {
      title: 'Real market prices',
      text: 'Stocks trade during New York market hours, and crypto trades around the clock.',
    },
    {
      title: 'Five years of history',
      text: 'Look at a day or at five years before you decide.',
    },
    {
      title: 'Your positions explained',
      text: 'See average cost, today’s return and total return for everything you hold.',
    },
    {
      title: 'A daily bonus',
      text: 'Open one safe a day for extra virtual cash. Day seven has the biggest prize.',
    },
  ],
  faq: [
    {
      question: 'Can I lose or win real money?',
      answer:
        'No. Every balance, reward and trade is play money with no cash value, and no order is real. Optional purchases do cost real money, and what you buy can’t be cashed out.',
    },
    {
      question: 'Is it financial advice?',
      answer:
        'No. TradingSims is an educational game. Nothing in it is a recommendation to buy or sell.',
    },
    {
      question: 'When can I download it?',
      answer: 'It’s coming soon to the App Store and Google Play.',
    },
    {
      question: 'Do I need to know how to trade?',
      answer:
        'No. The lessons start with what a stock really is and go on to managing risk.',
    },
  ],
  links: {
    website: 'https://tradingsims.app',
    support: 'https://tradingsims.app/support',
    privacy: 'https://tradingsims.app/privacy',
    terms: 'https://tradingsims.app/terms',
  },
  supportEmail: 'ruslan@butov.dev',
  notice:
    'Play money only. No deposits, no withdrawals, no real trades. Not financial advice.',
  schema: {
    category: 'GameApplication',
    operatingSystem: 'iOS 26 or later, iPadOS 26 or later, Android 8 or later',
  },
};
