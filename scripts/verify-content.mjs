// Checks that every heading (H1–H6, at its original level), paragraph, list item, review, rate-category title,
// form label and image of each original hickorygrovecamp.com page is present on the matching prerendered page
// in dist/. Run after `npm run build`. The originals are snapshotted from the crawl (_migration/raw, local only)
// into _migration/expected-content.json, which is committed so CI can run the same check. Exits 1 on any miss.
import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';

const SNAP = '_migration/expected-content.json';
// Whitespace-insensitive: <br> vs space differences are presentational.
const norm = (s) => (s || '').replace(/[\s ​]+/g, '').toLowerCase();
const SKIP = new Set(['/rates/', '/area-attractions/']); // duplicate URLs of the live site -> now redirects
// Larger size variants of the same photo (from the live page's srcset) that the new pages use instead.
const SAME_IMAGE = { '4547855ec30b97c6.jpg': ['f12fe5abd7f064fc.jpg'] };

function snapshot() {
  const urls = JSON.parse(fs.readFileSync('_migration/raw/_urls.json', 'utf8')).filter((u) => u.status === 200 && /html/.test(u.type));
  const out = {};
  for (const { url, slug } of urls) {
    const route = new URL(url).pathname;
    if (SKIP.has(route)) continue;
    const $o = cheerio.load(fs.readFileSync(`_migration/raw/${slug}.html`, 'utf8'));
    let page = $o('[data-elementor-type="wp-page"]').first();
    if (!page.length) page = $o('#content').first();
    const items = [];
    // Theme page title (H1) sits outside the Elementor content on inner pages.
    $o('h1.entry-title').each((_, h) => items.push({ kind: 'heading', tag: 'h1', t: norm($o(h).text()) }));
    page.find('h1,h2,h3,h4,h5,h6').each((_, h) => { const t = norm($o(h).text()); if (t) items.push({ kind: 'heading', tag: h.tagName, t }); });
    page.find('p, li, blockquote, .elementor-testimonial__text, .elementor-testimonial__name, .elementor-testimonial__title, .elementor-star-rating__title, .elementor-accordion-title, label, button[type=submit]').each((_, el) => {
      if ($o(el).find('p, li').length) return;
      const t = norm($o(el).text()).replace(/\*$/, '');
      if (!t || t.length < 2) return;
      items.push({ kind: 'text', t });
    });
    page.find('img').each((_, i) => {
      const src = $o(i).attr('src') || '';
      if (src && !src.startsWith('data:')) items.push({ kind: 'image', key: path.basename(src.split('?')[0]) });
    });
    page.find('.elementor-gallery-item, a.e-gallery-item').each((_, a) => { const h = $o(a).attr('href'); if (h) items.push({ kind: 'image', key: path.basename(h) }); });
    // De-duplicate (carousel clones repeat every review three times).
    const seen = new Set();
    out[route] = items.filter((it) => { const k = JSON.stringify(it); if (seen.has(k)) return false; seen.add(k); return true; });
  }
  fs.writeFileSync(SNAP, JSON.stringify(out, null, 1));
  return out;
}

const expected = fs.existsSync('_migration/raw/_urls.json') ? snapshot() : JSON.parse(fs.readFileSync(SNAP, 'utf8'));
const media = JSON.parse(fs.readFileSync('src/data/media.json', 'utf8'));
let misses = 0, checked = 0;

for (const [route, items] of Object.entries(expected)) {
  const newHtml = fs.readFileSync(path.join('dist', route, 'index.html'), 'utf8');
  const $n = cheerio.load(newHtml);
  const newText = norm($n('body').text());
  const newHeadings = $n('h1,h2,h3,h4,h5,h6').map((_, h) => `${h.tagName}:${norm($n(h).text())}`).get();
  const report = [];
  for (const it of items) {
    checked++;
    if (it.kind === 'heading') {
      if (!newText.includes(it.t)) report.push(`MISSING ${it.tag}: ${it.t}`);
      else if (!newHeadings.some((x) => x.startsWith(it.tag + ':') && x.includes(it.t))) report.push(`LEVEL   ${it.tag} not kept for: ${it.t}`);
    } else if (it.kind === 'text') {
      if (!newText.includes(it.t)) report.push(`MISSING text: ${it.t.slice(0, 120)}`);
    } else {
      const keys = [it.key, ...(SAME_IMAGE[it.key] || [])];
      const found = keys.some((k) => { const local = media[k]?.src?.split('/').pop(); return local && newHtml.includes(local.replace(/\.webp$/, '')); });
      if (!found) report.push(`MISSING image: ${it.key}`);
    }
  }
  misses += report.length;
  if (!items.length) report.push('NOTHING CHECKED — original content container not found');
  console.log(`${report.length ? '✗' : '✓'} ${route} (${items.length} items)${report.length ? '\n   ' + report.join('\n   ') : ''}`);
}
console.log(`\n${checked} original items checked, ${misses} problems`);
process.exit(misses ? 1 : 0);
