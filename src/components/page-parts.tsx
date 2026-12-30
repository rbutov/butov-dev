import { type ReactNode } from 'react';

export function PageHeader({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="container-page pb-12 pt-14 md:pb-16 md:pt-24">
      <h1 className="display-2 max-w-[16ch]">{title}</h1>
      {children && <div className="lede mt-6">{children}</div>}
    </header>
  );
}

/** A heading on the left and its content on the right, under a hairline. */
export function Row({
  title,
  id,
  children,
}: {
  title: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="row">
      <h2 className="row-title">{title}</h2>
      <div className="row-body">{children}</div>
    </section>
  );
}
