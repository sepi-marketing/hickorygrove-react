// Step 2 of migration: walk each crawled page's content in document order and write a flat, readable outline
// (headings with level, paragraphs, list items, images, background images, links, forms, iframes) to
// _migration/content/<slug>.json and a compact text version to _migration/content/<slug>.txt.
// Media are keyed by their hash file name (the live host serves the same file under several paths).
// Usage: node scripts/dump.mjs
import fs from 'node:fs/promises';
import path from 'node:path';
import * as cheerio from 'cheerio';

const RAW = path.resolve('_migration/raw');
const OUT = path.resolve('_migration/content');
await fs.mkdir(OUT, { recursive: true });
const urls = JSON.parse(await fs.readFile(path.join(RAW, '_urls.json'), 'utf8')).filter((u) => u.status === 200 && /html/.test(u.type));
const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();
const key = (u) => (u ? path.basename(u.split('?')[0]) : '');
const bgOf = (style) => [...(style || '').matchAll(/url\(\s*(?:&quot;|["'])?([^"')&]+)/g)].map((m) => key(m[1]));

function walk($, root) {
  const items = [];
  root.find('*').each((_, el) => {
    const $el = $(el);
    const tag = el.tagName?.toLowerCase();
    if (!tag || $el.closest('script,style,noscript,svg').length) return;
    for (const b of bgOf($el.attr('style'))) if (/\.(jpe?g|png|webp|gif)$/i.test(b)) items.push({ bg: b, cls: ($el.attr('class') || '').split(' ').slice(0, 3).join(' ') });
    if (/^h[1-6]$/.test(tag)) { const t = clean($el.text()); if (t) items.push({ h: tag, t }); return; }
    if ((tag === 'p' || tag === 'li' || tag === 'blockquote' || tag === 'figcaption' || tag === 'td' || tag === 'th') && !$el.find('p,li,h1,h2,h3,h4,h5,h6,td').length) {
      const t = clean($el.text()); if (t) items.push({ [tag]: t }); return;
    }
    if (tag === 'img') { const s = $el.attr('src') || $el.attr('data-src'); if (s && !s.startsWith('data:')) items.push({ img: key(s), alt: $el.attr('alt') || '', w: $el.attr('width'), h: $el.attr('height') }); return; }
    if (tag === 'a') { const href = $el.attr('href'); const t = clean($el.text()); if (href && href !== '#') items.push({ a: t, href }); return; }
    if (tag === 'iframe') { items.push({ iframe: $el.attr('src') || $el.attr('data-src') }); return; }
    if (tag === 'video' || tag === 'source') { items.push({ video: $el.attr('src') }); return; }
    if (['input', 'textarea', 'select', 'label', 'button'].includes(tag)) items.push({ form: `${tag}[${$el.attr('type') || ''}] ${$el.attr('name') || ''} ${clean($el.text()) || $el.attr('placeholder') || $el.attr('value') || ''}`.trim() });
    // Elementor text without <p> wrappers (text-editor widgets with raw text, icon-list items, star ratings).
    if (tag === 'div' && /elementor-(widget-container|text-editor|icon-list-text|star-rating__title|testimonial__text|testimonial__name|testimonial__title)/.test($el.attr('class') || '') && !$el.children().length) {
      const t = clean($el.text()); if (t) items.push({ text: t });
    }
    if (tag === 'span' && /elementor-(icon-list-text|button-text|testimonial__name|testimonial__title)/.test($el.attr('class') || '')) { const t = clean($el.text()); if (t) items.push({ span: t }); }
  });
  return items;
}

const summary = [];
for (const { url, slug } of urls) {
  const html = await fs.readFile(path.join(RAW, `${slug}.html`), 'utf8');
  const $ = cheerio.load(html);
  let root = $('[data-elementor-type="wp-page"]').first();
  if (!root.length) root = $('#content, main, .site-main').first();
  if (!root.length) root = $('body');
  const items = walk($, root);
  const out = {
    url,
    title: clean($('title').first().text()),
    description: $('meta[name="description"]').attr('content') || '',
    ogImage: $('meta[property="og:image"]').attr('content') || '',
    root: root.attr('data-elementor-type') || root.attr('id') || root[0]?.tagName,
    items,
  };
  await fs.writeFile(path.join(OUT, `${slug}.json`), JSON.stringify(out, null, 1));
  const txt = items.map((i) => Object.entries(i).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join(' | ')).join('\n');
  await fs.writeFile(path.join(OUT, `${slug}.txt`), `${out.title}\n${out.description}\nroot=${out.root}\n\n${txt}\n`);
  summary.push(`${slug}: ${items.length} items (root ${out.root})`);
}

// Header / footer from an inner page (home has no Elementor location markers).
{
  const $ = cheerio.load(await fs.readFile(path.join(RAW, 'amenities.html'), 'utf8'));
  for (const [name, sel] of [['_header', '[data-elementor-type="header"]'], ['_footer', '[data-elementor-type="footer"]']]) {
    const items = walk($, $(sel).first());
    await fs.writeFile(path.join(OUT, `${name}.txt`), items.map((i) => JSON.stringify(i)).join('\n'));
  }
}
console.log(summary.join('\n'));
