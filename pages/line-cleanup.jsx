import { useState, useMemo } from 'react';
import SEOHead from '../components/SEOHead';
import Link from 'next/link';
import { Clipboard } from '../lib/engine';
import {
  FaBroom, FaCopy, FaCheck, FaRepeat, FaWandMagicSparkles, FaGhost, FaHashtag, FaWhatsapp
} from 'react-icons/fa6';


const FAQS = [
  { q: 'What does this line cleanup tool do?', a: 'It fixes messy pasted text line by line: it removes blank lines, trims spaces from the start and end of each line, removes duplicate lines, and sorts lines from A to Z. You choose which of the four fixes to apply, and the cleaned output updates instantly.' },
  { q: 'How do I remove blank lines from a copied list?', a: 'Paste the list into the Input box. Remove Empty Lines and Trim Whitespace are already switched on, so blank rows and lines containing only spaces disappear right away. Then click Copy Output or Download .TXT.' },
  { q: 'Does it remove duplicate lines?', a: 'Yes. Switch on Remove Duplicates and the tool keeps the first copy of each line and deletes later repeats, without changing the order of the lines that remain. Matching is exact, so lines that differ in capital letters or trailing spaces are kept as separate lines.' },
  { q: 'Why are duplicate lines still showing after cleanup?', a: 'Because the lines are not exact matches. Common causes are different capitalisation, like Apple and apple, or a trailing space on one copy. Leave Trim Whitespace on to fix the space problem, and make the capitalisation consistent if you want case variants merged.' },
  { q: 'Can I sort lines from Z to A?', a: 'No, sorting on this page is A to Z only. If you need reverse order, sort A to Z here, paste the result into a spreadsheet, and reverse the column there. Note that numbers sort as text, so 10 comes before 2.' },
  { q: 'Is my text uploaded to a server?', a: 'No. All cleaning happens in your browser with JavaScript. Nothing you paste is uploaded, stored, or tracked, so it is safe for contact lists, keyword lists, and other private data.' },
  { q: 'Can I download the cleaned text or send it to WhatsApp?', a: 'Yes. Download .TXT saves the full cleaned output as a text file, and Copy Output puts it on your clipboard. The WhatsApp button shares the first 1,800 characters, so for long lists use copy or download to avoid truncation.' },
  { q: 'What is the difference between this tool and the duplicate line remover?', a: 'This page combines four jobs in one place: blank line removal, trimming, deduplication, and sorting. The duplicate line remover page focuses only on removing repeated lines. Use this page when your text needs more than one kind of fix.' },
];

