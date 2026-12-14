import { useState, useEffect } from 'react';
import SEOHead from '../components/SEOHead';
import Link from 'next/link';
import { 
  FaCalendar, FaClock, FaArrowRight, FaBookOpen, FaArrowUpFromBracket, 
  FaWhatsapp, FaTwitter, FaCopy, FaCheck, FaHouse, FaList, FaBolt,
  FaGhost, FaHeart, FaFire, FaWandMagicSparkles, FaFont, FaGamepad,
  FaBullseye, FaCrown, FaComment, FaHashtag
} from 'react-icons/fa6';

const ALL_SPANISH_BLOG_POSTS = [
  { slug: 'como-enviar-mensaje-en-blanco-whatsapp', title: 'Cómo Enviar un Mensaje en Blanco en WhatsApp', tags: ['WhatsApp', 'Texto Invisible'], FaIcon: FaGhost },
  { slug: 'te-quiero-1000-veces-copiar-pegar', title: 'Te Quiero 1000 Veces Copiar y Pegar', tags: ['WhatsApp', 'Repetidor'], FaIcon: FaHeart },
  { slug: 'spam-emojis-whatsapp', title: 'Spam de Emojis en WhatsApp', tags: ['WhatsApp', 'Emojis'], FaIcon: FaFire },
  { slug: 'texto-elegante-instagram', title: 'Texto Elegante para Instagram', tags: ['Instagram', 'Texto Elegante'], FaIcon: FaWandMagicSparkles },
  { slug: 'texto-en-negrita-generador', title: 'Generador de Texto en Negrita', tags: ['Negrita', 'Unicode'], FaIcon: FaFont },
  { slug: 'generador-nombres-free-fire', title: 'Nombres Estilosos para Free Fire', tags: ['Free Fire', 'Gaming'], FaIcon: FaGamepad },
  { slug: 'nombres-estilo-bgmi', title: 'Nombres Estilosos para BGMI y PUBG', tags: ['BGMI', 'Gaming'], FaIcon: FaBullseye },
  { slug: 'generador-nombres-estilosos-juegos', title: 'Generador de Nombres para Juegos', tags: ['Gaming', 'Nombres'], FaIcon: FaCrown },
  { slug: 'guia-repetidor-texto-whatsapp', title: 'Guía del Repetidor de Texto para WhatsApp', tags: ['WhatsApp', 'Repetidor'], FaIcon: FaComment },
  { slug: 'generador-texto-invisible-guia', title: 'Guía del Generador de Texto Invisible', tags: ['Texto Invisible', 'Unicode'], FaIcon: FaHashtag },
  { slug: 'texto-invisible-para-discord', title: 'Texto Invisible para Discord', tags: ['Discord', 'Texto Invisible'], FaIcon: FaComment },
];

function useTableOfContents() {
  const [headings, setHeadings] = useState([]);
  useEffect(() => {
    const els = document.querySelectorAll('.blog-content h2');
    const items = [];
    els.forEach((el, i) => {
      const id = 'section-' + i;
      el.id = id;
      items.push({ id, text: el.textContent });
    });
    setHeadings(items);
  }, []);
  return headings;
}

function ShareButtons({ title, url }) {
  const [copied, setCopied] = useState(false);
  const fullUrl = `https://textbolt.net${url}`;
  const handleCopy = async () => {
    await navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-xs font-bold text-gray-500"><FaArrowUpFromBracket className="inline mr-1" />Compartir:</span>
      <a href={`https://wa.me/?text=${encodeURIComponent(title + ' ' + fullUrl)}`} target="_blank" rel="noopener" className="px-2.5 py-1 rounded-lg bg-[#25D366] text-white text-[11px] font-medium inline-flex items-center gap-1"><FaWhatsapp className="w-3 h-3" /> WhatsApp</a>
      <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(fullUrl)}`} target="_blank" rel="noopener" className="px-2.5 py-1 rounded-lg bg-gray-800 text-white text-[11px] font-medium inline-flex items-center gap-1"><FaTwitter className="w-3 h-3" /> X</a>
      <button onClick={handleCopy} className={`px-2.5 py-1 rounded-lg text-[11px] font-medium inline-flex items-center gap-1 transition-all ${copied ? 'bg-emerald-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}>
        {copied ? <><FaCheck className="w-3 h-3" /> Copiado</> : <><FaCopy className="w-3 h-3" /> Enlace</>}
      </button>
    </div>
  );
}

