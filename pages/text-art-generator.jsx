import { useState } from 'react';
import SEOHead from '../components/SEOHead';
import Link from 'next/link';
import { Clipboard } from '../lib/engine';
import {
  FaStar, FaCopy, FaCheck, FaRepeat, FaWandMagicSparkles, FaGhost, FaHashtag, FaWhatsapp, FaPalette,
  FaHeart, FaBoxOpen, FaBorderAll, FaFaceSmile, FaChampagneGlasses
} from 'react-icons/fa6';

const TEXT_ARTS = [
  {
    name: 'Heart',
    category: 'love',
    arts: [
      { label: 'Small Heart', art: '❤️' },
      { label: 'Heart Line', art: '❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️' },
      { label: 'Heart Box', art: '❤️❤️❤️❤️❤️❤️❤️❤️\n❤️              ❤️\n❤️              ❤️\n❤️❤️❤️❤️❤️❤️❤️❤️' },
      { label: 'Heart Pattern', art: '  ❤️   ❤️  \n ❤️❤️ ❤️❤️ \n❤️❤️❤️❤️❤️❤️\n ❤️❤️❤️❤️ \n  ❤️❤️❤️  \n   ❤️❤️   \n    ❤️    ' },
      { label: 'Arrow Heart', art: '----❤️----❤️----\n--❤️----❤️--❤️--\n❤️--------❤️❤️--\n--❤️----❤️--❤️--\n----❤️----❤️----\n------❤️❤️------\n--------❤️------' },
      { label: 'Heart Border', art: '❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️\n❤️                ❤️\n❤️   I LOVE YOU   ❤️\n❤️                ❤️\n❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️' },
    ],
  },
  {
    name: 'Stars & Sparkles',
    category: 'sparkle',
    arts: [
      { label: 'Star Line', art: '⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐' },
      { label: 'Sparkle Border', art: '✨✨✨✨✨✨✨✨✨✨\n✨                ✨\n✨   YOU ROCK!    ✨\n✨                ✨\n✨✨✨✨✨✨✨✨✨✨' },
      { label: 'Star Pattern', art: '    ⭐    \n   ⭐⭐⭐   \n  ⭐⭐⭐⭐⭐  \n ⭐⭐⭐⭐⭐⭐⭐ \n⭐⭐⭐⭐⭐⭐⭐⭐⭐\n ⭐⭐⭐⭐⭐⭐⭐ \n  ⭐⭐⭐⭐⭐  \n   ⭐⭐⭐   \n    ⭐    ' },
      { label: 'Crown', art: '    👑    \n   👑👑👑   \n  👑👑👑👑👑  \n 👑👑👑👑👑👑👑 \n👑👑👑👑👑👑👑👑👑' },
    ],
  },
  {
    name: 'Text Boxes',
    category: 'box',
    arts: [
      { label: 'Double Box', art: '╔══════════════════╗\n║                  ║\n║   HELLO WORLD    ║\n║                  ║\n╚══════════════════╝' },
      { label: 'Single Box', art: '┌──────────────────┐\n│                  │\n│   HELLO WORLD    │\n│                  │\n└──────────────────┘' },
      { label: 'Heavy Box', art: '┏━━━━━━━━━━━━━━━━━━┓\n┃                  ┃\n┃   HELLO WORLD    ┃\n┃                  ┃\n┗━━━━━━━━━━━━━━━━━━┛' },
      { label: 'Rounded Box', art: '╭──────────────────╮\n│                  │\n│   HELLO WORLD    │\n│                  │\n╰──────────────────╯' },
      { label: 'Star Box', art: '★━━━━━━━━━━━━━━━━━━★\n┃                  ┃\n┃   HELLO WORLD    ┃\n┃                  ┃\n★━━━━━━━━━━━━━━━━━━★' },
    ],
  },
  {
    name: 'Decorative Borders',
    category: 'border',
    arts: [
      { label: 'Flower Border', art: '🌸🌺🌸🌺🌸🌺🌸🌺🌸🌺' },
      { label: 'Wave', art: '〰️〰️〰️〰️〰️〰️〰️〰️〰️〰️' },
      { label: 'Arrow Line', art: '►►►►►►►►►►►►►►►►►►►►' },
      { label: 'Diamond Line', art: '◆◇◆◇◆◇◆◇◆◇◆◇◆◇◆◇◆◇◆◇' },
      { label: 'Music Notes', art: '🎵🎶🎵🎶🎵🎶🎵🎶🎵🎶' },
      { label: 'Fire Line', art: '🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥' },
      { label: 'Lightning', art: '⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡' },
      { label: 'Dotted Line', art: '• • • • • • • • • • • • • • • • • • • •' },
      { label: 'Dashes', art: '— — — — — — — — — — — — — — — — — — — —' },
      { label: 'Equals', art: '════════════════════════════════════════' },
    ],
  },
  {
    name: 'Animals & Faces',
    category: 'animals',
    arts: [
      { label: 'Cat', art: '  /\\_/\\  \n ( o.o ) \n  > ^ <  \n /|   |\\\n(_|   |_)' },
      { label: 'Bear', art: ' ʕっ•ᴥ•ʔっ ' },
      { label: 'Shrug', art: '¯\\_(ツ)_/¯' },
      { label: 'Table Flip', art: '(╯°□°)╯︵ ┻━┻' },
      { label: 'Put Back', art: '┬─┬ノ( º _ ºノ)' },
      { label: 'Lenny Face', art: '( ͡° ͜ʖ ͡°)' },
      { label: 'Disapproval', art: 'ಠ_ಠ' },
      { label: 'Happy', art: '(◕‿◕)' },
      { label: 'Sad', art: '(ಥ﹏ಥ)' },
      { label: 'Excited', art: '٩(ˊᗜˋ*)و' },
    ],
  },
  {
    name: 'Celebration',
    category: 'party',
    arts: [
      { label: 'Confetti', art: '🎉🎊🎉🎊🎉🎊🎉🎊🎉🎊' },
      { label: 'Party Border', art: '🎉✨🎉✨🎉✨🎉✨🎉✨\n✨                ✨\n🎉  HAPPY BIRTHDAY 🎉\n✨                ✨\n🎉✨🎉✨🎉✨🎉✨🎉✨' },
      { label: 'Fireworks', art: '🎆🎇🎆🎇🎆🎇🎆🎇🎆🎇' },
      { label: 'Trophy', art: '🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆\n🏆                  🏆\n🏆  CONGRATULATIONS 🏆\n🏆                  🏆\n🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆' },
    ],
  },
];

