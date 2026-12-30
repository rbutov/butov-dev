import { TextLink } from '~/components/links';
import { PageHeader, Row } from '~/components/page-parts';
import { products } from '~/content/products';
import { site } from '~/content/site';
import { pageMetadata } from '~/lib/metadata';

export const metadata = pageMetadata({
  title: 'Privacy Policy',
  description:
    'What butov.dev does and doesn’t collect, who hosts it, how email is handled, and where to find the privacy policy of each app.',
  path: '/privacy',
});

// Owner review: see "Legal text" in docs/VERIFICATION-READINESS.md. Update
// this page before adding analytics, forms, embeds or any other third party.
export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy Policy">
        <p>
          This website has no accounts, forms, ads, analytics or cookies. This
          page covers butov.dev only. Last updated {site.legalUpdated}.
        </p>
      </PageHeader>
      <div className="container-page prose-page pb-24">
        <Row title="Who runs this website">
          <p>
            butov.dev is operated by {site.operator.name}, an independent
            software developer in the San Francisco Bay Area, California, United
            States. You can reach me at{' '}
            <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>.
          </p>
        </Row>
        <Row title="What I collect">
          <p>
            I don’t use analytics, track visits, build profiles, sell personal
            information or share it for advertising. The host processes some
            technical data to deliver pages, described below. There’s no
            tracking to turn off, so the site works the same if your browser
            sends a Do Not Track or Global Privacy Control signal.
          </p>
          <p>
            If you use the light and dark switch, your browser remembers the
            choice in its local storage on your device. It isn’t sent anywhere.
            Clearing the site’s data in your browser removes it.
          </p>
          <p>
            The playable demos run in your browser, and I don’t record what you
            do in them. A demo may load another picture from this website as you
            play.
          </p>
        </Row>
        <Row title="Hosting">
          <p>
            The site is hosted by Vercel. Like any web host, Vercel processes
            technical data to deliver pages and keep the service secure, such as
            your IP address, browser type, the page requested and the time. See{' '}
            <TextLink href="https://vercel.com/legal/privacy-notice">
              Vercel’s privacy notice
            </TextLink>
            .
          </p>
          <p>
            Fonts and pictures are served from this website, so opening a page
            doesn’t contact any company besides the host.
          </p>
        </Row>
        <Row title="Email">
          <p>
            If you write to me, I receive your address and whatever you include,
            through my email provider. I use it to answer you and keep it only
            as long as I need it for that conversation or to meet a legal
            obligation. Please don’t send passwords or payment details.
          </p>
        </Row>
        <Row title="Links to other sites">
          <p>
            This website links to app stores, social networks and the websites
            of my apps. Once you follow a link, the other site’s own policy
            applies.
          </p>
        </Row>
        <Row title="Your choices">
          <p>
            You can ask me what I hold about you, such as an email conversation,
            and ask me to correct or delete it. Write to{' '}
            <TextLink href={`mailto:${site.email}?subject=Privacy%20request`}>
              {site.email}
            </TextLink>
            . Depending on where you live, the law may give you further rights.
          </p>
        </Row>
        <Row title="Children">
          <p>
            This website is for a general audience and doesn’t knowingly collect
            information from children.
          </p>
        </Row>
        <Row title="Policies for my apps">
          <p>
            Every app has its own privacy policy. It’s the one that applies when
            you use that app or its website.
          </p>
          <ul className="mt-5 grid gap-3">
            {products.map((product) => (
              <li key={product.slug}>
                <TextLink href={product.links.privacy}>
                  {product.name} privacy policy
                </TextLink>
              </li>
            ))}
          </ul>
        </Row>
        <Row title="Changes">
          <p>
            If the site starts doing something this page doesn’t describe, I’ll
            update the page first and change the date at the top.
          </p>
        </Row>
      </div>
    </>
  );
}