export default function BlogLayoutES({ children, title, description, date, readTime, tags = [], canonical, currentSlug, hreflangEn, image, imageAlt, faqs, updated, dateISO, updatedISO }) {
  const headings = useTableOfContents();
  const relatedPosts = ALL_SPANISH_BLOG_POSTS.filter(p => p.slug !== currentSlug && p.tags.some(t => tags.includes(t))).slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "description": description,
    "inLanguage": "es",
    "author": { "@type": "Organization", "name": "TextBolt Team", "url": "https://textbolt.net/es/acerca-de" },
    "publisher": { "@type": "Organization", "name": "TextBolt", "url": "https://textbolt.net/es/" },
    ...(dateISO ? { "datePublished": dateISO } : {}),
    ...(updatedISO ? { "dateModified": updatedISO } : {}),
    ...(image ? { "image": `https://textbolt.net${image}` } : {}),
    "mainEntityOfPage": `https://textbolt.net${canonical}`,
    "url": `https://textbolt.net${canonical}`
  };
  const faqSchema = faqs && faqs.length ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } }))
  } : null;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://textbolt.net/es/" },
      { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://textbolt.net/es/blog" },
      { "@type": "ListItem", "position": 3, "name": title, "item": `https://textbolt.net${canonical}` }
    ]
  };

  return (
    <>
      <SEOHead
        lang="es"
        title={`${title} | TextBolt Blog`}
        description={description}
        canonical={canonical}
        keywords={tags.join(', ')}
        type="article"
        schema={[articleSchema, breadcrumbSchema, ...(faqSchema ? [faqSchema] : [])]}
        hreflangEn={hreflangEn}
        hreflangEs={canonical}
      />

      {/* Blog Header */}
      <section className="bg-gradient-to-br from-emerald-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-950 dark:to-emerald-950/20 py-6 sm:py-10 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-3xl mx-auto px-4">
          <nav className="flex flex-wrap items-center gap-1.5 text-xs text-gray-500 mb-4">
            <Link href="/es/" className="hover:text-brand flex items-center gap-1"><FaHouse className="text-[11px]" /> Inicio</Link>
            <span>/</span>
            <Link href="/es/blog" className="hover:text-brand flex items-center gap-1"><FaBookOpen className="text-[11px]" /> Blog</Link>
            <span>/</span>
            <span className="text-gray-700 dark:text-gray-300 truncate max-w-[140px] sm:max-w-[280px]">{title}</span>
          </nav>
          <h1 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 dark:text-gray-100 leading-snug mb-3 break-words">{title}</h1>
          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mb-3">
            {date && <span className="flex items-center gap-1"><FaCalendar /> {date}</span>}
            {updated && <span className="flex items-center gap-1">Actualizado: {updated}</span>}
            {readTime && <span className="flex items-center gap-1"><FaClock /> {readTime}</span>}
          </div>
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {tags.map(tag => <span key={tag} className="px-2 py-0.5 text-[10px] rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 font-bold">{tag}</span>)}
            </div>
          )}
          <div className="mt-4">
            <ShareButtons title={title} url={canonical} />
          </div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
        {image && (
          <img src={image} alt={imageAlt || title} width={1200} height={675} loading="lazy"
            className="block w-full max-w-3xl h-auto mx-auto rounded-2xl border border-gray-200 dark:border-gray-800 mb-8" />
        )}
        {/* Table of Contents */}
        {headings.length > 3 && (
          <div className="mb-8 p-4 bg-gray-50 dark:bg-gray-800/60 rounded-xl border border-gray-200 dark:border-gray-700">
            <h3 className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2 flex items-center gap-1.5"><FaList className="text-[11px]" /> Índice de Contenidos</h3>
            <ul className="space-y-1">
              {headings.map(h => (
                <li key={h.id}>
                  <a href={`#${h.id}`} className="text-sm text-gray-600 dark:text-gray-400 hover:text-brand transition-colors">{h.text}</a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Content */}
        <div className="blog-content prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
          {children}
        </div>

        {/* Share at bottom */}
        <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between flex-wrap gap-4">
          <ShareButtons title={title} url={canonical} />
          <Link href="/es/blog" className="text-sm font-bold text-brand hover:underline flex items-center gap-1">
            ← Volver a todos los artículos
          </Link>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2"><FaBookOpen className="text-brand text-sm" /> Artículos Relacionados</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {relatedPosts.map(p => {
                const PostIcon = p.FaIcon;
                return (
                  <Link key={p.slug} href={`/es/blog/${p.slug}`} className="p-3.5 bg-gray-50 dark:bg-gray-800/60 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-brand transition-all group">
                    <PostIcon className="text-xl text-brand mb-1" />
                    <h4 className="text-xs font-bold text-gray-800 dark:text-gray-200 group-hover:text-brand transition-colors line-clamp-2">{p.title}</h4>
                    <span className="text-[10px] text-gray-400 mt-2 inline-flex items-center gap-0.5">Leer <FaArrowRight className="text-[8px]" /></span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 text-white text-center">
          <h3 className="text-xl font-bold mb-2">¡Prueba las Herramientas de TextBolt Gratis!</h3>
          <p className="text-sm text-emerald-100 mb-4">Repite texto hasta 100,000 veces, genera caracteres invisibles y fuentes elegantes al instante.</p>
          <Link href="/es/" className="inline-block px-6 py-2.5 bg-white text-emerald-700 font-bold rounded-xl shadow-lg hover:bg-emerald-50 transition-all text-sm flex items-center gap-1.5 justify-center">
            <FaBolt className="text-brand" /> Abrir Repetidor de Texto
          </Link>
        </div>
      </div>
    </>
  );
}
