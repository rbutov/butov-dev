import { listNames } from '~/lib/product-wall';

import { cubeSolver } from './cube-solver';
import { holoGuru } from './holo-guru';
import { mahjongGuru } from './mahjong-guru';
import { splitGuru } from './split-guru';
import { tradingSims } from './tradingsims';
import { type Product } from './types';

export type { Product, Screen, StoreListing } from './types';

/**
 * Every public product, in the order the site shows them.
 * The home page, product pages, support directory, sitemap and social images
 * all read this list. See docs/ADDING-A-PRODUCT.md.
 */
export const products: readonly Product[] = [
  splitGuru,
  holoGuru,
  mahjongGuru,
  tradingSims,
  cubeSolver,
];

/** "Split Guru, Holo Guru and more", for page descriptions. */
export const productNames = listNames(products.map(({ name }) => name));

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getNextProduct(slug: string): Product {
  const index = products.findIndex((product) => product.slug === slug);
  return products[(index + 1) % products.length]!;
}

/** The live store listings, for download buttons. */
export function getDownloads(product: Product) {
  return product.listings.filter((listing) => listing.state === 'available');
}

export function productPath(product: Product) {
  return `/products/${product.slug}`;
}
