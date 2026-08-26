import { useState, useMemo } from 'react';
import SEOHead from '../components/SEOHead';
import Link from 'next/link';
import { Clipboard } from '../lib/engine';
import {
  FaBroom, FaCopy, FaCheck, FaRepeat, FaWandMagicSparkles, FaGhost, FaHashtag, FaWhatsapp
} from 'react-icons/fa6';

export default function LineCleanup() {
  const [input, setInput] = useState('');
  const [removeEmpty, setRemoveEmpty] = useState(true);
  const [trimLines, setTrimLines] = useState(true);
  const [removeDuplicates, setRemoveDuplicates] = useState(false);
  const [sortLines, setSortLines] = useState(false);
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => {
    let lines = input.split('\n');
    if (trimLines) lines = lines.map(l => l.trim());
    if (removeEmpty) lines = lines.filter(l => l.length > 0);
    if (removeDuplicates) {
      const seen = new Set();
      lines = lines.filter(l => { if (seen.has(l)) return false; seen.add(l); return true; });
    }
    if (sortLines) lines = [...lines].sort((a, b) => a.localeCompare(b));
    return lines.join('\n');
  }, [input, removeEmpty, trimLines, removeDuplicates, sortLines]);

  const stats = useMemo(() => ({
    inputLines: input ? input.split('\n').length : 0,
    outputLines: output ? output.split('\n').length : 0,
    removed: (input ? input.split('\n').length : 0) - (output ? output.split('\n').length : 0),
  }), [input, output]);

  const handleCopy = async () => {
    const ok = await Clipboard.copyToClipboard(output);
    if (ok) { setCopied(true); setTimeout(() => setCopied(false), 1500); }
  };

  return (
    <>
      <SEOHead
        title="🧹 Line Cleanup Tool — Remove Blanks, Trim & Sort Lines"
        description="Clean up messy text instantly. Remove blank lines, trim leading/trailing spaces, deduplicate, and sort lines A-Z. 100% free & client-side fast."
        canonical="/line-cleanup"
        keywords="Line Cleanup, Remove Blank Lines, Trim Whitespace, Remove Duplicates, Text Cleaner, Whitespace Trimmer"
      />

      <section className="bg-gradient-to-br from-teal-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-950 dark:to-teal-950/20 py-6 sm:py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">Line Cleanup</span>
            <span className="text-gray-800 dark:text-gray-200 mt-1 text-lg sm:text-2xl flex items-center justify-center gap-2">
              Remove Blanks, Trim, Dedupe, Sort <FaBroom className="text-teal-500 text-xl" />
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">Clean up messy text instantly. Client-side processing, nothing sent to server.</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-3 sm:px-4 py-6 sm:py-8">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 p-4 sm:p-6">

          {/* Toggles */}
          <div className="flex flex-wrap gap-2 mb-4">
            {[
              { label: 'Remove Empty Lines', checked: removeEmpty, onChange: setRemoveEmpty },
              { label: 'Trim Whitespace', checked: trimLines, onChange: setTrimLines },
              { label: 'Remove Duplicates', checked: removeDuplicates, onChange: setRemoveDuplicates },
              { label: 'Sort A→Z', checked: sortLines, onChange: setSortLines },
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
                <span className="text-[11px] text-gray-400">{stats.inputLines} lines</span>
              </div>
              <textarea value={input} onChange={e => setInput(e.target.value)}
                className="w-full h-64 p-4 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 resize-none text-sm font-mono focus:ring-2 focus:ring-teal-500"
                placeholder="Paste messy text here..." />
            </div>
            {/* Output */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Cleaned Output</label>
                <span className="text-[11px] text-gray-400">{stats.outputLines} lines · {stats.removed > 0 ? `${stats.removed} removed` : 'clean'}</span>
              </div>
              <div className="w-full h-64 p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm font-mono text-gray-800 dark:text-gray-200 overflow-y-auto whitespace-pre-wrap select-all">
                {output || 'Cleaned output will appear here...'}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            <button onClick={handleCopy}
              className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-2.5 rounded-xl font-medium text-sm transition-all active:scale-95 ${copied ? 'bg-emerald-500 text-white' : 'bg-teal-600 hover:bg-teal-700 text-white'}`}>
              {copied ? <><FaCheck /> Copied!</> : <><FaCopy /> Copy Output</>}
            </button>
            <button onClick={() => window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(output.slice(0, 1800))}`, '_blank')}
              className="flex-1 min-w-[140px] flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm transition-all active:scale-95">
              <FaWhatsapp className="text-base" /> WhatsApp
            </button>
            <button onClick={() => Clipboard.downloadAsTxt(output, 'textbolt-cleaned.txt')}
              className="flex-1 min-w-[140px] flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium text-sm transition-all active:scale-95">
              Download .TXT
            </button>
          </div>
        </div>

        {/* ===== SEO CONTENT ===== */}
        <div className="mt-12 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">What is a Line Cleanup Tool?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            A <strong>line cleanup tool</strong> removes unwanted elements from your text — blank lines, extra whitespace, 
            duplicate lines, and unsorted content. It's perfect for cleaning up messy text from copy-paste operations, 
            data exports, code, and any text that needs formatting.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">How to Clean Up Text</h2>
          <ol className="text-gray-600 dark:text-gray-400 space-y-2 list-decimal list-inside">
            <li>Paste your messy text into the input field.</li>
            <li>Toggle options: Remove Empty Lines, Trim Whitespace, Remove Duplicates, Sort A→Z.</li>
            <li>See the cleaned output instantly on the right.</li>
            <li>Copy or download the cleaned text.</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">What Each Option Does</h2>
          <ul className="text-gray-600 dark:text-gray-400 space-y-1">
            <li><strong>Remove Empty Lines</strong> — Deletes blank lines and scattered carriage returns copied from PDFs or websites.</li>
            <li><strong>Trim Whitespace</strong> — Strips leading and trailing spaces and tab characters from every line while preserving inner words.</li>
            <li><strong>Remove Duplicates</strong> — Filters duplicate entries, keeping only unique instances in their original order.</li>
            <li><strong>Sort A→Z &amp; Z→A</strong> — Sorts all lines alphabetically in ascending or descending order instantly.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Why Text Normalization is Essential</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            When copying unstructured data from emails, spreadsheets, or scanned OCR documents, hidden formatting artifacts like Windows carriage returns (\r\n), uneven indentation, and blank rows often break spreadsheet lookups (VLOOKUP / XLOOKUP) and CRM database imports.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            TextBolt's line cleanup engine standardizes newline characters into clean UNIX linefeeds (\n), strips extraneous boundary spaces, and produces clean, production-ready text in a single click without sending your proprietary data over the web.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-3 not-prose">
            {[
              { q: 'What does the line cleanup tool do?', a: 'It removes blank lines, trims whitespace, removes duplicates, and sorts lines from your text.' },
              { q: 'Is my text data private?', a: 'Yes! All processing happens in your browser. Nothing is sent to any server.' },
              { q: 'Can I sort lines alphabetically?', a: 'Yes! Toggle "Sort A→Z" to sort all lines alphabetically.' },
              { q: 'Does it remove duplicate lines?', a: 'Yes! Toggle "Remove Duplicates" to keep only unique lines.' },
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
              { href: '/duplicate-line-remover', icon: <FaBroom className="text-teal-500" />, title: 'Duplicate Remover', desc: 'Remove repeated lines.' },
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
