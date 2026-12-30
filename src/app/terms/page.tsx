import { TextLink } from '~/components/links';
import { PageHeader, Row } from '~/components/page-parts';
import { products } from '~/content/products';
import { site } from '~/content/site';
import { pageMetadata } from '~/lib/metadata';

export const metadata = pageMetadata({
  title: 'Terms of Use',
  description:
    'The terms for using butov.dev, a website by Ruslan Butov, and links to the separate terms of the apps that have them.',
  path: '/terms',
});

// Owner review: see "Legal text" in docs/VERIFICATION-READINESS.md. There is
// no governing-law clause on purpose, because that is the owner's decision.
export default function TermsPage() {
  return (
    <>
      <PageHeader title="Terms of Use">
        <p>
          These terms cover the website butov.dev. Some of my apps have their
          own, linked below. Last updated {site.legalUpdated}.
        </p>
      </PageHeader>
      <div className="container-page prose-page pb-24">
        <Row title="Who you’re dealing with">
          <p>
            butov.dev is operated by {site.operator.name}, an individual
            software developer in the San Francisco Bay Area, California, United
            States. By using the site, you agree to these terms.
          </p>
        </Row>
        <Row title="Using the site">
          <p>
            You can read the site and follow its links for free, without an
            account. Please don’t try to disrupt it, break into it or use it for
            anything unlawful.
          </p>
        </Row>
        <Row title="My apps">
          <p>
            The site describes software that you get elsewhere, such as the App
            Store or Google Play. Using an app is covered by that app’s own
            terms, where it has them, and by the terms of the store. Purchases
            are made in the store, never on this site.
          </p>
          <ul className="mt-5 grid gap-3">
            {products.map(
              (product) =>
                product.links.terms && (
                  <li key={product.slug}>
                    <TextLink href={product.links.terms}>
                      {product.name} terms of use
                    </TextLink>
                  </li>
                )
            )}
          </ul>
        </Row>
        <Row title="Demos">
          <p>
            The playable demos on this site are small examples with made-up
            data. They show an idea, not the whole app. Nothing on this site is
            financial advice.
          </p>
        </Row>
        <Row title="Unreleased products">
          <p>
            Products marked “Coming soon” or “In beta” are still being worked
            on. Their features, prices and dates can change, and I can’t promise
            that each one will be released.
          </p>
        </Row>
        <Row title="Names, pictures and code">
          <p>
            The text, design, app names, icons and screenshots on this site
            belong to me unless stated otherwise. You may quote and link to the
            site. Please ask before reusing its artwork.
          </p>
          <p>
            The source code of this website is available under the{' '}
            <TextLink href={`${site.repository}/blob/main/LICENSE`}>
              MIT License
            </TextLink>
            . That license doesn’t cover my name, logos, app names, icons or
            screenshots.
          </p>
          <p>
            The fonts and a few small icons come from open source projects and
            keep their own licenses. Other names and trademarks belong to their
            owners. Mentioning them doesn’t mean they endorse me or my apps.
          </p>
        </Row>
        <Row title="Links to other sites">
          <p>
            I link to sites I don’t control, such as app stores and social
            networks. Their owners are responsible for what’s on them.
          </p>
        </Row>
        <Row title="No warranty">
          <p>
            I try to keep the site correct and available, but it’s provided “as
            is”, without warranties. To the extent the law allows, I’m not
            liable for losses that come from using this website. Nothing here
            limits rights you have by law.
          </p>
        </Row>
        <Row title="Changes and questions">
          <p>
            I may update these terms and will change the date at the top when I
            do. Questions go to{' '}
            <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>.
          </p>
        </Row>
      </div>
    </>
  );
}
