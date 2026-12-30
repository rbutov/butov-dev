import { type Metadata, type Viewport } from 'next';
import { JetBrains_Mono, Schibsted_Grotesk } from 'next/font/google';
import { type ReactNode } from 'react';

import '../styles/globals.css';
import '../styles/demos.css';
import JsonLd from '~/components/json-ld';
import SiteFooter from '~/components/site-footer';
import SiteHeader from '~/components/site-header';
import { site } from '~/content/site';
import { siteSchema } from '~/lib/structured-data';
import { pageColors } from '~/lib/theme';

const sans = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-sans' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: '%s | Ruslan Butov' },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.operator.name, url: site.url }],
  creator: site.operator.name,
  publisher: site.operator.name,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  manifest: '/site.webmanifest',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Sets the theme before the first paint, so it never flashes. It also
            colors the browser's bars, which Next.js can't do for a saved theme. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t;try{t=localStorage.getItem('theme')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t;var m=document.createElement('meta');m.name='theme-color';m.content=${JSON.stringify(pageColors)}[t];document.head.append(m)})()`,
          }}
        />
        {/* Without JavaScript the page is light, and these can't work. The
            footer has every link. */}
        <noscript>
          <meta name="theme-color" content={pageColors.light} />
          <style>{`.menu-button,.theme-switch,.demo-bar .button{display:none}`}</style>
        </noscript>
        <JsonLd data={siteSchema} />
      </head>
      <body className="font-sans">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
