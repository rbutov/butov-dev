import Link from 'next/link';

import { MoreLink } from '~/components/links';
import { PageHeader, Row } from '~/components/page-parts';
import { ProductIcon } from '~/components/product-media';
import { productPath, products } from '~/content/products';
import { pageMetadata } from '~/lib/metadata';
import { shorten } from '~/lib/product-wall';

export const metadata = pageMetadata({
  title: 'How I build iPhone, Android and web apps',
  description:
    'How Ruslan Butov designs, builds, publishes and maintains independent apps in Swift, Kotlin and TypeScript, from the first idea to customer support.',
  path: '/development',
});

const activities = [
  {
    title: 'Mobile apps',
    text: 'I build for iPhone, iPad and Android, and treat each as its own platform. An app should feel at home on the phone it runs on.',
  },
  {
    title: 'iOS and Android development',
    text: 'Swift and SwiftUI on Apple devices, Kotlin and Jetpack Compose on Android. Where it makes sense, both share the rules underneath.',
  },
  {
    title: 'Web apps',
    text: 'Product websites, support pages and browser tools in TypeScript, React and Next.js. This site is one of them, and its source is public.',
  },
  {
    title: 'Software architecture',
    text: 'I decide what runs on the phone and what needs a server. I prefer to keep things on the device and working offline when they can be.',
  },
  {
    title: 'Product design and engineering',
    text: 'Interface, copy, motion and code are one job here, done by the same person.',
  },
  {
    title: 'Cloud services and backend',
    text: 'Accounts, sync and live data, for the apps that need them. An app that can do without a server doesn’t get one.',
  },
  {
    title: 'Publishing and maintenance',
    text: 'Store listings, review, releases, privacy documents, support and updates, for as long as an app is available.',
  },
];

const steps = [
  {
    title: 'Find a real annoyance',
    text: 'A closet of unsorted cards. A dinner bill nobody wants to split. A cube that’s been scrambled for years.',
  },
  {
    title: 'Build the core first',
    text: 'The scan, the board or the split has to work well before anything else gets added around it.',
  },
  {
    title: 'Test on real devices',
    text: 'An app isn’t ready until it works on a phone in someone’s hand. Cube Solver is at this step now, in beta on iPhone.',
  },
  {
    title: 'Publish and stay',
    text: 'The app goes out under my name. Support email comes to me, and so does the job of fixing what people report.',
  },
];

const { shown } = shorten(products, 8);

export default function DevelopmentPage() {
  return (
    <>
      <PageHeader title="How I build software">
        <p>
          I make and publish my own apps. I do the design, the engineering, the
          release and the support, so everything on this page goes into products
          you can see on this site.
        </p>
      </PageHeader>
      <div className="container-page pb-24">
        <Row title="What I do">
          <div className="feature-grid">
            {activities.map((item) => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </Row>
        <Row title="From an idea to the store">
          <ol className="grid gap-8">
            {steps.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[2.5rem_1fr]">
                <span
                  aria-hidden="true"
                  className="font-mono text-[15px] leading-[1.7] text-mute"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-1 text-mute">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Row>
        <Row title="Who it’s for">
          <p>
            People, not companies. The apps are for friends at a restaurant
            table, card collectors, puzzle players, first-time investors
            practicing with play money, and kids learning to solve a cube.
          </p>
        </Row>
        <Row title="What came out of it">
          <ul className="grid sm:grid-cols-2">
            {shown.map((product) => (
              <li key={product.slug}>
                <Link
                  href={productPath(product)}
                  className="group flex items-center gap-4 py-2.5"
                >
                  <ProductIcon product={product} size={40} />
                  <span>
                    <span className="font-semibold group-hover:underline">
                      {product.name}
                    </span>
                    <span className="block text-[15px] text-mute">
                      {product.kind}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4">
            <MoreLink href="/products">See all products</MoreLink>
          </div>
        </Row>
      </div>
    </>
  );
}
