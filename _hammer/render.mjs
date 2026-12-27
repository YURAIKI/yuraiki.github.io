import {shortcuts} from '../_guides/topics.mjs';
import {appNavigation, navigationStyle} from '../_shared/navigation.mjs';
const playURL = 'https://play.google.com/store/apps/details?id=com.yuraiki.hammer';
const storeLanguages = {'zh-Hans':'zh_CN', 'zh-Hant':'zh_TW'};
const locale = {ko:'ko_KR',en:'en_US',ja:'ja_JP','zh-Hans':'zh_CN','zh-Hant':'zh_TW',de:'de_DE',es:'es_ES',fr:'fr_FR',it:'it_IT'};
const anchors = ['guide','characters','faq'];
const policies = ['privacy','terms','refund','data-deletion'];
const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>';
const globe = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/></svg>';

/** Escape translated text wherever it appears in static HTML. */
function esc(value) {
  return value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
}

/** Keep identity links stable. Attribute only actual outbound calls to action, without a tracking script. */
function install(tag, label, position) {
  const link = new URL(playURL);
  link.searchParams.set('hl',storeLanguages[tag] ?? tag);
  link.searchParams.set('utm_source','yuraiki.kr');
  link.searchParams.set('utm_medium','referral');
  link.searchParams.set('utm_campaign','hammer_'+tag.toLowerCase());
  link.searchParams.set('utm_content',position);
  return `<a class="get" href="${esc(link.href)}">${esc(label)} ${arrow}</a>`;
}

/** One game, one publisher and a separate localized web page. Only include facts visible on this page. */
function identity(t, tag, site, url, art, cover) {
  const product = site+'/games/smash-your-way-up/';
  const id = product+'#app';
  const company = site+'/#company';
  const page = url+'#page';
  const names = Array.from(new Set([t.storeName,'Hammer Go!','망치 GO!','ハンマーGO！'].filter(n=>n!==t.name)));
  return JSON.stringify({
    '@context':'https://schema.org',
    '@graph':[
      {'@type':'Organization','@id':company,name:'YURAIKI Co., Ltd.',url:site+'/',email:'support@yuraiki.kr'},
      {'@type':'WebSite','@id':site+'/#website',name:'YURAIKI',url:site+'/',publisher:{'@id':company}},
      {'@type':'WebPage','@id':page,url,name:t.title,description:t.desc,inLanguage:tag,
        isPartOf:{'@id':site+'/#website'},
        mainEntity:{'@id':id},publisher:{'@id':company},primaryImageOfPage:{'@id':url+'#cover'},
        hasPart:[{ '@id':url+'#guide' },{'@id':url+'#faq'}]},
      {'@type':'ImageObject','@id':url+'#cover',url:cover,width:1200,height:630,caption:t.alt},
      {'@type':['MobileApplication','VideoGame'],'@id':id,name:t.name,alternateName:names,
        identifier:'com.yuraiki.hammer',description:t.lead,url:product,applicationCategory:'GameApplication',
        operatingSystem:'Android',gamePlatform:'Android',publisher:{'@id':company},author:{'@id':company},
        image:art+'icon.webp',screenshot:art+'play.webp',installUrl:playURL,sameAs:playURL,
        isAccessibleForFree:true,audience:{'@type':'PeopleAudience',suggestedMinAge:14}},
      {'@type':'WebPageElement','@id':url+'#guide',name:t.how,about:{'@id':id}},
      {'@type':'WebPageElement','@id':url+'#faq',name:t.faq,about:{'@id':id},
        hasPart:t.qa.map(([name,text],i)=>({'@type':'Question','@id':url+'#answer-'+(i+1),name,url:url+'#answer-'+(i+1),
          acceptedAnswer:{'@type':'Answer',text}}))}
    ]
  },null,2).replaceAll('<','\\u003c');
}

