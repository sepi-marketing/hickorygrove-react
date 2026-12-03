// Step 1 of migration: breadth-first crawl of every internal page of hickorygrovecamp.com, saving rendered HTML,
// then download every media file referenced anywhere (img src/srcset, inline-style and CSS url(), video/poster,
// og:image, linked PDFs) into _migration/originals. The live site is an Elementor snapshot re-hosted on a JS app
// platform: media lives at /site-assets/<hash>.<ext> and an R2 CDN, so there is no WP sitemap / REST API.
// Usage: node scripts/crawl.mjs
import fs from 'node:fs/promises';
import { existsSync, createWriteStream } from 'node:fs';
import path from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

const ROOT = 'https://hickorygrovecamp.com';
const RAW = path.resolve('_migration/raw');
const ORIG = path.resolve('_migration/originals');
const UA = { 'User-Agent': 'Mozilla/5.0 (site-migration)' };
await fs.mkdir(RAW, { recursive: true });
await fs.mkdir(ORIG, { recursive: true });

async function get(url, tries = 3) {
  for (let i = 1; ; i++) {
    try {
      const r = await fetch(url, { headers: UA, redirect: 'follow', signal: AbortSignal.timeout(90000) });
      return { status: r.status, ok: r.ok, url: r.url, text: await r.text(), type: r.headers.get('content-type') || '' };
    } catch (e) {
      if (i >= tries) return { status: 0, ok: false, url, text: '', type: '', err: e.message };
    }
  }
}
const norm = (u) => { const x = new URL(u, ROOT); x.hash = ''; x.search = ''; let p = x.pathname; if (!/\.[a-z0-9]+$/i.test(p) && !p.endsWith('/')) p += '/'; return x.origin + p; };
const slugOf = (u) => new URL(u).pathname.replace(/^\/|\/$/g, '').replace(/\//g, '__') || 'home';
const MEDIA_EXT = /\.(jpe?g|png|gif|webp|avif|svg|mp4|webm|mov|mp3|pdf|ico)$/i;

const pages = new Map();
const media = new Set();
const external = new Set();
const queue = [`${ROOT}/`];
const seen = new Set(queue);

function harvest(html, base) {
  const links = [];
  for (const m of html.matchAll(/\b(?:href|src|poster|data-src|data-bg|data-thumbnail)=["']([^"']+)["']/gi)) links.push(m[1]);
  for (const m of html.matchAll(/property="og:image" content="([^"]+)"/g)) links.push(m[1]);
  // Media paths also appear inside data-settings JSON / hydration payloads (Elementor gallery, slideshows).
  for (const m of html.matchAll(/(?:https:\/\/[a-z0-9.-]+\.r2\.dev)?\/(?:__l5e\/assets-v1\/[0-9a-f-]+|site-assets|lovp_[a-z0-9]+)\/[0-9a-z_]+\.(?:jpe?g|png|gif|webp|avif|svg|mp4|webm|mov|mp3|pdf)/gi)) links.push(m[0]);
  for (const m of html.matchAll(/\b(?:srcset|imagesrcset|data-srcset)=["']([^"']+)["']/gi)) for (const part of m[1].split(',')) links.push(part.trim().split(/\s+/)[0]);
  for (const m of html.matchAll(/url\(\s*(?:&quot;|["'])?([^"')&]+)(?:&quot;|["'])?\s*\)/gi)) links.push(m[1]);
  for (const raw of links) {
    if (!raw || raw.startsWith('data:') || raw.startsWith('#') || /^(mailto|tel|javascript):/i.test(raw)) continue;
    let u;
    try { u = new URL(raw.replace(/&amp;/g, '&'), base); } catch { continue; }
    const clean = u.origin + u.pathname;
    if (MEDIA_EXT.test(u.pathname) && !/^\/assets\//.test(u.pathname)) { media.add(clean); continue; }
    if (u.origin === ROOT) {
      if (/\/(assets|__l5e)\//.test(u.pathname) || /\.(css|js|json|xml|txt)$/i.test(u.pathname)) continue;
      const n = norm(u.href);
      if (!seen.has(n)) { seen.add(n); queue.push(n); }
    } else if (/^https?:$/.test(u.protocol) && !/fonts\.(googleapis|gstatic)/.test(u.host)) external.add(u.href);
  }
}

while (queue.length) {
  const url = queue.shift();
  const r = await get(url);
  const slug = slugOf(url);
  pages.set(url, { url, slug, status: r.status, final: r.url, type: r.type });
  console.log(r.status, url);
  if (!r.ok || !/html/.test(r.type)) continue;
  await fs.writeFile(path.join(RAW, `${slug}.html`), r.text);
  harvest(r.text, url);
}

// Stylesheets referenced by the pages may also carry background images.
for (const f of await fs.readdir(RAW)) {
  if (!f.endsWith('.html')) continue;
  const html = await fs.readFile(path.join(RAW, f), 'utf8');
  for (const m of html.matchAll(/href="(\/assets\/[^"]+\.css)"/g)) {
    const css = await get(ROOT + m[1]);
    if (css.ok) harvest(css.text, ROOT + m[1]);
  }
}

// Download media (keep original remote path so hashed names stay traceable).
const failed = [];
const list = [...media].sort();
await Promise.all(Array.from({ length: 6 }, async () => {
  while (list.length) {
    const url = list.shift();
    const u = new URL(url);
    // /__l5e/assets-v1/<uuid>/<hash>.ext and /site-assets/<hash>.ext are the same file store: key by hash name.
    const base = path.basename(u.pathname);
    const rel = u.origin === ROOT ? (/\/(site-assets|__l5e)\//.test(u.pathname) ? `site-assets/${base}` : base) : `cdn/${base}`;
    const dest = path.join(ORIG, rel);
    if (existsSync(dest)) continue;
    await fs.mkdir(path.dirname(dest), { recursive: true });
    try {
      const res = await fetch(url, { headers: UA, signal: AbortSignal.timeout(180000) });
      if (!res.ok) { failed.push(`${res.status} ${url}`); continue; }
      await pipeline(Readable.fromWeb(res.body), createWriteStream(dest));
    } catch (e) { failed.push(`ERR ${url} ${e.message}`); }
  }
}));

await fs.writeFile(path.join(RAW, '_urls.json'), JSON.stringify([...pages.values()].sort((a, b) => a.url.localeCompare(b.url)), null, 2));
await fs.writeFile('_migration/media-manifest.json', JSON.stringify({ media: [...media].sort(), failed }, null, 2));
await fs.writeFile('_migration/external-links.json', JSON.stringify([...external].sort(), null, 2));
console.log(`pages ${pages.size}, media ${media.size}, failed ${failed.length}, external ${external.size}`);
if (failed.length) console.log(failed.join('\n'));
