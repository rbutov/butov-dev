'use client';

import {
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
  useRef,
  useState,
} from 'react';

export type ShowcaseItem = {
  slug: string;
  name: string;
  style: CSSProperties;
  icon: ReactNode;
  panel: ReactNode;
};

/**
 * Product tabs, joined to the stage below them like tabs in a code editor.
 * Every panel is in the static HTML; the tabs only choose which one shows.
 */
export default function Showcase({ items }: { items: ShowcaseItem[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent) {
    const last = items.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="showcase" style={items[active]!.style}>
      <div
        role="tablist"
        aria-label="Products"
        className="showcase-tabs"
        onKeyDown={onKeyDown}
      >
        {items.map((item, index) => (
          <button
            key={item.slug}
            ref={(node) => {
              tabs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`tab-${item.slug}`}
            aria-controls={`panel-${item.slug}`}
            aria-selected={index === active}
            tabIndex={index === active ? 0 : -1}
            className="showcase-tab"
            onClick={() => setActive(index)}
          >
            {item.icon}
            <span className="showcase-tab-name">{item.name}</span>
          </button>
        ))}
      </div>
      {items.map((item, index) => (
        <div
          key={item.slug}
          role="tabpanel"
          id={`panel-${item.slug}`}
          aria-labelledby={`tab-${item.slug}`}
          hidden={index !== active}
          className="showcase-panel"
          data-first={active === 0 || undefined}
          data-last={active === items.length - 1 || undefined}
          style={item.style}
        >
          {item.panel}
        </div>
      ))}
    </div>
  );
}
