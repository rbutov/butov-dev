import Link from 'next/link';

import { type Product, productPath } from '~/content/products';
import { leadTiles } from '~/lib/product-wall';

import { Device, ProductIcon, stageStyle } from './product-media';
import { Status } from './store-status';

/** Products as colored tiles that fill their rows, however many there are. */
export default function ProductWall({
  products,
  priority = false,
}: {
  products: readonly Product[];
  /** The wall is at the top of the page: load its first picture right away. */
  priority?: boolean;
}) {
  const lead = leadTiles(products.length);
  return (
    <ul className="wall" data-odd={products.length % 2 === 1 || undefined}>
      {products.map((product, index) => (
        <li key={product.slug} data-lead={index < lead || undefined}>
          <Link
            href={productPath(product)}
            className="stage wall-tile"
            style={stageStyle(product)}
          >
            <div className="wall-copy">
              <ProductIcon product={product} size={48} />
              <h3>{product.name}</h3>
              <p className="wall-tagline">{product.tagline}</p>
              <p className="wall-status">
                <Status product={product} />
              </p>
            </div>
            <div className="wall-screen">
              <Device
                product={product}
                screen={product.wall ?? product.stage[1]}
                sizes="(min-width: 1024px) 260px, (min-width: 640px) 34vw, 60vw"
                priority={priority && index === 0}
              />
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
