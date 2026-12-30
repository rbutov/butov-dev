import EditorWindow from '~/components/editor-window';
import JsonLd from '~/components/json-ld';
import { TextLink } from '~/components/links';
import { Row } from '~/components/page-parts';
import { site } from '~/content/site';
import { pageMetadata } from '~/lib/metadata';
import { profileSchema } from '~/lib/structured-data';

export const metadata = pageMetadata({
  title: 'About the developer',
  description:
    'Ruslan Butov is an independent software developer and publisher in the San Francisco Bay Area, California. Meet the person behind the apps.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={profileSchema} />
      <header className="container-page grid items-center gap-12 pb-20 pt-14 md:pt-24 lg:grid-cols-[6fr_6fr] lg:gap-16">
        <div>
          <h1 className="display-2">Ruslan Butov</h1>
          <p className="lede mt-6">
            Independent software developer and publisher in the San Francisco
            Bay Area, California.
          </p>
          <p className="mt-6 max-w-[34rem]">
            I design, build and publish mobile and web apps, and I answer the
            email about them too.
          </p>
        </div>
        <EditorWindow />
      </header>
      <div className="container-page pb-24">
        <Row title="What I make">
          <div className="prose-page">
            <p>
              I like software that takes a small, familiar hassle and makes it
              pleasant: sharing a dinner bill, sorting a card collection,
              learning to solve a cube.
            </p>
            <p>
              I work on a few apps at a time and look after all of them myself.
              That keeps them focused, because every feature I add is one I have
              to maintain.
            </p>
          </div>
        </Row>
        <Row title="How I think about it">
          <div className="feature-grid">
            <div>
              <h3>Useful on the first try</h3>
              <p>
                You should get something out of an app before it asks you for
                anything.
              </p>
            </div>
            <div>
              <h3>Your data is yours</h3>
              <p>
                What can stay on your phone stays there. What can’t is explained
                in plain words.
              </p>
            </div>
            <div>
              <h3>Honest prices</h3>
              <p>
                Free parts stay useful, and paid parts say what they cost and
                what they add.
              </p>
            </div>
            <div>
              <h3>Readable by everyone</h3>
              <p>
                Large text, clear contrast, screen readers and less motion are
                part of the design.
              </p>
            </div>
          </div>
        </Row>
        <Row title="Background">
          <div className="prose-page">
            <p>
              I’m a senior software engineer. I write Swift and Kotlin for
              phones, and TypeScript, React and Next.js for the web, along with
              the backend services my apps need.
            </p>
            <p>
              Some of my work is open source, including two color themes for
              Visual Studio Code. You’ll find it on{' '}
              <TextLink href={site.github}>GitHub</TextLink>. My professional
              history is on <TextLink href={site.linkedin}>LinkedIn</TextLink>.
            </p>
          </div>
        </Row>
        <Row title="Me and my apps">
          <div className="prose-page">
            <p>
              I develop and operate the products on this site as an individual.
              Released apps appear under the name Ruslan Butov on{' '}
              <TextLink href={site.appStore}>the App Store</TextLink> and{' '}
              <TextLink href={site.googlePlay}>Google Play</TextLink>.
            </p>
            <p>
              Each app has its own website and privacy policy, a support address
              and, where it needs them, terms of use. Those documents cover the
              app. The ones on butov.dev cover only this website.
            </p>
          </div>
        </Row>
        <Row title="Get in touch">
          <p>
            Write to{' '}
            <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>, or
            see the <TextLink href="/contact">contact page</TextLink> for the
            right address.
          </p>
        </Row>
      </div>
    </>
  );
}