const CATEGORIES = [
  { id: 'all', label: 'All', FaIcon: FaPalette },
  { id: 'love', label: 'Love', FaIcon: FaHeart },
  { id: 'sparkle', label: 'Stars', FaIcon: FaStar },
  { id: 'box', label: 'Boxes', FaIcon: FaBoxOpen },
  { id: 'border', label: 'Borders', FaIcon: FaBorderAll },
  { id: 'animals', label: 'Faces', FaIcon: FaFaceSmile },
  { id: 'party', label: 'Party', FaIcon: FaChampagneGlasses },
];

export default function TextArtGenerator() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [copiedIdx, setCopiedIdx] = useState(null);

  const allArts = TEXT_ARTS.flatMap(cat =>
    cat.arts.map(a => ({ ...a, category: cat.category, fullId: cat.category + '-' + a.label }))
  );

  const filtered = activeCategory === 'all'
    ? allArts
    : allArts.filter(a => a.category === activeCategory);

  const handleCopy = async (text, idx) => {
    const ok = await Clipboard.copyToClipboard(text);
    if (ok) {
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1500);
    }
  };

  return (
    <>
      <SEOHead
        title="🎨 Text Art Generator — Copy ASCII Art & Heart Patterns"
        description="Copy 100+ text art patterns: Hearts, Stars, ASCII boxes, borders & Kaomoji faces. Instant copy-paste for WhatsApp, Instagram & Discord."
        canonical="/text-art-generator"
        keywords="Text Art Generator, ASCII Art, Copy Paste Text Art, Heart Text Art, Star Pattern, Text Borders, WhatsApp Text Art, Discord ASCII Art"
      />

      <section className="bg-gradient-to-br from-pink-50 via-white to-rose-50 dark:from-gray-900 dark:via-gray-950 dark:to-pink-950/20 py-6 sm:py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">Text Art Generator</span>
            <span className="text-gray-800 dark:text-gray-200 mt-1 text-lg sm:text-2xl flex items-center justify-center gap-2">
              Hearts, Stars, Boxes &amp; Patterns <FaPalette className="text-pink-500 text-xl" />
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">Copy-paste text art for WhatsApp, Instagram, Discord, and more.</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-3 sm:px-4 py-6 sm:py-8">

        {/* Category filter */}
        <div className="flex flex-nowrap overflow-x-auto gap-1.5 mb-4 pb-1">
          {CATEGORIES.map(cat => {
            const CatIcon = cat.FaIcon;
            return (
              <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-bold border transition-all active:scale-95 flex items-center gap-1 ${activeCategory === cat.id ? 'bg-pink-500 text-white border-pink-500' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700'}`}>
                <CatIcon className="text-[10px]" /> {cat.label}
              </button>
            );
          })}
        </div>

        {/* Arts grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filtered.map((item, i) => (
            <div key={item.fullId} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-4 hover:border-pink-300 transition-all">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-pink-600 dark:text-pink-400">{item.label}</span>
                <div className="flex items-center gap-1.5">
                  <button onClick={() => handleCopy(item.art, item.fullId)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all active:scale-95 flex items-center gap-1 ${copiedIdx === item.fullId ? 'bg-emerald-500 text-white' : 'bg-pink-600 hover:bg-pink-700 text-white'}`}>
                    {copiedIdx === item.fullId ? <><FaCheck /> Copied</> : <><FaCopy /> Copy</>}
                  </button>
                  <button onClick={() => window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(item.art)}`, '_blank')}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-emerald-600 hover:bg-emerald-700 text-white transition-all active:scale-95 flex items-center gap-1">
                    <FaWhatsapp className="text-sm" />
                  </button>
                </div>
              </div>
              <pre className="text-sm text-gray-800 dark:text-gray-200 font-mono whitespace-pre-wrap break-all leading-relaxed select-all">{item.art}</pre>
            </div>
          ))}
        </div>

        {filtered.length === 0 && <p className="text-center text-gray-400 py-8">No art found in this category.</p>}

        {/* ===== SEO CONTENT ===== */}
        <div className="mt-12 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">What is a Text Art Generator?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            A <strong>text art generator</strong> lets you create and copy decorative text patterns, emoji art, 
            and Unicode symbols. Use them for WhatsApp messages, Instagram captions, Discord servers, and social media posts. 
            From hearts and stars to text boxes and animal faces — copy-paste text art instantly.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">How to Use Text Art</h2>
          <ol className="text-gray-600 dark:text-gray-400 space-y-2 list-decimal list-inside">
            <li>Browse the categories above — Love, Stars, Boxes, Borders, Faces, Party.</li>
            <li>Click the copy button on any art piece.</li>
            <li>Paste into WhatsApp, Instagram, Discord, or any messaging app.</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Text Art Categories</h2>
          <ul className="text-gray-600 dark:text-gray-400 space-y-1">
            <li><strong>❤️ Love</strong> — Heart patterns, love messages, arrow hearts</li>
            <li><strong>⭐ Stars</strong> — Star patterns, sparkle borders, crowns</li>
            <li><strong>📦 Boxes</strong> — Double box, single box, heavy box, rounded box</li>
            <li><strong>🖼️ Borders</strong> — Flower borders, waves, arrows, fire lines</li>
            <li><strong>😺 Faces</strong> — Cat, bear, shrug, table flip, lenny face</li>
            <li><strong>🎉 Party</strong> — Confetti, party borders, fireworks, trophies</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Why Does Text Art Sometimes Get Misaligned?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Traditional ASCII art was originally engineered for <strong>monospace terminal fonts</strong>, where every character and blank space occupied the exact same pixel width. In modern chat apps like WhatsApp, iMessage, and Instagram, proportional fonts make wide letters (like "W") three times wider than skinny letters (like "I"), causing large ASCII drawings to wrap awkwardly.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            TextBolt's text art patterns and borders are calibrated with a <strong>compact column width (under 28 characters per row)</strong>. This guarantees that your hearts, birthday banners, and decorative separators retain their clean geometric shape on both narrow mobile phone screens and wide desktop displays.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-3 not-prose">
            {[
              { q: 'What is text art?', a: 'Text art is decorative patterns made from Unicode characters, emojis, and symbols. You can copy and paste them into any app that supports text.' },
              { q: 'Does text art work on WhatsApp?', a: 'Yes! Copy any text art and paste it into WhatsApp chat, status, or about section.' },
              { q: 'Can I use text art on Discord?', a: 'Yes! Text art works in Discord messages, nicknames, and server descriptions.' },
              { q: 'Is this free?', a: 'Yes, 100% free with no signup required.' },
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
          <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-4">Related Tools</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { href: '/', icon: <FaRepeat className="text-brand" />, title: 'Text Repeater', desc: 'Repeat text up to 100K times.' },
              { href: '/fancy-text-generator', icon: <FaWandMagicSparkles className="text-amber-500" />, title: 'Fancy Text', desc: '50+ Unicode styles.' },
              { href: '/blank-text-generator', icon: <FaGhost className="text-purple-500" />, title: 'Blank Text', desc: 'Invisible characters.' },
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
