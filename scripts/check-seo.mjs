// Post-build SEO sanity check: every page has 1 <h1>, a unique <title>, meta description,
// canonical, and valid JSON-LD.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const pages = walk('dist').filter((f) => f.endsWith('.html'));
const titles = new Map();
let errors = 0;
const fail = (p, m) => { errors++; console.error(`✗ ${p}: ${m}`); };

for (const p of pages) {
  const html = readFileSync(p, 'utf8');
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) fail(p, `${h1} <h1> tags`);
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  if (!title) fail(p, 'missing <title>');
  else if (title.length > 70) console.warn(`! ${p}: title ${title.length} chars`);
  if (titles.has(title)) fail(p, `duplicate title with ${titles.get(title)}`);
  titles.set(title, p);
  const desc = html.match(/<meta name="description" content="(.*?)"/)?.[1];
  if (!desc) fail(p, 'missing meta description');
  else if (desc.length > 170) console.warn(`! ${p}: description ${desc.length} chars`);
  if (!p.endsWith('404.html') && !/<link rel="canonical"/.test(html)) fail(p, 'missing canonical');
  for (const m of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try { JSON.parse(m[1]); } catch (e) { fail(p, `bad JSON-LD: ${e.message}`); }
  }
  const imgsNoAlt = (html.match(/<img(?![^>]*\balt=)[^>]*>/g) || []).length;
  if (imgsNoAlt) fail(p, `${imgsNoAlt} <img> without alt`);
}
console.log(`${pages.length} pages checked, ${errors} error(s).`);
process.exit(errors ? 1 : 0);
