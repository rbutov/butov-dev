'use client';

import dynamic from 'next/dynamic';
import { type ComponentType } from 'react';

// Each demo is its own file, so a page only loads the one it shows.
const demos: Record<string, ComponentType> = {
  'split-guru': dynamic(() => import('./split-bill')),
  'holo-guru': dynamic(() => import('./holo-card')),
  'mahjong-guru': dynamic(() => import('./mahjong-board')),
  tradingsims: dynamic(() => import('./trade-chart')),
  'cube-solver': dynamic(() => import('./cube')),
};

export default function Demo({ slug }: { slug: string }) {
  const Component = demos[slug];
  return Component ? <Component /> : null;
}
