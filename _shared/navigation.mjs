import {readFileSync} from 'node:fs';

const available = ['_kiddymind','_hammer'].map(dir =>
  Object.keys(JSON.parse(readFileSync(new URL('../'+dir+'/copy.json',import.meta.url),'utf8'))));

/** Locale pages are nested one directory deeper than each Korean product page. */
export function navigationStyle(tag) {
  return '<link rel="stylesheet" href="' + (tag === 'ko' ? '../../' : '../../../') + 'app-navigation.css">';
}

/** Keep the nearest supported language on cross-product links, including static browsing. */
export function appNavigation(tag) {
  const ko = tag === 'ko';
  const base = ko ? '../../' : '../../../';
  const links = [
    ['apps/kiddymind/', ko ? '키디마인드' : 'KiddyMind', available[0]],
    ['games/smash-your-way-up/', ko ? '망치 GO!' : 'Hammer Go!', available[1]],
    ['apps/vidlens/', 'VidLens'],
    ['apps/smart-glasses-scanner/', ko ? '블루투스 스캐너' : 'Bluetooth Finder']
  ];
  const items = links.map(([dir, name, languages]) => {
    const suffix = ko ? '' : languages?.includes(tag) ? tag.toLowerCase() + '/' : 'en/';
    return '  <a href="' + base + dir + suffix + '">' + name + '</a>';
  });
  return `<div class="app-navigation" role="navigation" aria-label="${ko?'YURAIKI 앱과 게임':'YURAIKI apps and games'}">
  <a href="${base}#app">YURAIKI · ${ko?'앱과 게임':'Apps &amp; games'}</a>
${items.join('\n')}
</div>`;
}
