import Bracket from '~/components/bracket';
import DemoSection from '~/components/demos/demo-section';
import EditorWindow from '~/components/editor-window';
import { Button, MoreLink, TextLink } from '~/components/links';
import {
  ProductIcon,
  StageScreens,
  stageStyle,
} from '~/components/product-media';
import ProductWall from '~/components/product-wall';
import Showcase from '~/components/showcase';
import { Status } from '~/components/store-status';
import { productPath, products } from '~/content/products';
import { site } from '~/content/site';
import { pageMetadata } from '~/lib/metadata';
import { shorten } from '~/lib/product-wall';

export const metadata = pageMetadata({
  description: site.description,
  path: '/',
});

// The tabs stay few enough to read. The wall below holds the rest.
const featured = products.slice(0, 5);
const wall = shorten(products, 8);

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
            items={featured.map((product, index) => ({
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

      {products.slice(0, 2).map((product, index) => (
        <DemoSection
          key={product.slug}
          product={product}
          linked
          flipped={index % 2 === 1}
        />
      ))}

      <section className="container-page pb-[clamp(4.5rem,8.5vw,7.75rem)]">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-8">
          <h2 className="display-2">Everything I make</h2>
          <MoreLink href="/products">
            {wall.more > 0
              ? `See all ${products.length} products`
              : 'Compare them in detail'}
          </MoreLink>
        </div>
        <ProductWall products={wall.shown} />
      </section>

      <section className="bg-surface">
        <div className="container-page section">
          <div className="grid items-center gap-12 lg:grid-cols-[5fr_6fr] lg:gap-20">
            <div>
              <h2 className="display-2">Hi, I’m Ruslan</h2>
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
          <div className="mt-16 grid gap-10 border-t border-line pt-10 md:grid-cols-3 md:gap-12 lg:mt-24">
            {work.map((item) => (
              <div key={item.title}>
                <h3 className="text-xl font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2 text-mute">{item.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <MoreLink href="/development">How I build software</MoreLink>
          </div>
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
