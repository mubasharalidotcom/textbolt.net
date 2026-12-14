import { useState, useRef, useEffect } from 'react';
import SEOHead from '../components/SEOHead';
import Link from 'next/link';
import { Clipboard } from '../lib/engine';
import {
  FaGhost, FaCopy, FaCheck, FaRepeat, FaWandMagicSparkles, FaHashtag,
  FaWhatsapp, FaVial, FaLightbulb, FaArrowsUpDown, FaArrowRightLong,
  FaUserSlash, FaMobileScreenButton, FaGamepad, FaMessage
} from 'react-icons/fa6';

const BLANK_CHARS = [
  { name: 'Hangul Filler', code: 'U+3164', char: '\u3164', desc: 'Best first choice for WhatsApp, Free Fire, BGMI & Instagram', recommended: true, badge: 'Best for WhatsApp & Games' },
  { name: 'Figure Space', code: 'U+2007', char: '\u2007', desc: 'Digit-width space, useful for Notepad & spacing', recommended: true, badge: 'Best for Notepad' },
  { name: 'Braille Blank', code: 'U+2800', char: '\u2800', desc: 'Braille empty pattern, great for Roblox & bio spacing', recommended: true, badge: 'Best for Bios' },
  { name: 'Em Space', code: 'U+2003', char: '\u2003', desc: 'Full-width visible space for messaging', recommended: true, badge: 'Wide Space' },
  { name: 'Zero-Width Space', code: 'U+200B', char: '\u200B', desc: 'Zero width — Note: May be hidden or filtered by WhatsApp' },
  { name: 'Zero-Width Non-Joiner', code: 'U+200C', char: '\u200C', desc: 'Works on platforms that filter U+200B' },
  { name: 'Zero-Width Joiner', code: 'U+200D', char: '\u200D', desc: 'Invisible character variant' },
  { name: 'Word Joiner', code: 'U+2060', char: '\u2060', desc: 'Modern replacement for BOM' },
  { name: 'No-Break Space', code: 'U+00A0', char: '\u00A0', desc: 'Space that prevents line breaks' },
  { name: 'BOM / No-Break Space', code: 'U+FEFF', char: '\uFEFF', desc: 'Zero Width No-Break Space' },
  { name: 'En Space', code: 'U+2002', char: '\u2002', desc: 'Half-width space' },
  { name: 'Thin Space', code: 'U+2009', char: '\u2009', desc: 'Very narrow space' },
  { name: 'Hair Space', code: 'U+200A', char: '\u200A', desc: 'Thinnest space character' },
  { name: 'Punctuation Space', code: 'U+2008', char: '\u2008', desc: 'Width of a period or comma' },
  { name: 'Ideographic Space', code: 'U+3000', char: '\u3000', desc: 'CJK ideographic space' },
  { name: 'Mongolian Vowel Separator', code: 'U+180E', char: '\u180E', desc: 'Invisible Mongolian character' },
  { name: 'Soft Hyphen', code: 'U+00AD', char: '\u00AD', desc: 'Invisible hyphen character' },
];

