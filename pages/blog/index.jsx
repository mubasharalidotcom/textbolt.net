import { useState } from 'react';
import SEOHead from '../../components/SEOHead';
import Link from 'next/link';
import { 
  FaCalendar, FaClock, FaArrowRight, FaMagnifyingGlass, FaBookOpen, FaStar,
  FaGhost, FaHeart, FaFire, FaWandMagicSparkles, FaFont, FaGamepad,
  FaBullseye, FaCrown, FaComment, FaHashtag
} from 'react-icons/fa6';

const POSTS = [
  { slug: 'how-to-send-blank-message-on-whatsapp', title: 'How to Send a Blank Message on WhatsApp — 2026 Guide', excerpt: 'Step-by-step guide to sending invisible/blank messages on WhatsApp using Unicode characters.', date: 'August 27, 2026', readTime: '5 min', category: 'WhatsApp', FaIcon: FaGhost, featured: true },
  { slug: 'i-love-you-1000-times-copy-paste', title: 'I Love You 1000 Times Copy and Paste — Generate Instantly', excerpt: 'Generate "I Love You" 100, 500, 1000, or 10000 times instantly. Copy and paste for WhatsApp.', date: 'August 27, 2026', readTime: '3 min', category: 'WhatsApp', FaIcon: FaHeart },
  { slug: 'whatsapp-emoji-spam', title: 'WhatsApp Emoji Spam — Repeat Emojis 100, 500, 1000 Times', excerpt: 'Generate emoji bombs for WhatsApp. Repeat hearts, fire, laughing emojis 100-1000 times.', date: 'August 27, 2026', readTime: '3 min', category: 'WhatsApp', FaIcon: FaFire },
  { slug: 'whatsapp-text-repeater-guide', title: 'WhatsApp Text Repeater — How to Repeat Messages & Emojis', excerpt: 'Learn how to repeat any text, emoji, or message for WhatsApp.', date: 'August 27, 2026', readTime: '4 min', category: 'WhatsApp', FaIcon: FaComment },
  { slug: 'best-fancy-text-generator-for-instagram', title: 'Best Fancy Text Generator for Instagram Bios & Captions', excerpt: 'Generate 50+ stylish Unicode fonts for Instagram bios, captions, and display names.', date: 'August 27, 2026', readTime: '6 min', category: 'Instagram', FaIcon: FaWandMagicSparkles },
  { slug: 'bold-text-generator', title: 'Bold Text Generator — Make Your Text Bold Anywhere', excerpt: 'Generate bold Unicode text for Instagram, WhatsApp, Discord, and more.', date: 'August 27, 2026', readTime: '4 min', category: 'Tools', FaIcon: FaFont },
  { slug: 'free-fire-stylish-name-generator', title: 'Free Fire Stylish Name Generator — 1000+ Cool Gaming Names', excerpt: 'Generate stylish Free Fire names with symbols, fonts, and decorations.', date: 'August 27, 2026', readTime: '7 min', category: 'Gaming', FaIcon: FaGamepad },
  { slug: 'bgmi-name-style-generator', title: 'BGMI Name Style Generator — Trending Symbols & Fonts', excerpt: 'Create stylish BGMI names with trending symbols, fonts, and decorations.', date: 'August 27, 2026', readTime: '6 min', category: 'Gaming', FaIcon: FaBullseye },
  { slug: 'stylish-name-generator-for-gaming', title: 'Stylish Name Generator for Gaming — FF, BGMI, PUBG', excerpt: 'Generate stylish gaming names with symbols and fancy fonts for any game.', date: 'August 27, 2026', readTime: '5 min', category: 'Gaming', FaIcon: FaCrown },
  { slug: 'invisible-text-generator-guide', title: 'Invisible Text Generator — Copy & Paste Blank Characters', excerpt: 'Everything about invisible Unicode characters. Zero Width Space, Hangul Filler, Braille Blank.', date: 'August 27, 2026', readTime: '5 min', category: 'Tools', FaIcon: FaHashtag },
  { slug: 'blank-text-for-discord', title: 'Blank Text for Discord — Invisible Names & Messages', excerpt: 'Use invisible Unicode characters for Discord nicknames, server names, and blank messages.', date: 'August 27, 2026', readTime: '4 min', category: 'Tools', FaIcon: FaComment },
];

