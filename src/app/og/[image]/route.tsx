import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { ImageResponse } from 'next/og';

import { getProduct, products } from '~/content/products';
import { site } from '~/content/site';

export const dynamic = 'force-static';
export const dynamicParams = false;

/** /og/default.png and one picture per product, drawn during the build. */
export function generateStaticParams() {
  return ['default', ...products.map(({ slug }) => slug)].map((name) => ({
    image: `${name}.png`,
  }));
}

const Bracket = ({ color, flip }: { color: string; flip?: boolean }) => (
  <svg width="96" height="448" viewBox="0 0 13.355 62.322" fill={color}>
    <path
      d="M0 0H13.355V6.677H6.677V55.645H13.355V62.322H0Z"
      transform={flip ? 'matrix(-1 0 0 1 13.355 0)' : undefined}
    />
  </svg>
);

const copy = {
  width: 800,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
} as const;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ image: string }> }
) {
  const product = getProduct((await params).image.replace(/\.png$/, ''));
  const [font, icon] = await Promise.all([
    readFile(
      join(process.cwd(), 'src/assets/fonts/SchibstedGrotesk-SemiBold.ttf')
    ),
    product &&
      readFile(
        join(process.cwd(), `public/products/${product.slug}/icon.png`),
        'base64'
      ),
  ]);
  const { stage, glow, ink } = product?.theme ?? {
    stage: '#0a0a0c',
    glow: '#26262b',
    ink: '#ffffff',
  };

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 72px',
        backgroundColor: stage,
        backgroundImage: `radial-gradient(ellipse at 50% 0%, ${glow}, ${stage} 70%)`,
        color: ink,
        fontFamily: 'Schibsted Grotesk',
        letterSpacing: '-0.035em',
      }}
    >
      <Bracket color={ink} />
      {product ? (
        <div style={copy}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`data:image/png;base64,${icon}`}
            alt=""
            width={132}
            height={132}
            style={{ borderRadius: 30 }}
          />
          <div
            style={{
              marginTop: 28,
              // Long names get smaller instead of running into the brackets.
              fontSize: Math.min(96, 1450 / product.name.length),
              lineHeight: 1,
            }}
          >
            {product.name}
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 38,
              lineHeight: 1.25,
              textWrap: 'balance',
            }}
          >
            {product.tagline}
          </div>
        </div>
      ) : (
        <div style={copy}>
          <div style={{ fontSize: 76, lineHeight: 1.06, textWrap: 'balance' }}>
            Independent software. Thoughtfully built.
          </div>
          <div style={{ marginTop: 32, fontSize: 36 }}>
            {`${site.operator.name}, ${site.name}`}
          </div>
        </div>
      )}
      <Bracket color={ink} flip />
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [{ name: 'Schibsted Grotesk', data: font, weight: 600 }],
    }
  );
}