export default function BlankTextGenerator() {
  const [selected, setSelected] = useState(0);
  const [count, setCount] = useState(1);
  const [newLine, setNewLine] = useState(false);
  const [copiedType, setCopiedType] = useState(null);
  const [pasteTest, setPasteTest] = useState('');
  const [pasteResult, setPasteResult] = useState('');
  const pasteRef = useRef(null);

  const current = BLANK_CHARS[selected] || BLANK_CHARS[0];

  const handleCopy = async (type, text) => {
    const ok = await Clipboard.copyToClipboard(text);
    if (ok) {
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 1500);
    }
  };

  const generateBlank = (charCount) => {
    if (newLine) {
      return Array(charCount).fill(current.char).join('\n');
    }
    return current.char.repeat(charCount);
  };

  const handlePasteTest = (e) => {
    const text = e.target.value;
    setPasteTest(text);
    
    if (!text) {
      setPasteResult('');
      return;
    }

    // Strip all known invisible unicode characters
    const visibleChars = text.replace(/[\s\u200B\u200C\u200D\u2060\uFEFF\u00A0\u2002\u2003\u2009\u200A\u2007\u2008\u3000\u180E\u00AD\u2800\u3164]/g, '');

    if (visibleChars.length === 0) {
      setPasteResult(`🎉 SUCCESS! ${text.length} invisible character(s) detected. The text appears 100% blank!`);
    } else {
      setPasteResult(`⚠️ Warning: ${visibleChars.length} visible character(s) detected.`);
    }
  };

  const handleWhatsAppShare = () => {
    const text = generateBlank(count);
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const faqs = [
    { q: 'How do I send a blank message on WhatsApp?', a: 'Select Hangul Filler (U+3164), set the count to 50 or 100, copy, paste into a WhatsApp chat and tap send. The message arrives looking empty. Use the New Line layout with a count of 100 for the tall blank message. If the send button stays grey, WhatsApp stripped that character, so switch to Braille Blank (U+2800).' },
    { q: 'Which invisible character works best?', a: 'It depends on the app. Hangul Filler (U+3164) is the first choice for WhatsApp and for Free Fire, BGMI and PUBG names. Braille Blank (U+2800) suits Instagram bios, Roblox and Steam. Zero-Width Space (U+200B) is common in Discord but WhatsApp may strip it. If one fails, try the next instead of adding more copies.' },
    { q: 'Can I use blank text for an Instagram bio?', a: 'Yes. Copy one or two Braille Blank or Hangul Filler characters and paste them into the bio or display name field, then save. The same character on an otherwise empty caption line also stops Instagram from collapsing your paragraph spacing.' },
    { q: 'Does blank text work on Discord?', a: 'Usually, yes. Zero-Width Space (U+200B) and Hangul Filler both work in Discord nicknames and messages for most users. Strict username fields that only allow plain letters and numbers will still reject invisible characters, and server rules may forbid blank nicknames even when the field accepts them.' },
    { q: 'Can I use invisible characters for a gaming name?', a: 'Yes, Hangul Filler (U+3164) is the usual choice for Free Fire, BGMI and PUBG. If the game says the name is already taken, combine two different invisible characters or change the count. It still looks blank, but the game treats it as a different name.' },
    { q: 'Why does a normal space not work?', a: 'Apps trim ordinary spaces and then check if anything is left, so a message of spaces counts as empty and cannot be sent. Invisible Unicode characters are not ordinary spaces. Hangul Filler is a Korean letter and Braille Blank is a Braille pattern, so validators count them as real content.' },
    { q: 'Is invisible text safe to use?', a: 'The characters themselves are standard Unicode and harmless to your device. Whether a blank name or message is allowed depends on each platform and, on Discord, each server. Check the rules where it matters, and expect that an app update can start filtering a character that works today.' },
    { q: 'How many blank characters do I need?', a: 'One or two for a blank name or bio. Around 50 to 100 for a large empty WhatsApp message, ideally in New Line layout. This blank text generator copies up to 500 at once, which is more than any of these uses need.' },
  ];

  const blankSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Blank Text Generator",
      "url": "https://textbolt.net/blank-text-generator",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Any",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      "dateModified": "2026-12-14",
      "description": "Copy 17 invisible Unicode blank text characters for WhatsApp empty messages, Instagram bios, Free Fire and BGMI names."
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
        title="Blank Text Generator - Copy Invisible Characters Free"
        description="Free blank text generator with 17 invisible Unicode characters. Copy empty text for WhatsApp blank messages, Instagram bios and gaming names in one click."
        canonical="/blank-text-generator"
        keywords="Blank Text Generator, Invisible Text Generator, Blank WhatsApp Message, Empty Text, Zero Width Space, Invisible Character Copy, Blank Instagram Bio, Unicode Invisible Text, Blank Gaming Name"
        schema={blankSchemas}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-violet-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-950 dark:to-violet-950/20 py-6 sm:py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-violet-600 to-purple-500 bg-clip-text text-transparent">Blank Text Generator</span>
            <span className="text-gray-800 dark:text-gray-200 mt-1 text-lg sm:text-2xl flex items-center justify-center gap-2">
              Copy Invisible Unicode Characters <FaGhost className="text-purple-500 text-xl" />
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">This free <strong>blank text generator</strong> copies 17 invisible Unicode characters for WhatsApp blank messages, empty Instagram bios, Discord and gaming names.</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-3 sm:px-4 py-6 sm:py-8">

        {/* Character Type Selector */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 p-4 sm:p-6 mb-4">
          <h2 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">Choose Invisible Character Type</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[320px] overflow-y-auto pr-1">
            {BLANK_CHARS.map((ch, i) => {
              const cardText = newLine ? Array(count).fill(ch.char).join('\n') : ch.char.repeat(count);
              return (
                <div key={ch.code} onClick={() => setSelected(i)}
                  className={`flex items-center justify-between gap-2 p-3 rounded-xl border text-left cursor-pointer transition-all ${selected === i ? 'bg-violet-50 dark:bg-violet-950/30 border-violet-400 shadow-sm' : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-violet-300'}`}>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-gray-800 dark:text-gray-200">{ch.name}</span>
                      {ch.recommended && <span className="px-1.5 py-0.5 text-[9px] rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 font-bold">{ch.badge || 'Best'}</span>}
                    </div>
                    <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">{ch.code} — {ch.desc}</p>
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); setSelected(i); handleCopy(`card-${i}`, cardText); }}
                    className={`flex-shrink-0 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all active:scale-95 flex items-center gap-1 ${copiedType === `card-${i}` ? 'bg-emerald-500 text-white' : 'bg-violet-600 text-white hover:bg-violet-700'}`}>
                    {copiedType === `card-${i}` ? <><FaCheck /> Copied</> : <><FaCopy /> Copy {count}x</>}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Count + Mode + Preview */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 p-4 sm:p-6 mb-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-gray-700 dark:text-gray-300">Set Repetition Count ({current.name})</h2>
            <div className="flex items-center gap-2">
              <button onClick={() => setNewLine(!newLine)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border flex items-center gap-1 ${newLine ? 'bg-violet-600 text-white border-violet-600 shadow-sm' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-700'}`}>
                {newLine ? <><FaArrowsUpDown className="text-xs" /> New Line (Vertical)</> : <><FaArrowRightLong className="text-xs" /> Single Row (Inline)</>}
              </button>
              <span className="text-xs font-mono text-violet-500 font-bold">{current.code}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 mb-4">
            <input type="range" min="1" max="100" value={count} onChange={e => setCount(parseInt(e.target.value))}
              className="flex-1 accent-violet-500" />
            <input type="number" min="1" max="500" value={count} onChange={e => setCount(Math.min(500, Math.max(1, parseInt(e.target.value) || 1)))}
              className="w-20 px-2 py-1.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-center text-sm font-bold" />
          </div>

          {/* Live Preview Box */}
          <div className="mb-4 p-3 rounded-xl border border-dashed border-violet-300 dark:border-violet-800 bg-violet-50/50 dark:bg-violet-950/20">
            <div className="flex items-center justify-between text-[11px] font-bold text-violet-700 dark:text-violet-300 mb-1">
              <span>Preview: {current.name}</span>
              <span>{count} {newLine ? 'lines (Vertical)' : 'characters (Inline)'}</span>
            </div>
            <div className="p-3 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 font-mono text-xs text-gray-400 select-all min-h-[42px] max-h-[120px] overflow-y-auto whitespace-pre-wrap break-all">
              {generateBlank(count)}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {[
              { label: `Copy (${count}x)`, type: 'blank', text: generateBlank(count), color: 'bg-violet-600 hover:bg-violet-700' },
              { label: 'Copy 1x', type: 'small', text: generateBlank(1), color: 'bg-blue-600 hover:bg-blue-700' },
              { label: 'Copy 10x', type: 'medium', text: generateBlank(10), color: 'bg-indigo-600 hover:bg-indigo-700' },
              { label: 'Copy 100x', type: 'large', text: generateBlank(100), color: 'bg-purple-600 hover:bg-purple-700' },
            ].map(btn => (
              <button key={btn.type} onClick={() => handleCopy(btn.type, btn.text)}
                className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-white text-xs font-bold transition-all active:scale-95 ${copiedType === btn.type ? 'bg-emerald-500' : btn.color}`}>
                {copiedType === btn.type ? <><FaCheck /> Copied!</> : <><FaCopy /> {btn.label}</>}
              </button>
            ))}
            <button onClick={handleWhatsAppShare}
              className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-white text-xs font-bold bg-emerald-600 hover:bg-emerald-700 transition-all active:scale-95 col-span-2 sm:col-span-1">
              <FaWhatsapp className="text-base" /> WhatsApp
            </button>
          </div>
        </div>

        {/* Paste Test */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 p-4 sm:p-6 mb-4">
          <h2 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-1.5">
            <FaVial className="text-violet-500 text-sm" /> Paste Test Box
          </h2>
          <p className="text-xs text-gray-500 mb-3">Paste your copied invisible text into the input box below to verify it works.</p>
          <input ref={pasteRef} type="text" value={pasteTest} onChange={handlePasteTest}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:ring-2 focus:ring-violet-500"
            placeholder="Right click or long-press and Paste here..." />
          {pasteResult && (
            <div className={`mt-3 p-3 rounded-xl text-xs font-bold ${pasteResult.includes('SUCCESS') ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800' : 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border border-amber-200 dark:border-amber-800'}`}>
              {pasteResult}
            </div>
          )}
        </div>

        {/* Best Format Recommendation */}
        <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-4 border border-emerald-200 dark:border-emerald-800 mb-4">
          <h3 className="text-sm font-bold text-emerald-800 dark:text-emerald-300 mb-2 flex items-center gap-1.5">
            <FaLightbulb className="text-amber-500 text-sm" /> Best Format Recommendation
          </h3>
          <p className="text-xs text-emerald-700 dark:text-emerald-400 leading-relaxed">
            <strong>U+200B (Zero-Width Space)</strong> works in most apps. If a platform filters it, try <strong>U+2800 (Braille Blank)</strong> or <strong>U+3164 (Hangul Filler)</strong> — they usually survive platform validation more reliably.
          </p>
        </div>

        {/* Use Cases */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {[
            { icon: <FaUserSlash className="text-xl text-violet-500 mx-auto" />, title: 'Blank Usernames', desc: 'Names that look empty' },
            { icon: <FaMobileScreenButton className="text-xl text-emerald-500 mx-auto" />, title: 'Empty Bios', desc: 'Blank Instagram/WhatsApp bio' },
            { icon: <FaGamepad className="text-xl text-amber-500 mx-auto" />, title: 'Gaming Names', desc: 'Free Fire, BGMI, PUBG' },
            { icon: <FaMessage className="text-xl text-blue-500 mx-auto" />, title: 'Blank Messages', desc: 'Empty WhatsApp messages' },
          ].map(uc => (
            <div key={uc.title} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-3 border border-gray-200 dark:border-gray-700 text-center">
              <div className="mb-1.5 flex justify-center">{uc.icon}</div>
              <p className="text-xs font-bold text-gray-700 dark:text-gray-300">{uc.title}</p>
              <p className="text-[10px] text-gray-500 mt-0.5">{uc.desc}</p>
            </div>
          ))}
        </div>

        {/* ===== SEO CONTENT ===== */}
        <div className="mt-12 prose prose-gray dark:prose-invert max-w-none">
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-6">Last updated: December 14, 2026</p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">What Is a Blank Text Generator?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            A <strong>blank text generator</strong> gives you invisible Unicode characters that look empty on screen but
            still count as real text. Apps accept them where a normal space gets rejected, so you can send a blank
            WhatsApp message, leave an Instagram bio empty, or use a gaming name that appears to have no letters at
            all. This page offers 17 different invisible characters, because no single one works everywhere.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            The character matters more than the count. WhatsApp, Instagram, Discord and each game filter invisible
            characters differently, and a character that works today can be blocked after an app update. That is why
            the tool lets you switch types and test the result before you rely on it.
          </p>

          <img src="/images/blank-text-generator.webp" alt="Blank text generator copying invisible Unicode characters for WhatsApp and Instagram" width="1200" height="630" loading="lazy" className="block w-full max-w-3xl h-auto mx-auto rounded-2xl border border-gray-200 dark:border-gray-800 my-6" />

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">How to Copy Blank Text</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Pick a character, set how many copies you want, and copy. The whole thing takes a few seconds, and
            because this blank text generator runs in your browser, nothing you copy is sent anywhere.
          </p>
          <ol className="text-gray-600 dark:text-gray-400 space-y-2 list-decimal list-inside mt-3">
            <li><strong>Choose a character type</strong> from the list at the top. Start with Hangul Filler (U+3164) for WhatsApp and games, or Braille Blank (U+2800) for bios. Each card shows the character name, its Unicode code and where it tends to work.</li>
            <li><strong>Set the count.</strong> Drag the slider (1 to 100) or type a number up to 500. One character is enough for a blank name or bio. A big empty WhatsApp message usually needs 50 to 100.</li>
            <li><strong>Choose the layout.</strong> "Single Row" puts the characters side by side. "New Line" stacks them vertically, which makes a tall blank message or extra empty lines in a bio.</li>
            <li><strong>Copy.</strong> Use the main Copy button for your chosen count, or the quick Copy 1x, 10x and 100x buttons. The WhatsApp button opens WhatsApp with the blank text ready to send.</li>
            <li><strong>Test before you trust it.</strong> Paste into the Paste Test box on this page to confirm the characters copied correctly, then paste into the target app and check the send or save button becomes active.</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Which Invisible Character Should You Use?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Start with the first row for your platform. If the app rejects it or shows a box, move to the next option
            instead of adding more copies of a character that is already being filtered.
          </p>
          <ul className="text-gray-600 dark:text-gray-400 space-y-2 mt-3">
            <li><strong>Hangul Filler (U+3164):</strong> the first choice for WhatsApp blank messages and for Free Fire, BGMI and PUBG names. It is treated as a real letter, so most empty-field checks accept it.</li>
            <li><strong>Braille Blank (U+2800):</strong> a wide empty pattern that works well in Instagram and TikTok bios, Roblox and Steam names. Its width also makes it useful for spacing.</li>
            <li><strong>Figure Space (U+2007) and Em Space (U+2003):</strong> visible-width spaces. Use them when you want a real gap, such as separating words in a name or aligning text, rather than a fully invisible result.</li>
            <li><strong>Zero-Width Space (U+200B):</strong> truly zero width and common in Discord formatting. WhatsApp may strip it, so it is a poor first choice for blank messages there.</li>
            <li><strong>Zero-Width Non-Joiner (U+200C) and Word Joiner (U+2060):</strong> fallbacks for platforms that filter U+200B. Try these when the common options fail.</li>
            <li><strong>Thin, Hair and Punctuation spaces (U+2009, U+200A, U+2008):</strong> narrow gaps for fine spacing in bios and captions where a normal space is too wide.</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            The full list on this page has 17 characters, including No-Break Space, Ideographic Space and Soft Hyphen.
            Most people only ever need the first four. The rest exist for the day a platform blocks your usual choice.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">How to Send a Blank Message on WhatsApp</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Copy 50 to 100 Hangul Filler characters, paste them into a WhatsApp chat, and tap send. The message
            bubble arrives looking completely empty. A single character also sends, but the bubble is tiny. For the
            big blank message people share as a prank, use the "New Line" layout with a count of 100 so the empty
            bubble fills the screen. Our step-by-step guide on <a href="/blog/how-to-send-blank-message-on-whatsapp" className="text-brand font-semibold hover:underline">how to send a blank message on WhatsApp</a> covers
            Android, iPhone and WhatsApp Web separately.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            If the send button stays grey, WhatsApp stripped the character you picked. Switch from Zero-Width Space
            to Hangul Filler or Braille Blank and try again. Do not keep pasting more of the same character, because
            filtering removes all of them at once.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Blank Bios, Usernames and Gaming Names</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            One or two invisible characters are enough for a name or bio that looks empty. Paste them into the name
            or bio field and save. This works for Instagram display names, TikTok bios, Discord nicknames and many
            game profiles, as long as the field accepts the character.
          </p>
          <ul className="text-gray-600 dark:text-gray-400 space-y-2 mt-3">
            <li><strong>Instagram caption spacing:</strong> put one Hangul Filler on the empty line between paragraphs. Instagram collapses truly empty lines, and the invisible character stops it from doing so, giving clean spacing without dots.</li>
            <li><strong>Gaming name already taken:</strong> invisible names are popular, so yours may already be registered. Combine two different characters, for example Hangul Filler plus Figure Space, or change the count. The result still looks blank but is a different name to the game.</li>
            <li><strong>Visible name with invisible padding:</strong> add invisible characters before or after a normal name to center it or push symbols apart. If you want the letters themselves styled, pair this with the <a href="/fancy-text-generator" className="text-brand font-semibold hover:underline">fancy text generator</a>.</li>
            <li><strong>Repeated blank lines:</strong> for a long empty block in a caption or message, copy blank text once and run it through the <a href="/" className="text-brand font-semibold hover:underline">text repeater</a> instead of tapping paste again and again.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Why a Normal Space Does Not Work</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Apps trim ordinary spaces from the start and end of a field, then check whether anything is left. A
            message made only of spaces becomes empty after trimming, so the send button stays disabled. Invisible
            Unicode characters survive because they are not classified as ordinary spaces. Hangul Filler is a letter
            in the Korean script and Braille Blank is a Braille pattern, so validators count them as content even
            though your eyes see nothing.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            This also explains the failures. Platforms that specifically block these characters remove them before
            the same check, and the field looks empty again. When that happens, a different character from the list
            is the fix, not a bigger count.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Common Mistakes</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Most blank text generator failures come down to the same few causes. Check these before assuming the
            platform has blocked invisible text completely.
          </p>
          <ul className="text-gray-600 dark:text-gray-400 space-y-2 mt-3">
            <li><strong>Using Zero-Width Space on WhatsApp.</strong> It is the most famous invisible character and the most commonly stripped. Start with Hangul Filler there.</li>
            <li><strong>Copying from a chat message.</strong> Invisible characters often get trimmed when forwarded or copied from some apps. Copy fresh from this page and use the Paste Test box to confirm.</li>
            <li><strong>Expecting it to work in every field.</strong> Some username fields only allow plain letters and numbers, and no invisible character will pass. Display names and bios are far more permissive.</li>
            <li><strong>Too few characters for a big blank message.</strong> One character sends a small empty bubble. For the tall blank message, use New Line layout with a high count.</li>
            <li><strong>Assuming it is permanent.</strong> An app update can start filtering a character that worked before, and a blank name may stop saving. Keep a second character type in mind as a backup.</li>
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
        <div className="pt-6 border-t border-gray-200 dark:border-gray-800">
          <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-4">Related Tools & Articles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { href: '/', icon: <FaRepeat className="text-brand" />, title: 'Text Repeater', desc: 'Repeat text up to 100K times.' },
              { href: '/fancy-text-generator', icon: <FaWandMagicSparkles className="text-amber-500" />, title: 'Fancy Text', desc: '54 Unicode styles.' },
              { href: '/character-counter', icon: <FaHashtag className="text-blue-500" />, title: 'Char Counter', desc: 'Count chars & words.' },
              { href: '/blog/how-to-send-blank-message-on-whatsapp', icon: null, title: '📖 Blank WhatsApp Guide', desc: 'Step-by-step guide.' },
              { href: '/blog/invisible-text-generator-guide', icon: null, title: '📖 Invisible Text Guide', desc: 'All about blank characters.' },
              { href: '/blog/whatsapp-text-repeater-guide', icon: null, title: '📖 WhatsApp Repeater', desc: 'Repeat messages & emojis.' },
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
