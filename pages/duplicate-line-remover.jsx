import { useState, useMemo } from 'react';
import SEOHead from '../components/SEOHead';
import Link from 'next/link';
import { Clipboard } from '../lib/engine';
import {
  FaBroom, FaCopy, FaCheck, FaRepeat, FaWandMagicSparkles, FaHashtag, FaGhost, FaWhatsapp
} from 'react-icons/fa6';

export default function DuplicateLineRemover() {
  const [input, setInput] = useState('');
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [trimFirst, setTrimFirst] = useState(true);
  const [removeEmpty, setRemoveEmpty] = useState(true);
  const [showRemoved, setShowRemoved] = useState(false);
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const lines = input.split('\n');
    const seen = new Set();
    const unique = [];
    const removed = [];

    for (const line of lines) {
      const processed = trimFirst ? line.trim() : line;
      const key = caseSensitive ? processed : processed.toLowerCase();

      if (removeEmpty && processed.length === 0) continue;

      if (seen.has(key)) {
        removed.push(line);
      } else {
        seen.add(key);
        unique.push(line);
      }
    }

    return { unique, removed, uniqueText: unique.join('\n') };
  }, [input, caseSensitive, trimFirst, removeEmpty]);

  const handleCopy = async () => {
    const ok = await Clipboard.copyToClipboard(result.uniqueText);
    if (ok) { setCopied(true); setTimeout(() => setCopied(false), 1500); }
  };

  const faqs = [
    { q: 'How do I remove duplicate lines from a list?', a: 'Paste the list into the input box and the unique lines appear instantly in the output panel, with counts for input, unique, and removed lines. Then click "Copy Unique Lines" or "Download .TXT". There is no submit button and no file upload: everything updates as you paste.' },
    { q: 'Does it keep the original order of my lines?', a: 'Yes. The first occurrence of each line is kept in its original position, and only later repeats are removed. The tool never sorts your list, so a list ordered by date, priority, or alphabet stays in that order.' },
    { q: 'Is matching case sensitive?', a: 'Not by default. With "Case Sensitive" off, "Apple", "apple", and "APPLE" are treated as the same line and only the first is kept. Turn the toggle on if capitalization makes lines genuinely different, for example in code or product SKUs.' },
    { q: 'What happens to blank lines?', a: 'With "Remove Empty Lines" on (the default), blank lines are dropped from the output completely. They are not counted in the "removed" total, which only counts duplicate lines. Turn the toggle off if you want to keep one blank line where spacing matters, for example between paragraphs.' },
    { q: 'Why are two identical-looking lines both kept?', a: 'Usually because they are not identical: one has a trailing space, a tab, or different capitalization. "Trim Whitespace" (on by default) ignores leading and trailing spaces when comparing, and matching ignores case unless you turn on "Case Sensitive". If both lines still survive, check for invisible characters copied from a spreadsheet or PDF.' },
    { q: 'Can I see which lines were removed?', a: 'Yes. Turn on "Show Removed" and the output panel switches from the unique lines to the duplicate lines that were taken out, so you can check nothing important was lost before copying the result.' },
    { q: 'Does it remove duplicate words or only whole lines?', a: 'Only whole lines. Two lines must match completely (after the trim and case options) for one to be removed. It will not remove a repeated word inside a sentence, and it will not merge lines that are similar but not identical, such as "New York" and "New York City".' },
    { q: 'Is my text private?', a: 'Yes. Deduplication runs entirely in your browser. Your list is not uploaded or stored anywhere, which makes the tool safe for email lists, customer data, and internal URLs. The one exception is the WhatsApp button, which sends the result to WhatsApp only if you click it, and only the first 1,800 characters.' },
  ];

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Duplicate Line Remover',
      url: 'https://textbolt.net/duplicate-line-remover',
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
        title="Duplicate Line Remover: Remove Repeated Lines | TextBolt"
        description="Free duplicate line remover. Paste any list to remove duplicate lines instantly, keep the original order, and copy or download the unique lines."
        canonical="/duplicate-line-remover"
        keywords="Duplicate Line Remover, Remove Duplicate Lines, Deduplicate Text, Remove Repeated Lines Online, Text Cleaner"
        schema={schema}
      />

      <section className="bg-gradient-to-br from-teal-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-950 dark:to-teal-950/20 py-6 sm:py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">Duplicate Line Remover</span>
            <span className="text-gray-800 dark:text-gray-200 mt-1 text-lg sm:text-2xl flex items-center justify-center gap-2">
              Remove Repeated Lines Instantly <FaBroom className="text-teal-500 text-xl" />
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">This free <strong>duplicate line remover</strong> deletes repeated lines from any list and keeps the first copy of each line, in the original order.</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-3 sm:px-4 py-6 sm:py-8">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 p-4 sm:p-6">

          {/* Toggles */}
          <div className="flex flex-wrap gap-2 mb-4">
            {[
              { label: 'Trim Whitespace', checked: trimFirst, onChange: setTrimFirst },
              { label: 'Remove Empty Lines', checked: removeEmpty, onChange: setRemoveEmpty },
              { label: 'Case Sensitive', checked: caseSensitive, onChange: setCaseSensitive },
              { label: 'Show Removed', checked: showRemoved, onChange: setShowRemoved },
            ].map(t => (
              <button key={t.label} onClick={() => t.onChange(!t.checked)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all active:scale-95 ${t.checked ? 'bg-teal-500 text-white border-teal-500' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700'}`}>
                {t.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Input */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Input</label>
                <span className="text-[11px] text-gray-400">{input ? input.split('\n').length : 0} lines</span>
              </div>
              <textarea value={input} onChange={e => setInput(e.target.value)}
                className="w-full h-64 p-4 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 resize-none text-sm font-mono focus:ring-2 focus:ring-teal-500"
                placeholder="Paste text with duplicate lines here..." />
            </div>
            {/* Output */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
                  {showRemoved ? 'Removed Lines' : 'Unique Lines'}
                </label>
                <span className="text-[11px] text-gray-400">
                  {result.unique.length} unique · {result.removed.length} removed
                </span>
              </div>
              <div className="w-full h-64 p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm font-mono text-gray-800 dark:text-gray-200 overflow-y-auto whitespace-pre-wrap select-all">
                {(showRemoved ? result.removed.join('\n') : result.uniqueText) || 'Output will appear here...'}
              </div>
            </div>
          </div>

          {/* Stats bar */}
          <div className="flex items-center gap-4 mt-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-xs">
            <span className="text-gray-600 dark:text-gray-400">Input: <strong>{input ? input.split('\n').length : 0}</strong> lines</span>
            <span className="text-emerald-600 dark:text-emerald-400">Unique: <strong>{result.unique.length}</strong></span>
            <span className="text-red-500">Removed: <strong>{result.removed.length}</strong></span>
            <span className="text-gray-400 ml-auto">Saved: <strong>{result.removed.length}</strong> lines</span>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            <button onClick={handleCopy}
              className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-2.5 rounded-xl font-medium text-sm transition-all active:scale-95 ${copied ? 'bg-emerald-500 text-white' : 'bg-teal-600 hover:bg-teal-700 text-white'}`}>
              {copied ? <><FaCheck /> Copied!</> : <><FaCopy /> Copy Unique Lines</>}
            </button>
            <button onClick={() => window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(result.uniqueText.slice(0, 1800))}`, '_blank')}
              className="flex-1 min-w-[140px] flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm transition-all active:scale-95">
              <FaWhatsapp className="text-base" /> WhatsApp
            </button>
            <button onClick={() => Clipboard.downloadAsTxt(result.uniqueText, 'textbolt-unique.txt')}
              className="flex-1 min-w-[140px] flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium text-sm transition-all active:scale-95">
              Download .TXT
            </button>
          </div>
        </div>

        {/* ===== SEO CONTENT ===== */}
        <div className="mt-12 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">What Is a Duplicate Line Remover?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            A <strong>duplicate line remover</strong> scans a list line by line, keeps the first occurrence of each line, and deletes every later repeat. The order of your list does not change, and the result is ready to copy or download as a .txt file.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Here is a small example. Paste these five lines:
          </p>
          <pre className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 text-sm font-mono text-gray-700 dark:text-gray-300 overflow-x-auto">{`apple
banana
apple
Orange
banana`}</pre>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            The output is three lines: apple, banana, Orange. The second "apple" and second "banana" are removed, the stats bar reports 5 input, 3 unique, 2 removed, and "Orange" keeps its capital O because the first occurrence is always the one that survives.
          </p>
          <img src="/images/duplicate-line-remover.webp" alt="Duplicate line remover turning a repeated list into unique lines" width={1200} height={675} loading="lazy" className="block w-full max-w-3xl h-auto mx-auto rounded-2xl border border-gray-200 dark:border-gray-800 my-6" />

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">How to Remove Duplicate Lines</h2>
          <ol className="text-gray-600 dark:text-gray-400 space-y-2 list-decimal list-inside">
            <li>Paste your text into the input box. Results appear instantly in the output panel on the right, there is no button to press.</li>
            <li>Check the stats bar: input lines, unique lines, and how many duplicates were removed.</li>
            <li>Adjust the toggles if needed (explained below), and turn on "Show Removed" to inspect exactly what was taken out.</li>
            <li>Click "Copy Unique Lines", download the result as a .txt file, or send it to WhatsApp. Note the WhatsApp button sends only the first 1,800 characters, so use copy or download for long lists.</li>
          </ol>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            The reverse job, creating repeated lines on purpose, is what the <a href="/" className="text-brand font-semibold hover:underline">text repeater</a> on our homepage does. If your list needs more than deduplication, such as sorting, trimming every line, or removing blank lines only, the <a href="/line-cleanup" className="text-brand font-semibold hover:underline">line cleanup tool</a> handles those jobs.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">The Four Options, Explained</h2>
          <ul className="text-gray-600 dark:text-gray-400 space-y-2 list-disc list-inside">
            <li><strong>Trim Whitespace (on by default):</strong> ignores spaces at the start and end of each line when comparing, so "apple " and "apple" count as duplicates. The line kept in the output is the original first version, spaces included.</li>
            <li><strong>Remove Empty Lines (on by default):</strong> blank lines are dropped from the output. They are not counted as removed duplicates in the stats.</li>
            <li><strong>Case Sensitive (off by default):</strong> while off, "Apple" and "apple" are the same line. Turn it on for code, file paths, or SKUs where capitalization matters.</li>
            <li><strong>Show Removed (off by default):</strong> switches the output panel to list the duplicate lines that were removed, so you can audit the cleanup before copying.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">A Real Example: Cleaning an Email List</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Say you merged signups from two forms and got this list: sara@example.com, ali@example.com, Sara@example.com, sara@example.com with a trailing space, and one blank line. With the default options, the output is two lines, sara@example.com and ali@example.com. The capitalized version matches because case is ignored, the trailing-space version matches because trimming is on, and the blank line is dropped.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            That matters before a campaign: sending to the same address twice looks careless and can hurt deliverability. The same cleanup works for URL lists before a site migration, keyword lists merged from several tools, and rows exported from a spreadsheet, as long as each entry sits on its own line.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Why Hidden Duplicates Survive</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Two lines can look identical on screen and still be different text. The usual culprits are a trailing space, a tab instead of spaces, a non-breaking space copied from a web page, or different capitalization. The default settings already handle trailing spaces and capitalization. If a pair still survives, click into the line and check its end, or paste the list through the line cleanup tool first.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Also remember what this tool does not do: it compares whole lines only. "New York" and "New York City" are different lines and both stay. Repeated words inside one line are untouched. For repeated chat messages, the problem is usually the opposite, and our <a href="/blog/whatsapp-text-repeater-guide" className="text-brand font-semibold hover:underline">WhatsApp text repeater guide</a> explains how repeated messages behave there.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Common Use Cases</h2>
          <ul className="text-gray-600 dark:text-gray-400 space-y-1">
            <li><strong>Email lists:</strong> remove duplicate subscribers before importing into your mailing tool.</li>
            <li><strong>URL lists and sitemaps:</strong> deduplicate links for technical SEO crawls, migrations, and redirect maps.</li>
            <li><strong>Keyword research:</strong> merge suggestions from several tools into one clean list.</li>
            <li><strong>Spreadsheet exports:</strong> clean duplicate rows from CSV or Excel exports, one row per line.</li>
            <li><strong>Logs and code:</strong> collapse repeated log lines or import statements to see the unique entries.</li>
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
              { href: '/line-cleanup', icon: <FaBroom className="text-teal-500" />, title: 'Line Cleanup', desc: 'Trim, remove blanks, sort.' },
              { href: '/character-counter', icon: <FaHashtag className="text-blue-500" />, title: 'Char Counter', desc: 'Count chars & words.' },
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
