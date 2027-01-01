import {languages,regions,topics,labels,pathFor,slugs} from './locales.mjs';

const store='https://play.google.com/store/apps/details?id=com.yuraiki.vidlens';
const root='/apps/vidlens/';
const codes=Object.keys(languages);
const symbols=['M5 19h4L21 7l-4-4L5 15z M14 6l4 4 M4 22h16','M3 8V3h5 M16 3h5v5 M21 16v5h-5 M8 21H3v-5 M3 12h18','M4 4h16v16H4z M4 16l5-6 5 6 3-3 3 3 M15 8h1','M3 4h18v16H3z M10 8l6 4-6 4z','M2 5h20v14H2z M6 12h5 M14 12h4 M6 15h12','M16 16l6 6 M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0'];

/** Escape all user-visible copy before HTML interpolation. */
function esc(s){
  return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
}

/** Present the equivalent task when switching languages, even without client scripts. */
function picker(tag,slug){
  return `<details class="languages"><summary>◎ ${languages[tag]}</summary><nav>${codes.map(k=>`<a href="/${pathFor(k,slug)}" lang="${regions[k]||k}" ${tag===k?'aria-current="page"':''}>${languages[k]}</a>`).join('')}</nav></details>`;
}

/** Render a linked feature directory with a short answer for each user intent. */
function directory(tag,items,current){
  return `<section class="directory wrap" id="tools"><h2>${labels[tag.split('-')[0]][2]}</h2><div class="tiles">${items.map(([name,lead],i)=>i===current?'':`<a href="/${pathFor(tag,slugs[i])}"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="${symbols[i]}"/></svg><h3>${esc(name)} ↗</h3><p>${esc(lead)}</p></a>`).join('')}</div></section>`;
}

/** Show an app screenshot for PDF tasks and a text-based on-screen example for other guides. */
function example(base,i){
  if(i<=0||i===5){
    const art=i===0?'edit':i===5?'ocr':'read';
    return `<figure class="screen"><img src="${root}art/${base}-${art}-mini.png" width="216" height="384" alt=""></figure>`;
  }
  const subtitles=i===4;
  const text={ko:'산 위에 비친 아침 햇살',en:'Morning light on the mountain',fr:'Le soleil du matin sur la montagne',es:'La luz de la mañana en la montaña',it:'La luce del mattino sulla montagna',de:'Morgenlicht auf dem Berg'}[base];
  return `<figure class="example-card" aria-hidden="true"><div class="preview ${i>2?'video':''}"><small>${i>2?'▶ &nbsp; 00:12':'01 / 03'}</small><b>${text}</b><i></i><i></i></div><span>↓</span><div class="result"><small>${['','PDF','TXT','DOCX','SRT'][i]}</small>${subtitles?'<br>00:00:12,000 → 00:00:14,000':''}<p>${text}</p></div></figure>`;
}

