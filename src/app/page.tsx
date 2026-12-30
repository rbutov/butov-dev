import Link from 'next/link';

import Bracket from '~/components/bracket';
import EditorWindow from '~/components/editor-window';
import { ArrowRight } from '~/components/icons';
import { Button, MoreLink, TextLink } from '~/components/links';
import {
  Device,
  ProductIcon,
  StageScreens,
  stageStyle,
} from '~/components/product-media';
import Showcase from '~/components/showcase';
import { ProductActions, Status } from '~/components/store-status';
import { flagship, productPath, products } from '~/content/products';
import { site } from '~/content/site';
import { pageMetadata } from '~/lib/metadata';

export const metadata = pageMetadata({
  description: site.description,
  path: '/',
});

const holoGuruPoints = [
  {
    title: 'Scan',
    text: 'Hold a card up to the camera, or lay out a few at once.',
  },
  {
    title: 'Identify',
    text: 'The app names the card and helps you tell apart prints that look the same.',
  },
  {
    title: 'Estimate',
    text: 'See an estimated value where one is available, or enter your own.',
  },
  {
    title: 'Organize',
    text: 'Keep digital binders with the same pages and pockets as the real ones.',
  },
];

const work = [
  {
    title: 'Design',
    text: 'I start with one everyday problem and work out the screens, the words and the name. If a feature doesn’t help, it stays out.',
  },
  {
    title: 'Engineering',
    text: 'I build native iPhone and Android apps, their websites, and the services behind them. The code that ships is the code I maintain.',
  },
  {
    title: 'Publishing and upkeep',
    text: 'I release each app under my own name, answer its support email and keep it working as phones and systems change.',
  },
];

export default function HomePage() {
  return (
    <>
      <section className="container-page pt-10 md:pt-16">
        <div className="grid items-end gap-x-10 gap-y-6 xl:grid-cols-[minmax(0,1fr)_23rem]">
          <h1 className="display-1">
            Independent software. <br className="hidden sm:block" />
            Thoughtfully built.
          </h1>
          <div>
            <p className="max-w-[36rem] text-[1.0625rem] leading-relaxed text-mute">
              I’m Ruslan Butov. I design, develop and publish mobile and web
              apps that make everyday activities simpler, more enjoyable and
              more connected.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="/products">Explore products</Button>
              <Button href="/contact" variant="quiet">
                Contact
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-8 md:mt-10">
          <Showcase
            items={products.map((product, index) => ({
              slug: product.slug,
              name: product.name,
              style: stageStyle(product),
              icon: <ProductIcon product={product} size={32} />,
              panel: (
                <div className="stage showcase-stage">
                  <div className="showcase-copy">
                    <h2 className="display-3">{product.name}</h2>
                    <p className="mt-4 max-w-[26rem] text-lg leading-snug">
                      {product.tagline}
                    </p>
                    <p className="mt-5 text-[15px]">
                      <Status product={product} />
                    </p>
                    <div className="mt-6">
                      <Button href={productPath(product)}>
                        About {product.name}
                      </Button>
                    </div>
                  </div>
                  <StageScreens product={product} priority={index === 0} />
                </div>
              ),
            }))}
          />
        </div>
      </section>

      <section className="container-page section">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <ProductIcon product={flagship} size={64} />
            <h2 className="display-2 mt-6">
              Every card you own, finally in order
            </h2>
            <p className="lede mt-6">
              Holo Guru is for trading card collectors who want to know what
              they have, where it is and roughly what it’s worth.
            </p>
            <dl className="feature-grid mt-10">
              {holoGuruPoints.map((point) => (
                <div key={point.title}>
                  <dt>{point.title}</dt>
                  <dd>{point.text}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10">
              <ProductActions product={flagship} />
            </div>
            <p className="mt-6 text-[15px] text-mute">
              Follow Holo Guru on{' '}
              {flagship.social?.map((link, index, all) => (
                <span key={link.network}>
                  <TextLink href={link.url}>{link.network}</TextLink>
                  {index < all.length - 2
                    ? ', '
                    : index === all.length - 2
                      ? ' and '
                      : '.'}
                </span>
              ))}
            </p>
          </div>
          <div className="stage flagship-stage" style={stageStyle(flagship)}>
            <Device
              product={flagship}
              screen={flagship.stage[0]}
              sizes="(min-width: 1024px) 360px, 70vw"
            />
          </div>
        </div>
        <p className="mt-4 text-[13px] text-mute lg:text-right">
          {flagship.screensNote}
        </p>
      </section>

      <section className="container-page pb-8">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-8">
          <h2 className="display-3">All products</h2>
          <MoreLink href="/products">Compare them in detail</MoreLink>
        </div>
        <ul className="border-b border-line">
          {products.map((product) => (
            <li key={product.slug}>
              <Link href={productPath(product)} className="product-row">
                <ProductIcon product={product} size={56} />
                <h3 className="text-xl font-semibold tracking-tight">
                  {product.name}
                </h3>
                <p className="text-mute max-[899px]:hidden">{product.kind}</p>
                <p className="text-[15px] text-mute">
                  <Status product={product} />
                </p>
                <ArrowRight />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page section">
        <h2 className="display-2 max-w-[18ch]">
          One person, from the first sketch to the support inbox
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
          {work.map((item) => (
            <div key={item.title}>
              <h3 className="text-xl font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2 text-mute">{item.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <MoreLink href="/development">How I build software</MoreLink>
        </div>
      </section>

      <section className="bg-surface">
        <div className="container-page section grid items-center gap-12 lg:grid-cols-[5fr_6fr] lg:gap-20">
          <div>
            <h2 className="display-3">Hi, I’m Ruslan</h2>
            <div className="lede prose-page mt-6">
              <p>
                I’m a software engineer in the San Francisco Bay Area, and I
                make and publish these apps on my own.
              </p>
              <p>
                There’s no team page because there’s no team. When you write
                about an app, the person who built it reads your message.
              </p>
            </div>
            <div className="mt-6">
              <MoreLink href="/about">More about me</MoreLink>
            </div>
          </div>
          <EditorWindow />
        </div>
      </section>

      <section className="container-page section">
        <h2 className="display-3 max-w-[22ch]">
          Need help with an app, or want to talk business?
        </h2>
        <p className="lede mt-5">
          Every app has its own support contact in the{' '}
          <TextLink href="/support">support directory</TextLink>. For anything
          else, write to me.
        </p>
        <a href={`mailto:${site.email}`} className="address-link mt-10">
          <Bracket side="left" />
          {site.email}
          <Bracket side="right" />
        </a>
      </section>
    </>
  );
}
