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

  const faqs = [
    { q: 'What does a character counter measure?', a: 'It counts every character in your text, including letters, numbers, spaces, and punctuation, and updates live as you type. This page also shows characters without spaces, words, lines, paragraphs, and estimated reading time. The sentence count is included when you copy or export the analysis report.' },
    { q: 'Do spaces count as characters?', a: 'Yes. A space is a character, and platforms like X (Twitter) and SMS count it against your limit. If you need the count without spaces, read the "No Spaces" number next to the main character count. For example, "Hello world" is 11 characters with the space and 10 without it.' },
    { q: 'How are emojis counted?', a: 'Most emojis count as 2 characters here, because the counter measures text the same way browsers and many platforms store it (UTF-16). A single heart or smiley therefore adds 2 to the count, and combined emojis such as flags or family icons can add more. If a platform shows a different number, it is using its own counting rule, so leave a small margin when you are close to a limit.' },
    { q: 'What is the character limit for a tweet or X post?', a: 'A standard X (Twitter) post allows 280 characters, including spaces. The limit bars under the tool track your text against 280 for X, 160 for SMS, 150 for an Instagram bio, 60 for a meta title, 160 for a meta description, and 3,000 for a LinkedIn post. A bar turns red as soon as you go over.' },
    { q: 'Can I count characters without spaces or line breaks?', a: 'Yes. The "No Spaces" stat always shows the count with all whitespace removed. The toggles above the text box go further: "Trim Spaces" removes leading and trailing spaces on each line, "Ignore Line Breaks" joins lines with a space, and "Normalize Spacing" collapses repeated spaces and blank lines into single spaces before counting.' },
    { q: 'Is a character counter useful for SEO meta tags?', a: 'Yes. Google usually displays about 50 to 60 characters of a title tag and 120 to 160 characters of a meta description before cutting them off. Paste your title or description here, check it against the Meta Title and Meta Desc bars, and shorten it if a bar turns red. Keep the important words at the start, because Google measures pixel width, not just character count.' },
    { q: 'How is reading time calculated?', a: 'Reading time is estimated at about 210 words per minute, a typical adult reading speed on screen. A 420-word text therefore shows roughly 2 minutes. It is an estimate for planning, not a promise: technical text, tables, and lists usually take longer to read than the number suggests.' },
    { q: 'Is my text private?', a: 'Yes. Counting happens entirely in your browser with JavaScript. Your text is not uploaded, stored, or sent to any server, so you can safely paste drafts, messages, and work documents.' },
  ];

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Character Counter',
      url: 'https://textbolt.net/character-counter',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      dateModified: '2026-12-14',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  return (
    <>
      <SEOHead
        title="Character Counter: Count Words & Letters Free | TextBolt"
        description="Free character counter that counts characters, words, lines and reading time as you type. Check X, SMS, Instagram bio and meta tag limits instantly."
        canonical="/character-counter"
        keywords="Character Counter, Word Counter, Letter Counter, Online Character Count, Count Words Online, Text Length Counter, Twitter Character Counter"
        schema={schema}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-sky-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-950 dark:to-sky-950/20 py-6 sm:py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-sky-600 to-blue-500 bg-clip-text text-transparent">Character Counter</span>
            <span className="block text-gray-800 dark:text-gray-200 mt-1 text-lg sm:text-2xl">Count Characters, Words & More 🔢</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">This free <strong>character counter</strong> counts characters, words, lines, and reading time as you type, and checks your text against X, SMS, Instagram, and meta tag limits.</p>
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
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">What Is a Character Counter?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            A <strong>character counter</strong> counts every character in your text, including letters, numbers, spaces, and punctuation, and shows the total live as you type. Writers, students, SEO specialists, and social media managers use one whenever a platform sets a length limit, from a 280-character post on X to a 150-character Instagram bio.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            A quick example: the sentence "Hello world!" is 12 characters including the space and exclamation mark, 11 characters without spaces, 2 words, and 1 sentence. Paste it into the box above and you will see exactly those numbers, plus lines, paragraphs, and estimated reading time.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Counting by hand is where mistakes creep in, especially with spaces and line breaks. If your text also needs repeating, the <a href="/" className="text-brand font-semibold hover:underline">text repeater</a> on our homepage generates repeated text up to 100,000 times, and you can paste the result back here to check its length before sending.
          </p>
          <img src="/images/character-counter.webp" alt="Character counter tool counting characters and words in a chat message" width={1200} height={800} loading="lazy" className="block w-full max-w-3xl h-auto mx-auto rounded-2xl border border-gray-200 dark:border-gray-800 my-6" />

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">What Does This Counter Measure?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            The six numbers under the text box update with every keystroke: <strong>Characters</strong> (everything, spaces included), <strong>No Spaces</strong> (all whitespace removed), <strong>Words</strong>, <strong>Lines</strong>, <strong>Paragraphs</strong> (blocks separated by a blank line), and <strong>Read Time</strong>. The sentence count is calculated too and appears in the report when you click "Copy Analysis" or "Export Data".
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Three toggles change what gets counted. <strong>Trim Spaces</strong> strips leading and trailing spaces from each line, which matters when text is copied from a spreadsheet. <strong>Ignore Line Breaks</strong> joins lines together with a space, useful for checking a caption that will be pasted as one paragraph. <strong>Normalize Spacing</strong> collapses double spaces and blank lines into single spaces. The "Copy Clean Text" button copies the text after these cleanups, so the count and the copied text always match.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Popular Character Limits You Should Know</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Most platforms count spaces toward the limit, so always check the main Characters number, not the No Spaces one. These are the limits people hit most often:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 space-y-1 mt-3">
            <li><strong>Twitter/X post:</strong> 280 characters</li>
            <li><strong>Instagram bio:</strong> 150 characters</li>
            <li><strong>Instagram caption:</strong> 2,200 characters</li>
            <li><strong>SMS:</strong> 160 characters per segment (70 if the message contains an emoji)</li>
            <li><strong>Google meta title:</strong> about 50 to 60 characters before it is cut off</li>
            <li><strong>Google meta description:</strong> about 120 to 160 characters</li>
            <li><strong>LinkedIn headline:</strong> 220 characters</li>
            <li><strong>LinkedIn post:</strong> 3,000 characters</li>
            <li><strong>YouTube description:</strong> 5,000 characters</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            The limit bars under the tool track six of these for you and turn red the moment you go over, so you can trim while you write instead of after. Writing an Instagram bio is the classic case: 150 characters disappears fast once you add a job title, a city, and a call to action. Our guide to the <a href="/blog/best-fancy-text-generator-for-instagram" className="text-brand font-semibold hover:underline">best fancy text generator for Instagram</a> covers making those characters stand out, and the <a href="/fancy-text-generator" className="text-brand font-semibold hover:underline">fancy text generator</a> creates the styled text itself. Check the final version here before pasting it into your profile.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">How to Use the Character Counter</h2>
          <ol className="text-gray-600 dark:text-gray-400 space-y-2 list-decimal list-inside">
            <li>Type or paste your text into the box above. Counts update instantly, there is no button to press.</li>
            <li>Watch the limit bars if you are writing for X, SMS, an Instagram bio, or a meta tag.</li>
            <li>Turn on Trim Spaces, Ignore Line Breaks, or Normalize Spacing if copied text has messy whitespace.</li>
            <li>Click "Copy Analysis" for a plain-text report of all seven stats, "Copy Clean Text" for the cleaned text, or "Export Data" to download the report and text as a .txt file.</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Reading Time, Explained Honestly</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            The reading time estimate assumes about <strong>210 words per minute</strong>, a typical adult reading speed on screen. A 420-word blog intro therefore shows roughly 2 minutes, and a 1,050-word article about 5 minutes.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Treat it as a planning number. Short paragraphs and short sentences are read faster than dense technical writing, and anything with tables, code, or instructions takes longer than the estimate. If the number surprises you, the word count next to it tells you why.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">The SMS Emoji Trap: 160 Characters Becomes 70</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            A plain SMS in Latin characters uses GSM-7 encoding and fits <strong>160 characters</strong> in one segment. Add a single emoji or an uncommon symbol and carriers switch the whole message to UCS-2 encoding, which fits only <strong>70 characters</strong> per segment. Longer messages are split and billed per segment, and the per-segment capacity drops further (153 or 67 characters) once a message is split.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Practical example: a 155-character offer message is one SMS. Add a fire emoji at the end and it becomes three UCS-2 segments, tripling the cost of a bulk send. This counter shows the character total, so if your message contains any emoji, compare it against 70, not 160.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Common Counting Mistakes</h2>
          <ul className="text-gray-600 dark:text-gray-400 space-y-2 list-disc list-inside">
            <li><strong>Forgetting spaces count.</strong> "Hello world" is 11 characters, not 10. Every platform limit includes spaces.</li>
            <li><strong>Expecting emojis to count as one.</strong> Most emojis count as 2 characters here and on many platforms. Ten hearts add 20 to your total, not 10.</li>
            <li><strong>Trusting the sentence count blindly.</strong> Sentences are counted by full stops, question marks, and exclamation marks, so abbreviations like "e.g." and decimals like "3.5" add extra counts.</li>
            <li><strong>Writing meta tags to the character.</strong> Google truncates titles by pixel width. A title of 60 narrow characters fits; 60 wide characters (lots of W and M) may not. Stay a few characters under the limit.</li>
            <li><strong>Pasting formatted text.</strong> Text copied from Word or a PDF often carries trailing spaces and double line breaks. Turn on Trim Spaces and Normalize Spacing, then use Copy Clean Text.</li>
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
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-6">Last updated: December 14, 2026</p>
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
