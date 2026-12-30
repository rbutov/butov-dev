import { productPath, products } from '~/content/products';
import { site } from '~/content/site';
import { shorten } from '~/lib/product-wall';

import Logo from './logo';
import { SmartLink } from './links';

const { shown, more } = shorten(products, 6);

const groups = [
  {
    title: 'Products',
    links: [
      ...shown.map((product) => ({
        href: productPath(product),
        label: product.name,
      })),
      ...(more > 0
        ? [{ href: '/products', label: `All ${products.length} products` }]
        : []),
    ],
  },
  {
    title: 'Studio',
    links: [
      { href: '/development', label: 'Development' },
      { href: '/about', label: 'About' },
      { href: '/contact', label: 'Contact' },
      { href: '/support', label: 'Support' },
    ],
  },
  {
    title: 'Elsewhere',
    links: [
      { href: site.appStore, label: 'App Store' },
      { href: site.googlePlay, label: 'Google Play' },
      { href: site.github, label: 'GitHub' },
      { href: site.linkedin, label: 'LinkedIn' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/privacy', label: 'Privacy Policy' },
      { href: '/terms', label: 'Terms of Use' },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container-page grid gap-12 py-14 lg:grid-cols-[5fr_7fr] lg:py-20">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-5 text-[15px] leading-relaxed text-mute">
            This site is operated by {site.operator.name}, an independent
            software developer and publisher in the San Francisco Bay Area,
            California, United States.
          </p>
          <p className="mt-3 text-[15px]">
            <a href={`mailto:${site.email}`} className="text-link">
              {site.email}
            </a>
          </p>
        </div>
        <nav aria-label="Footer" className="footer-groups">
          {groups.map((group) => (
            <div key={group.title}>
              <h2 className="text-[15px] font-semibold">{group.title}</h2>
              <ul className="mt-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <SmartLink href={link.href} className="footer-link">
                      {link.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="container-page pb-10 text-[13px] leading-relaxed text-mute">
        © 2026 Ruslan Butov. Apple, iPhone and App Store are trademarks of Apple
        Inc. Google Play and Android are trademarks of Google LLC.
      </div>
    </footer>
  );
}
