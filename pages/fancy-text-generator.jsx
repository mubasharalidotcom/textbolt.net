import { useState, useEffect, useMemo } from 'react';
import SEOHead from '../components/SEOHead';
import Link from 'next/link';
import { FancyFonts, Clipboard } from '../lib/engine';
import {
  FaWandMagicSparkles, FaCopy, FaCheck, FaMagnifyingGlass, FaFilter,
  FaGhost, FaHashtag, FaRepeat, FaWhatsapp, FaPaintbrush, FaPenFancy,
  FaFaceGrinTongueWink, FaFont, FaBoxOpen, FaBookOpen
} from 'react-icons/fa6';

const CATEGORIES = [
  { id: 'all', label: 'All Styles', FaIcon: FaWandMagicSparkles },
  { id: 'basic', label: 'Basic', FaIcon: FaFont },
  { id: 'decorative', label: 'Decorative', FaIcon: FaPaintbrush },
  { id: 'fun', label: 'Fun & Wacky', FaIcon: FaFaceGrinTongueWink },
  { id: 'typographic', label: 'Typographic', FaIcon: FaPenFancy },
  { id: 'special', label: 'Special', FaIcon: FaBoxOpen },
];

// Extended decorative styles with borders/decorations
const EXTRA_STYLES = [
  { name: 'Cursive with Stars', category: 'decorative', transform: (text) => '✨' + FancyFonts.applyStyleByName(text, 'Script / Cursive') + '✨' },
  { name: 'Cursive with Hearts', category: 'decorative', transform: (text) => '💕' + FancyFonts.applyStyleByName(text, 'Script / Cursive') + '💕' },
  { name: 'Hearts Between', category: 'fun', transform: (text) => text.split('').join('❤️') },
  { name: 'Stars Between', category: 'fun', transform: (text) => text.split('').join('✨') },
  { name: 'Fire Between', category: 'fun', transform: (text) => text.split('').join('🔥') },
  { name: 'Elegant Swirls', category: 'decorative', transform: (text) => '꧁' + text + '꧂' },
  { name: 'Heavy Brackets', category: 'special', transform: (text) => '【' + text + '】' },
  { name: 'Japanese Style', category: 'special', transform: (text) => '「 ' + text + ' 」' },
  { name: 'Arrow Border', category: 'special', transform: (text) => '»»-----------► ' + text + ' ◄-----------««' },
  { name: 'Dotted Border', category: 'special', transform: (text) => '░▒▓█ ' + text + ' █▓▒░' },
  { name: 'Spiked Brackets', category: 'decorative', transform: (text) => '༺ ' + text + ' ༻' },
  { name: 'Moon and Stars', category: 'fun', transform: (text) => '☾ ' + text + ' ☽' },
  { name: 'Ribbon Bows', category: 'decorative', transform: (text) => '୨୧・' + text + '・୨୧' },
  { name: 'Clap Back', category: 'fun', transform: (text) => text.split(' ').join(' 👏 ') + ' 👏' },
  { name: 'Wide Spaced', category: 'typographic', transform: (text) => text.split('').join(' ') },
  { name: 'Reverse', category: 'fun', transform: (text) => Array.from(text).reverse().join('') },
  { name: 'Upside Down (Alt)', category: 'fun', transform: (text) => { const map = {'a':'ɐ','b':'q','c':'ɔ','d':'p','e':'ǝ','f':'ɟ','g':'ƃ','h':'ɥ','i':'ᴉ','j':'ɾ','k':'ʞ','l':'l','m':'ɯ','n':'u','o':'o','p':'d','q':'b','r':'ɹ','s':'s','t':'ʇ','u':'n','v':'ʌ','w':'ʍ','x':'x','y':'ʎ','z':'z','A':'∀','B':'q','C':'Ɔ','D':'p','E':'Ǝ','F':'Ⅎ','G':'⅁','H':'H','I':'I','J':'ſ','K':'ʞ','L':'˥','W':'M','N':'N','O':'O','P':'Ԁ','Q':'Q','R':'ɹ','S':'S','T':'⊥','U':'∩','V':'Λ','W':'M','X':'X','Y':'⅄','Z':'Z'}; return Array.from(text).map(c => map[c] || c).reverse().join(''); } },
];

