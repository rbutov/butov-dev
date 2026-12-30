import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import test from 'node:test';

// The site's own import style: "~/" for src/, and no file extensions.
registerHooks({
  resolve(specifier, context, next) {
    const url = specifier.startsWith('~/')
      ? new URL(`../../${specifier.slice(2)}`, import.meta.url).href
      : specifier;
    for (const path of [url, `${url}.ts`, `${url}/index.ts`]) {
      try {
        return next(path, context);
      } catch {
        // Try the next spelling.
      }
    }
    return next(specifier, context);
  },
});
const { getNextProduct, products } = await import('./index.ts');

/** @param {string} hex */
function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((at) => {
    const value = parseInt(hex.slice(at, at + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * (r ?? 0) + 0.7152 * (g ?? 0) + 0.0722 * (b ?? 0);
}
/** @param {string} a @param {string} b */
function contrast(a, b) {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return ((light ?? 0) + 0.05) / ((dark ?? 0) + 0.05);
}

test('the owner’s order: Split Guru, Holo Guru, Mahjong Guru, TradingSims', () => {
  assert.deepEqual(
    products.slice(0, 4).map(({ slug }) => slug),
    ['split-guru', 'holo-guru', 'mahjong-guru', 'tradingsims']
  );
});

test('"next product" visits every product once and comes back', () => {
  const seen = new Set();
  let slug = products[0]?.slug ?? '';
  for (let step = 0; step < products.length; step++) {
    seen.add(slug);
    slug = getNextProduct(slug).slug;
  }
  assert.equal(seen.size, products.length);
  assert.equal(slug, products[0]?.slug);
});

for (const product of products) {
  test(`${product.name} is complete`, () => {
    const folder = new URL(
      `../../../public/products/${product.slug}/`,
      import.meta.url
    );
    assert.ok(existsSync(new URL('icon.png', folder)), 'icon.png');
    const files = readdirSync(folder);
    const screens = [
      ...product.stage,
      ...product.highlights.map(({ screen }) => screen),
      ...(product.gallery?.screens ?? []),
      ...(product.wall ? [product.wall] : []),
    ];
    for (const { file, alt } of screens) {
      assert.ok(files.includes(`${file}.webp`), `${file}.webp`);
      assert.ok(files.includes(`${file}-360.webp`), `${file}-360.webp`);
      assert.ok(alt.length > 10, `${file} needs a description`);
    }
    const { stage, glow, ink } = product.theme;
    assert.ok(contrast(ink, stage) >= 4.5, 'ink on stage');
    assert.ok(contrast(ink, glow) >= 4.5, 'ink on glow');
    assert.ok(product.highlights.length >= 2 && product.highlights.length <= 4);
    // Status and listings must tell the same story.
    const live = product.listings.filter(({ state }) => state === 'available');
    for (const { store } of live)
      assert.match(product.status, new RegExp(store));
    if (live.length === 0)
      assert.doesNotMatch(product.status, /on the|available/i);
    const demos = readFileSync(
      new URL('../../components/demos/demo.tsx', import.meta.url),
      'utf8'
    );
    if (product.demo)
      assert.match(demos, new RegExp(`['\n ]${product.slug}['\n ]?:`));
  });
}
