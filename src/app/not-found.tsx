import { type Metadata } from 'next';

import Bracket from '~/components/bracket';
import { Button } from '~/components/links';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="container-page section flex min-h-[70svh] flex-col items-start justify-center">
      <p className="address-link" aria-hidden="true">
        <Bracket side="left" />
        404
        <Bracket side="right" />
      </p>
      <h1 className="display-3 mt-10">
        There’s nothing between these brackets
      </h1>
      <p className="lede mt-4">
        The page may have moved, or the address has a typo in it.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/">Go to the home page</Button>
        <Button href="/products" variant="quiet">
          See products
        </Button>
      </div>
    </section>
  );
}
