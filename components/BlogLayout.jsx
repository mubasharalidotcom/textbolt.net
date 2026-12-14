import { useState, useEffect } from 'react';
import SEOHead from '../components/SEOHead';
import Link from 'next/link';
import { 
  FaCalendar, FaClock, FaTag, FaArrowRight, FaBookOpen, FaArrowUpFromBracket, 
  FaWhatsapp, FaTwitter, FaCopy, FaCheck, FaHouse, FaList, FaBolt,
  FaGhost, FaHeart, FaFire, FaWandMagicSparkles, FaFont, FaGamepad,
  FaBullseye, FaCrown, FaComment, FaStar, FaHashtag, FaPalette, FaBroom,
  FaFilter, FaScrewdriverWrench
} from 'react-icons/fa6';

const ALL_BLOG_POSTS = [
  { slug: 'how-to-send-blank-message-on-whatsapp', title: 'How to Send Blank Message on WhatsApp', tags: ['WhatsApp', 'Blank Text'], FaIcon: FaGhost },
  { slug: 'i-love-you-1000-times-copy-paste', title: 'I Love You 1000 Times Copy Paste', tags: ['WhatsApp', 'Text Repeater'], FaIcon: FaHeart },
  { slug: 'whatsapp-emoji-spam', title: 'WhatsApp Emoji Spam Guide', tags: ['WhatsApp', 'Emoji'], FaIcon: FaFire },
  { slug: 'best-fancy-text-generator-for-instagram', title: 'Best Fancy Text Generator for Instagram', tags: ['Instagram', 'Fancy Text'], FaIcon: FaWandMagicSparkles },
  { slug: 'bold-text-generator', title: 'Bold Text Generator', tags: ['Bold Text', 'Unicode'], FaIcon: FaFont },
  { slug: 'free-fire-stylish-name-generator', title: 'Free Fire Stylish Name Generator', tags: ['Free Fire', 'Gaming'], FaIcon: FaGamepad },
  { slug: 'bgmi-name-style-generator', title: 'BGMI Name Style Generator', tags: ['BGMI', 'Gaming'], FaIcon: FaBullseye },
  { slug: 'stylish-name-generator-for-gaming', title: 'Stylish Name Generator for Gaming', tags: ['Gaming', 'Stylish Name'], FaIcon: FaCrown },
  { slug: 'whatsapp-text-repeater-guide', title: 'WhatsApp Text Repeater Guide', tags: ['WhatsApp', 'Text Repeater'], FaIcon: FaComment },
  { slug: 'invisible-text-generator-guide', title: 'Invisible Text Generator Guide', tags: ['Blank Text', 'Unicode'], FaIcon: FaHashtag },
  { slug: 'blank-text-for-discord', title: 'Blank Text for Discord', tags: ['Discord', 'Blank Text'], FaIcon: FaComment },
];

// Auto-generate ToC from content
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
      <span className="text-xs font-bold text-gray-500"><FaArrowUpFromBracket className="inline mr-1" />Share:</span>
      <a href={`https://wa.me/?text=${encodeURIComponent(title + ' ' + fullUrl)}`} target="_blank" rel="noopener" className="px-2.5 py-1 rounded-lg bg-[#25D366] text-white text-[11px] font-medium inline-flex items-center gap-1"><FaWhatsapp className="w-3 h-3" /> WhatsApp</a>
      <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(fullUrl)}`} target="_blank" rel="noopener" className="px-2.5 py-1 rounded-lg bg-gray-800 text-white text-[11px] font-medium inline-flex items-center gap-1"><FaTwitter className="w-3 h-3" /> X</a>
      <button onClick={handleCopy} className={`px-2.5 py-1 rounded-lg text-[11px] font-medium inline-flex items-center gap-1 transition-all ${copied ? 'bg-emerald-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}>
        {copied ? <><FaCheck className="w-3 h-3" /> Copied</> : <><FaCopy className="w-3 h-3" /> Link</>}
      </button>
    </div>
  );
}