export default function FancyTextGenerator() {
  const [input, setInput] = useState('TextBolt');
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [copiedSelected, setCopiedSelected] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState(0);

  // Build all styles
  const allStyles = useMemo(() => {
    const builtIn = FancyFonts.getStyleCatalog().map(s => ({
      name: s.name,
      category: s.category,
      text: FancyFonts.applyStyle(input || 'TextBolt', s.index),
      index: s.index,
      isBuiltIn: true,
    }));
    const extra = EXTRA_STYLES.map((s, i) => ({
      name: s.name,
      category: s.category,
      text: s.transform(input || 'TextBolt'),
      index: builtIn.length + i,
      isBuiltIn: false,
    }));
    return [...builtIn, ...extra];
  }, [input]);

  // Filter styles
  const filteredStyles = useMemo(() => {
    let styles = allStyles;
    if (activeCategory !== 'all') styles = styles.filter(s => s.category === activeCategory);
    if (search) styles = styles.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));
    return styles;
  }, [allStyles, activeCategory, search]);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts = { all: allStyles.length };
    allStyles.forEach(s => { counts[s.category] = (counts[s.category] || 0) + 1; });
    return counts;
  }, [allStyles]);

  const selectedOutput = allStyles[selectedStyle]?.text || '';

  const handleCopy = async (text, index) => {
    const ok = await Clipboard.copyToClipboard(text);
    if (ok) {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1500);
    }
  };

  const handleCopySelected = async () => {
    const ok = await Clipboard.copyToClipboard(selectedOutput);
    if (ok) {
      setCopiedSelected(true);
      setTimeout(() => setCopiedSelected(false), 1500);
    }
  };

  const handleWhatsAppSelected = () => {
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(selectedOutput)}`;
    window.open(url, '_blank');
  };

  const fancySchemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Fancy Text Generator",
      "url": "https://textbolt.net/fancy-text-generator",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "All",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      "description": "Convert text into 50+ stylish Unicode fonts: Bold, Cursive, Gothic, Bubble, Zalgo & Small Caps."
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://textbolt.net/" },
        { "@type": "ListItem", "position": 2, "name": "Fancy Text Generator", "item": "https://textbolt.net/fancy-text-generator" }
      ]
    }
  ];

  return (
    <>
      <SEOHead
        title="✨ Fancy Text Generator — 50+ Cool & Stylish Fonts"
        description="Convert text into 50+ stylish Unicode fonts: Bold, Cursive, Gothic, Bubble, Zalgo & Small Caps. Copy instantly for Instagram bios, WhatsApp & PUBG names."
        canonical="/fancy-text-generator"
        keywords="Fancy Text Generator, Stylish Text Generator, Unicode Font Generator, Glitch Text Generator, Cool Fonts Generator, Instagram Font Generator, WhatsApp Stylish Text, Gaming Name Font"
        schema={fancySchemas}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-amber-50 via-white to-orange-50 dark:from-gray-900 dark:via-gray-950 dark:to-amber-950/20 py-6 sm:py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Fancy Text Generator</span>
            <span className="block text-gray-800 dark:text-gray-200 mt-1 text-lg sm:text-2xl">50+ Stylish Unicode Font Styles ✨</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">Type text, pick a style, copy instantly. Free, no signup.</p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-3 sm:px-4 py-6 sm:py-8">

        {/* Input + Selected Output */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 p-4 sm:p-6 mb-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Input */}
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Your Text</label>
              <input type="text" value={input} onChange={e => setInput(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-base focus:ring-2 focus:ring-amber-500 transition-all"
                placeholder="Type text here..." />
              {/* Quick phrases */}
              <div className="flex flex-nowrap overflow-x-auto gap-1.5 mt-2 pb-1">
                {['I Love You ❤️','Happy Birthday 🎂','Good Morning ☀️','URGENT 🚨','You Are The Best 🌟'].map(p => (
                  <button key={p} onClick={() => setInput(p)}
                    className="flex-shrink-0 px-2.5 py-1 rounded-full text-[11px] font-medium bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:bg-amber-100 transition-all active:scale-95 whitespace-nowrap">{p}</button>
                ))}
              </div>
            </div>
            {/* Selected Output */}
            <div className="bg-gray-50 dark:bg-gray-800/60 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Preview ({allStyles[selectedStyle]?.name || 'Default'})</label>
              <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-4 min-h-[80px] shadow-inner flex items-center">
                <p className="text-xl text-gray-800 dark:text-gray-200 break-all select-all font-mono">{selectedOutput}</p>
              </div>
              <div className="flex gap-2 mt-2">
                <button onClick={handleCopySelected}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-medium text-sm transition-all active:scale-95 ${copiedSelected ? 'bg-emerald-600 text-white' : 'bg-amber-500 hover:bg-amber-600 text-white'}`}>
                  {copiedSelected ? <><FaCheck /> Copied!</> : <><FaCopy /> Copy Style</>}
                </button>
                <button onClick={handleWhatsAppSelected}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-medium text-sm bg-emerald-600 hover:bg-emerald-700 text-white transition-all active:scale-95">
                  <FaWhatsapp className="text-base" /> WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-nowrap overflow-x-auto gap-1.5 mb-4 pb-1">
          {CATEGORIES.map(cat => {
            const CatIcon = cat.FaIcon;
            return (
              <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-bold transition-all active:scale-95 border flex items-center gap-1 ${activeCategory === cat.id ? 'bg-amber-500 text-white border-amber-500' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700'}`}>
                <CatIcon className="text-[10px]" /> {cat.label} <span className="ml-1 opacity-70">{categoryCounts[cat.id] || 0}</span>
              </button>
            );
          })}
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <FaMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-amber-500"
            placeholder="Search styles..." />
        </div>

        {/* Styles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {filteredStyles.map((s, i) => (
            <div key={s.index} onClick={() => setSelectedStyle(s.index)}
              className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${selectedStyle === s.index ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-400 shadow-sm' : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 hover:border-amber-300'}`}>
              <div className="flex-1 min-w-0 mr-2 overflow-hidden">
                <p className="text-[11px] font-bold text-amber-600 dark:text-amber-400 mb-0.5">{s.name}</p>
                <p className="text-sm text-gray-800 dark:text-gray-200 break-all font-mono truncate">{s.text}</p>
              </div>
              <button onClick={(e) => { e.stopPropagation(); handleCopy(s.text, s.index); }}
                className={`flex-shrink-0 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all active:scale-95 ${copiedIndex === s.index ? 'bg-emerald-500 text-white' : 'bg-amber-500 hover:bg-amber-600 text-white'}`}>
                {copiedIndex === s.index ? <FaCheck /> : <FaCopy />}
              </button>
            </div>
          ))}
        </div>

        {filteredStyles.length === 0 && (
          <p className="text-center text-gray-400 py-8">No styles found for this search.</p>
        )}

        {/* ===== SEO CONTENT SECTION ===== */}
        <div className="mt-12 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">What is a Fancy Text Generator?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            A <strong>fancy text generator</strong> is a free online tool that converts normal text into stylish Unicode fonts. 
            Instead of installing custom fonts, a fancy text generator uses special Unicode characters that look like different 
            font styles — Bold, Italic, Gothic, Cursive, Bubble, Small Caps, and more. Because these are real text characters 
            (not images), they work everywhere: Instagram bios, WhatsApp messages, Facebook posts, Twitter/X profiles, 
            TikTok captions, Discord usernames, and gaming profiles.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">How to Use the Fancy Text Generator</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Using TextBolt's fancy text generator is simple and requires no signup:
          </p>
          <ol className="text-gray-600 dark:text-gray-400 space-y-2 list-decimal list-inside">
            <li><strong>Type your text</strong> in the input field above — your name, bio, caption, or any word.</li>
            <li><strong>Browse 50+ styles</strong> — scroll through Bold, Italic, Gothic, Bubble, and more.</li>
            <li><strong>Click "Copy"</strong> on any style you like.</li>
            <li><strong>Paste anywhere</strong> — Instagram bio, WhatsApp, Discord, games, or any app.</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Popular Font Styles Available</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 not-prose mt-4">
            {[
              { name: 'Bold', example: '𝗧𝗲𝘅𝘁𝗕𝗼𝗹𝗱', use: 'Instagram bios, emphasis' },
              { name: 'Italic', example: '𝘛𝘦𝘹𝘵𝘉𝘰𝘭𝘥', use: 'Elegant profiles, captions' },
              { name: 'Script / Cursive', example: '𝒯𝑒𝓍𝓉𝐵𝑜𝓁𝒹', use: 'Decorative bios, names' },
              { name: 'Gothic', example: '𝔗𝔢𝔰𝔱𝔅𝔬𝔩𝔡', use: 'Gaming names, dramatic text' },
              { name: 'Bubble', example: 'Ⓣⓔⓢ𝑡', use: 'Fun, playful profiles' },
              { name: 'Small Caps', example: 'ᴛᴇxᴛʙᴏʟᴅ', use: 'Clean, professional look' },
              { name: 'Monospace', example: '𝚝𝚎𝚡𝚝𝚋𝚘𝚕𝚍', use: 'Code-style, tech profiles' },
              { name: 'Zalgo (Glitch)', example: 'T̛e̋x̋t̋', use: 'Creepy, aesthetic, memes' },
            ].map(s => (
              <div key={s.name} className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-3 border border-amber-100 dark:border-amber-800">
                <p className="font-bold text-amber-800 dark:text-amber-300 text-sm">{s.name}</p>
                <p className="text-lg text-gray-800 dark:text-gray-200 font-mono mt-1">{s.example}</p>
                <p className="text-[11px] text-amber-600 dark:text-amber-400 mt-1">{s.use}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">How Unicode Fonts Actually Work</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            When you use this generator, you are not installing traditional font files (.ttf or .woff) or modifying CSS stylesheets. Instead, TextBolt mathematically maps each standard alphanumeric letter to its corresponding glyph inside the universal <strong>Unicode Mathematical Alphanumeric Symbols</strong> block (ranging from U+1D400 to U+1D7FF).
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Because these symbols are built into the international character set natively supported by iOS, Android, macOS, and Windows, they render identically everywhere without requiring your viewers to download custom fonts or plugins.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Accessibility &amp; Design Best Practices</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose mb-6">
            <div className="bg-amber-50/60 dark:bg-amber-950/20 p-4 rounded-xl border border-amber-200 dark:border-amber-800">
              <h3 className="font-bold text-amber-900 dark:text-amber-300 text-sm mb-1.5">Strategic Heading Emphasis</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                Use stylized fonts primarily for display names, key headlines, calls to action, and short bio tags. Avoid formatting large paragraphs of body text in heavy decorative fonts to maintain high visual comfort for readers.
              </p>
            </div>
            <div className="bg-amber-50/60 dark:bg-amber-950/20 p-4 rounded-xl border border-amber-200 dark:border-amber-800">
              <h3 className="font-bold text-amber-900 dark:text-amber-300 text-sm mb-1.5">Screen Reader Considerations</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                Assistive screen readers for visually impaired users read these glyphs by their technical names (e.g. "Mathematical Bold Capital A"). Always keep essential contact details and hyperlinks in standard plain text.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Where to Use Fancy Text</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Fancy Unicode text works on all modern platforms. Here are the most popular uses:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 space-y-1">
            <li><strong>Instagram</strong> — Bios, captions, display names, reel titles</li>
            <li><strong>WhatsApp</strong> — Status, about section, group names</li>
            <li><strong>TikTok</strong> — Display names, bios, captions</li>
            <li><strong>Discord</strong> — Usernames, server names, nicknames</li>
            <li><strong>Gaming</strong> — Free Fire, BGMI, PUBG, Valorant, Roblox names</li>
            <li><strong>Twitter/X</strong> — Display names, bios, tweets</li>
            <li><strong>Facebook</strong> — Profile names, posts, comments</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-3 not-prose">
            {[
              { q: 'What is a fancy text generator?', a: 'A fancy text generator converts normal text into stylish Unicode characters that look like different fonts. You type your text, pick a style, and copy-paste it anywhere.' },
              { q: 'Do fancy fonts work on all devices?', a: 'Yes! Unicode fancy text works on Android, iPhone, Windows, Mac, and Linux. It displays correctly on Instagram, WhatsApp, Discord, TikTok, and most modern apps.' },
              { q: 'Will Instagram ban me for using fancy text?', a: 'No. Fancy Unicode text is standard text and is fully supported by Instagram. Millions of users use fancy fonts in their bios every day.' },
              { q: 'Can I use fancy text in my @username?', a: 'No. @usernames on most platforms only accept standard letters, numbers, and underscores. Use fancy text in your Display Name and Bio instead.' },
              { q: 'How many font styles does TextBolt offer?', a: 'TextBolt offers 50+ Unicode font styles organized by category: Basic, Decorative, Fun, Typographic, and Special.' },
              { q: 'Is this fancy text generator free?', a: 'Yes, 100% free with no signup, no limits, and no watermarks.' },
              { q: 'Can I use fancy text for gaming names?', a: 'Yes! Many gamers use fancy text for Free Fire, BGMI, PUBG, Valorant, and Roblox names. Gothic, Bubble, and Script styles are the most popular.' },
              { q: 'What is Zalgo / glitch text?', a: 'Zalgo text adds combining diacritical marks above and below characters, creating a creepy, glitchy effect. It\'s popular for memes, horror aesthetics, and edgy Discord names.' },
              { q: 'Does fancy text work in WhatsApp messages?', a: 'Yes! Copy any fancy text style and paste it into WhatsApp chat, status, or about section.' },
              { q: 'Can I use fancy text in email?', a: 'Yes, but some email clients may not render all Unicode styles correctly. Test before sending.' },
            ].map((faq, i) => (
              <details key={i} className="group bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
                <summary className="flex items-center justify-between px-4 py-3 cursor-pointer text-sm font-semibold text-gray-800 dark:text-gray-200 hover:text-brand">
                  {faq.q}
                  <svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
                </summary>
                <div className="px-4 pb-3 text-sm text-gray-600 dark:text-gray-400">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>

        {/* Related Tools */}
        <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-800">
          <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-4">Related Tools & Articles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { href: '/', icon: <FaRepeat className="text-brand" />, title: 'Text Repeater', desc: 'Repeat text up to 100K times.' },
              { href: '/blank-text-generator', icon: <FaGhost className="text-purple-500" />, title: 'Blank Text', desc: 'Invisible characters.' },
              { href: '/character-counter', icon: <FaHashtag className="text-blue-500" />, title: 'Char Counter', desc: 'Count chars & words.' },
              { href: '/blog/best-fancy-text-generator-for-instagram', icon: <FaBookOpen className="text-emerald-500" />, title: 'Best Fonts for Instagram', desc: 'Blog: How to use fancy text on Instagram.' },
              { href: '/blog/free-fire-stylish-name-generator', icon: <FaBookOpen className="text-emerald-500" />, title: 'Free Fire Stylish Names', desc: 'Blog: 1000+ gaming name ideas.' },
              { href: '/blog/bgmi-name-style-generator', icon: <FaBookOpen className="text-emerald-500" />, title: 'BGMI Name Generator', desc: 'Blog: Trending symbols & fonts.' },
            ].map(tool => (
              <Link key={tool.href} href={tool.href} className="block p-3 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-brand transition-all">
                <h3 className="font-bold text-sm text-gray-800 dark:text-gray-200 flex items-center gap-2">{tool.icon} {tool.title}</h3>
                <p className="text-[11px] text-gray-500 mt-0.5">{tool.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
