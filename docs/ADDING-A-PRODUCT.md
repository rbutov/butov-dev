# Adding a product

Each product is one typed file plus a folder of pictures. The home page,
product pages, support directory, contact page, footer, editor window, legal
link lists, sitemap, social images and structured data all read the same list.

## Before you start

This repository and website are public. Add a product only when:

- it is already public, or you have decided to announce it here;
- every claim can be checked on its website or store page;
- the pictures are already public, and contain no customer data;
- it has its own published privacy policy.

Leave out anything you can't confirm. Don't add ratings, download counts, prices
or release dates from memory.

## 1. Add the pictures

Create `public/products/<slug>/`:

| File                | Size                                        |
| ------------------- | ------------------------------------------- |
| `icon.png`          | 256 × 256 px, square corners or transparent |
| `<screen>.webp`     | 640 px wide                                 |
| `<screen>-360.webp` | the same picture, 360 px wide               |

You need at least three screens. Tall pictures appear inside a phone; a picture
whose height is 1.5 times its width or less appears as a plain tile.

With [`cwebp`](https://developers.google.com/speed/webp/docs/cwebp):

```sh
cwebp -q 82 -resize 640 0 home.png -o home.webp
cwebp -q 78 -resize 360 0 home.png -o home-360.webp
```

## 2. Describe the product

Copy an existing file in `src/content/products/`, such as `split-guru.ts`, and
change every field. `types.ts` explains each one. Some that matter most:

- `slug` is the address, `/products/<slug>`. Don't change it after publishing.
- `status` and `listings` must match the stores today. An `available` listing
  needs its store URL, and the page then shows a download button.
- `theme` holds the stage colors. `ink` must reach a 4.5:1 contrast on both
  `stage` and `glow`.
- `stage` is exactly three screens: left, centre, right.
- `width` and `height` are the real pixel size of the 640 px file.
- `highlights` has two to four entries.
- `wall` picks another picture for the product wall. Without it, the wall shows
  the centre of the stage.
- `alt` says what the picture shows.
- `links.privacy` is required. Leave out `support` or `terms` if the page
  doesn't exist; support then uses `supportEmail`.

## 3. Add a demo, if the idea fits one

Each product page can have a small playable demo. It's optional: without one,
the page goes straight to the highlights.

1. Build it in `src/components/demos/`, with its rules in a plain `.ts` file so
   they can be tested.
2. Add it to the list in `demo.tsx` under the product's slug.
3. Add `demo: { title, text, note }` to the product's file. The note says that
   it's a demo and what in it is made up.

A demo must work with a keyboard and by touch, and stay still when the device
asks for less motion.

## 4. Add it to the list

Import the product in `src/content/products/index.ts` and place it in
`products`. The order there is the order on the whole site.

The site is built for a long list, so nothing else needs to change:

| Place                                      | What it shows                        |
| ------------------------------------------ | ------------------------------------ |
| Tabs on the home page                      | The first 5                          |
| Demos on the home page                     | The first 2, if they have one        |
| Product wall on the home page              | Up to 8, or 9 if that is all of them |
| `/products`, support, contact, legal pages | Everything                           |
| Footer, editor window                      | Up to 6, or 7 if that is all of them |

The wall fills its rows for any number of products.

## 5. Check it

```sh
npm test
npm run lint
npm run typecheck
npm run build
npx serve out
```

Then look at `/`, `/products`, `/products/<slug>`, `/support` and
`/og/<slug>.png` on a phone-sized and a wide window, in light and dark. Open
every link once.

## When a product launches

1. Change its listing to `{ store, state: 'available', url }`. The download
   button and structured data follow from it.
2. Update `status`, `price`, `platforms` and the FAQ about downloading.
3. Check that the store page's developer name, support link and privacy link
   agree with this site.
