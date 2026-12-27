import {cases} from './cases.mjs';

/** Escape localized text in both markup and attributes. */
function html(value) {
  return value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
}

/** Share the canonical route between HTML, language links and the sitemap. */
export function route(entry, tag) {
  return entry.path + (tag === 'ko' ? '' : 'en/') + entry.slug + '/';
}

/** Link to a local guide where available and expose the localized FAQ on every product. */
export function shortcuts(path,tag,label) {
  const entry = cases.find(item => item.path === path);
  const link = entry[tag] ? `<a href="${entry.slug}/">${html(entry[tag][1])} →</a>` : '';
  return `<div class="topic-links wrap">${link}<a href="#faq">${html(label)} ↓</a></div>`;
}

/** Render a self-contained guide with visible navigation and the corresponding entity hierarchy. */
export function topic(site,entry,tag) {
  const [name,title,lead,...steps] = entry[tag];
  const ko = tag === 'ko';
  const url = site + '/' + route(entry,tag);
  const app = site + '/' + entry.path;
  const parent = app + (ko ? '' : 'en/');
  const image = app + (entry.slug === 'coloring-stories' ? 'art/cover.jpg' :
    entry.slug === 'climbing-tips' ? 'art/cover-'+tag+'.jpg' : 'icon.png');
  const trail = [['YURAIKI',site+'/'],[name,parent],[title,url]];
  const publisher = {'@type':'Organization','@id':site+'/#company',name:'YURAIKI Co., Ltd.',url:site+'/'};
  const graph = {'@context':'https://schema.org','@graph':[
    publisher,
    {'@type':'WebPage','@id':url+'#page',url,name:title,description:lead,inLanguage:tag,
      publisher:{'@id':publisher['@id']},about:{'@type':'MobileApplication','@id':app+'#app',name,url:app},
      isPartOf:{'@id':parent+'#page'},breadcrumb:{'@id':url+'#trail'}},
    {'@type':'BreadcrumbList','@id':url+'#trail',itemListElement:trail.map(([name,item],index)=>
      ({'@type':'ListItem',name,item,position:index+1}))}
  ]};
  return `<!doctype html>
<html lang="${tag}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${html(title)} | ${html(name)}</title>
  <meta name="description" content="${html(lead)}">
  <meta name="robots" content="max-image-preview:large">
  <link rel="canonical" href="${url}">
  ${['ko','en','x-default'].map(lang=>`<link rel="alternate" hreflang="${lang}" href="${site}/${route(entry,lang==='ko'?'ko':'en')}">`).join('\n  ')}
  <meta property="og:title" content="${html(title)} | ${html(name)}">
  <meta property="og:description" content="${html(lead)}">
  <meta property="og:url" content="${url}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="${image}">
  <meta name="twitter:card" content="summary">
  <link rel="stylesheet" href="/topics.css">
  <script type="application/ld+json">${JSON.stringify(graph).replaceAll('<','\\u003c')}</script>
</head>
<body>
<header><a href="/">YURAIKI</a><span> / </span><a href="../">${html(name)}</a>
<a href="/${route(entry,ko?'en':'ko')}" lang="${ko?'en':'ko'}">${ko?'English':'한국어'}</a></header>
<main>
  <h1>${html(title)}</h1>
  <p class="lead">${html(lead)}</p>
  ${steps.map(([id,q,a],i)=>`<section id="step-${i+1}"><h2>${html(q)}</h2>
  <p>${html(a)}</p><a href="../#${id}">${html(name)} · ${ko?'관련 안내 보기':'Related guidance'} →</a></section>`).join('\n  ')}
</main>
<footer><a href="../">← ${html(name)} ${ko?'소개 및 설치':'overview and installation'}</a></footer>
</body>
</html>
`;
}
