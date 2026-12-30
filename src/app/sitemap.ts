import { type MetadataRoute } from 'next';

import { productPath, products } from '~/content/products';
import { site } from '~/content/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '/',
    '/products',
    ...products.map(productPath),
    '/development',
    '/about',
    '/support',
    '/contact',
    '/privacy',
    '/terms',
  ].map((path) => ({ url: new URL(path, site.url).href }));
}