export default function BlogLayout({ children, title, description, date, readTime, tags = [], canonical, currentSlug, image, imageAlt, faqs, updated, dateISO, updatedISO }) {
  const headings = useTableOfContents();
  const relatedPosts = ALL_BLOG_POSTS.filter(p => p.slug !== currentSlug && p.tags.some(t => tags.includes(t))).slice(0, 3);

  // Article + BreadcrumbList + FAQPage JSON-LD schema
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "description": description,
    "inLanguage": "en",
    "author": { "@type": "Organization", "name": "TextBolt Team", "url": "https://textbolt.net/about" },
    "publisher": { "@type": "Organization", "name": "TextBolt", "url": "https://textbolt.net/" },
    ...(dateISO ? { "datePublished": dateISO } : {}),
    ...(updatedISO ? { "dateModified": updatedISO } : {}),
    ...(image ? { "image": `https://textbolt.net${image}` } : {}),
    "mainEntityOfPage": `https://textbolt.net${canonical}`,
    "url": `https://textbolt.net${canonical}`
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://textbolt.net/" },
      { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://textbolt.net/blog" },
      { "@type": "ListItem", "position": 3, "name": title, "item": `https://textbolt.net${canonical}` }
    ]
  };
  const faqSchema = faqs && faqs.length ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } }))
  } : null;

  return (
    <>
      <SEOHead title={`${title} | TextBolt Blog`} description={description} canonical={canonical} keywords={tags.join(', ')} type="article" schema={[articleSchema, breadcrumbSchema, ...(faqSchema ? [faqSchema] : [])]} />

      {/* Blog Header */}
      <section className="bg-gradient-to-br from-emerald-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-950 dark:to-emerald-950/20 py-6 sm:py-10 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-3xl mx-auto px-4">
          <nav className="flex flex-wrap items-center gap-1.5 text-xs text-gray-500 mb-4">
            <Link href="/" className="hover:text-brand flex items-center gap-1"><FaHouse className="text-[11px]" /> Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-brand flex items-center gap-1"><FaBookOpen className="text-[11px]" /> Blog</Link>
            <span>/</span>
            <span className="text-gray-700 dark:text-gray-300 truncate max-w-[140px] sm:max-w-[280px]">{title}</span>
          </nav>
          <h1 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 dark:text-gray-100 leading-snug mb-3 break-words">{title}</h1>
          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mb-3">
            {date && <span className="flex items-center gap-1"><FaCalendar /> {date}</span>}
            {updated && <span className="flex items-center gap-1">Updated: {updated}</span>}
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
            <h3 className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2 flex items-center gap-1.5"><FaList className="text-[11px]" /> Table of Contents</h3>
            <ul className="space-y-1">
              {headings.map(h => (
                <li key={h.id}>
                  <a href={`#${h.id}`} className="text-sm text-gray-600 dark:text-gray-400 hover:text-brand transition-colors">{h.text}</a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Article Content */}
        <article className="blog-content prose prose-gray dark:prose-invert max-w-none">
          {children}
        </article>

        {/* Author / CTA Box */}
        <div className="mt-10 p-5 bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 rounded-2xl border border-emerald-200 dark:border-emerald-800">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-brand flex items-center justify-center text-white flex-shrink-0">
              <FaBolt className="text-lg" />
            </div>
            <div>
              <p className="font-bold text-gray-800 dark:text-gray-200 text-sm">TextBolt Team</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Building free text tools for everyone. All tools are 100% client-side, private, and free forever.</p>
            </div>
          </div>
        </div>

        {/* Related Blog Posts */}
        {relatedPosts.length > 0 && (
          <div className="mt-8">
            <h3 className="font-bold text-gray-800 dark:text-gray-200 mb-3 text-base flex items-center gap-2"><FaBookOpen className="text-brand text-sm" /> Related Articles</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {relatedPosts.map(p => {
                const PostIcon = p.FaIcon;
                return (
                  <Link key={p.slug} href={`/blog/${p.slug}`} className="block p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-brand hover:shadow-md transition-all group">
                    <PostIcon className="text-2xl text-brand" />
                    <p className="text-sm font-bold text-gray-800 dark:text-gray-200 mt-2 group-hover:text-brand transition-colors">{p.title}</p>
                    <div className="flex items-center gap-1 mt-2 text-[10px] text-brand font-bold"><FaArrowRight /> Read more</div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Tools CTA */}
        <div className="mt-8 p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800">
          <h3 className="font-bold text-gray-800 dark:text-gray-200 mb-3 flex items-center gap-2"><FaScrewdriverWrench className="text-brand text-sm" /> Try These Free Tools</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { href: '/', FaIcon: FaBolt, label: 'Text Repeater', desc: 'Repeat up to 100K' },
              { href: '/fancy-text-generator', FaIcon: FaWandMagicSparkles, label: 'Fancy Text', desc: '54 Unicode styles' },
              { href: '/blank-text-generator', FaIcon: FaGhost, label: 'Blank Text', desc: 'Invisible characters' },
              { href: '/character-counter', FaIcon: FaHashtag, label: 'Char Counter', desc: 'Count & analyze' },
              { href: '/duplicate-line-remover', FaIcon: FaFilter, label: 'Duplicate Remover', desc: 'Remove duplicate lines' },
              { href: '/text-art-generator', FaIcon: FaPalette, label: 'Text Art', desc: 'Hearts, stars, boxes' },
              { href: '/line-cleanup', FaIcon: FaBroom, label: 'Line Cleanup', desc: 'Trim & dedupe' },
            ].map(tool => {
              const ToolIcon = tool.FaIcon;
              return (
                <Link key={tool.href} href={tool.href} className="block p-3 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-brand transition-all">
                  <ToolIcon className="text-lg text-brand" />
                  <p className="font-bold text-xs text-gray-800 dark:text-gray-200 mt-1">{tool.label}</p>
                  <p className="text-[10px] text-gray-500">{tool.desc}</p>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Bottom Share */}
        <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-800">
          <ShareButtons title={title} url={canonical} />
        </div>
      </div>
    </>
  );
}
