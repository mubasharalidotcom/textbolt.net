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


const FAQS = [
  { q: 'What is text art?', a: 'Text art is a picture or decoration built from characters, emojis, and symbols instead of an image file. Because it is plain text, you can paste it into WhatsApp, Instagram, Discord, and anywhere else text is allowed, including bios and about lines where images cannot go.' },
  { q: 'How many text art pieces are on this page?', a: 'There are 39 ready-made pieces in six categories: Love (6), Stars (4), Boxes (5), Borders (10), Faces (10), and Party (4). Use the category buttons above the grid to filter them.' },
  { q: 'Does text art work on WhatsApp?', a: 'Yes. Click Copy and paste into a chat, status, or about section, or use the green WhatsApp button to open WhatsApp with the art pre-filled. One-line borders and faces display most reliably; tall multi-line pieces can shift slightly because WhatsApp does not use a monospace font.' },
  { q: 'Can I use text art on Discord?', a: 'Yes, in messages, nicknames, and server descriptions. For multi-line pieces, wrap the art in a Discord code block with three backticks before and after it. That forces a monospace font and keeps every row aligned.' },
  { q: 'Can I put my own name or words inside a text box?', a: 'Yes, after pasting. The boxes contain placeholder text like HELLO WORLD. Select it and type your own words, keeping roughly the same length and adjusting the spaces on both sides so the right border stays straight. Short names work best.' },
  { q: 'Why does the art look misaligned after I paste it?', a: 'Most chat apps use proportional fonts, where wide characters take more space than narrow ones, so rows that lined up here drift apart there. Emoji also render at slightly different widths on Android and iPhone. Borders and faces are immune; for tall pieces, preview by sending the art to yourself first.' },
  { q: 'Is this text art generator free?', a: 'Yes, completely free with no signup and no limits. Copy as many pieces as you like for personal or commercial messages, bios, and posts.' },
];

