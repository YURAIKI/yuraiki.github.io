import {readFileSync, mkdirSync, writeFileSync} from 'node:fs';
import {languages,slugs,pathFor} from '../_vidlens/locales.mjs';
import {page} from '../_vidlens/pages.mjs';
import {products} from './copy.mjs';
import {shortcuts,topic,route} from './topics.mjs';
import {cases} from './cases.mjs';
import {appNavigation,navigationStyle} from '../_shared/navigation.mjs';
import {sitemap} from '../_shared/sitemap.mjs';

const root=new URL('../',import.meta.url);
const site='https://'+readFileSync(new URL('CNAME',root),'utf8').trim();

/** Encode plain text once for use in static HTML and attributes. */
function esc(value) {
  return value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
}

/** Two CSS-controlled states illustrate the feature without file access or radio permissions. */
function demo(t, pdf) {
  const d=t.demo;
  const samples=[0,1].map(i=>{
    const value=i?'−55':'−80';
    const text=d[i?6:2];
    const heading=d[i?5:1];
    const marked=esc(heading).replace(d[3],'<mark>'+d[3]+'</mark>');
    return pdf ? `<div class="example sheet">
      <div class="query"><span>⌕</span> ${d[3]}</div>
      <div class="paper"><small>${d[0]} &nbsp; / &nbsp; 0${i?4:1}</small>
      <strong>${marked}</strong>
      <p>${esc(text).replace(d[3],'<mark>'+d[3]+'</mark>')}</p><i></i><i></i><i></i></div>
    </div>` : `<div class="example signal"><small>${d[0]}</small><strong>${heading}</strong>
      <div class="wave" aria-hidden="true">${[2,4,6,3,5,7,4,3,5,4,6,7,4,6,3,5,2,3,4,2,4,3,5,2].map(n=>'<i style="height:'+n*(i?13:5)+'%"></i>').join('')}</div>
      <p>${text} <b>${value} dBm</b></p></div>`;
  });
  return `<figure><div class="sample">
    <input type="checkbox" id="sample" aria-label="${esc(d[4])}">
    ${samples.join('\n    ')}
    <label for="sample"><span aria-hidden="true">←</span><b class="one">${pdf?'1 / 7':'01 / 02'}</b><b class="two">${pdf?'4 / 7':'02 / 02'}</b><span aria-hidden="true">→</span></label>
    </div><figcaption>${esc(d[7])}</figcaption></figure>`;
}