/** Generate a static landing or task page from the same localized facts as its metadata. */
export function page(site,tag,i,legacy,demo=''){
  const base=tag.split('-')[0], locale=regions[tag]||tag, slug=slugs[i]||'', landing=i<0;
  const items=topics(tag), ui=labels[base], item=items[i]||ui;
  const url=site+'/'+pathFor(tag,slug), parent=site+'/'+pathFor(tag), app=site+root;
  const title=legacy?.title||item[0]+' | VidLens';
  const lead=legacy?.lead||(tag.startsWith('es-')?item[1].replaceAll('vídeos','videos'):item[1]);
  const heading=legacy?legacy.heading.map(esc).join('<br>'):esc(item[0]);
  const questionList=legacy?.faq||(landing?items:[item]).map(([,,,q,a],j)=>[landing?slugs[j]+'-faq':'answer',q,a]);
  const action=store+'&hl='+locale+'&utm_source=yuraiki.kr&utm_medium=referral&utm_campaign=vidlens_'+tag+'_'+(slug||'home');
  const more={
    de:['Bei Premium entfällt Werbung. Die einmalige Zahlung umfasst unbegrenzte Exporte und präzise Videoanalysen.','Ziehe Seiten an die gewünschte Stelle und ergänze handschriftliche Notizen. Bewahre das Original auf. Digitale Signaturen und Formularfelder werden nicht in die Kopie übernommen.'],
    it:['Con un unico acquisto Premium elimini gli annunci e ottieni esportazioni e analisi video precise senza limiti.','Trascina le pagine per riordinarle e aggiungi note a mano. Conserva l’originale perché la copia non mantiene firme digitali e campi dei moduli.'],
    fr:['Un achat unique de Premium supprime les annonces et permet les exports et les analyses vidéo précises sans limite.','Faites glisser les pages pour les réorganiser et ajoutez des notes manuscrites. Conservez l’original, car les signatures numériques et les champs de formulaire ne sont pas transférés.'],
    es:['Una compra única de Premium elimina los anuncios y ofrece exportaciones y análisis de video precisos sin límites.','Arrastra las páginas para ordenarlas y añade notas a mano. Conserva el original porque la copia no incluye las firmas digitales ni los campos de formulario.']
  }[base];
  const company={'@id':site+'/#company'}, appRef={'@id':app+'#app'}, image=app+'icon.png';
  const crumbs=[['YURAIKI',site+'/'],['VidLens',parent],...(landing?[]:[[item[0],url]])];
  const graph={'@context':'https://schema.org','@graph':[
    {...company,'@type':'Organization',name:'YURAIKI Co., Ltd.',url:site+'/',email:'support@yuraiki.kr'},
    {'@type':'WebSite','@id':site+'/#website',url:site+'/',name:'YURAIKI',publisher:company},
    {'@type':'WebPage','@id':url+'#page',url,name:title,description:lead,inLanguage:locale,publisher:company,
      mainEntity:appRef,isPartOf:{'@id':landing?site+'/#website':parent+'#page'},breadcrumb:{'@id':url+'#trail'},hasPart:{'@id':url+'#faq'}},
    {'@type':'BreadcrumbList','@id':url+'#trail',itemListElement:crumbs.map(([name,item],j)=>({'@type':'ListItem',name,item,position:j+1}))},
    {...appRef,'@type':'MobileApplication',name:'VidLens',alternateName:['비드렌즈'],operatingSystem:'Android 10+',applicationCategory:'ProductivityApplication',
      url:app,description:landing?lead:ui[1],featureList:items.map(x=>x[0]),image,sameAs:store,installUrl:store,publisher:company},
    {'@type':'FAQPage','@id':url+'#faq',name:ui[3],inLanguage:locale,mainEntity:questionList.map(([id,q,a])=>({'@type':'Question',url:url+'#'+id,name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}
  ]};
  const policy=base==='ko'?'ko':'en';
  const links=['privacy','terms','refund','data-deletion'].map((name,j)=>`<a href="${root}${policy}/${name}.html">${ui[8+j]}${['ko','en'].includes(base)?'':' (EN)'}</a>`);
  const steps=landing?legacy?.steps:item[2].map((body,j)=>['',body]);
  const alternates=codes.map(k=>`<link rel="alternate" hreflang="${k}" href="${site}/${pathFor(k,slug)}">`).join('\n');
  return `<!doctype html>
<html lang="${tag}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(lead)}">
<link rel="canonical" href="${url}">
${alternates}
<link rel="alternate" hreflang="x-default" href="${site}/${pathFor('en',slug)}">
<meta name="robots" content="max-image-preview:large">
<meta property="og:site_name" content="YURAIKI">
<meta property="og:type" content="website">
<meta property="og:locale" content="${locale.replace('-','_')}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(lead)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary">
<link rel="icon" href="${root}icon.png">
<link rel="stylesheet" href="/guide.css">
<link rel="stylesheet" href="${root}vidlens.css">
<script type="application/ld+json">${JSON.stringify(graph).replaceAll('<','\\u003c')}</script>
<script defer src="/answers.js"></script>
</head>
<body class="pdf">
<header class="wrap"><a href="/${pathFor(tag)}"><img src="${root}icon.png" alt="" width="46" height="46">VidLens</a>${picker(tag,slug)}</header>
<main>
<section class="hero wrap"><div>
<small><a href="/">YURAIKI</a> &nbsp; / &nbsp; <a href="/${pathFor(tag)}">VidLens</a> &nbsp; / &nbsp; ANDROID 10+</small>
<h1>${heading}</h1><p>${esc(lead)}</p>
<div class="actions"><a class="button" href="${esc(action)}">Google Play ↗</a><a href="${landing?'#tools':'#guide'}">${ui[2]} ↓</a></div>
${legacy?'<a href="ocr-export/">'+(base==='ko'?'SRT와 검색 가능한 PDF 내보내기':'Export SRT and searchable PDFs')+' →</a>':''}
</div>${demo||example(base,i)}</section>
${landing?directory(tag,items,i):''}
${landing?`<section class="spotlight wrap" id="searchable-pdf"><div><small>PDF · OCR</small><h2>${esc(items[5][0])}</h2></div><div><p>${esc(items[5][1])}</p><p>${esc(items[5][2][1])}</p><a href="searchable-pdf/">${esc(items[5][0])} →</a></div></section>`:''}
${steps?`<section id="guide"><div class="wrap"><h2>${esc(legacy?.section||ui[2])}</h2><ol>${steps.map(([name,body],j)=>`<li><small>0${j+1}</small>${name?'<h3>'+esc(name)+'</h3>':''}<p>${esc(body)}</p></li>`).join('')}</ol>
${i===0?'<p class="note">'+esc((more?more[1]+' ':'')+ui[7])+'</p>':''}</div></section>`:''}
<p class="wrap conditions">${esc(ui[4])}${more?' '+esc(more[0]):''}</p>
<section id="faq" class="wrap"><div><h2>${ui[3]}</h2><a href="mailto:support@yuraiki.kr">support@yuraiki.kr</a></div>
<div>${questionList.map(([id,q,a],j)=>`<details id="${id}"${j?'':' open'}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}</div></section>
${landing?'':directory(tag,items,i)}
</main>
<p class="wrap credits">${ui[5]} <a href="https://cloud.google.com/translate">${ui[6]}</a></p>
<footer class="wrap"><a href="/">YURAIKI Co., Ltd.</a>${links.join(' ')}</footer>
</body></html>
`;
}
