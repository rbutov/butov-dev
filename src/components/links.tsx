import Link from 'next/link';
import { type ReactNode } from 'react';

import { ArrowOut, ArrowRight } from './icons';

const isExternal = (href: string) => href.startsWith('http');

/** A plain anchor for other sites and email, a client-side link for ours. */
export function SmartLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  if (isExternal(href)) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener">
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (href.startsWith('mailto:')) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function Button({
  href,
  variant = 'solid',
  children,
}: {
  href: string;
  variant?: 'solid' | 'quiet';
  children: ReactNode;
}) {
  return (
    <SmartLink href={href} className={`button button-${variant}`}>
      {children}
      {isExternal(href) && <ArrowOut />}
    </SmartLink>
  );
}

/** An underlined link inside running text. */
export function TextLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <SmartLink href={href} className="text-link">
      {children}
    </SmartLink>
  );
}

/** A stand-alone link with an arrow, for the end of a section. */
export function MoreLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <SmartLink href={href} className="more-link">
      {children}
      {isExternal(href) ? <ArrowOut /> : <ArrowRight />}
    </SmartLink>
  );
}
