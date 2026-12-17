import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { sitemap } from '../_shared/sitemap.mjs';
import { render } from './render.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const site = 'https://' + readFileSync(resolve(root,'CNAME'),'utf8').trim();
const copy = JSON.parse(readFileSync(new URL('./copy.json', import.meta.url),'utf8'));
const product = 'games/smash-your-way-up/';
const routes = Object.fromEntries(Object.keys(copy).map(tag => [
  tag, product + (tag === 'ko' ? '' : tag.toLowerCase() + '/')
]));

/** Generate only locale entry pages and the common sitemap. Never touch the four game policy files. */
function emit(path, text) {
  const target = resolve(root,path);
  if (process.argv.includes('--check')) {
    if (readFileSync(target,'utf8').replaceAll('\r\n','\n') !== text) {
      throw new Error('Regenerate '+path+' with node _hammer/build.mjs');
    }
    return;
  }
  mkdirSync(dirname(target),{recursive:true});
  writeFileSync(target,text);
}
for (const [tag,path] of Object.entries(routes)) {
  emit(path+'index.html', render({site,routes,copy,tag}));
}
emit('sitemap.xml', sitemap(site));
