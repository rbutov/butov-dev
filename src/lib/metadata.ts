import { type Metadata } from 'next';

import { site } from '~/content/site';

/** Title, description, canonical address and social preview of one page. */
export function pageMetadata({
  title,
  description,
  path,
  image = 'default',
  imageAlt = 'Ruslan Butov. Independent software. Thoughtfully built.',
}: {
  title?: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
}): Metadata {
  const socialTitle = title ? `${title} | Ruslan Butov` : site.title;
  const images = [
    { url: `/og/${image}.png`, width: 1200, height: 630, alt: imageAlt },
  ];
  return {
    ...(title && { title }),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: 'en_US',
      url: path,
      title: socialTitle,
      description,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images,
    },
  };
}
