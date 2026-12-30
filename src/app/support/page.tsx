import { TextLink } from '~/components/links';
import { PageHeader, Row } from '~/components/page-parts';
import ProductLinks from '~/components/product-links';
import { ProductIcon } from '~/components/product-media';
import { productNames, products } from '~/content/products';
import { site } from '~/content/site';
import { pageMetadata } from '~/lib/metadata';

export const metadata = pageMetadata({
  title: 'Support',
  description: `Get help with ${productNames}. Support addresses, help pages, privacy policies and terms for every app.`,
  path: '/support',
});

export default function SupportPage() {
  return (
    <>
      <PageHeader title="Support">
        <p>
          Pick your app and write to its address. Say which phone you have, what
          you did and what you saw. Never send a password, a sign-in code or
          payment details.
        </p>
        <p className="mt-4">
          <TextLink href="#questions">Common questions</TextLink>
        </p>
      </PageHeader>
      <div className="container-page pb-24">
        <ul className="border-b border-line">
          {products.map((product) => (
            <li key={product.slug} id={product.slug} className="support-row">
              <ProductIcon product={product} size={56} />
              <div>
                <h2 className="text-xl font-semibold tracking-tight">
                  {product.name}
                </h2>
                <p className="mt-0.5 text-[15px] text-mute">{product.kind}</p>
              </div>
              <div className="support-row-links">
                <p>
                  <TextLink
                    href={`mailto:${product.supportEmail}?subject=${encodeURIComponent(`${product.name} support`)}`}
                  >
                    {product.supportEmail}
                  </TextLink>
                </p>
                <ProductLinks product={product} directory />
              </div>
            </li>
          ))}
        </ul>

        <div className="pt-20">
          <Row title="Common questions" id="questions">
            <div className="faq">
              <details>
                <summary>How do I cancel a subscription?</summary>
                <p>
                  Subscriptions belong to the store you paid through. Manage
                  them in{' '}
                  <TextLink href="https://apps.apple.com/account/subscriptions">
                    your Apple subscriptions
                  </TextLink>{' '}
                  or{' '}
                  <TextLink href="https://play.google.com/store/account/subscriptions">
                    your Google Play subscriptions
                  </TextLink>
                  . Deleting an app doesn’t cancel its subscription.
                </p>
              </details>
              <details>
                <summary>How do I get a refund?</summary>
                <p>
                  Apple and Google handle payments and refunds for purchases in
                  their stores. You can ask Apple at{' '}
                  <TextLink href="https://reportaproblem.apple.com">
                    reportaproblem.apple.com
                  </TextLink>{' '}
                  or follow{' '}
                  <TextLink href="https://support.google.com/googleplay/answer/2479637">
                    Google Play’s refund steps
                  </TextLink>
                  .
                </p>
              </details>
              <details>
                <summary>How do I delete my account or data?</summary>
                <p>
                  Each app explains this in its privacy policy or on its support
                  page. If you’re stuck, write to the app’s support address from
                  the email you signed up with.
                </p>
              </details>
              <details>
                <summary>An app isn’t in my store. Why?</summary>
                <p>
                  Some apps are still on their way to the App Store or Google
                  Play. The <TextLink href="/products">products page</TextLink>{' '}
                  shows what’s available now.
                </p>
              </details>
            </div>
          </Row>
          <Row title="Something else">
            <p>
              For questions about this website or about my work, write to{' '}
              <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>.
            </p>
          </Row>
        </div>
      </div>
    </>
  );
}
