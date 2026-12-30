import Link from 'next/link';
import { notFound } from 'next/navigation';

import Bracket from '~/components/bracket';
import DemoSection from '~/components/demos/demo-section';
import { ArrowRight } from '~/components/icons';
import JsonLd from '~/components/json-ld';
import { SmartLink, TextLink } from '~/components/links';
import { Row } from '~/components/page-parts';
import ProductLinks from '~/components/product-links';
import {
  Device,
  ProductIcon,
  ScreenImage,
  StageScreens,
  stageStyle,
} from '~/components/product-media';
import { ProductActions, Status } from '~/components/store-status';
import {
  getNextProduct,
  getProduct,
  productPath,
  products,
} from '~/content/products';
import { pageMetadata } from '~/lib/metadata';
import { productSchema } from '~/lib/structured-data';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) return {};
  return pageMetadata({
    title: `${product.name}: ${product.kind.toLowerCase()}`,
    description: product.summary,
    path: productPath(product),
    image: product.slug,
    imageAlt: `${product.name}. ${product.tagline}`,
  });
}

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const next = getNextProduct(product.slug);

  return (
    <article>
      <JsonLd data={productSchema(product)} />

      <header className="container-page pt-6 md:pt-10">
        <Link
          href="/products"
          className="text-link inline-block py-2 text-[15px] text-mute"
        >
          All products
        </Link>
        <div className="mt-6 grid items-end gap-x-10 gap-y-7 lg:grid-cols-[minmax(0,1fr)_28.5rem]">
          <div>
            <ProductIcon product={product} size={84} />
            <h1 className="display-1 mt-6">{product.name}</h1>
          </div>
          <div>
            <p className="text-xl leading-snug">{product.tagline}</p>
            <p className="mt-3 text-[15px] text-mute">
              <Status product={product} />
            </p>
            <div className="mt-5">
              <ProductActions product={product} />
            </div>
          </div>
        </div>
      </header>

      <div className="container-page mt-10 md:mt-14">
        <div className="stage" style={stageStyle(product)}>
          <StageScreens product={product} priority />
        </div>
        {product.screensNote && (
          <p className="mt-3 text-[13px] text-mute">{product.screensNote}</p>
        )}
      </div>

      <section className="container-page section grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-20">
        <div className="prose-page max-w-[40rem] text-[1.1875rem] leading-relaxed">
          <h2 className="sr-only">What it is</h2>
          {product.description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <dl className="facts self-start">
          <dt>For</dt>
          <dd>{product.audience}</dd>
          <dt>Runs on</dt>
          <dd>{product.platforms}</dd>
          {product.listings.map((listing) => (
            <div key={listing.store} className="contents">
              <dt>{listing.store}</dt>
              <dd>
                {listing.state === 'available' ? (
                  <TextLink href={listing.url}>Available now</TextLink>
                ) : (
                  'Coming soon'
                )}
              </dd>
            </div>
          ))}
          <dt>Price</dt>
          <dd>{product.price}</dd>
          {product.languages && (
            <>
              <dt>Languages</dt>
              <dd>{product.languages}</dd>
            </>
          )}
          <dt>Developer</dt>
          <dd>
            <TextLink href="/about">Ruslan Butov</TextLink>
          </dd>
        </dl>
      </section>

      <DemoSection product={product} />

      <div
        className="container-page highlights"
        data-count={product.highlights.length}
      >
        {product.highlights.map((highlight) => (
          <section key={highlight.title}>
            <div className="stage highlight-stage" style={stageStyle(product)}>
              <Device
                product={product}
                screen={highlight.screen}
                sizes="(min-width: 1024px) 300px, 66vw"
              />
            </div>
            <h2 className="mt-6 text-2xl font-semibold leading-tight tracking-tight">
              {highlight.title}
            </h2>
            <p className="mt-2 max-w-[34rem] text-mute">{highlight.text}</p>
          </section>
        ))}
      </div>

      <section className="container-page section">
        <h2 className="display-3">Also in {product.name}</h2>
        <div className="feature-grid mt-10 lg:!grid-cols-3">
          {product.features.map((feature) => (
            <div key={feature.title}>
              <h3 className="text-lg">{feature.title}</h3>
              <p>{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      {product.gallery && (
        <section className="pb-20 md:pb-28">
          <h2 className="display-3 container-page mb-8">
            {product.gallery.title}
          </h2>
          <ul className="gallery" tabIndex={0} aria-label="Screenshots">
            {product.gallery.screens.map((screen) => (
              <li key={screen.file}>
                <ScreenImage
                  product={product}
                  screen={screen}
                  sizes="(min-width: 768px) clamp(13rem, 21vw, 17rem), min(72vw, 19rem, max(34vh, 13rem, 36vw))"
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="container-page pb-20">
        <Row title="Questions">
          <div className="faq">
            {product.faq.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </Row>
        <Row title="Support and legal">
          <p>
            Write to{' '}
            <TextLink
              href={`mailto:${product.supportEmail}?subject=${encodeURIComponent(`${product.name} support`)}`}
            >
              {product.supportEmail}
            </TextLink>{' '}
            for help with {product.name}. These documents are on its own website
            and apply to the app.
          </p>
          <div className="mt-3">
            <ProductLinks product={product} />
          </div>
        </Row>
        {product.social && (
          <Row title={`Follow ${product.name}`}>
            <ul>
              {product.social.map((link) => (
                <li key={link.network} className="py-1.5">
                  {link.network}:{' '}
                  <SmartLink href={link.url} className="text-link">
                    {link.handle}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </Row>
        )}
        <Row title="Who makes it">
          <div className="prose-page">
            <p>
              {product.name} is designed, developed and published by Ruslan
              Butov, an independent software developer in the San Francisco Bay
              Area, California.
            </p>
            {product.notice && <p className="text-mute">{product.notice}</p>}
          </div>
        </Row>
        <Link
          href={productPath(next)}
          className="stage next-product"
          style={stageStyle(next)}
        >
          <Bracket side="left" />
          <ProductIcon product={next} size={64} />
          <span>
            <span className="block text-[15px]">Next product</span>
            <span className="display-3 block">{next.name}</span>
          </span>
          <ArrowRight className="ml-auto h-7 w-7" />
          <Bracket side="right" />
        </Link>
      </div>
    </article>
  );
}
