import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import test from 'node:test';

// The site's own import style: "~/" for src/, and no file extensions.
registerHooks({
  resolve(specifier, context, next) {
    const url = specifier.startsWith('~/')
      ? new URL(`../${specifier.slice(2)}`, import.meta.url).href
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
const { products, getDownloads, productPath } =
  await import('../content/products/index.ts');
const { site } = await import('../content/site.ts');
const { pageMetadata } = await import('./metadata.ts');
const { productSchema, profileSchema, siteSchema } =
  await import('./structured-data.ts');
const { default: sitemap } = await import('../app/sitemap.ts');

test('the sitemap lists every page once', () => {
  const app = new URL('../app/', import.meta.url);
  const pages = readdirSync(app, { recursive: true })
    .map(String)
    .filter((file) => /(^|\/)page\.tsx$/.test(file) && !file.includes('['))
    .map((file) => new URL(file.replace(/\/?page\.tsx$/, ''), site.url).href);
  const expected = [
    ...pages,
    ...products.map((product) => new URL(productPath(product), site.url).href),
  ];
  assert.deepEqual(
    sitemap()
      .map(({ url }) => url)
      .sort(),
    expected.sort()
  );
});

test('a page points search and social previews at the same address', () => {
  const page = pageMetadata({ title: 'T', description: 'D', path: '/terms' });
  assert.equal(page.alternates?.canonical, '/terms');
  assert.equal(page.openGraph?.url, '/terms');
  assert.equal(page.openGraph?.title, 'T | Ruslan Butov');
});

test('search results have room for the product and site descriptions', () => {
  for (const { name, summary } of products)
    assert.ok(summary.length <= 160, `${name}: ${summary.length}`);
  assert.ok(site.description.length <= 160);
});

test('structured data offers only what a store has', () => {
  for (const product of products) {
    const [app] = productSchema(product)['@graph'];
    const live = getDownloads(product).map(({ url }) => url);
    assert.equal('offers' in app, live.length > 0, product.name);
    assert.deepEqual('downloadUrl' in app ? app.downloadUrl : [], live);
    assert.equal(
      app.operatingSystem.includes('iPadOS'),
      product.platforms.includes('iPad'),
      product.name
    );
  }
  // The operator is an individual, and both graphs describe the same one.
  for (const person of [profileSchema.mainEntity, siteSchema['@graph'][0]]) {
    assert.ok(person && 'jobTitle' in person);
    assert.equal(person['@type'], 'Person');
    assert.equal(person['@id'], `${site.url}/#ruslan-butov`);
    assert.equal(person.name, site.operator.name);
  }
});

test('only the text copies of pages are kept out of search', () => {
  const { headers } = JSON.parse(
    readFileSync(new URL('../../vercel.json', import.meta.url), 'utf8')
  );
  assert.equal(headers.length, 1);
  assert.deepEqual(headers[0].headers, [
    { key: 'X-Robots-Tag', value: 'noindex' },
  ]);
  // A new public text file needs a decision: exclude it from the rule or not.
  const text = readdirSync(new URL('../../public/', import.meta.url), {
    recursive: true,
  })
    .map(String)
    .filter((file) => file.endsWith('.txt'));
  assert.deepEqual(text, ['app-ads.txt']);
  const source = new RegExp(`^${headers[0].source}$`);
  for (const path of ['/about.txt', '/index.txt', '/products/robots.txt'])
    assert.match(path, source);
  for (const path of ['/robots.txt', '/app-ads.txt', '/', '/about'])
    assert.doesNotMatch(path, source);
});
