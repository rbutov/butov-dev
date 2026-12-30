import { MoreLink } from '~/components/links';
import { ProductIcon, stageStyle } from '~/components/product-media';
import { type Product, productPath } from '~/content/products';

import Demo from './demo';

/** The idea of a product as something to play with, next to its words. */
export default function DemoSection({
  product,
  linked = false,
  flipped = false,
}: {
  product: Product;
  /** On the home page: name the product and link to it. */
  linked?: boolean;
  flipped?: boolean;
}) {
  if (!product.demo) return null;
  return (
    <section
      className="container-page demo-section"
      data-flipped={flipped || undefined}
    >
      <div className="demo-copy">
        {linked && (
          <p className="mb-6 flex items-center gap-3 font-semibold">
            <ProductIcon product={product} size={40} />
            {product.name}
          </p>
        )}
        <h2 className="display-2">{product.demo.title}</h2>
        <p className="lede mt-5">{product.demo.text}</p>
        <p className="mt-4 text-[13px] text-mute">{product.demo.note}</p>
        {linked && (
          <div className="mt-6">
            <MoreLink href={productPath(product)}>
              About {product.name}
            </MoreLink>
          </div>
        )}
      </div>
      <div className="stage demo-stage" style={stageStyle(product)}>
        <Demo slug={product.slug} />
      </div>
    </section>
  );
}