/** Publish matching language-specific content and a shared Android application identity. */
function render(key, product, tag) {
  const ko=tag==='ko', t=product[tag], base=ko?'./':'../', home=base+'../../';
  const canonical=site+'/apps/'+key+'/', url=canonical+(ko?'':'en/'), appId=canonical+'#app';
  const store='https://play.google.com/store/apps/details?id='+product.packageName;
  const cta=store+'&hl='+tag+'&utm_source=yuraiki.kr&utm_medium=referral&utm_campaign='+key+'_'+tag;
  const name=ko?'블루투스 스캐너':'Bluetooth Finder';
  const faq=ko?'자주 묻는 질문':'Frequently asked questions';
  const featureId='magnetic';
  const [label,heading,first,second]=t.feature;
  const company={'@id':site+'/#company'};
  const data={'@context':'https://schema.org','@graph':[
    {...company,'@type':'Organization',name:'YURAIKI Co., Ltd.',url:site+'/',email:'support@yuraiki.kr'},
    {'@type':'WebSite','@id':site+'/#website',url:site+'/',name:'YURAIKI',publisher:company},
    {'@type':'WebPage','@id':url+'#page',url,name:t.title,description:t.lead,inLanguage:tag,
      publisher:company,isPartOf:{'@id':site+'/#website'},mainEntity:{'@id':appId},hasPart:{'@id':url+'#faq'}},
    {'@type':'MobileApplication','@id':appId,name:product.names[0],alternateName:product.names.slice(1),
      applicationCategory:product.category,operatingSystem:'Android 10+',url:canonical,description:t.lead,
      featureList:[label,...t.steps.map(([title])=>title)],
      image:canonical+'icon.png',sameAs:store,installUrl:store,publisher:company,
      offers:{'@type':'Offer',price:0,priceCurrency:'KRW',url:store}},
    {'@type':'FAQPage','@id':url+'#faq',url:url+'#faq',name:faq,inLanguage:tag,isPartOf:{'@id':url+'#page'},
      mainEntity:t.faq.map(([id,q,a])=>({'@type':'Question','@id':url+'#'+id,url:url+'#'+id,name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}
  ]};
  const policyNames=ko?['개인정보처리방침','이용약관','결제 및 환불','데이터 삭제']:['Privacy policy','Terms','Payments and refunds','Data deletion'];
  const policies=['privacy','terms','refund','data-deletion'].slice(0,2).map((slug,i)=>
    `<a href="${base}${slug}.html">${policyNames[i]}${!ko?' (한국어)':''}</a>`);
  return `<!doctype html>
<html lang="${tag}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(t.title)}</title>
  <meta name="description" content="${esc(t.lead)}">
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="ko" href="${canonical}">
  <link rel="alternate" hreflang="en" href="${canonical}en/">
  <link rel="alternate" hreflang="x-default" href="${canonical}en/">
  <meta name="robots" content="max-image-preview:large">
  <meta property="og:site_name" content="YURAIKI">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${ko?'ko_KR':'en_US'}">
  <meta property="og:title" content="${esc(t.title)}">
  <meta property="og:description" content="${esc(t.lead)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${canonical}icon.png">
  <meta property="og:image:alt" content="${name}">
  <meta name="twitter:card" content="summary">
  <link rel="icon" href="${base}icon.png">
  <link rel="stylesheet" href="${home}guide.css">
  ${navigationStyle(tag)}
  <script type="application/ld+json">${JSON.stringify(data).replaceAll('<','\\u003c')}</script>
  <script defer src="/answers.js"></script>
</head>
<body class="finder">
${appNavigation(tag)}
<header class="wrap"><a href="${base}${ko?'':'en/'}"><img src="${base}icon.png" alt="" width="46" height="46">${name}</a>
  <a href="${ko?'en/':'../'}" lang="${ko?'en':'ko'}">${ko?'English':'한국어'}</a></header>
<main>
  <section class="hero wrap">
    <div><small>ANDROID 10+ &nbsp; / &nbsp; BLUETOOTH + BLE</small>
      <h1>${t.heading.map(esc).join('<br>')}</h1><p>${esc(t.lead)}</p>
      <div class="actions"><a href="${esc(cta)}" class="button">${ko?'Google Play에서 보기':'Get it on Google Play'} ↗</a>
        <a href="#${featureId}">${esc(label)} ↓</a>
        <a href="#guide">${esc(t.action)} ↓</a></div>
      <p class="cost">${ko?'무료 설치 · 광고 포함':'Free to install · Contains ads'}</p>
    </div>
    ${demo(t,false)}
  </section>
  ${shortcuts('apps/'+key+'/',tag,faq)}
  <section class="spotlight wrap" id="${featureId}">
    <div><small>µT · 10 s</small><h2>${esc(heading)}</h2></div>
    <div><p>${esc(first)}</p><p>${esc(second)}</p></div>
  </section>
  <section id="guide"><div class="wrap">
    <h2>${esc(t.section)}</h2>
    <ol>${t.steps.map(([title,body],i)=>`<li><small>0${i+1}</small><h3>${esc(title)}</h3><p>${esc(body)}</p></li>`).join('\n    ')}</ol>
    <p class="note">${esc(t.note)}</p>
  </div></section>
  <section id="faq" class="wrap"><div><h2>${faq}</h2><a href="mailto:support@yuraiki.kr">support@yuraiki.kr</a></div>
    <div>${t.faq.map(([id,q,a],i)=>`<details id="${id}"${i===0?' open':''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n    ')}</div>
  </section>
</main>
<footer class="wrap"><a href="${home}">YURAIKI Co., Ltd.</a>${policies.join(' ')}</footer>
</body>
</html>
`;
}

/** Fail on stale checked-in pages in CI, and otherwise publish deterministic static HTML. */
function emit(path, content) {
  const file=new URL(path,root);
  if (process.argv.includes('--check')) {
    if (readFileSync(file,'utf8').replaceAll('\r\n','\n')!==content) throw Error('Regenerate '+path);
  } else {
    mkdirSync(new URL('.',file),{recursive:true});
    writeFileSync(file,content);
  }
}
for (const [key, product] of Object.entries(products)) {
  if (key==='vidlens') {
    for (const tag of Object.keys(languages)) {
      const legacy=product[tag];
      emit(pathFor(tag)+'index.html',page(site,tag,-1,legacy,legacy?demo(legacy,true):''));
      slugs.forEach((slug,i)=>emit(pathFor(tag,slug)+'index.html',page(site,tag,i)));
    }
    continue;
  }
  for (const tag of ['ko','en']) emit('apps/'+key+'/'+(tag==='ko'?'':'en/')+'index.html',render(key,product,tag));
}
for (const entry of cases) {
  for (const lang of ['ko','en']) emit(route(entry,lang)+'index.html',topic(site,entry,lang));
}
emit('sitemap.xml',sitemap(site));
