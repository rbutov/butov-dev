/** Facts about the site and its operator. Every page reads them from here. */
export const site = {
  name: 'butov.dev',
  url: 'https://butov.dev',
  title: 'Ruslan Butov, independent software developer and publisher',
  description:
    'I design, develop and publish mobile and web apps for collectors, players, friends and learners. Independent software from the San Francisco Bay Area.',
  operator: {
    name: 'Ruslan Butov',
    role: 'Independent Software Developer & Publisher',
    location: 'San Francisco Bay Area, California, USA',
    region: 'California',
    country: 'United States',
    countryCode: 'US',
  },
  email: 'ruslan@butov.dev',
  appStore: 'https://apps.apple.com/us/developer/ruslan-butov/id1526717651',
  googlePlay: 'https://play.google.com/store/apps/developer?id=Ruslan+Butov',
  github: 'https://github.com/rbutov',
  linkedin: 'https://linkedin.com/in/rbutov',
  repository: 'https://github.com/rbutov/butov-dev',
  legalUpdated: 'December 30, 2026',
} as const;

export const primaryNav = [
  { href: '/products', label: 'Products' },
  { href: '/development', label: 'Development' },
  { href: '/about', label: 'About' },
  { href: '/support', label: 'Support' },
  { href: '/contact', label: 'Contact' },
] as const;

export const openSource = [
  {
    name: 'The Islands Theme',
    description:
      'Dark, light and Darcula themes for Visual Studio Code, inspired by JetBrains Islands.',
    href: 'https://marketplace.visualstudio.com/items?itemName=butov-dev.the-islands-theme',
    source: 'https://github.com/rbutov/vscode-the-islands-theme',
  },
  {
    name: 'New UI Dark Theme',
    description:
      'A quiet dark theme for Visual Studio Code, inspired by the JetBrains New UI.',
    href: 'https://marketplace.visualstudio.com/items?itemName=butov-dev.new-ui-dark-theme',
    source: 'https://github.com/rbutov/vscode-new-ui-dark-theme',
  },
] as const;