const SCHEMA = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Text Art Generator',
    url: 'https://textbolt.net/text-art-generator',
    description: 'Free text art generator with 39 copy-paste patterns: hearts, stars, text boxes, borders and kaomoji faces.',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    dateModified: '2026-12-14',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map(faq => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  },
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
        title="Text Art Generator - Hearts, Stars & ASCII Art | TextBolt"
        description="Free text art generator with 39 copy-paste patterns: hearts, stars, text boxes, borders and kaomoji faces for WhatsApp, Instagram and Discord chats."
        canonical="/text-art-generator"
        keywords="Text Art Generator, ASCII Art, Copy Paste Text Art, Heart Text Art, Star Pattern, Text Borders, WhatsApp Text Art, Discord ASCII Art"
        schema={SCHEMA}
      />

      <section className="bg-gradient-to-br from-pink-50 via-white to-rose-50 dark:from-gray-900 dark:via-gray-950 dark:to-pink-950/20 py-6 sm:py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">Text Art Generator</span>
            <span className="text-gray-800 dark:text-gray-200 mt-1 text-lg sm:text-2xl flex items-center justify-center gap-2">
              Hearts, Stars, Boxes &amp; Patterns <FaPalette className="text-pink-500 text-xl" />
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">This free <strong>text art generator</strong> gives you 39 copy-paste hearts, stars, boxes, borders, and kaomoji faces for WhatsApp, Instagram, and Discord. Tap Copy and paste anywhere.</p>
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
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-6">Last updated: December 14, 2026</p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">What Is a Text Art Generator?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            A <strong>text art generator</strong> gives you ready-made pictures and decorations built from
            characters, emojis, and symbols, so you can copy and paste them anywhere text is allowed. This page
            has 39 pieces in six categories: hearts, stars, text boxes, decorative borders, kaomoji faces, and
            party art. There is nothing to install and no image file to upload, which is why text art works in
            places where images do not, like a WhatsApp about line, an Instagram bio, or a Discord nickname.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Each piece has a Copy button and a WhatsApp button. Copy puts the art on your clipboard exactly as
            shown, line breaks included. The WhatsApp button opens WhatsApp with the art pre-filled, so you only
            pick the chat and press send.
          </p>
          <img src="/images/text-art-generator.webp" alt="Text art generator hearts stars and kaomoji patterns for chats" width={1200} height={675} loading="lazy" className="block w-full max-w-3xl h-auto mx-auto rounded-2xl border border-gray-200 dark:border-gray-800 my-6" />

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">How to Copy and Paste Text Art</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Pick a category, copy a piece, and paste it into your app. The whole thing takes a few seconds:
          </p>
          <ol className="text-gray-600 dark:text-gray-400 space-y-2 list-decimal list-inside mt-3">
            <li>Use the category buttons (Love, Stars, Boxes, Borders, Faces, Party) to filter the list, or browse All.</li>
            <li>Click <strong>Copy</strong> on the piece you like. The button changes to &quot;Copied&quot; so you know it worked.</li>
            <li>Paste into WhatsApp, Instagram, Discord, TikTok, or any other app that accepts text.</li>
            <li>To send it on WhatsApp directly, click the green WhatsApp button instead and choose a contact or group.</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">The Six Categories</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            The 39 pieces are grouped by mood, so you can find the right one without scrolling through everything:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 space-y-2 mt-3">
            <li><strong>Love (6 pieces)</strong> includes a heart box, a heart pattern, and a heart border with &quot;I LOVE YOU&quot; inside. Good for anniversary and Valentine messages.</li>
            <li><strong>Stars (4 pieces)</strong> has a star line, a sparkle border, a star pyramid, and a crown for shout-outs and winner announcements.</li>
            <li><strong>Boxes (5 pieces)</strong> are ASCII frames (double, single, heavy, rounded, and star) with placeholder text you replace after pasting.</li>
            <li><strong>Borders (10 pieces)</strong> are one-line separators: flowers, waves, arrows, diamonds, music notes, fire, lightning, dots, dashes, and equals signs. These are the safest choice for bios and captions because a single line cannot misalign.</li>
            <li><strong>Faces (10 pieces)</strong> are classic kaomoji and ASCII faces: cat, bear, shrug, table flip, lenny face, and more.</li>
            <li><strong>Party (4 pieces)</strong> covers confetti, a birthday border, fireworks, and a congratulations trophy frame.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Ideas: Where People Use Text Art</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Borders work well as separators in an Instagram caption or bio, splitting your name, role, and link
            into clean sections. Heart and party pieces are popular in WhatsApp birthday and anniversary
            messages, especially around a short note. On Discord, boxes and borders make server announcements
            and rules channels easier to scan. If one row of hearts is not enough, paste a border into
            the <a href="/" className="text-brand font-semibold hover:underline">text repeater</a> on the homepage and repeat it 100 or 1,000
            times, or read the <a href="/blog/whatsapp-emoji-spam" className="text-brand font-semibold hover:underline">WhatsApp emoji spam guide</a> for
            sending emoji walls without getting cut off. To style the words inside a box, run them through
            the <a href="/fancy-text-generator" className="text-brand font-semibold hover:underline">fancy text generator</a> first, then paste the
            styled text into the frame.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Putting Your Own Words in a Text Box</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            The boxes come with placeholder text like &quot;HELLO WORLD&quot; because this page copies fixed
            pieces rather than generating custom ones. After pasting, select the placeholder and type your own
            words in its place. Keep your text about the same length as the placeholder, or add and remove
            spaces on both sides so the right-hand border stays in a straight line. Short names and one or two
            words fit best. A long sentence will push the border out of shape, and in that case a one-line
            border above and below your text looks cleaner than a full box.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Why Text Art Sometimes Looks Misaligned</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Multi-line art breaks when the app uses a proportional font, where a wide letter takes more space
            than a narrow one and the rows no longer line up. Classic ASCII art assumed a monospace font, where
            every character is the same width. WhatsApp, Instagram, and most chat apps do not use monospace, so
            tall pieces like the heart pattern can lean or wrap, especially on narrow phone screens. The
            longest one-line borders can also wrap onto a second line on small screens.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Three fixes help. On Discord, wrap the art in a code block (three backticks before and after) to
            force a monospace font. In chat apps, prefer borders, faces, and small pieces, which survive any
            font. And always send the art to yourself first to preview it on your own phone, because emoji
            also render slightly differently on Android and iPhone, which changes the width of emoji rows.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-3 not-prose">
            {FAQS.map((faq, i) => (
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
