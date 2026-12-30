import Link from 'next/link';

import { MoreLink, SmartLink, TextLink } from '~/components/links';
import { PageHeader, Row } from '~/components/page-parts';
import {
  ProductIcon,
  StageScreens,
  stageStyle,
} from '~/components/product-media';
import ProductLinks from '~/components/product-links';
import { ProductActions, Status } from '~/components/store-status';
import { productPath, products } from '~/content/products';
import { openSource, site } from '~/content/site';
import { pageMetadata } from '~/lib/metadata';

export const metadata = pageMetadata({
  title: 'Products',
  description:
    'Apps by Ruslan Butov: Holo Guru, Mahjong Guru, Split Guru, TradingSims and Cube Solver. See what each one does, who it’s for and where to get it.',
  path: '/products',
});

export default function ProductsPage() {
  return (
    <>
      <PageHeader title="Products">
        <p>
          I design, build and publish every app on this page. Each one has its
          own website, support contact and privacy policy.
        </p>
      </PageHeader>

      <div className="container-page grid gap-20 md:gap-28">
        {products.map((product, index) => (
          <article
            key={product.slug}
            id={product.slug}
            className="grid items-start gap-8 lg:grid-cols-[7fr_5fr] lg:gap-14"
          >
            <Link
              href={productPath(product)}
              className="stage block"
              style={stageStyle(product)}
              tabIndex={-1}
              aria-hidden="true"
            >
              <StageScreens product={product} priority={index === 0} />
            </Link>
            <div>
              <div className="flex items-center gap-4">
                <ProductIcon product={product} size={64} />
                <div>
                  <h2 className="text-3xl font-semibold tracking-tight">
                    <Link href={productPath(product)}>{product.name}</Link>
                  </h2>
                  <p className="text-[15px] text-mute">
                    <Status product={product} />
                  </p>
                </div>
              </div>
              <p className="mt-5">{product.summary}</p>
              <dl className="facts mt-6">
                <dt>For</dt>
                <dd>{product.audience}</dd>
                <dt>Main features</dt>
                <dd>{product.mainFeatures}</dd>
                <dt>Runs on</dt>
                <dd>{product.platforms}</dd>
                <dt>Price</dt>
                <dd>{product.price}</dd>
              </dl>
              <div className="mt-7">
                <ProductActions product={product} />
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-1">
                <MoreLink href={productPath(product)}>
                  About {product.name}
                </MoreLink>
                <ProductLinks product={product} />
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="container-page pb-24 pt-24 md:pt-32">
        <Row title="How the apps are paid for">
          <div className="prose-page">
            <p>
              The apps are free to download. Some show ads, and some offer an
              optional one-time purchase or a subscription. Each product page
              says which.
            </p>
            <p>
              Payments go through Apple’s App Store and Google Play. I don’t
              sell anything on this website or ask for payment details here.
            </p>
          </div>
        </Row>
        <Row title="Where to find them">
          <p>
            Apps that have been released are listed on my{' '}
            <TextLink href={site.appStore}>App Store developer page</TextLink>.
            The others are in development, and their official websites already
            describe what they do.
          </p>
        </Row>
        <Row title="Open source">
          <p className="mb-6 text-mute">
            I also publish free color themes for Visual Studio Code.
          </p>
          <div className="feature-grid">
            {openSource.map((item) => (
              <div key={item.name}>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <p className="!mt-2 text-[15px]">
                  <SmartLink href={item.href} className="text-link">
                    VS Code Marketplace
                  </SmartLink>{' '}
                  <SmartLink href={item.source} className="text-link ml-3">
                    Source
                  </SmartLink>
                </p>
              </div>
            ))}
          </div>
        </Row>
      </div>
    </>
  );
}
