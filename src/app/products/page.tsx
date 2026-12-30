import { MoreLink, SmartLink, TextLink } from '~/components/links';
import { PageHeader, Row } from '~/components/page-parts';
import ProductLinks from '~/components/product-links';
import { ProductIcon } from '~/components/product-media';
import ProductWall from '~/components/product-wall';
import { ProductActions, Status } from '~/components/store-status';
import { productNames, productPath, products } from '~/content/products';
import { openSource, site } from '~/content/site';
import { pageMetadata } from '~/lib/metadata';

export const metadata = pageMetadata({
  title: 'iPhone and Android apps',
  description: `Apps by Ruslan Butov: ${productNames}. See what each one does, who it’s for and where to get it.`,
  path: '/products',
});

export default function ProductsPage() {
  return (
    <>
      <PageHeader title="Products">
        <p>
          I design, build and publish every app on this page. Each one has a
          website, a support contact and a privacy policy.
        </p>
      </PageHeader>

      <div className="container-page">
        <h2 className="sr-only">All products</h2>
        <ProductWall products={products} priority />
      </div>

      <section className="container-page pt-20 md:pt-28">
        <h2 className="display-3 pb-8">Side by side</h2>
        <div className="compare">
          {products.map((product) => (
            <details key={product.slug} id={product.slug}>
              <summary>
                <ProductIcon product={product} size={44} />
                <span className="compare-name">
                  <span className="font-semibold">{product.name}</span>
                  <span className="text-[15px] text-mute">{product.kind}</span>
                </span>
                <span className="compare-status">
                  <Status product={product} />
                </span>
              </summary>
              <div className="compare-body">
                <dl className="facts">
                  <dt>For</dt>
                  <dd>{product.audience}</dd>
                  <dt>Main features</dt>
                  <dd>{product.mainFeatures}</dd>
                </dl>
                <dl className="facts">
                  <dt>Runs on</dt>
                  <dd>{product.platforms}</dd>
                  <dt>Price</dt>
                  <dd>{product.price}</dd>
                </dl>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:col-span-2">
                  <ProductActions product={product} />
                  <MoreLink href={productPath(product)}>
                    About {product.name}
                  </MoreLink>
                  <ProductLinks product={product} />
                </div>
              </div>
            </details>
          ))}
        </div>
      </section>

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
            Apps that have been released are listed on my developer pages on the{' '}
            <TextLink href={site.appStore}>App Store</TextLink> and{' '}
            <TextLink href={site.googlePlay}>Google Play</TextLink>. The others
            are in development, and their official websites already describe
            what they do.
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
