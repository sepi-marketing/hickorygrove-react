// Step 3 of migration: build web-optimized copies of the archived originals (_migration/originals) into
// public/media and write src/data/media.json (original file name -> local optimized files + dimensions).
// Originals stay untouched in _migration/originals (committed) as the archival copy of every media file.
// Usage: node scripts/optimize-media.mjs
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC = path.resolve('_migration/originals');
const OUT = path.resolve('public/media');
const MAP = path.resolve('src/data/media.json');
await fs.mkdir(OUT, { recursive: true });

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const map = {};
const TRIM = new Set(['9a5a4b42fd80ebaf.png']);
for (const file of await walk(SRC)) {
  const name = path.basename(file);
  const ext = path.extname(name).toLowerCase();
  // The social-share image on the R2 CDN has a long generated name; give it a readable one.
  const base = name.startsWith('2d578d8aad57e3b4') ? 'og-share' : name.slice(0, -ext.length);
  if (['.jpg', '.jpeg', '.png', '.webp', '.gif'].includes(ext)) {
    const lg = path.join(OUT, `${base}.webp`);
    const sm = path.join(OUT, `${base}-sm.webp`);
    // One gallery photo has black letterbox bars baked in; trim them from the web copy (the original is kept as-is).
    const src = () => (TRIM.has(name) ? sharp(file).rotate().trim({ background: '#000', threshold: 30 }) : sharp(file).rotate());
    if (!existsSync(lg)) await src().resize({ width: 2200, height: 2200, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(lg);
    if (!existsSync(sm)) await src().resize({ width: 760, height: 760, fit: 'inside', withoutEnlargement: true }).webp({ quality: 74 }).toFile(sm);
    const meta = await sharp(lg).metadata();
    map[name] = { src: `/media/${base}.webp`, sm: `/media/${base}-sm.webp`, w: meta.width, h: meta.height };
    if (ext === '.png' && (name === 'favicon.png' || name === 'cropped-favicon-hickory.png' || (await sharp(file).stats()).isOpaque === false)) {
      await fs.copyFile(file, path.join(OUT, `${base}.png`));
      map[name].png = `/media/${base}.png`;
    }
  } else {
    await fs.copyFile(file, path.join(OUT, name));
    map[name] = { src: `/media/${name}` };
  }
}
const sorted = Object.fromEntries(Object.keys(map).sort().map((k) => [k, map[k]]));
await fs.writeFile(MAP, JSON.stringify(sorted, null, 1));
console.log('done', Object.keys(map).length, 'entries');
