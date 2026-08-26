import { useState, useMemo } from 'react';
import SEOHead from '../components/SEOHead';
import Link from 'next/link';
import { Clipboard } from '../lib/engine';
import {
  FaHashtag, FaCopy, FaCheck, FaFileArrowDown, FaRepeat,
  FaWandMagicSparkles, FaGhost
} from 'react-icons/fa6';

export default function CharacterCounter() {
  const [text, setText] = useState('');
  const [trimSpaces, setTrimSpaces] = useState(false);
  const [ignoreBreaks, setIgnoreBreaks] = useState(false);
  const [normalizeSpacing, setNormalizeSpacing] = useState(false);
  const [copied, setCopied] = useState(false);

  const processedText = useMemo(() => {
    let t = text;
    if (trimSpaces) t = t.replace(/^\s+|\s+$/gm, '');
    if (ignoreBreaks) t = t.replace(/[\r\n]+/g, ' ');
    if (normalizeSpacing) t = t.replace(/\s+/g, ' ');
    return t;
  }, [text, trimSpaces, ignoreBreaks, normalizeSpacing]);

  const stats = useMemo(() => {
    const t = processedText;
    return {
      chars: t.length,
      charsNoSpace: t.replace(/\s/g, '').length,
      words: t.trim() ? t.trim().split(/\s+/).length : 0,
      lines: t ? t.split('\n').length : 0,
      paragraphs: t.trim() ? t.trim().split(/\n\s*\n/).length : 0,
      sentences: (t.match(/[.!?]+/g) || []).length,
      readingTime: (() => {
        const w = t.trim() ? t.trim().split(/\s+/).length : 0;
        const s = Math.ceil(w / 3.5);
        return s < 60 ? s + 's' : Math.ceil(s / 60) + 'm ' + (s % 60) + 's';
      })(),
    };
  }, [processedText]);

  const handleCopyAnalysis = async () => {
    const report = `Character Counter Analysis
========================
Characters: ${stats.chars}
No Spaces: ${stats.charsNoSpace}
Words: ${stats.words}
Lines: ${stats.lines}
Paragraphs: ${stats.paragraphs}
Sentences: ${stats.sentences}
Reading Time: ${stats.readingTime}
========================
TextBolt.net`;
    const ok = await Clipboard.copyToClipboard(report);
    if (ok) { setCopied(true); setTimeout(() => setCopied(false), 1500); }
  };

  const handleExport = () => {
    const report = `Character Counter Analysis\n========================\nCharacters: ${stats.chars}\nNo Spaces: ${stats.charsNoSpace}\nWords: ${stats.words}\nLines: ${stats.lines}\nParagraphs: ${stats.paragraphs}\nSentences: ${stats.sentences}\nReading Time: ${stats.readingTime}\n\nText:\n${processedText}`;
    Clipboard.downloadAsTxt(report, 'textbolt-analysis.txt');
  };

  const limits = [
    { name: 'Twitter/X', limit: 280, color: 'sky' },
    { name: 'SMS', limit: 160, color: 'emerald' },
    { name: 'Instagram Bio', limit: 150, color: 'purple' },
    { name: 'Meta Title', limit: 60, color: 'orange' },
    { name: 'Meta Desc', limit: 160, color: 'rose' },
    { name: 'LinkedIn Post', limit: 3000, color: 'blue' },
  ];

  return (
    <>
      <SEOHead
        title="🔢 Character Counter — Count Words, Letters & Sentences"
        description="Free online character and word counter. Real-time statistics for Twitter X, Instagram bios, SEO meta tags & reading time. Instant 1-click analysis."
        canonical="/character-counter"
        keywords="Character Counter, Word Counter, Letter Counter, Online Character Count, Count Words Online, Text Length Counter, Twitter Character Counter"
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-sky-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-950 dark:to-sky-950/20 py-6 sm:py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-sky-600 to-blue-500 bg-clip-text text-transparent">Character Counter</span>
            <span className="block text-gray-800 dark:text-gray-200 mt-1 text-lg sm:text-2xl">Count Characters, Words & More 🔢</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">Real-time analysis. Copy or export the results.</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-3 sm:px-4 py-6 sm:py-8">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 p-4 sm:p-6">

          {/* Toggles */}
          <div className="flex flex-wrap gap-2 mb-4">
            {[
              { label: 'Trim Spaces', checked: trimSpaces, onChange: setTrimSpaces },
              { label: 'Ignore Line Breaks', checked: ignoreBreaks, onChange: setIgnoreBreaks },
              { label: 'Normalize Spacing', checked: normalizeSpacing, onChange: setNormalizeSpacing },
            ].map(t => (
              <button key={t.label} onClick={() => t.onChange(!t.checked)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all active:scale-95 ${t.checked ? 'bg-sky-500 text-white border-sky-500' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700'}`}>
                {t.label}
              </button>
            ))}
          </div>

          {/* Input */}
          <textarea value={text} onChange={e => setText(e.target.value)}
            className="w-full h-48 p-4 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 resize-none text-sm focus:ring-2 focus:ring-sky-500 transition-all"
            placeholder="Type or paste your text here..." />

          {/* Stats Grid */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-4">
            {[
              { label: 'Characters', value: stats.chars, bg: 'bg-sky-50 dark:bg-sky-950/40 border-sky-200 dark:border-sky-800', text: 'text-sky-600 dark:text-sky-400', sub: 'text-sky-500' },
              { label: 'No Spaces', value: stats.charsNoSpace, bg: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800', text: 'text-emerald-600 dark:text-emerald-400', sub: 'text-emerald-500' },
              { label: 'Words', value: stats.words, bg: 'bg-purple-50 dark:bg-purple-950/40 border-purple-200 dark:border-purple-800', text: 'text-purple-600 dark:text-purple-400', sub: 'text-purple-500' },
              { label: 'Lines', value: stats.lines, bg: 'bg-orange-50 dark:bg-orange-950/40 border-orange-200 dark:border-orange-800', text: 'text-orange-600 dark:text-orange-400', sub: 'text-orange-500' },
              { label: 'Paragraphs', value: stats.paragraphs, bg: 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800', text: 'text-rose-600 dark:text-rose-400', sub: 'text-rose-500' },
              { label: 'Read Time', value: stats.readingTime, bg: 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800', text: 'text-amber-600 dark:text-amber-400', sub: 'text-amber-500' },
            ].map(stat => (
              <div key={stat.label} className={`rounded-xl p-3 text-center border ${stat.bg}`}>
                <p className={`text-xl font-extrabold ${stat.text}`}>{typeof stat.value === 'number' ? stat.value.toLocaleString() : stat.value}</p>
                <p className={`text-[10px] ${stat.sub} mt-0.5 font-medium`}>{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2 mt-4">
            <button onClick={handleCopyAnalysis}
              className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-2.5 rounded-xl font-medium text-sm transition-all active:scale-95 ${copied ? 'bg-emerald-500 text-white' : 'bg-sky-600 hover:bg-sky-700 text-white'}`}>
              {copied ? <><FaCheck /> Copied!</> : <><FaCopy /> Copy Analysis</>}
            </button>
            <button onClick={() => Clipboard.copyToClipboard(processedText)}
              className="flex-1 min-w-[140px] flex items-center justify-center gap-2 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm transition-all active:scale-95">
              <FaCopy /> Copy Clean Text
            </button>
            <button onClick={handleExport}
              className="flex-1 min-w-[140px] flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium text-sm transition-all active:scale-95">
              <FaFileArrowDown /> Export Data
            </button>
          </div>

          {/* Character Limits */}
          <div className="mt-6 bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
            <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">Popular Character Limits</h3>
            <div className="space-y-2">
              {limits.map(l => {
                const pct = Math.min(100, (stats.chars / l.limit) * 100);
                const over = stats.chars > l.limit;
                return (
                  <div key={l.name} className="flex items-center gap-3">
                    <span className="text-xs font-medium text-gray-600 dark:text-gray-400 w-24 flex-shrink-0">{l.name}</span>
                    <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full transition-all ${over ? 'bg-red-500' : 'bg-sky-500'}`} style={{ width: `${pct}%` }} />
                    </div>
                    <span className={`text-[10px] font-bold w-16 text-right ${over ? 'text-red-500' : 'text-gray-400'}`}>
                      {stats.chars}/{l.limit}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ===== SEO CONTENT ===== */}
        <div className="mt-12 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">What is a Character Counter?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            A <strong>character counter</strong> is a free online tool that counts the number of characters, words, sentences, 
            and paragraphs in your text. It's essential for writers, SEO specialists, social media managers, and students 
            who need to stay within character limits for tweets, Instagram bios, meta descriptions, SMS messages, and more.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Popular Character Limits You Should Know</h2>
          <ul className="text-gray-600 dark:text-gray-400 space-y-1">
            <li><strong>Twitter/X:</strong> 280 characters per tweet</li>
            <li><strong>Instagram Bio:</strong> 150 characters</li>
            <li><strong>Instagram Caption:</strong> 2,200 characters</li>
            <li><strong>SMS:</strong> 160 characters per segment</li>
            <li><strong>Google Meta Title:</strong> 50–60 characters</li>
            <li><strong>Google Meta Description:</strong> 120–160 characters</li>
            <li><strong>LinkedIn Headline:</strong> 220 characters</li>
            <li><strong>YouTube Description:</strong> 5,000 characters</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Why Reading Time and Word Density Matter</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            In modern copywriting and digital publishing, the length and pacing of your sentences directly impact audience retention and click-through rates. TextBolt's <strong>Estimated Reading Time</strong> metric uses the global benchmark of <strong>200 to 250 words per minute</strong> (wpm), representing standard adult comprehension speed on screens.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Keeping paragraphs between 2 to 4 sentences and sentence lengths under 20 words dramatically improves readability, reduces website bounce rates, and ensures that your social media hook captures attention within the first 3 seconds of scrolling.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">The SMS Emoji Length Trap (GSM-7 vs UCS-2)</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            A standard SMS using standard Latin characters uses the <em>GSM-7 encoding standard</em>, granting you <strong>160 characters</strong> in a single text. However, inserting even one emoji or uncommon special symbol forces telecom carriers to switch to <em>UCS-2 16-bit encoding</em>, reducing the single message cap down to just <strong>70 characters</strong>. Our live counter helps you avoid accidental multi-part billing during marketing campaigns.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">How to Use the Character Counter</h2>
          <ol className="text-gray-600 dark:text-gray-400 space-y-2 list-decimal list-inside">
            <li>Type or paste your text into the input field above.</li>
            <li>See instant counts for characters, words, sentences, and reading time.</li>
            <li>Use the toggles to trim spaces, ignore line breaks, or normalize spacing.</li>
            <li>Copy the analysis or export it as a text report.</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-3 not-prose">
            {[
              { q: 'What does a character counter measure?', a: 'It counts every character in your text — including letters, numbers, spaces, and punctuation — in real time as you type.' },
              { q: 'Can I ignore spaces or line breaks?', a: 'Yes! Use the "Trim Spaces" and "Ignore Line Breaks" toggles for rule-specific counts.' },
              { q: 'Is it useful for SEO meta tags?', a: 'Absolutely. Google meta titles should be 50–60 characters and meta descriptions 120–160 characters. The counter helps you stay within limits.' },
              { q: 'Can I export the analysis?', a: 'Yes! Click "Copy Analysis" to copy the stats or "Export Data" to download a text report.' },
              { q: 'Does it work with emojis?', a: 'Yes! Emojis and Unicode characters are counted correctly.' },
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
