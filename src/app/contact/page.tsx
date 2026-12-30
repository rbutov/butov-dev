import Bracket from '~/components/bracket';
import { TextLink } from '~/components/links';
import { PageHeader, Row } from '~/components/page-parts';
import { products } from '~/content/products';
import { site } from '~/content/site';
import { pageMetadata } from '~/lib/metadata';

export const metadata = pageMetadata({
  title: 'Contact',
  description:
    'Contact Ruslan Butov about business, press, privacy or one of the apps. Email addresses, official websites and official social accounts.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact">
        <p>
          I read this inbox myself. For help with an app, its own support
          address further down is the quickest way.
        </p>
        <a
          href={`mailto:${site.email}`}
          className="address-link mt-10 text-ink"
        >
          <Bracket side="left" />
          {site.email}
          <Bracket side="right" />
        </a>
      </PageHeader>
      <div className="container-page pb-24">
        <Row title="Business inquiries">
          <p>
            For partnerships, press, app store and platform questions, or
            anything about my work, write to{' '}
            <TextLink href={`mailto:${site.email}?subject=Business%20inquiry`}>
              {site.email}
            </TextLink>
            . Please say who you are and which product it’s about.
          </p>
        </Row>
        <Row title="Help with an app">
          <ul className="grid gap-4">
            {products.map((product) => (
              <li
                key={product.slug}
                className="grid gap-x-6 sm:grid-cols-[11rem_1fr]"
              >
                <span className="font-semibold">{product.name}</span>
                <TextLink
                  href={`mailto:${product.supportEmail}?subject=${encodeURIComponent(`${product.name} support`)}`}
                >
                  {product.supportEmail}
                </TextLink>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            The <TextLink href="/support">support directory</TextLink> has help
            pages and answers to common questions.
          </p>
        </Row>
        <Row title="Official websites">
          <ul className="grid gap-4">
            {products.map((product) => (
              <li
                key={product.slug}
                className="grid gap-x-6 sm:grid-cols-[11rem_1fr]"
              >
                <span className="font-semibold">{product.name}</span>
                <TextLink href={product.links.website}>
                  {new URL(product.links.website).host}
                </TextLink>
              </li>
            ))}
          </ul>
        </Row>
        <Row title="Official accounts">
          <ul className="grid gap-4">
            <li className="grid gap-x-6 sm:grid-cols-[11rem_1fr]">
              <span className="font-semibold">Ruslan Butov</span>
              <span className="flex flex-wrap gap-x-5">
                <TextLink href={site.github}>GitHub</TextLink>
                <TextLink href={site.linkedin}>LinkedIn</TextLink>
                <TextLink href={site.appStore}>App Store</TextLink>
              </span>
            </li>
            {products.map(
              (product) =>
                product.social && (
                  <li
                    key={product.slug}
                    className="grid gap-x-6 sm:grid-cols-[11rem_1fr]"
                  >
                    <span className="font-semibold">{product.name}</span>
                    <span className="flex flex-wrap gap-x-5">
                      {product.social.map((link) => (
                        <TextLink key={link.url} href={link.url}>
                          {link.network}
                        </TextLink>
                      ))}
                    </span>
                  </li>
                )
            )}
          </ul>
        </Row>
        <Row title="Who you’re writing to">
          <p>
            {site.operator.name}, independent software developer and publisher,
            San Francisco Bay Area, California, United States. I operate this
            website and the products on it as an individual.
          </p>
        </Row>
      </div>
    </>
  );
}
