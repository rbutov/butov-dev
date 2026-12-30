import { getDownloads, type Product, productPath } from '~/content/products';
import { site } from '~/content/site';

const personId = `${site.url}/#ruslan-butov`;

export const personSchema = {
  '@type': 'Person',
  '@id': personId,
  name: site.operator.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: site.operator.role,
  homeLocation: {
    '@type': 'Place',
    name: site.operator.location,
    address: {
      '@type': 'PostalAddress',
      addressRegion: site.operator.region,
      addressCountry: site.operator.countryCode,
    },
  },
  sameAs: [site.github, site.linkedin, site.appStore, site.googlePlay],
};

export const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    personSchema,
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      inLanguage: 'en-US',
      publisher: { '@id': personId },
    },
  ],
};

/** Marks the About page as the profile of the person behind the site. */
export const profileSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${site.url}/about#profile`,
  url: `${site.url}/about`,
  name: `About ${site.operator.name}`,
  inLanguage: 'en-US',
  isPartOf: { '@id': `${site.url}/#website` },
  mainEntity: personSchema,
};

/** Only facts from the registry: no ratings, and an offer only when it's live. */
export function productSchema(product: Product) {
  const downloads = getDownloads(product);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${site.url}${productPath(product)}#app`,
        name: product.name,
        description: product.summary,
        url: product.links.website,
        mainEntityOfPage: `${site.url}${productPath(product)}`,
        image: `${site.url}/products/${product.slug}/icon.png`,
        applicationCategory: product.schema.category,
        operatingSystem: product.schema.operatingSystem,
        author: personSchema,
        publisher: { '@id': personId },
        ...(downloads.length > 0 && {
          downloadUrl: downloads.map((listing) => listing.url),
          offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
        }),
        ...(product.social && {
          sameAs: product.social.map((link) => link.url),
        }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Products',
            item: `${site.url}/products`,
          },
          { '@type': 'ListItem', position: 2, name: product.name },
        ],
      },
    ],
  };
}
