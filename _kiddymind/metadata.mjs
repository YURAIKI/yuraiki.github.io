/** Stable FAQ anchors are shared by visible questions and their linked metadata. */
export const faqAnchors = ['modes', 'pages', 'free', 'photos', 'games', 'audio'];

/** Keep the app identity stable while describing each translated page and its visible FAQ. */
export function graph(site, tag, text, url, art) {
  const product = site + '/apps/kiddymind/';
  const appId = product + '#app';
  const company = {
    '@type': 'Organization', '@id': site + '/#company', name: 'YURAIKI Co., Ltd.',
    url: site + '/', email: 'support@yuraiki.kr'
  };
  const website = {
    '@type': 'WebSite', '@id': site + '/#website', name: 'YURAIKI', url: site + '/',
    publisher: {'@id': company['@id']}
  };
  const faq = {
    '@type': 'FAQPage', '@id': url + '#faq', url: url + '#faq',
    name: text.faqTitle, inLanguage: tag,
    isPartOf: {'@id': url + '#page'},
    mainEntity: text.faq.map(([question, answer], index) => ({
      '@type': 'Question', '@id': url + '#' + faqAnchors[index],
      url: url + '#' + faqAnchors[index], name: question,
      acceptedAnswer: {'@type': 'Answer', text: answer}
    }))
  };
  const play = 'https://play.google.com/store/apps/details?id=com.yuraiki.drawing';
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      company, website,
      {
        '@type': 'WebPage', '@id': url + '#page', url, name: text.title,
        description: text.lead, inLanguage: tag,
        publisher: {'@id': company['@id']}, isPartOf: {'@id': website['@id']},
        mainEntity: {'@id': appId}, hasPart: {'@id': faq['@id']}
      },
      {
        '@type': 'MobileApplication', '@id': appId, name: 'KiddyMind',
        alternateName: ['키디마인드', 'Kiddy Mind'],
        applicationCategory: 'GameApplication', operatingSystem: 'Android 11+',
        featureList: [text.aesop[0], ...[...text.steps, ...text.games].map(([name]) => name)],
        description: text.lead, url: product, installUrl: play, sameAs: play,
        publisher: {'@id': company['@id']}, image: art + 'cover.jpg',
        screenshot: ['page', 'paint', 'story'].map(name => art + name + '.webp'),
        offers: {'@type': 'Offer', price: 0, priceCurrency: 'KRW', url: play},
        audience: {'@type': 'PeopleAudience', suggestedMinAge: 3, suggestedMaxAge: 8}
      },
      faq
    ]
  }).replaceAll('<', '\\u003c');
}
