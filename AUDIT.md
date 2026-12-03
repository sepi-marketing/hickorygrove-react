# hickorygrovecamp.com: site audit and migration notes

Scan date: 3 December 2026. The scan covers the live site at https://hickorygrovecamp.com/ and, for history,
the Wayback Machine copies of its WordPress pages.

## 1. Platform: the live site is no longer WordPress

| | Finding |
|---|---|
| Live site today | A static snapshot of the former WordPress/Elementor pages, served by a JavaScript app host. There is no `wp-admin`, `wp-json` or generator tag. Media is served from `/__l5e/assets-v1/<uuid>/<hash>.ext` and `/site-assets/<hash>.ext`, and the social share image comes from a Cloudflare R2 bucket. |
| Earlier site (Wayback) | WordPress 6.8.1 with Elementor 3.29.1, WP Rocket 3.18.3 and Site Kit by Google (Google Analytics `G-PSPT0GD8KR`). |
| Analytics today | None. The snapshot loads no Google tag. |
| Booking | An external BookMySites widget (`hg.bookmysites.com`). The redesign links to it unchanged. |

Because the live files are renamed to hashes, every media file is keyed by its hash. Where the Wayback copies
reveal the original WordPress file name, it is recorded in `_migration/original-filenames.json` (11 files).

## 2. What was copied

| Item | Count | Where |
|---|---|---|
| Pages, including two duplicates | 10 | Raw HTML in `_migration/raw/` (local only) |
| Unique pages | 8 | Home, About, Amenities, Rates, Policies, Area Attractions, Gallery, Contact |
| Media files (photos, logo, favicon, share image) | 53 | Originals, byte for byte: `_migration/originals/` (committed) |
| Web-ready images | 53 entries / 111 files | `public/media/` (WebP at 2200 px and 760 px; transparent PNGs kept as PNG) |
| Video | 0 | The live site has no video. |
| Web fonts | 8 woff2 | Not reused. The redesign uses self-hosted Instrument Serif and Onest. |
| External links | 10 | `_migration/external-links.json` (booking, RV LIFE, IL DNR, Princeton Tourism, Owen Lovejoy, Facebook, Google Maps) |

**Content check.** `npm run verify:content` compares every heading (at its original H1–H6 level), paragraph,
list item, review, accordion title, form label and image of each original page with the new prerendered page.
It also runs in CI on every deploy. Current result: **232 original items checked, 0 problems**.

## 3. URLs

All eight page URLs are unchanged. The live site also served two duplicate copies of pages, which are now
redirects (marked `noindex`) to the canonical page:

| Old duplicate | Now goes to |
|---|---|
| `/rates/` | `/hickory-grove-camp-rates/` |
| `/area-attractions/` | `/attractions-near-hickory-grove-camp/` |

Internal links that pointed at the duplicates (for example the home page's "2026 RATES" card) now point straight
at the canonical page.

The live host also answers `/<page>/site-import-inline/` with a 404. This comes from a leftover reference in
the snapshot and is not a real page.

## 4. Things to fix or ask the owner

**Needs the owner**

1. **Gallery photos are tiny.** The 31 gallery images on the live site are 207 px thumbnails. The WordPress
   uploads in the Wayback Machine are the same size, and the full-size originals were never archived. The
   redesign shows them as they are, but they look soft in the lightbox. *Ask the owner for the original photos*
   and drop them in to replace the thumbnails (same file names, then `npm run migrate:optimize`).
2. **Contact form delivery.** GitHub Pages cannot send email. Until `VITE_CONTACT_FORM_ENDPOINT` is set (for
   example Formspree or Web3Forms, or `api/contact.js` on a host that runs functions), the form opens the
   visitor's email app with the message pre-filled to happycamper@hickorygrovecamp.com.
3. **Seasonal notices.** "Our Bathhouse doesn't open until May 1st" (Amenities) and "Reservations for the 2027
   season open on January 2nd , 2027" (Rates) are kept exactly as written. Update them as the season changes.
4. **Typos kept as written,** because the copy had to stay identical. Fix them only with the owner's approval:
   - "A is a fun family stop…" (Paxton's Corner Coop, Area Attractions)
   - "January 2nd , 2027" (stray space before the comma)
   - "We stayed over month…" (a home-page review)
5. **Stock photo.** `hickory-explore.jpg` (home page "Explore" section) looks like a stock image rather than a
   photo of the campground.
6. **Analytics.** If the owner still wants Google Analytics, set `VITE_GTAG_ID` (the old WordPress tag was
   `G-PSPT0GD8KR`).

**Changed on purpose**

- **Footer social icons.** The live footer shows several social icons, but only Facebook links anywhere. The
  others were dead icons and were dropped.
- **Review photo.** Rodney's review has no photo on the live site. The new card shows his initials instead.
- **Rates, Gallery and Contact had no H1.** Each now has an H1 page title, as the other pages already did.
  Every original heading keeps its original level.
- **Copyright line.** It was an H2 on the live site and is now a normal paragraph, so it no longer counts as a
  heading.
- **Rates tabs.** The rates were in an accordion that hid most prices. They are now all-visible cards, with
  quick-jump chips that track the scroll position. Every price and line of text is unchanged.
- **Policies image.** The page uses the 1536 px version of the same photo (from the live page's own
  `srcset`) instead of the smaller default.
- **One home-page image** (`9a5a4b42fd80ebaf.png`) had black letterbox bars baked into the file. They are
  trimmed in the web copy. The original stays untouched in `_migration/originals/`.

## 5. SEO and technical

- Every page is prerendered to static HTML, so the content is visible without JavaScript and to search engines.
- Page titles and meta descriptions are the live ones.
- Canonical URLs, Open Graph and Twitter tags, `sitemap.xml` and `robots.txt` are generated at build time.
- The home page carries Campground JSON-LD: address, geo-coordinates, phone and reviews.
- All images have width and height set, are lazy-loaded below the fold, and are served as responsive WebP.
- Images in the original order that had no alt text now have descriptive alt text.
- Accessibility: a skip link, visible focus styles, and reduced-motion support (animations and smooth scrolling
  switch off when the device asks for less motion). The built-in accessibility panel offers text size,
  grayscale, high/negative contrast, light background, underlined links and a readable font.
- The Google map loads only on click, so the page sets no Google cookies until the visitor asks for the map.
