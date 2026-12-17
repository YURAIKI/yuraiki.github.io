// Run with Node.js before publishing the static GitHub Pages site.
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { render } from './render.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const site = 'https://' + readFileSync(resolve(root, 'CNAME'), 'utf8').trim();
const copy = JSON.parse(readFileSync(new URL('copy.json', import.meta.url), 'utf8'));
const product = 'apps/kiddymind/';
const routes = Object.fromEntries(Object.keys(copy).map(tag => [
  tag, product + (tag === 'ko' ? '' : tag.toLowerCase() + '/')
]));

/** Write only generated outputs, or fail on drift in read-only check mode. */
function emit(path, body) {
  const target = resolve(root, path);
  if (process.argv.includes('--check')) {
    if (readFileSync(target, 'utf8').replaceAll('\r\n', '\n') !== body) {
      throw new Error('Regenerate ' + path + ' with node _kiddymind/build.mjs');
    }
    return;
  }
  mkdirSync(resolve(target, '..'), {recursive: true});
  writeFileSync(target, body);
}

for (const [tag, dir] of Object.entries(routes)) {
  emit(dir + 'index.html', render({site, routes, copy, tag}));
}

// Keep the sitemap limited to the company entry point, parent guide and product pages.
const paths = ['', 'parent-guide.html', ...Object.values(routes)];
const urls = paths.map(path => '  <url><loc>' + site + '/' + path + '</loc></url>').join('\n');
emit('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '\n</urlset>\n');
