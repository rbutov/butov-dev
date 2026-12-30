'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { primaryNav } from '~/content/site';

import Logo from './logo';
import ThemeToggle from './theme-toggle';

export default function SiteHeader() {
  const pathname = usePathname();
  // The menu belongs to the page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpenOn(null);
      button.current?.focus();
    };
    const wide = window.matchMedia('(min-width: 768px)');
    const onWide = () => setOpenOn(null);
    window.addEventListener('keydown', onKeyDown);
    wide.addEventListener('change', onWide);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  const links = primaryNav.map(({ href, label }) => {
    const current = pathname === href || pathname.startsWith(`${href}/`);
    return (
      <li key={href}>
        <Link
          href={href}
          aria-current={
            pathname === href ? 'page' : current ? 'true' : undefined
          }
          className="nav-link"
          onClick={() => setOpenOn(null)}
        >
          {label}
        </Link>
      </li>
    );
  });

  return (
    <header className="site-header">
      <div className="container-page flex h-16 items-center gap-6">
        <Logo />
        <nav aria-label="Main" className="ml-auto hidden md:block">
          <ul className="flex gap-1">{links}</ul>
        </nav>
        <div className="ml-auto flex items-center gap-4 md:ml-2">
          <ThemeToggle />
          <button
            ref={button}
            type="button"
            className="menu-button md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            <span className="sr-only">Menu</span>
            <span aria-hidden="true" className="menu-lines" data-open={open} />
          </button>
        </div>
      </div>
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="mobile-menu md:hidden"
      >
        <ul className="container-page py-4">{links}</ul>
      </nav>
    </header>
  );
}
