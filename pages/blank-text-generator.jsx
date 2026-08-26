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
  { name: 'Hangul Filler', code: 'U+3164', char: '\u3164', desc: 'Best for WhatsApp, Free Fire, BGMI & Instagram (Never filtered)', recommended: true, badge: 'Best for WhatsApp & Games' },
  { name: 'Figure Space', code: 'U+2007', char: '\u2007', desc: 'Digit-width space — 100% reliable for Notepad & spacing', recommended: true, badge: 'Best for Notepad' },
  { name: 'Braille Blank', code: 'U+2800', char: '\u2800', desc: 'Braille empty pattern — Great for Roblox & Bio spacing', recommended: true, badge: 'Best for Bios' },
  { name: 'Em Space', code: 'U+2003', char: '\u2003', desc: 'Full-width space — 100% visible space for messaging', recommended: true, badge: 'Wide Space' },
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

  const blankSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Blank Text Generator",
      "url": "https://textbolt.net/blank-text-generator",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "All",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      "description": "Copy 17+ invisible Unicode blank text characters for WhatsApp empty messages, Instagram bios, Free Fire & BGMI names."
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://textbolt.net/" },
        { "@type": "ListItem", "position": 2, "name": "Blank Text Generator", "item": "https://textbolt.net/blank-text-generator" }
      ]
    }
  ];

  return (
    <>
      <SEOHead
        title="👻 Blank Text Generator — Copy Invisible Characters 100% Free"
        description="Copy 17+ invisible Unicode blank text characters for WhatsApp empty messages, Instagram bios, Free Fire & BGMI names. Fast 1-click copy."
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
          <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">17+ invisible character types. For WhatsApp, Instagram, Discord, gaming names.</p>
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
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">What is a Blank Text Generator?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            A <strong>blank text generator</strong> creates invisible Unicode characters that look empty but count as valid text. 
            These characters — like Zero Width Space (U+200B), Braille Blank (U+2800), and Hangul Filler (U+3164) — 
            are used to send blank WhatsApp messages, create empty Instagram bios, invisible Discord usernames, 
            and gaming names that appear blank.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Why Standard Spacebars Don't Work</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Standard spaces (ASCII code 32) are automatically trimmed by messaging and social media platforms before submission. If you try typing regular spaces into WhatsApp, Discord, or an Instagram bio field, the system detects an empty payload and disables the submit button.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            In contrast, Unicode characters like <strong>Hangul Filler (U+3164)</strong> and <strong>Braille Blank (U+2800)</strong> are interpreted by computers as physical glyphs and valid letters from specific language scripts. They bypass automated empty-field validators completely while remaining 100% transparent to the human eye.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Practical Tips &amp; Platform Tricks</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose mb-6">
            <div className="bg-violet-50/60 dark:bg-violet-950/20 p-4 rounded-xl border border-violet-200 dark:border-violet-800">
              <h3 className="font-bold text-violet-900 dark:text-violet-300 text-sm mb-1.5">Clean Line Breaks in Instagram</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                To create clean, spaced-out paragraphs in your Instagram captions without dots or emojis, paste a single <strong>Hangul Filler</strong> character on the empty middle line.
              </p>
            </div>
            <div className="bg-violet-50/60 dark:bg-violet-950/20 p-4 rounded-xl border border-violet-200 dark:border-violet-800">
              <h3 className="font-bold text-violet-900 dark:text-violet-300 text-sm mb-1.5">Gaming Nickname Availability</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                If a game states that an invisible name is already registered, combine 2–3 different Unicode types (e.g. Hangul Filler + Figure Space) to register a unique invisible ID.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">How to Send a Blank Message on WhatsApp</h2>
          <ol className="text-gray-600 dark:text-gray-400 space-y-2 list-decimal list-inside">
            <li>Choose a character type above (Braille Blank recommended).</li>
            <li>Set the count (1–50 invisible characters).</li>
            <li>Click "Copy Blank Text".</li>
            <li>Open WhatsApp and paste into any chat.</li>
            <li>Tap Send — the message will appear blank!</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Which Invisible Character Works Best?</h2>
          <ul className="text-gray-600 dark:text-gray-400 space-y-1">
            <li><strong>Hangul Filler (U+3164)</strong> — Best for WhatsApp, Instagram, BGMI, Free Fire</li>
            <li><strong>Braille Blank (U+2800)</strong> — Best for WhatsApp, Roblox, Steam</li>
            <li><strong>Zero Width Space (U+200B)</strong> — Works on most platforms, some show cursor</li>
            <li><strong>Zero Width Non-Joiner (U+200C)</strong> — Fallback for platforms that filter U+200B</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-3 not-prose">
            {[
              { q: 'How do I send a blank message on WhatsApp?', a: 'Copy the invisible character from above, open WhatsApp, paste into the chat, and send. The message will appear blank.' },
              { q: 'Is invisible text safe to use?', a: 'Yes. These are standard Unicode characters supported by all modern operating systems. Using them won\'t violate any platform\'s terms of service.' },
              { q: 'Can I use blank text for Instagram bio?', a: 'Yes! Copy the invisible text and paste it into your Instagram bio field via Edit Profile.' },
              { q: 'Does blank text work on Discord?', a: 'Yes! Use Zero Width Space (U+200B) for Discord nicknames and formatting.' },
              { q: 'Can I use invisible characters for gaming names?', a: 'Yes! Hangul Filler (U+3164) works well for Free Fire, BGMI, and PUBG names.' },
              { q: 'What is the difference between invisible characters?', a: 'Different Unicode characters have different widths and compatibility. Hangul Filler is most reliable, Braille Blank is widest, Zero Width Space is most common.' },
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
        <div className="pt-6 border-t border-gray-200 dark:border-gray-800">
          <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-4">Related Tools & Articles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { href: '/', icon: <FaRepeat className="text-brand" />, title: 'Text Repeater', desc: 'Repeat text up to 100K times.' },
              { href: '/fancy-text-generator', icon: <FaWandMagicSparkles className="text-amber-500" />, title: 'Fancy Text', desc: '50+ Unicode styles.' },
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