/** Build real language URLs, install links, artwork, practical answers and the original policy anchors. */
export function render({site, routes, copy, tag}) {
  const t=copy[tag];
  const base=tag==='ko'?'./':'../';
  const art=base+'art/';
  const fullArt=site+'/'+routes.ko+'art/';
  const cover=fullArt+'cover-'+(tag==='ko'?'ko':'en')+'.jpg';
  const url=site+'/'+routes[tag];
  const links=Object.keys(routes).map(k=>`<link rel="alternate" hreflang="${k}" href="${site}/${routes[k]}">`);
  const languages=Object.keys(routes).map(k=>`<a lang="${k}" hreflang="${k}" href="/${routes[k]}"${tag===k?' aria-current="page"':''}>${esc(copy[k].native)}</a>`);
  const topic=t.nav.map((label,i)=>`<a href="#${anchors[i]}">${esc(label)}</a>`);
  const tips=t.steps.map(([title,body],i)=>`<li>
          <div class="tool"><img loading="lazy" src="${art}${['ice','hammer','gold'][i]}.webp" width="80" height="${i===0?29:80}" alt=""></div>
          <div><h3>${esc(title)}</h3><p>${esc(body)}</p></div>
        </li>`);
  const crew=t.stories.map(([name,body],i)=>`<li>
        <img loading="lazy" src="${art}${['worker','office','penguin','cat'][i]}.webp" alt="" width="${[534,535,536,534][i]}" height="${[352,354,352,354][i]}">
        <h3>${esc(name)}</h3><p>${esc(body)}</p>
      </li>`);
  const questions=t.qa.map(([q,a],i)=>`<details id="answer-${i+1}"${i===0?' open':''}>
        <summary>${esc(q)}</summary>
        <p>${esc(a)}</p>${i===0?`
        <div class="listing">${esc(t.storeLabel)}<br><a href="${playURL}&amp;hl=${storeLanguages[tag] ?? tag}&amp;utm_source=yuraiki.kr&amp;utm_medium=referral&amp;utm_campaign=hammer_${tag.toLowerCase()}&amp;utm_content=faq">${esc(t.storeName)} ${arrow}</a></div>`:''}
      </details>`);
  const legal=t.policies.map((label,i)=>`<a href="${base}${tag==='ko'?'ko':'en'}/${policies[i]}.html">${esc(label)}</a>`);
  return `<!doctype html>
<html lang="${tag}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(t.title)}</title>
  <meta name="description" content="${esc(t.desc)}">
  <meta name="theme-color" content="#fff9e9">
  <meta name="robots" content="max-image-preview:large">
  <link rel="canonical" href="${url}">
  ${links.join('\n  ')}
  <link rel="alternate" hreflang="x-default" href="${site}/${routes.en}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="YURAIKI">
  <meta property="og:locale" content="${locale[tag]}">
  <meta property="og:title" content="${esc(t.title)}">
  <meta property="og:description" content="${esc(t.desc)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${cover}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(t.alt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="${cover}">
  <meta name="twitter:image:alt" content="${esc(t.alt)}">
  <link rel="icon" href="${art}icon.webp">
  <link rel="stylesheet" href="${base}style.css">
  <link rel="preload" as="font" href="${base}fonts/${tag==='ko'?'blackhansans':'anton'}.woff2" type="font/woff2" crossorigin>
  <script type="application/ld+json">${identity(t,tag,site,url,fullArt,cover)}</script>
  ${navigationStyle(tag)}
</head>
<body id="app">
${appNavigation(tag)}
<a class="skip" href="#main">${esc(t.skip)}</a>
<header class="wrap">
  <a href="#app" class="brand"><img src="${art}icon.webp" width="48" height="48" alt="">${esc(t.name)}</a>
  <nav>${topic.join('\n    ')}</nav>
  <details class="languages">
    <summary aria-label="${esc(t.lang)} · ${esc(t.native)}">${globe} ${esc(t.native)}</summary>
    <div>${languages.join('\n      ')}</div>
  </details>
</header>
<main id="main">
  <section class="hero">
    <div class="wrap">
      <div class="copy">
        <div class="tag">${esc(t.tag)}</div>
        <h1><span class="sr">${esc(t.name)} </span>${esc(t.hero[0])} <em>${esc(t.hero[1])}</em></h1>
        <p>${esc(t.intro)}</p>
        <div class="actions">
          ${install(tag,t.cta,'hero')}
          <a href="#gameplay" class="watch"><i aria-hidden="true"></i>${esc(t.secondary)}</a>
        </div>
        <small>${esc(t.info)}</small>
      </div>
      <div class="panel">
        <img class="impact" fetchpriority="high" width="534" height="352" src="${art}impact.webp" alt="${esc(t.alt)}">
        <span aria-hidden="true" class="pow">BAM!</span>
        <span aria-hidden="true" class="sparks"></span>
      </div>
    </div>
  </section>
  ${shortcuts('games/smash-your-way-up/',tag,t.faq)}
  <section id="guide">
    <div class="wrap">
      <div class="walkthrough">
        <h2>${esc(t.how)}</h2>
        <p>${esc(t.lead)}</p>
        <ol>${tips.join('\n        ')}</ol>
      </div>
      <figure id="gameplay">
        <video controls playsinline preload="none" muted poster="${art}play.webp" width="540" height="960" aria-label="${esc(t.screen)}" aria-describedby="caption">
          <source src="${art}climb.mp4" type="video/mp4">
        </video>
        <figcaption id="caption"><a href="${art}climb.mp4">${esc(t.caption)}</a></figcaption>
      </figure>
    </div>
  </section>
  <section id="characters" class="wrap">
    <h2>${esc(t.cast)}</h2>
    <p>${esc(t.custom)}</p>
    <ul>${crew.join('\n      ')}</ul>
  </section>
  <section id="faq">
    <div class="wrap">
      <h2>${esc(t.faq)}</h2>
      <div>${questions.join('\n      ')}</div>
    </div>
  </section>
  <div class="finish"><div class="wrap"><h2>${esc(t.start)}</h2>${install(tag,t.cta,'footer')}</div></div>
</main>
<footer id="policies">
  <div class="wrap">
    <div><h2>${esc(t.support)}</h2><a href="mailto:support@yuraiki.kr">support@yuraiki.kr</a></div>
    <div class="policies">${legal.join('\n      ')}</div>
  </div>
  <div class="wrap end"><a href="/" aria-label="${esc(t.home)}">YURAIKI Co., Ltd. ${arrow}</a> <a href="#app">${esc(t.name)} ↑</a></div>
</footer>
<script src="${base}page.js" defer></script>
</body>
</html>
`;
}
