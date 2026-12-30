# butov.dev

The website of Ruslan Butov, independent software developer and publisher, at
[butov.dev](https://butov.dev). Built with Next.js, React, TypeScript and
Tailwind CSS. The site exports static HTML and runs on
Vercel without a backend, environment variables or server functions.

## Development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Before publishing:

```sh
npm test
npm run lint
npm run typecheck
npm run build
```

The production files are written to `out/`. To preview the export locally,
run `npx serve out` after building.

## Deployment

The Vercel project imports `rbutov/butov-dev` from GitHub with the Next.js
framework preset and repository root as its root directory. Pushes to `main`
deploy production; pull requests receive preview deployments. No deployment
secrets are needed in GitHub Actions. CI runs the tests, lint, type checks and the static build.
`vercel.json` keeps the text copies of pages that Next.js exports out of search.

## Structure

- `src/content/products/`: one typed file per product, and the list every page
  reads
- `src/content/site.ts`: operator, contact, navigation and open source projects
- `src/app/`: pages, sitemap, robots and social images, all built as static files
- `src/components/demos/`: the playable demo of each product
- `src/components/`, `src/lib/`: interface parts, metadata and structured data
- `src/styles/globals.css`: colors, type and the light and dark themes
- `public/products/`: icons and screens
- `assets/`: the `[b]` brand files

## Documentation

- [Adding a product](docs/ADDING-A-PRODUCT.md)
- [Business verification readiness](docs/VERIFICATION-READINESS.md)

The products' own websites are maintained separately.

## License

This project is open source and available under the [MIT License](LICENSE).
The license doesn't cover product names, icons or screenshots. The Schibsted
Grotesk font in `src/assets/fonts/` has its own
[Open Font License](src/assets/fonts/OFL.txt).
