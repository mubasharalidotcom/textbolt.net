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

  return (
    <>
      <SEOHead
        title="✂️ Duplicate Line Remover — Clean & Deduplicate Text Files"
        description="Remove duplicate lines from text files instantly. Features case-sensitive match, whitespace trimming, live line count & 1-click copy."
        canonical="/duplicate-line-remover"
        keywords="Duplicate Line Remover, Remove Duplicate Lines, Deduplicate Text, Remove Repeated Lines Online, Text Cleaner"
      />

      <section className="bg-gradient-to-br from-teal-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-950 dark:to-teal-950/20 py-6 sm:py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">Duplicate Line Remover</span>
            <span className="text-gray-800 dark:text-gray-200 mt-1 text-lg sm:text-2xl flex items-center justify-center gap-2">
              Remove Repeated Lines Instantly <FaBroom className="text-teal-500 text-xl" />
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">Paste text, remove duplicates. Case-sensitive option, trim whitespace, show removed lines.</p>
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
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">What is a Duplicate Line Remover?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            A <strong>duplicate line remover</strong> is a free online tool that scans your text and removes all repeated lines, 
            keeping only the first occurrence of each unique line. It's essential for cleaning up lists, email lists, 
            data exports, code, and any text where duplicates are unwanted.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">How to Remove Duplicate Lines</h2>
          <ol className="text-gray-600 dark:text-gray-400 space-y-2 list-decimal list-inside">
            <li>Paste your text into the input field above.</li>
            <li>Toggle options: Trim Whitespace, Remove Empty Lines, Case Sensitive.</li>
            <li>See instant results — unique lines on the left, removed duplicates counted.</li>
            <li>Click "Copy Unique Lines" or "Download .TXT".</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Why Hidden Duplicates Happen</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            One of the most frequent hurdles when deduplicating large datasets is the presence of <strong>invisible trailing spaces</strong> or subtle capitalization differences. Two lines that appear identical to human eyes might fail strict matching if one line has an extra trailing space or mixed case.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            With TextBolt's <strong>"Trim Whitespace"</strong> option enabled, the engine standardizes each line's boundaries before running comparison checks. Crucially, our algorithm preserves the exact original chronological order of your data, stripping out only redundant subsequent entries.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Common Use Cases &amp; Practical Benefits</h2>
          <ul className="text-gray-600 dark:text-gray-400 space-y-1">
            <li><strong>Email marketing lists</strong> — Purge duplicate subscribers before campaigns to protect sender reputation and deliverability.</li>
            <li><strong>URL lists &amp; sitemaps</strong> — Deduplicate links for SEO technical crawls, site migrations, and redirect maps.</li>
            <li><strong>Keyword research</strong> — Merge and clean keyword suggestions gathered across multiple analytics tools.</li>
            <li><strong>Spreadsheet exports</strong> — Remove duplicate rows exported from CSV, TSV, or Excel databases.</li>
            <li><strong>Software development</strong> — Clean up redundant import statements and debug log streams.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-3 not-prose">
            {[
              { q: 'Does it remove blank lines?', a: 'Yes, if "Remove Empty Lines" is toggled on (default). Blank lines are treated as duplicates.' },
              { q: 'Is the line order preserved?', a: 'Yes! The original order is preserved. Only subsequent duplicates are removed.' },
              { q: 'Can I do case-sensitive matching?', a: 'Yes! Toggle "Case Sensitive" to distinguish between "Hello" and "hello".' },
              { q: 'Is my text data private?', a: 'Yes! All processing happens in your browser. Nothing is sent to any server.' },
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