const SCHEMA = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Line Cleanup Tool',
    url: 'https://textbolt.net/line-cleanup',
    description: 'Free line cleanup tool to remove blank lines, trim whitespace, remove duplicate lines and sort lines A to Z.',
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
        title="Line Cleanup Tool - Remove Blank Lines & Sort | TextBolt"
        description="Free line cleanup tool to remove blank lines, trim whitespace, remove duplicate lines and sort lines A to Z. Runs in your browser. No signup needed."
        canonical="/line-cleanup"
        keywords="Line Cleanup, Remove Blank Lines, Trim Whitespace, Remove Duplicates, Text Cleaner, Whitespace Trimmer"
        schema={SCHEMA}
      />

      <section className="bg-gradient-to-br from-teal-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-950 dark:to-teal-950/20 py-6 sm:py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">Line Cleanup</span>
            <span className="text-gray-800 dark:text-gray-200 mt-1 text-lg sm:text-2xl flex items-center justify-center gap-2">
              Remove Blanks, Trim, Dedupe, Sort <FaBroom className="text-teal-500 text-xl" />
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">This free <strong>line cleanup tool</strong> removes blank lines, trims whitespace, deletes duplicate lines, and sorts A to Z. Everything runs in your browser, so your text never leaves your device.</p>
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
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-6">Last updated: December 14, 2026</p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">What Is a Line Cleanup Tool?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            A <strong>line cleanup tool</strong> takes messy pasted text and fixes it line by line: it deletes blank
            lines, trims stray spaces, removes duplicate lines, and sorts what is left from A to Z. Text you copy
            from a PDF, an email, a spreadsheet, or a web page often arrives with empty rows, uneven indentation,
            and the same entry listed twice. Cleaning that by hand takes minutes and is easy to get wrong. Here
            you paste once, pick the fixes you need, and copy the result.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Everything runs in your browser. Your text is never uploaded, stored, or sent to a server, so it is
            safe to paste contact lists, keyword lists, or internal data. The counter above the output also shows
            how many lines went in, how many came out, and how many were removed, so you can sanity-check the
            result before using it.
          </p>
          <img src="/images/line-cleanup.webp" alt="Line cleanup tool sweeping blank lines out of messy text" width={1200} height={675} loading="lazy" className="block w-full max-w-3xl h-auto mx-auto rounded-2xl border border-gray-200 dark:border-gray-800 my-6" />

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">How to Clean Up Text With This Tool</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Paste your text, check the four toggles, and copy the cleaned output. The output updates instantly
            as you type or switch options, so there is no submit button to press.
          </p>
          <ol className="text-gray-600 dark:text-gray-400 space-y-2 list-decimal list-inside mt-3">
            <li>Paste your messy text into the Input box.</li>
            <li>Leave <strong>Remove Empty Lines</strong> and <strong>Trim Whitespace</strong> on (they are on by default), and switch on <strong>Remove Duplicates</strong> or <strong>Sort A→Z</strong> if you need them.</li>
            <li>Check the line counter: it shows input lines, output lines, and how many lines were removed.</li>
            <li>Click <strong>Copy Output</strong>, share it to WhatsApp, or download it as a .TXT file.</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">What Each Option Does</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            The four options run in a fixed order: trim first, then remove empty lines, then remove duplicates,
            then sort. That order matters, because trimming first means a line containing only spaces becomes
            truly empty and then gets deleted.
          </p>
          <ul className="text-gray-600 dark:text-gray-400 space-y-2 mt-3">
            <li><strong>Remove Empty Lines</strong> deletes blank lines, including the double-spaced gaps you get when copying from PDFs and web pages.</li>
            <li><strong>Trim Whitespace</strong> strips spaces and tabs from the start and end of every line. Spaces between words are left untouched.</li>
            <li><strong>Remove Duplicates</strong> keeps the first copy of each line and deletes later repeats, preserving the original order of what remains.</li>
            <li><strong>Sort A→Z</strong> sorts the remaining lines alphabetically in ascending order. There is no Z→A option; sorting is A to Z only.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Example: Cleaning a Messy Email List</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Say you copied a list of emails from a spreadsheet and it looks like this, with blank rows, leading
            spaces, and one address pasted twice:
          </p>
          <pre className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 text-sm font-mono text-gray-700 dark:text-gray-300 overflow-x-auto">{`  sara@example.com

ali@example.com
sara@example.com

  john@example.com  `}</pre>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            With all four options on, the output is three clean lines, sorted and ready to paste into your
            mailing tool:
          </p>
          <pre className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 text-sm font-mono text-gray-700 dark:text-gray-300 overflow-x-auto">{`ali@example.com
john@example.com
sara@example.com`}</pre>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            The same workflow works for keyword lists before a Semrush or Search Console check, product SKUs
            before a store import, or names before printing labels. If duplicates are your only problem, the
            dedicated <a href="/duplicate-line-remover" className="text-brand font-semibold hover:underline">duplicate line remover</a> does
            that one job on its own page.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Common Uses</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            People mostly use this page to prepare lists for another tool. A cleaned list pastes cleanly into
            Excel or Google Sheets without blank rows breaking a VLOOKUP, into a CRM import without duplicate
            contacts, and into code or config files without stray indentation. It is also handy before sending a
            list to a group chat: clean the lines here, then use the <a href="/" className="text-brand font-semibold hover:underline">text repeater</a> on
            the homepage if you need one line repeated many times, or follow the <a href="/blog/whatsapp-text-repeater-guide" className="text-brand font-semibold hover:underline">WhatsApp text repeater guide</a> for
            sending repeated messages without formatting surprises.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Edge Cases and Common Mistakes</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Duplicate detection is an exact match, so small differences keep both lines. A few things to watch:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 space-y-2 mt-3">
            <li><strong>Capital letters count.</strong> &quot;Apple&quot; and &quot;apple&quot; are treated as different lines, so both survive deduplication. Make the casing consistent first if you want them merged.</li>
            <li><strong>Trailing spaces count too.</strong> With Trim Whitespace off, &quot;apple &quot; and &quot;apple&quot; look identical but are not. Leave trim on when removing duplicates.</li>
            <li><strong>Numbers sort as text.</strong> Sorting compares characters, so &quot;10&quot; comes before &quot;2&quot;. Pad numbers with leading zeros (02, 10) if you need numeric order.</li>
            <li><strong>Whitespace-only lines</strong> are only removed when both Trim Whitespace and Remove Empty Lines are on, which is the default.</li>
            <li><strong>WhatsApp sharing is capped.</strong> The WhatsApp button sends the first 1,800 characters of the output. For long lists, use Copy Output or Download .TXT instead so nothing is cut off.</li>
          </ul>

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
