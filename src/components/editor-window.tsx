import Link from 'next/link';

import { productPath, products } from '~/content/products';
import { site } from '~/content/site';
import { shorten } from '~/lib/product-wall';

import WindowControls from './window-controls';

const withoutScheme = (url: string) => url.replace('https://', '');

const Key = ({ children }: { children: string }) => (
  <span className="syntax-property">{children}</span>
);

function Text({ value, href }: { value: string; href?: string }) {
  return (
    <span className="syntax-string">
      &apos;
      {href ? (
        <Link href={href} className="profile-link">
          {value}
        </Link>
      ) : (
        value
      )}
      &apos;
    </span>
  );
}

/** The site's original front page: a profile in a small code editor. */
export default function EditorWindow() {
  const { shown, more } = shorten(products, 6);
  return (
    <div className="editor-window">
      <div className="flex h-10 items-center gap-3 px-4">
        <WindowControls />
        <span aria-hidden="true" className="editor-file">
          profile.ts
        </span>
      </div>
      <div className="editor-surface">
        <code>
          <span className="editor-line">
            <span className="syntax-keyword">export const</span>{' '}
            <Key>profile</Key> {'= {'}
          </span>
          <span className="editor-line pl-[2ch]">
            <Key>name</Key>: <Text value={site.operator.name} />,
          </span>
          <span className="editor-line pl-[2ch]">
            <Key>location</Key>: <Text value="San Francisco Bay Area" />,
          </span>
          <span className="editor-line pl-[2ch]">
            <Key>position</Key>: <Text value="Senior Software Engineer" />,
          </span>
          <span className="editor-line pl-[2ch]">
            <Key>publishes</Key>: [
          </span>
          {shown.map((product) => (
            <span key={product.slug} className="editor-line pl-[4ch]">
              <Text value={product.name} href={productPath(product)} />,
            </span>
          ))}
          {more > 0 && (
            <span className="editor-line pl-[4ch] text-[color:var(--code-comment)]">
              {'// '}
              <Link href="/products" className="profile-link">
                and {more} more
              </Link>
            </span>
          )}
          <span className="editor-line pl-[2ch]">],</span>
          <span className="editor-line pl-[2ch]">
            <Key>github</Key>:{' '}
            <Text value={withoutScheme(site.github)} href={site.github} />,
          </span>
          <span className="editor-line pl-[2ch]">
            <Key>linkedin</Key>:{' '}
            <Text value={withoutScheme(site.linkedin)} href={site.linkedin} />,
          </span>
          <span className="editor-line">
            <span className="editor-caret">{'}'}</span>;
          </span>
        </code>
      </div>
    </div>
  );
}
