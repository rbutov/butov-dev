import { type Product } from '~/content/products';

import { SmartLink } from './links';

/** Support and legal pages on the product's own website. */
export default function ProductLinks({
  product,
  directory = false,
}: {
  product: Product;
  /** Set in the support directory, where the fallback would link to itself. */
  directory?: boolean;
}) {
  const { support, privacy, terms, deleteAccount } = product.links;
  const links = [
    ...(support || !directory
      ? [{ label: 'Support', href: support ?? `/support#${product.slug}` }]
      : []),
    { label: 'Privacy policy', href: privacy },
    ...(terms ? [{ label: 'Terms of use', href: terms }] : []),
    ...(deleteAccount
      ? [{ label: 'Delete account', href: deleteAccount }]
      : []),
  ];
  return (
    <ul className="flex flex-wrap gap-x-5 text-[15px] text-mute">
      {links.map((link) => (
        <li key={link.label}>
          <SmartLink href={link.href} className="text-link inline-block py-1.5">
            <span className="sr-only">{product.name} </span>
            {link.label}
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}
