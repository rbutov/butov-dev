import { type Product, type Screen } from './types';

const step = (file: string, alt: string): Screen => ({
  file: `step-${file}`,
  width: 640,
  height: 674,
  alt,
});
const table: Screen = {
  file: 'table',
  width: 640,
  height: 1266,
  alt: 'A shared table with four friends around a bill of $88.56 that adds up.',
};

export const splitGuru: Product = {
  slug: 'split-guru',
  name: 'Split Guru',
  kind: 'Restaurant bill splitter',
  tagline: 'Split a restaurant bill in a minute, right at the table.',
  summary:
    'Split Guru splits a restaurant bill at the table. Scan the receipt, let everyone pick what they had on their own phone, and see exactly what each person owes.',
  description: [
    'One slip, four people, and everyone had something different. Split Guru reads the receipt, checks that it adds up and lets each person tap their own dishes.',
    'Tax, service and discounts follow what each person had, and the shares always add up to the bill, to the cent. Then everyone adds their own tip.',
    'After the first sign-in it works without a signal. Friends’ phones connect to your table nearby.',
  ],
  audience:
    'Friends, couples and groups who eat out together and want to pay for what they had.',
  mainFeatures:
    'Receipt scanning, picking items together, tax and tip shares, offline use, chats',
  status: 'Coming soon',
  listings: [
    { store: 'App Store', state: 'coming-soon' },
    { store: 'Google Play', state: 'coming-soon' },
  ],
  platforms: 'iPhone with iOS 17 or later. Android is on its way.',
  platformsShort: 'iPhone, Android',
  price:
    'Free with ads and three bill scans a month. Split Guru Premium is an optional subscription with unlimited scans and no ads.',
  languages: 'English, Russian, Ukrainian and Belarusian',
  theme: { stage: '#2cc0b2', glow: '#8eeadf', ink: '#04302c' },
  stage: [
    step('scan', 'A restaurant receipt inside the camera’s scanning frame.'),
    table,
    step('shares', 'Four people with their shares and tips.'),
  ],
  screensNote: 'Previews from splitguru.app, with an example bill.',
  demo: {
    title: 'Who had the pasta?',
    text: 'Tap a name to say who ate what. Everyone’s share updates as you go, tax included, and the shares always add up to the bill.',
    note: 'A small demo for this page, with the example bill from splitguru.app.',
  },
  highlights: [
    {
      title: 'Scan the receipt',
      text: 'Point the camera at the bill. A long one can take a few photos, and the app joins them without losing or doubling an item.',
      screen: step(
        'scan',
        'A restaurant receipt inside the camera’s scanning frame.'
      ),
    },
    {
      title: 'Everyone picks their own',
      text: 'Friends join your table from their phones, nearby or with a code, and tap what they had. A shared dish can be split evenly or 2\u00a0to\u00a01.',
      screen: step(
        'pick',
        'A dish shared by four people, one shared by two, and a choice of tips.'
      ),
    },
    {
      title: 'See who owes what',
      text: 'Each share includes its part of tax and service. Everyone chooses their own tip, and the total still matches the bill.',
      screen: step(
        'shares',
        'Four people with their shares and tips, adding up to $101.62.'
      ),
    },
  ],
  features: [
    {
      title: 'Works with no signal',
      text: 'After the first sign-in you can scan, check and split in airplane mode.',
    },
    {
      title: 'Exact to the cent',
      text: 'The app checks that the items add up to the total before anyone picks.',
    },
    {
      title: 'Easy to correct',
      text: 'Tap any item or price to fix it. You can also type the whole bill in.',
    },
    {
      title: 'Chats with friends',
      text: 'Talk one to one or in groups, and share photos from the evening.',
    },
    {
      title: 'Saved bills stay on your phone',
      text: 'They aren’t kept in a cloud account. On iPhone, scan sharing and AI reading can send receipt photos and text. Both are on until you turn them off.',
    },
    {
      title: 'Joining is free',
      text: 'Joining a table, typing a bill in and splitting have no limit.',
    },
  ],
  faq: [
    {
      question: 'When can I download Split Guru?',
      answer:
        'It’s coming soon to the App Store for iPhone. Android is on its way.',
    },
    {
      question: 'Does Split Guru move money?',
      answer:
        'No. It works out who owes what, and doesn’t move or hold money. How you settle up is up to you.',
    },
    {
      question: 'Does everyone need the app?',
      answer:
        'No. One phone can scan and split the bill for the table. Friends who have the app can join and pick their own items.',
    },
    {
      question: 'What does the free version include?',
      answer:
        'Three bill scans a month, with the option to watch a short video for another. Joining, typing a bill in, splitting and chatting have no limit.',
    },
  ],
  links: {
    website: 'https://splitguru.app',
    support: 'https://splitguru.app/support',
    privacy: 'https://splitguru.app/privacy',
    terms: 'https://splitguru.app/terms',
  },
  supportEmail: 'support@splitguru.app',
  schema: {
    category: 'LifestyleApplication',
    operatingSystem: 'iOS 17 or later',
  },
};