const CATEGORIES = ['All', 'WhatsApp', 'Instagram', 'Gaming', 'Tools'];

export default function BlogIndex() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = POSTS.filter(p => {
    if (activeCategory !== 'All' && p.category !== activeCategory) return false;
    if (search && !p.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const featured = POSTS.find(p => p.featured);

  return (
    <>
      <SEOHead
        title="TextBolt Blog — Tips, Guides & Tutorials for Text Tools"
        description="Learn how to use text repeater, fancy text generator, blank text generator, and more. Tips for WhatsApp, Instagram, gaming names, and Unicode text."
        canonical="/blog"
        keywords="text repeater guide, fancy text tutorial, blank text whatsapp, gaming name generator, instagram fonts guide"
      />

      <section className="bg-gradient-to-br from-emerald-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-950 dark:to-emerald-950/20 py-8 sm:py-12 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <FaBookOpen className="text-brand text-2xl" />
            <h1 className="text-3xl sm:text-4xl font-extrabold">
              <span className="bg-gradient-to-r from-brand to-emerald-400 bg-clip-text text-transparent">TextBolt Blog</span>
            </h1>
          </div>
          <p className="mt-2 text-gray-600 dark:text-gray-400">Tips, guides, and tutorials for text tools, WhatsApp, Instagram, and gaming names.</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-8">
        {/* Search */}
        <div className="relative mb-6">
          <FaMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-brand"
            placeholder="Search blog posts..." />
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-6">
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all active:scale-95 ${activeCategory === cat ? 'bg-brand text-white border-brand' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700'}`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Post */}
        {featured && activeCategory === 'All' && !search && (
          <Link href={`/blog/${featured.slug}`} className="block mb-6 p-5 bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 rounded-2xl border border-emerald-200 dark:border-emerald-800 hover:border-brand hover:shadow-lg transition-all group">
            <span className="text-xs font-bold text-brand uppercase tracking-wider flex items-center gap-1"><FaStar className="text-[10px]" /> Featured</span>
            <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200 mt-1 group-hover:text-brand transition-colors">{featured.title}</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">{featured.excerpt}</p>
            <div className="flex items-center gap-3 mt-3">
              <span className="text-[11px] text-gray-400"><FaCalendar className="inline mr-1" />{featured.date}</span>
              <span className="text-[11px] text-gray-400"><FaClock className="inline mr-1" />{featured.readTime}</span>
              <span className="ml-auto text-xs font-bold text-brand flex items-center gap-1">Read article <FaArrowRight /></span>
            </div>
          </Link>
        )}

        {/* Posts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filtered.map(post => {
            const PostIcon = post.FaIcon;
            return (
              <Link key={post.slug} href={`/blog/${post.slug}`}
                className="block bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-5 hover:border-brand hover:shadow-md transition-all group">
                <PostIcon className="text-2xl text-brand" />
                <span className="ml-2 text-[10px] font-bold text-brand uppercase tracking-wider">{post.category}</span>
                <h2 className="text-base font-bold text-gray-800 dark:text-gray-200 mt-2 group-hover:text-brand transition-colors leading-tight">{post.title}</h2>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2 text-[10px] text-gray-400">
                    <span><FaCalendar className="inline mr-0.5" />{post.date}</span>
                    <span><FaClock className="inline mr-0.5" />{post.readTime}</span>
                  </div>
                  <FaArrowRight className="text-gray-300 group-hover:text-brand transition-colors text-sm" />
                </div>
              </Link>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-gray-400 py-12">No posts found for this search.</p>
        )}
      </section>
    </>
  );
}
