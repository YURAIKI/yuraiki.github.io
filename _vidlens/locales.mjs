import {readFileSync} from 'node:fs';

export const slugs=['pdf-editor','document-scanner','image-to-text','video-to-text','subtitle-to-srt','searchable-pdf'];
export const languages={ko:'한국어',en:'English (US)',de:'Deutsch',it:'Italiano',fr:'Français (France)','fr-CA':'Français (Canada)',es:'Español (España)','es-US':'Español (EE. UU.)','es-419':'Español (Latinoamérica)'};
export const regions={ko:'ko-KR',en:'en-US',de:'de-DE',it:'it-IT',fr:'fr-FR',es:'es-ES'};
const copy=Object.assign({},...['ko-en','de-it','fr-es'].map(file=>JSON.parse(readFileSync(new URL(file+'.json',import.meta.url),'utf8'))));

/** Keep the existing Korean and English URLs, with stable routes for regional editions. */
export function pathFor(tag,slug=''){
  return 'apps/vidlens/'+(tag==='ko'?'':tag.toLowerCase()+'/')+(slug?slug+'/':'');
}

/** Use shared translations unless the regional edition has a more specific example. */
export function topics(tag){
  const base=tag.split('-')[0];
  const list=copy[base].map((item,i)=>copy[tag][i]??item);
  if (!tag.startsWith('es-')) return list;
  return list.map(([name,lead,steps,q,a])=>{
    const local=text=>text.replaceAll('vídeo','video').replaceAll('móvil','celular');
    return [local(name),local(lead),steps.map(local),local(q),local(a)];
  });
}

// Heading, introduction, guide heading, FAQ, pricing, scanner credit, translation, redaction, legal links.
export const labels={
ko:['PDF 편집과 문서 스캔','사진과 영상에서 글자를 추출하세요.','무엇을 하고 싶으세요?','자주 묻는 질문','TXT와 CSV는 무료입니다. 일반 PDF 저장과 내보내기는 광고 시청 후 합산 3회, Word·Excel·SRT는 형식별 3회까지 가능합니다. 분석 결과의 검색 가능한 PDF 내보내기는 1회 무료이며 이후 프리미엄이 필요합니다. PDF 바로 보기에서 OCR 변환은 프리미엄 전용입니다.','문서 스캔 및 글자 인식은 Google ML Kit를 사용합니다.','자동 번역은 Google 번역에서 제공합니다.','가리기를 적용한 사본은 모든 페이지가 이미지로 바뀌어 글자 검색과 복사가 불가능합니다. 공유 전에 각 페이지를 확인하세요.','개인정보처리방침','이용약관','결제 및 환불','데이터 삭제'],
en:['Scan documents and edit PDFs','Extract text from photos and videos.','What would you like to do?','Frequently asked questions','TXT and CSV are free. Standard PDF saves and exports share three uses with rewarded ads. Word, Excel and SRT each allow three with ads. One searchable PDF export from analysis is free, then Premium is required. OCR inside the PDF viewer requires Premium.','Scanning and text recognition use Google ML Kit.','Automatic translations are provided by Google Translate.','Redaction turns every page of the copy into an image. Text cannot be searched or copied. Check every page before sharing.','Privacy policy','Terms','Payments and refunds','Data deletion'],
de:['Dokumente scannen und PDFs bearbeiten','Mit VidLens für Android kannst du PDFs unterschreiben und Text aus Fotos oder Videos per OCR übernehmen.','Anleitungen','Häufige Fragen','TXT und CSV sind kostenlos. Bei anderen Formaten kann Werbung oder ein Nutzungslimit gelten. Der erste Export als durchsuchbare PDF nach der Analyse ist kostenlos. Weitere Exporte und OCR direkt im PDF-Viewer erfordern Premium.','Scannen und Texterkennung mit Google ML Kit.','Automatische Übersetzungen von Google Übersetzer.','Beim Schwärzen werden alle Seiten der Kopie zu Bildern. Der Text ist weder durchsuchbar noch kopierbar. Prüfe vor dem Teilen jede Seite.','Datenschutz','Nutzungsbedingungen','Zahlungen und Erstattungen','Daten löschen'],
it:['Scansiona documenti e modifica PDF','Con VidLens per Android puoi firmare PDF ed estrarre testo da foto e video tramite OCR.','Guide pratiche','Domande frequenti','TXT e CSV sono gratuiti. Per altri formati possono esserci annunci o limiti. Dopo l’analisi puoi esportare gratis un solo PDF ricercabile. Per altri PDF ricercabili e per l’OCR nel lettore serve Premium.','Scansione e riconoscimento del testo con Google ML Kit.','Traduzioni automatiche fornite da Google Traduttore.','Con l’oscuramento tutte le pagine della copia diventano immagini. Non puoi cercare o copiare il testo. Controlla ogni pagina prima di condividerla.','Privacy','Termini','Pagamenti e rimborsi','Eliminazione dei dati'],
fr:['Numériser des documents et modifier des PDF','Sur Android, VidLens permet de signer des PDF et d’extraire par OCR le texte de photos et de vidéos.','Guides pratiques','Questions fréquentes','Les exports TXT et CSV sont gratuits. Les autres formats peuvent comporter des annonces ou des limites. Après analyse, le premier export en PDF avec recherche est gratuit. Les suivants et l’OCR dans la visionneuse nécessitent Premium.','Numérisation et reconnaissance de texte avec Google ML Kit.','Traduction automatique fournie par Google Traduction.','Le masquage convertit chaque page de la copie en image. Le texte ne peut plus être recherché ni copié. Vérifiez chaque page avant le partage.','Confidentialité','Conditions','Paiements et remboursements','Suppression des données'],
es:['Escanear documentos y editar PDF','Con VidLens para Android puedes firmar documentos y extraer texto de fotos y vídeos mediante OCR.','Guías prácticas','Preguntas frecuentes','TXT y CSV son gratuitos. Otros formatos pueden tener anuncios o límites. La primera exportación de un PDF con búsqueda tras el análisis es gratuita. Las siguientes y el OCR en el visor requieren Premium.','Escaneo y reconocimiento de texto con Google ML Kit.','Traducción automática del Traductor de Google.','Al ocultar datos, todas las páginas de la copia se convierten en imágenes. No podrás buscar ni copiar texto. Revisa cada página antes de compartirla.','Privacidad','Condiciones','Pagos y reembolsos','Eliminación de datos']
};
