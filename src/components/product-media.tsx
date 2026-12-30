import { type CSSProperties } from 'react';

import { type Product, type Screen } from '~/content/products';

import Bracket from './bracket';

// Pictures sit in <picture> on purpose: React preloads a bare <img>, and Next.js
// would then load the pictures of every page it only prefetches.

/** The colors of a product, for anything that stands on its stage. */
export function stageStyle({ theme }: Product): CSSProperties {
  return {
    '--stage': theme.stage,
    '--stage-glow': theme.glow,
    '--stage-ink': theme.ink,
  } as CSSProperties;
}

export function ProductIcon({
  product,
  size,
  className = '',
}: {
  product: Product;
  size: number;
  className?: string;
}) {
  return (
    <picture className="contents">
      {/* The name always stands next to the icon, so the picture is silent. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/products/${product.slug}/icon.png`}
        alt=""
        width={size}
        height={size}
        className={`product-icon ${className}`}
      />
    </picture>
  );
}

export function ScreenImage({
  product,
  screen,
  sizes,
  priority = false,
}: {
  product: Product;
  screen: Screen;
  sizes: string;
  priority?: boolean;
}) {
  const path = `/products/${product.slug}/${screen.file}`;
  return (
    <picture className="contents">
      {/* The static export has no image optimizer. Both sizes are in public/. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${path}.webp`}
        srcSet={`${path}-360.webp 360w, ${path}.webp ${screen.width}w`}
        sizes={sizes}
        width={screen.width}
        height={screen.height}
        alt={screen.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
    </picture>
  );
}

/** A screen in a phone, or on a plain tile when it isn't a whole screen. */
export function Device(props: {
  product: Product;
  screen: Screen;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const { className = '', ...image } = props;
  const isPhone = props.screen.height / props.screen.width > 1.5;
  return (
    <div className={`${isPhone ? 'phone' : 'tile'} ${className}`}>
      <ScreenImage {...image} />
    </div>
  );
}

/** The product's three screens between the brackets of the logo. */
export function StageScreens({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const [left, center, right] = product.stage;
  const sizes = '(min-width: 1024px) 264px, (min-width: 640px) 28vw, 46vw';
  return (
    <div className="stage-fit">
      <div className="stage-screens">
        <Bracket side="left" />
        <div className="stage-devices">
          <Device product={product} screen={left} sizes={sizes} />
          <Device
            product={product}
            screen={center}
            sizes={sizes}
            priority={priority}
          />
          <Device product={product} screen={right} sizes={sizes} />
        </div>
        <Bracket side="right" />
      </div>
    </div>
  );
}
