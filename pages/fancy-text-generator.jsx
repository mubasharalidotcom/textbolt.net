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

  const faqs = [
    { q: 'What is a fancy text generator?', a: 'It converts normal text into stylish Unicode characters that look like a different font. You type your text, pick one of the 54 styles, copy it, and paste it into a bio, name, caption or chat. The output is real text, not an image, so it keeps its style after pasting.' },
    { q: 'Is this fancy text generator free?', a: 'Yes. All 54 styles are free with no signup and no limit on how much text you convert. Everything runs in your browser, so your text is not sent to a server.' },
    { q: 'Does fancy text work on Instagram and WhatsApp?', a: 'Yes, in display names, bios, captions, statuses and messages. It does not work in the @username itself, because usernames only accept plain letters, numbers and underscores. If a decorative style looks broken on an older phone, switch to Bold or Italic.' },
    { q: 'Can I use fancy text for a gaming name?', a: 'Yes. Gothic, Bubble and the bracket or border styles are popular for Free Fire, BGMI and PUBG names. Keep the name short and avoid too many symbols, because teammates still need to search for and type your name.' },
    { q: 'Why do numbers stay plain in some styles?', a: 'Unicode only includes styled digits for some alphabets. Bold, Monospace and Fullwidth have them, so 101 becomes 𝟭𝟬𝟭. Italic, Script and Gothic have no styled digits, so numbers remain in the normal font.' },
    { q: 'Will people find my profile if my bio is fancy text?', a: 'Search engines and in-app search match plain letters, so a bio written only in fancy characters will not match normal searches. Keep your name or main keyword in plain text somewhere in the bio, and use fancy text for decoration around it.' },
    { q: 'What is Zalgo or glitch text?', a: 'Zalgo stacks small combining marks above and below each letter, creating a corrupted, glitchy look. This page has Mild and Heavy versions. Some apps trim combining marks, so heavy Zalgo can break or look different after pasting. Test it in the target app first.' },
    { q: 'Does fancy text work on all devices?', a: 'It works on modern Android, iPhone, Windows and Mac devices because the characters are part of the Unicode standard. Very old devices or unusual apps may show blank boxes for rare styles. Basic styles like Bold and Italic are supported almost everywhere.' },
  ];

  const fancySchemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Fancy Text Generator",
      "url": "https://textbolt.net/fancy-text-generator",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Any",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      "dateModified": "2026-12-14",
      "description": "Convert text into 54 stylish Unicode fonts: Bold, Cursive, Gothic, Bubble, Zalgo and Small Caps."
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map(f => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": { "@type": "Answer", "text": f.a }
      }))
    }
  ];

  return (
    <>
      <SEOHead
        title="Fancy Text Generator - 54 Stylish Fonts to Copy & Paste"
        description="Use this free fancy text generator to turn normal text into 54 stylish Unicode fonts. Copy and paste bold, cursive, gothic and bubble text anywhere."
        canonical="/fancy-text-generator"
        keywords="Fancy Text Generator, Stylish Text Generator, Unicode Font Generator, Glitch Text Generator, Cool Fonts Generator, Instagram Font Generator, WhatsApp Stylish Text, Gaming Name Font"
        schema={fancySchemas}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-amber-50 via-white to-orange-50 dark:from-gray-900 dark:via-gray-950 dark:to-amber-950/20 py-6 sm:py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Fancy Text Generator</span>
            <span className="block text-gray-800 dark:text-gray-200 mt-1 text-lg sm:text-2xl">54 Stylish Unicode Font Styles</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">This free <strong>fancy text generator</strong> turns your text into 54 stylish Unicode fonts. Type, pick a style, copy and paste it anywhere. No signup.</p>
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
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-6">Last updated: December 14, 2026</p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">What Is a Fancy Text Generator?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            A <strong>fancy text generator</strong> turns ordinary letters into stylish Unicode characters that look like a
            different font, ready to copy and paste. Nothing gets installed and no image is created. The output is real
            text, so it pastes into Instagram bios, WhatsApp messages, Discord nicknames, TikTok captions and game
            profiles just like normal typing. TextBolt includes 54 styles in five groups: Basic, Decorative, Fun &amp;
            Wacky, Typographic and Special.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            People mostly use it for three things: making a profile name or bio stand out, styling a short message
            before sending it, and creating a gaming name with symbols. If you want the same word sent many times
            instead of styled once, the <a href="/" className="text-brand font-semibold hover:underline">text repeater</a> on
            our homepage does that job.
          </p>

          <img src="/images/fancy-text-generator.webp" alt="Fancy text generator showing bold cursive gothic and bubble Unicode font styles" width="1200" height="630" loading="lazy" className="block w-full max-w-3xl h-auto mx-auto rounded-2xl border border-gray-200 dark:border-gray-800 my-6" />

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">How to Use This Fancy Text Generator</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Type your text once and every style updates instantly. There is no generate button and no signup.
          </p>
          <ol className="text-gray-600 dark:text-gray-400 space-y-2 list-decimal list-inside mt-3">
            <li><strong>Type or paste your text</strong> in the box at the top. Short text works best: a name, a bio line or a caption. The quick phrase buttons fill in common messages like "Happy Birthday" if you want to test styles fast.</li>
            <li><strong>Narrow the list down.</strong> Use the category tabs (Basic, Decorative, Fun &amp; Wacky, Typographic, Special) or search by style name, for example "gothic" or "bubble". Each tab shows how many styles it contains.</li>
            <li><strong>Click any style card</strong> to load it into the preview box at the top, where you can read it at a larger size before copying.</li>
            <li><strong>Copy it.</strong> Use the copy icon on the card, or the "Copy Style" button under the preview. The WhatsApp button opens WhatsApp with the styled text already filled in.</li>
            <li><strong>Paste it</strong> into your bio, name field, caption or chat. If a style looks broken in one app, try a Basic style like Bold, which renders almost everywhere.</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Fancy Text Examples You Can Copy</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Here is the same input, "Happy Birthday", in eight of the styles above. These are the exact outputs the
            tool produces, so what you see here is what you will paste.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 not-prose mt-4">
            {[
              { name: 'Bold', example: '𝗛𝗮𝗽𝗽𝘆 𝗕𝗶𝗿𝘁𝗵𝗱𝗮𝘆', use: 'Bios, headings, emphasis' },
              { name: 'Script / Cursive', example: '𝐻𝒶𝓅𝓅𝓎 𝐵𝒾𝓇𝓉𝒽𝒹𝒶𝓎', use: 'Names, decorative bios' },
              { name: 'Gothic / Fraktur', example: 'ℌ𝔞𝔭𝔭𝔶 𝔅𝔦𝔯𝔱𝔥𝔡𝔞𝔶', use: 'Gaming names, dramatic text' },
              { name: 'Bubble', example: 'Ⓗⓐⓟⓟⓨ Ⓑⓘⓡⓣⓗⓓⓐⓨ', use: 'Fun profiles and captions' },
              { name: 'Small Caps', example: 'Hᴀᴘᴘʏ Bɪʀᴛʜᴅᴀʏ', use: 'Clean, tidy profile look' },
              { name: 'Fullwidth', example: 'Ｈａｐｐｙ Ｂｉｒｔｈｄａｙ', use: 'Wide, spaced-out text' },
              { name: 'Monospace', example: '𝙷𝚊𝚙𝚙𝚢 𝙱𝚒𝚛𝚝𝚑𝚍𝚊𝚢', use: 'Tech and code-style profiles' },
              { name: 'Double-Struck', example: 'ℍ𝕒𝕡𝕡𝕪 𝔹𝕚𝕣𝕥𝕙𝕕𝕒𝕪', use: 'Outlines, math-style names' },
            ].map(s => (
              <div key={s.name} className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-3 border border-amber-100 dark:border-amber-800">
                <p className="font-bold text-amber-800 dark:text-amber-300 text-sm">{s.name}</p>
                <p className="text-lg text-gray-800 dark:text-gray-200 font-mono mt-1">{s.example}</p>
                <p className="text-[11px] text-amber-600 dark:text-amber-400 mt-1">{s.use}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-4">
            Beyond the letter styles, the Decorative and Special groups add frames and symbols around your text, such
            as stars, hearts, brackets and borders. Those suit gaming names well because the symbols make a common
            name look different from everyone else using it.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Which Style Works Best Where?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Readability decides it. The plainer the style, the more places it survives and the easier it is to read at
            small sizes.
          </p>
          <ul className="text-gray-600 dark:text-gray-400 space-y-2 mt-3">
            <li><strong>Instagram bio and display name:</strong> Script, Small Caps and Bold are the usual picks. Our guide to the <a href="/blog/best-fancy-text-generator-for-instagram" className="text-brand font-semibold hover:underline">best fancy text styles for Instagram</a> walks through bio examples line by line.</li>
            <li><strong>WhatsApp status and about:</strong> Bold and Italic read clearly on small screens. Heavy decorative styles can look messy in the status list.</li>
            <li><strong>Gaming names (Free Fire, BGMI, PUBG):</strong> Gothic, Bubble and the bracket or border styles from the Special group. Keep the name short, because symbol-heavy names are hard for teammates to search and add.</li>
            <li><strong>Discord nickname and server names:</strong> almost any style works, including Zalgo. Server owners should keep channel names plain so members can find them.</li>
            <li><strong>Blank or invisible names:</strong> fancy letters are still visible. For a name that looks empty, use the <a href="/blank-text-generator" className="text-brand font-semibold hover:underline">blank text generator</a> instead.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">How Unicode Fonts Actually Work</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            These are not font files. Unicode, the character standard every phone and computer uses, already contains
            styled versions of the alphabet, mostly in the Mathematical Alphanumeric Symbols block. This tool swaps
            each letter you type for its styled twin: a normal "A" becomes 𝗔 in Bold or 𝒜 in Script. Because the
            characters are part of the standard, the receiving device draws them with its own built-in fonts. That is
            why the text keeps its style after pasting, with nothing to download.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            A few styles are built differently. Strikethrough, Underline and Zalgo add small combining marks on top of
            each letter. The frame styles wrap your text in symbols. Both still paste as plain text.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Limits and Common Mistakes</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Fancy text has real limits, and knowing them saves a lot of trial and error.
          </p>
          <ul className="text-gray-600 dark:text-gray-400 space-y-2 mt-3">
            <li><strong>Usernames usually reject it.</strong> The @username on Instagram, TikTok and most games only accepts plain letters, numbers and underscores. Put fancy text in the display name and bio instead.</li>
            <li><strong>Numbers do not exist in every style.</strong> Bold, Monospace, Fullwidth and a few others include styled digits. Italic, Script and Gothic do not, so "Room 101" becomes 𝘙𝘰𝘰𝘮 101 with plain numbers. If the number matters, pick a style with digits.</li>
            <li><strong>Search will not find it.</strong> A bio written fully in fancy letters does not match normal keyword searches, on Instagram or Google. Keep your main keyword or name in plain text somewhere in the bio.</li>
            <li><strong>Screen readers struggle.</strong> Assistive software often reads these characters by their technical names, such as "mathematical bold capital A". Never put contact details, prices or instructions only in fancy text.</li>
            <li><strong>Long text gets hard to read.</strong> One styled line looks good. A full paragraph in Gothic or Zalgo is work to read, and some apps trim or flatten combining marks, which can break Zalgo completely.</li>
            <li><strong>Old devices may show boxes.</strong> Very old phones or unusual apps sometimes lack a glyph and show a blank box instead. Basic styles are the safest fallback.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-3 not-prose">
            {faqs.map((faq, i) => (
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
