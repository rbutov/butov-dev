import { type Product, type Screen } from './types';

const screen = (file: string, alt: string, height = 1044): Screen => ({
  file,
  width: 480,
  height,
  alt,
});
const home = screen(
  'home',
  'The home screen for kids: the next lesson, a scan button and a play button.'
);
const lesson = screen(
  'lesson',
  'A practice step. A fox says two turns mixed the cube up, and an arrow shows the way back.'
);
const scan = screen(
  'scan',
  'The scan screen, with a choice of 2×2, 3×3, Pyraminx and Skewb.'
);

export const cubeSolver: Product = {
  slug: 'cube-solver',
  name: 'Cube Solver',
  kind: 'Puzzle cube teacher',
  tagline:
    'Learn to solve the cube on screen, then solve the one in your hands.',
  summary:
    'Cube Solver teaches kids and grown-ups to solve a 3×3 cube, one short lesson at a time. Scan a mixed-up cube and it shows every move back to solved.',
  description: [
    'Cube Solver teaches one beginner method in 28 short lessons. You learn a step on a 3D cube, then do the same step on a real one.',
    'Stuck with a mixed-up cube? Show each side to the camera, and the app guides you one move at a time until it’s solved.',
    'It’s made for kids to use on their own. There’s no account, no chat and no way to post anything, and the lessons work offline.',
  ],
  audience:
    'Kids learning their first cube, the grown-ups helping them, and anyone who never got past one side.',
  mainFeatures:
    '28 lessons, camera scan, guided solving, eight puzzles, offline use',
  status: 'In beta on iPhone',
  listings: [
    { store: 'App Store', state: 'coming-soon' },
    { store: 'Google Play', state: 'coming-soon' },
  ],
  platforms: 'iPhone, in beta. Android is coming.',
  platformsShort: 'iPhone',
  price: 'The beta is free and has no ads.',
  theme: { stage: '#4457ea', glow: '#5668f0', ink: '#ffffff' },
  stage: [home, lesson, scan],
  screensNote: 'Real screens from the iPhone app.',
  demo: {
    title: 'Two turns from solved',
    text: 'Press the button that lights up. Drag the cube to look around it, then mix it up and try again.',
    note: 'A small demo for this page. The app teaches the whole cube, step by step.',
  },
  highlights: [
    {
      title: 'One step at a time',
      text: 'Each lesson has a goal, a few moves to reach it and a hint when you need one. Undo is always one tap away.',
      screen: lesson,
    },
    {
      title: 'Scan the cube you have',
      text: 'The camera reads the colors of a 2×2, a 3×3, a Pyraminx or a Skewb. Lost your place? Scan one side again and carry on.',
      screen: scan,
    },
    {
      title: 'Kid style or grown-up style',
      text: 'Kids get a buddy, arrows and big buttons. Grown-ups get move notation, a timer and more about why a step works.',
      screen: screen(
        'lesson-grown-up',
        'The same practice step in grown-up style, with move notation keys.'
      ),
    },
  ],
  features: [
    {
      title: 'Eight puzzles to play with',
      text: 'Turn, scramble and time cubes from 2×2 to 7×7, plus Pyraminx and Skewb.',
    },
    {
      title: 'The camera stays local',
      text: 'Pictures are read on the phone and thrown away. They’re never saved or sent.',
    },
    {
      title: 'Works offline',
      text: 'Lessons, scanning and solving don’t need the internet.',
    },
    {
      title: 'No account',
      text: 'A first name and a buddy are enough. No email, no password, no age.',
    },
  ],
  faq: [
    {
      question: 'Can I download it now?',
      answer:
        'Not from a store yet. Cube Solver is in beta on iPhone and is coming to the App Store and Google Play.',
    },
    {
      question: 'Which cubes can it solve?',
      answer:
        'It can scan and solve a 2×2, a 3×3 with the classic colors, a Pyraminx and a Skewb. The lessons teach the 3×3.',
    },
    {
      question: 'Is it safe for kids to use alone?',
      answer:
        'It has no chat, no accounts and no ads, and progress stays on the phone. The app can send one anonymous report a day, with counts such as lessons finished and nothing that says who you are. The privacy policy has the details.',
    },
  ],
  links: {
    website: 'https://cubesolver.butov.dev',
    privacy: 'https://cubesolver.butov.dev/privacy',
  },
  supportEmail: 'ruslan@butov.dev',
  notice:
    'Rubik’s Cube is a trademark of its owner. Cube Solver isn’t affiliated with it.',
  schema: { category: 'EducationalApplication', operatingSystem: 'iOS' },
};
