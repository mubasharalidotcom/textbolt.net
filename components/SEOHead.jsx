import Head from 'next/head';

const ROUTE_MAP_EN_TO_ES = {
  '/': '/es/',
  '/fancy-text-generator': '/es/generador-texto-elegante',
  '/blank-text-generator': '/es/generador-texto-invisible',
  '/character-counter': '/es/contador-de-caracteres',
  '/duplicate-line-remover': '/es/eliminador-lineas-duplicadas',
  '/line-cleanup': '/es/limpieza-de-lineas',
  '/text-art-generator': '/es/generador-arte-texto',
  '/about': '/es/acerca-de',
  '/contact': '/es/contacto',
  '/blog': '/es/blog',
  '/privacy-policy': '/es/politica-privacidad',
  '/terms-and-conditions': '/es/terminos-condiciones',
  '/cookie-policy': '/es/politica-cookies',
  '/disclaimer': '/es/aviso-legal',
  // Blog articles — corrected to match actual page slugs
  '/blog/how-to-send-blank-message-on-whatsapp': '/es/blog/como-enviar-mensaje-en-blanco-whatsapp',
  '/blog/i-love-you-1000-times-copy-paste': '/es/blog/te-quiero-1000-veces-copiar-pegar',
  '/blog/whatsapp-emoji-spam': '/es/blog/spam-emojis-whatsapp',
  '/blog/whatsapp-text-repeater-guide': '/es/blog/guia-repetidor-texto-whatsapp',
  '/blog/best-fancy-text-generator-for-instagram': '/es/blog/texto-elegante-instagram',
  '/blog/bold-text-generator': '/es/blog/texto-en-negrita-generador',
  '/blog/free-fire-stylish-name-generator': '/es/blog/generador-nombres-free-fire',
  '/blog/bgmi-name-style-generator': '/es/blog/nombres-estilo-bgmi',
  '/blog/stylish-name-generator-for-gaming': '/es/blog/generador-nombres-estilosos-juegos',
  '/blog/invisible-text-generator-guide': '/es/blog/generador-texto-invisible-guia',
  '/blog/blank-text-for-discord': '/es/blog/texto-invisible-para-discord',
};

const ROUTE_MAP_ES_TO_EN = Object.fromEntries(Object.entries(ROUTE_MAP_EN_TO_ES).map(([en, es]) => [es, en]));

export default function SEOHead({
  title,
  description,
  canonical,
  keywords,
  type = 'website',
  schema,
  lang,
  hreflangEn,
  hreflangEs,
}) {
  const base = 'https://textbolt.net';
  const url = canonical ? `${base}${canonical}` : base;
  
  // Auto-detect language if not explicitly provided
  const detectedLang = lang || (canonical?.startsWith('/es') ? 'es' : 'en');
  const ogLocale = detectedLang === 'es' ? 'es_ES' : 'en_US';

  // Auto-resolve hreflang links based on route mapping
  let enLink = hreflangEn;
  let esLink = hreflangEs;

  if (canonical) {
    if (!enLink) {
      if (detectedLang === 'es') {
        enLink = ROUTE_MAP_ES_TO_EN[canonical] || '/';
      } else {
        enLink = canonical;
      }
    }
    if (!esLink) {
      if (detectedLang === 'en') {
        esLink = ROUTE_MAP_EN_TO_ES[canonical] || '/es/';
      } else {
        esLink = canonical;
      }
    }
  }

  const fullTitle = title || (detectedLang === 'es' ? 'Repetidor de Texto GRATIS — Repite Texto 100,000 Veces!' : 'FREE Text Repeater — Repeat Text 100,000 Times Instantly!');
  const desc = description || (detectedLang === 'es' ? 'La herramienta #1 gratuita de repetición de texto online. Repite cualquier texto, palabra o emoji hasta 100,000 veces al instante.' : 'The #1 free Text Repeater tool online. Repeat any text, word, or emoji up to 100,000 times instantly.');

  const schemasToRender = Array.isArray(schema) ? schema : schema ? [schema] : [];

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content="index, follow" />
      <meta name="author" content="TextBolt" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta charSet="UTF-8" />
      <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
      <link rel="canonical" href={url} />

      {/* hreflang — Multilingual SEO */}
      {enLink && <link rel="alternate" hrefLang="en" href={`${base}${enLink}`} />}
      {esLink && <link rel="alternate" hrefLang="es" href={`${base}${esLink}`} />}
      <link rel="alternate" hrefLang="x-default" href={enLink ? `${base}${enLink}` : base} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content="TextBolt" />
      <meta property="og:image" content={`${base}/assets/textbolt-og.jpg`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:locale" content={ogLocale} />
      {detectedLang === 'es' ? (
        <meta property="og:locale:alternate" content="en_US" />
      ) : (
        <meta property="og:locale:alternate" content="es_ES" />
      )}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={`${base}/assets/textbolt-og.jpg`} />


      {/* Default Global Schemas */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": "TextBolt",
        "url": base,
        "description": "Free online Text Repeater, Fancy Text Generator, and Blank Text Generator tool.",
        "potentialAction": {
          "@type": "SearchAction",
          "target": `${base}/?q={search_term_string}`,
          "query-input": "required name=search_term_string"
        }
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "TextBolt",
        "url": base
      }) }} />

      {/* Custom Page Schemas (FAQPage, WebApplication, BreadcrumbList) */}
      {schemasToRender.map((s, idx) => (
        <script key={idx} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
    </Head>
  );
}
