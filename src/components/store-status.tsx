import { getDownloads, type Product } from '~/content/products';

import { Button } from './links';

/** Current availability. The filled dot means "you can install it today". */
export function Status({ product }: { product: Product }) {
  return (
    <span
      className="status"
      data-live={getDownloads(product).length > 0 || undefined}
    >
      {product.status}
    </span>
  );
}

/** Store buttons for live listings, then the official website. */
export function ProductActions({ product }: { product: Product }) {
  const downloads = getDownloads(product);
  return (
    <div className="flex flex-wrap gap-3">
      {downloads.map((listing) => (
        <Button key={listing.store} href={listing.url}>
          {listing.store === 'App Store'
            ? 'Get it on the App Store'
            : 'Get it on Google Play'}
        </Button>
      ))}
      <Button
        href={product.links.website}
        variant={downloads.length > 0 ? 'quiet' : 'solid'}
      >
        {new URL(product.links.website).host}
      </Button>
    </div>
  );
}
