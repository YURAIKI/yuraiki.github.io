import {languages,slugs,pathFor} from '../_vidlens/locales.mjs';
import {cases} from '../_guides/cases.mjs';
import {route} from '../_guides/topics.mjs';
import {readFileSync} from 'node:fs';

/** Read locale keys from each product, so rebuilding either one preserves all public pages. */
export function sitemap(site) {
  const paths = ['', 'parent-guide.html', 'contact.html', 'privacy.html', 'child-safety.html',
    'terms.html', 'refund.html', 'data-deletion.html'];
  for (const dir of ['vidlens', 'smart-glasses-scanner']) {
    const base = 'apps/' + dir + '/';
    paths.push(base, base + 'en/');
    if (dir === 'vidlens') {
      for (const tag of Object.keys(languages)) {
        if (!['ko','en'].includes(tag)) paths.push(pathFor(tag));
        for (const slug of slugs) paths.push(pathFor(tag,slug));
      }
      for (const tag of ['ko', 'en']) {
        for (const page of ['privacy', 'terms', 'refund', 'data-deletion']) paths.push(base + tag + '/' + page + '.html');
      }
    } else paths.push(base + 'privacy.html', base + 'terms.html');
  }
  for (const [data, base] of [['_kiddymind', 'apps/kiddymind/'], ['_hammer', 'games/smash-your-way-up/']]) {
    const locales = Object.keys(JSON.parse(readFileSync(new URL('../'+data+'/copy.json', import.meta.url), 'utf8')));
    for (const lang of locales) {
      paths.push(base + (lang === 'ko' ? '' : lang.toLowerCase() + '/'));
    }
  }
  for (const entry of cases) paths.push(route(entry,'ko'),route(entry,'en'));
  const list = paths.map(path => '  <url><loc>' + site + '/' + path + '</loc></url>').join('\n');
  return '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + list + '\n</urlset>\n';
}
