# Hickory Grove Campground & RV Park: website

A React rebuild of [hickorygrovecamp.com](https://hickorygrovecamp.com/) for Sheffield, Illinois. It has a new
layout and scroll animations. Every original page, URL, heading (at the same H1–H6 level), paragraph and image
is kept, and all media is hosted in this repository. See [AUDIT.md](AUDIT.md) for the site audit and the open
items for the owner.

**Stack:** React 19, Vite 8, React Router 8, Motion (animations), Lenis (smooth scroll), lucide-react icons, and
self-hosted Instrument Serif and Onest fonts. Every page is prerendered to static HTML at build time, so the site
runs on any static host, such as GitHub Pages, Netlify, Cloudflare Pages or Vercel.

## Develop

Requires Node 22 or newer.

```powershell
npm ci
```

```powershell
npm run dev
```

- `npm run dev` serves the site at http://localhost:5179.
- `npm run build` builds the client, builds the SSR bundle, and prerenders every route into `dist/`. It also
  writes `404.html`, `sitemap.xml` and `robots.txt`.
- `npm run preview` serves `dist/` at http://localhost:4179.
- `npm run verify:content` checks that every original heading, paragraph, list item, review, label and image is
  on the new pages. CI runs this check on every deploy.

## Where things live

| Path | What |
|---|---|
| `src/data/content.js` | All page copy, verbatim from the original site |
| `src/data/site.js` | Contact details, booking links, navigation, footer |
| `src/routes.js` | URLs, page titles and meta descriptions (the original ones) |
| `src/pages/`, `src/components/` | Page layouts and shared pieces (header, footer, motion helpers, lightbox) |
| `src/styles/` | `base.css` (tokens, type), `components.css`, `pages.css` |
| `public/media/` | Web-ready images (WebP, 2200 px and 760 px) |
| `src/data/media.json` | Image index: original file name → web files and dimensions |
| `_migration/originals/` | Every original media file from the live site, untouched |
| `_migration/expected-content.json` | Snapshot of the original content, used by `verify:content` |

## Replacing or adding photos

1. Put the new file in `_migration/originals/site-assets/`. To replace an existing photo, use its existing file
   name. This matters for the low-resolution gallery photos (see AUDIT.md).
2. Run `npm run migrate:optimize`. It regenerates `public/media/` and `src/data/media.json`.
3. Reference the photo by its file name in `src/data/content.js`.

## Settings (build-time environment variables)

See `.env.example`. On GitHub, set them under **Settings → Secrets and variables → Actions → Variables**.

- `VITE_CONTACT_FORM_ENDPOINT`: where the contact form posts, as JSON. When it is empty, the form opens the
  visitor's email app instead.
- `VITE_GTAG_ID`: optional Google Analytics tag.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`. The workflow builds the site, verifies the content and
publishes to GitHub Pages.

The repository site is served at `https://<owner>.github.io/<repo>/`. To move the real domain over:

1. Add `hickorygrovecamp.com` under **Settings → Pages → Custom domain**.
2. Point the domain's DNS at GitHub Pages.

The build picks up the root path automatically.

The first publish uses `scripts/publish-github.ps1`. It creates the repository, enables Pages, commits and pushes.

## Migration scripts (one-off, already run)

- `npm run migrate:crawl` crawls the live site and downloads all pages and media.
- `npm run migrate:dump` extracts each page's content in document order, for transcription.
- `npm run migrate:optimize` builds the web images from `_migration/originals/`.
