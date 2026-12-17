const play = 'https://play.google.com/store/apps/details?id=com.yuraiki.drawing';
const playLang = {'zh-Hans':'zh_CN', 'zh-Hant':'zh_TW', pt:'pt_BR'};
const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>';
const globe = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20"/></svg>';

/** Escape localized text for HTML attributes and text nodes. */
function esc(value) {
  return value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
}

/** Keep one app identity across localized pages, independent of the Play store title. */
function graph(site, tag, text, url, art) {
  const appId = site + '/apps/kiddymind/#app';
  const company = {'@type':'Organization','@id':site+'/#company',name:'YURAIKI Co., Ltd.',url:site+'/'};
  return JSON.stringify({
    '@context':'https://schema.org',
    '@graph':[
      company,
      {'@type':'WebPage','@id':url+'#page',url,name:text.title,description:text.lead,
        inLanguage:tag,publisher:{'@id':company['@id']},mainEntity:{'@id':appId}},
      {'@type':'MobileApplication','@id':appId,name:'KiddyMind',alternateName:['키디마인드','Kiddy Mind'],
        applicationCategory:'GameApplication',operatingSystem:'Android',description:text.lead,
        url,installUrl:play,sameAs:play,publisher:{'@id':company['@id']},image:art+'cover.jpg',
        screenshot:['page','paint','story'].map(name=>art+name+'.webp'),
        offers:{'@type':'Offer',price:0,priceCurrency:'KRW',url:play},
        audience:{'@type':'PeopleAudience',suggestedMinAge:3,suggestedMaxAge:8}}
    ]
  }).replaceAll('<','\\u003c');
}

/** Use native radio controls to recolor the sample without storing any visitor data. */
function sample(text, art) {
  const layers = ['sky','volcano','cloud','book','palm','grass','egg','baby'].map(layer =>
    `<img class="${layer}" src="${art}${layer}.webp" alt=""${layer === 'book' ? ' fetchpriority="high"' : ''}>`);
  const options = text.colors.map((label, i) =>
    `<input type="radio" name="shade" value="${i}" aria-label="${esc(label)}"${i === 0 ? ' checked' : ''}>`);
  return `<div class="sample">
      <div class="scene" role="img" aria-label="${esc(text.alt)}">
        ${layers.join('\n        ')}
        <i class="spark first"></i><i class="spark second"></i><i class="spark third"></i>
      </div>
      <div class="palette" role="radiogroup" aria-labelledby="pick">
        <span id="pick">${esc(text.demo)}</span>
        <div class="swatches">${options.join('')}</div>
      </div>
    </div>`;
}

/** Pair the real screen captures with the corresponding localized actions or story names. */
function cards(rows, names, art, steps) {
  return rows.map(([heading, body], i) => `<li>
        <div class="screen"><img src="${art}${names[i]}.webp" alt="${esc(heading)}" loading="lazy"></div>
        <div class="caption">${steps ? `<span class="number" aria-hidden="true">${i+1}</span>` : ''}
          <h3>${esc(heading)}</h3>
          <p>${esc(body)}</p>
        </div>
      </li>`).join('\n      ');
}

/** Render a complete indexable page with working HTML links and no required JavaScript. */
export function render({site, routes, copy, tag}) {
  const t = copy[tag];
  const url = site + '/' + routes[tag];
  const base = tag === 'ko' ? './' : '../';
  const home = base + '../../';
  const art = base + 'art/';
  const publicArt = site + '/apps/kiddymind/art/';
  const alternates = Object.entries({...routes, 'x-default':routes.en}).map(([key, dir]) =>
    `<link rel="alternate" hreflang="${key}" href="${site}/${dir}">`);
  const languages = Object.keys(routes).map(key =>
    `<a lang="${key}" hreflang="${key}" href="${home}${routes[key]}"${key===tag?' aria-current="page"':''}>${esc(copy[key].native)}</a>`);
  const destination = new URL(play);
  destination.searchParams.set('hl', playLang[tag] || tag);
  destination.searchParams.set('utm_source', 'yuraiki');
  destination.searchParams.set('utm_campaign', 'kiddymind_' + tag.toLowerCase());
  const action = `<a class="play" href="${esc(destination.href)}">${esc(t.play)} ${arrow}</a>`;
  const faq = t.faq.map(([q,a],i)=>
    `<details id="${['modes','pages','free','photos','games','audio'][i]}"${i===0?' open':''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`);
  return `<!doctype html>
<html lang="${tag}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(t.title)}</title>
  <meta name="description" content="${esc(t.lead)}">
  <meta name="theme-color" content="#fff9ed">
  <meta name="robots" content="max-image-preview:large">
  <link rel="canonical" href="${url}">
  ${alternates.join('\n  ')}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="YURAIKI">
  <meta property="og:title" content="${esc(t.title)}">
  <meta property="og:description" content="${esc(t.lead)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${publicArt}cover.jpg">
  <meta property="og:image:alt" content="${esc(t.alt)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${art}icon.webp">
  <link rel="stylesheet" href="${base}style.css">
  <script type="application/ld+json">${graph(site,tag,t,url,publicArt)}</script>
</head>
<body id="app">
<header class="wrap">
  <a class="brand" href="#app"><img width="48" height="48" src="${art}icon.webp" alt="">Kiddy<span>Mind</span></a>
  <nav><a href="#guide">${esc(t.how)}</a><a href="#play">${esc(t.mini)}</a><a href="#faq">${esc(t.faqTitle)}</a></nav>
  <details class="language">
    <summary aria-label="${esc(t.language)} · ${esc(t.native)}">${globe} ${esc(t.native)}</summary>
    <div>${languages.join('\n      ')}</div>
  </details>
</header>
<main>
  <section class="intro wrap">
    <div class="pitch">
      <span class="tag"><i aria-hidden="true">✦</i> Android &nbsp;·&nbsp; ${esc(t.age)}</span>
      <h1>${esc(t.h[0])} <em>${esc(t.h[1])}</em></h1>
      <p>${esc(t.lead)}</p>
      <div class="download">${action}<small>${esc(t.cost)}</small></div>
    </div>
    ${sample(t,art)}
  </section>
  <section id="guide" class="wrap">
    <h2>${esc(t.how)}</h2>
    <p class="subtitle">${esc(t.caption)}</p>
    <ol class="cards steps">
      ${cards(t.steps,['page','paint','story'],art,true)}
    </ol>
  </section>
  <section id="play" class="wrap">
    <h2>${esc(t.more)}</h2>
    <ul class="cards games">
      ${cards(t.games,['water','maze','gifts'],art,false)}
    </ul>
  </section>
  <section id="faq" class="wrap">
    <div><h2>${esc(t.faqTitle)}</h2>${action}</div>
    <div class="questions">
      ${faq.join('\n      ')}
    </div>
  </section>
</main>
<footer class="wrap">
  <a href="${home}">YURAIKI Co., Ltd.</a>
  <a href="${home}parent-guide.html">${esc(t.guide)}</a>
  <a href="${home}privacy.html">${esc(t.privacy)}</a>
  <a href="${home}contact.html">${esc(t.contact)}</a>
</footer>
</body>
</html>
`;
}
