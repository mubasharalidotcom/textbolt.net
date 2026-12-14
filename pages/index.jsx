import { useState, useEffect, useCallback, useRef } from 'react';
import SEOHead from '../components/SEOHead';
import Link from 'next/link';
import { Repeater, FancyFonts, Validators, Clipboard, Share } from '../lib/engine';
import { History } from '../lib/history';
import {
  FaBolt, FaWandMagicSparkles, FaGhost, FaFaceSmile, FaRepeat,
  FaCopy, FaFileArrowDown, FaImage, FaTrashCan, FaUpload,
  FaWhatsapp, FaTelegram, FaFacebookMessenger, FaXTwitter, FaMessage, FaEnvelope,
  FaCheck, FaHashtag, FaFilter, FaClock, FaEyeSlash, FaMobileScreenButton, FaTag, FaQuoteLeft,
  FaXmark, FaPlus, FaMinus, FaFont, FaLayerGroup, FaMagnifyingGlass,
  FaListOl, FaPercent, FaWaveSquare, FaGear, FaRotateRight, FaDice, FaAlignJustify, FaBullseye, FaHeart, FaHeartCrack, FaCakeCandles, FaTriangleExclamation, FaAward, FaChevronDown, FaLightbulb, FaArrowsUpDown, FaArrowRightLong,
  FaRocket, FaUserShield, FaLock, FaPenNib, FaPalette, FaBox, FaBroom, FaBook, FaBookOpen, FaStar, FaFire, FaGamepad, FaMobileScreen, FaGlobe
} from 'react-icons/fa6';

/* ============================================================
 * TOAST COMPONENT
 * ============================================================ */
function Toast({ toasts }) {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map(t => (
        <div key={t.id} className={`${t.type === 'success' ? 'bg-emerald-500' : t.type === 'error' ? 'bg-red-500' : t.type === 'warning' ? 'bg-amber-500' : 'bg-blue-500'} text-white px-4 py-3 rounded-lg shadow-lg text-sm font-medium animate-[fadeIn_0.3s_ease] max-w-sm`}>
          {t.msg}
        </div>
      ))}
    </div>
  );
}

const QUICK_PHRASES = [
  'I Love You ❤️',
  'I Am Sorry 🥺',
  'Happy Birthday 🎂🎉',
  'Miss You 💔',
  'Good Morning ☀️',
  'Good Night 🌙',
  'Thank You 🙏',
  'Congratulations 👏✨',
  'Call Me ASAP 📞',
  'URGENT 🚨',
  'Please Reply 💬',
  'You Are The Best 🌟',
];

const READY_TEMPLATES = [
  { id: 'sorry_bomb', name: 'Sorry Bomb', icon: <FaHeartCrack className="text-rose-500 text-xs" />, text: 'I Am So Sorry 🥺 Please Forgive Me 🙏', count: 100, sep: 'newline', prefix: '💔 ', suffix: ' 💔' },
  { id: 'bday_wish', name: 'Birthday Wish', icon: <FaCakeCandles className="text-amber-500 text-xs" />, text: 'Happy Birthday! 🎂🎉 Have A Blast! ✨', count: 50, sep: 'newline', prefix: '🥳 ', suffix: ' 🎈' },
  { id: 'love_spam', name: 'Love Spam', icon: <FaHeart className="text-red-500 text-xs" />, text: 'I Love You Forever & Always ❤️', count: 100, sep: 'space', prefix: '💖 ', suffix: ' 💕' },
  { id: 'urgent_call', name: 'Urgent Alert', icon: <FaTriangleExclamation className="text-amber-500 text-xs" />, text: 'URGENT: Call Me Back Right Now! 📞', count: 20, sep: 'newline', prefix: '🚨 ', suffix: ' 🚨' },
  { id: 'congrats_spam', name: 'Congratulations', icon: <FaAward className="text-yellow-500 text-xs" />, text: 'Super Proud Of You! Congratulations! 👏🎉', count: 30, sep: 'newline', prefix: '🌟 ', suffix: ' ⭐' },
];

/* ============================================================
 * MAIN HOMEPAGE
 * ============================================================ */
export default function Home() {
  // State
  const [text, setText] = useState('I Love You ❤️');
  const [count, setCount] = useState(10);
  const [separatorType, setSeparatorType] = useState('newline');
  const [customSep, setCustomSep] = useState('');
  const [prefix, setPrefix] = useState('');
  const [suffix, setSuffix] = useState('');
  const [numbering, setNumbering] = useState(false);
  const [startNumber, setStartNumber] = useState(1);
  const [numberFormat, setNumberFormat] = useState('{n}. ');
  const [numberPosition, setNumberPosition] = useState('before');
  const [percentage, setPercentage] = useState(false);
  const [percentagePosition, setPercentagePosition] = useState('after');
  const [zigzag, setZigzag] = useState(false);
  const [reverse, setReverse] = useState(false);
  const [noise, setNoise] = useState(false);
  const [vertical, setVertical] = useState(true);
  const [glitch, setGlitch] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showPhrases, setShowPhrases] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [output, setOutput] = useState('');
  const [activeTab, setActiveTab] = useState('repeater');
  const [fancyInput, setFancyInput] = useState('');
  const [fancyStyle, setFancyStyle] = useState(0);
  const [fancyOutput, setFancyOutput] = useState('');
  const [preset, setPreset] = useState('');
  const [blankMsg, setBlankMsg] = useState('');
  const [blankCharIdx, setBlankCharIdx] = useState(0);
  const [blankCount, setBlankCount] = useState(1);
  const [blankNewLine, setBlankNewLine] = useState(false);
  const [fancyCategory, setFancyCategory] = useState('all');
  const [fancySearch, setFancySearch] = useState('');
  const [fancyCopiedIdx, setFancyCopiedIdx] = useState(null);
  const [emojiText, setEmojiText] = useState('');
  const [emojiRepeatCount, setEmojiRepeatCount] = useState(10);
  const [emojiSep, setEmojiSep] = useState('');
  const [emojiCopied, setEmojiCopied] = useState(false);
  const [userHistory, setUserHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  // Load history on mount
  useEffect(() => { setUserHistory(History.getAll()); }, []);
  const [toasts, setToasts] = useState([]);
  const [warning, setWarning] = useState('');
  const [copied, setCopied] = useState(false);
  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const outputBoxRef = useRef(null);
  const fileRef = useRef(null);
  const workerRef = useRef(null);

  // Web Worker Initialization
  useEffect(() => {
    if (typeof window !== 'undefined' && window.Worker) {
      try {
        const worker = new Worker('/workers/repeater.worker.js');
        worker.onmessage = (e) => {
          setOutput(e.data.result || '');
          setIsGenerating(false);
        };
        workerRef.current = worker;
      } catch (err) {
        console.warn('Web Worker initialization fallback', err);
      }
    }
    return () => {
      workerRef.current?.terminate();
    };
  }, []);

  const handleTemplate = (tmpl) => {
    setText(tmpl.text);
    setCount(tmpl.count);
    setSeparatorType(tmpl.sep);
    setPrefix(tmpl.prefix);
    setSuffix(tmpl.suffix);
    setPreset('');
    showToast(`Loaded "${tmpl.name}" template!`, 'info');
  };

  const handleTextTransform = (type) => {
    if (!text) return;
    let newText = text;
    if (type === 'upper') newText = text.toUpperCase();
    else if (type === 'lower') newText = text.toLowerCase();
    else if (type === 'title') newText = text.replace(/\b\w/g, c => c.toUpperCase());
    else if (type === 'reverse') newText = Array.from(text).reverse().join('');
    setText(newText);
  };

  // Toast helper
  const showToast = useCallback((msg, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, msg, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  }, []);

  // Get separator string
  const getSep = useCallback(() => {
    switch (separatorType) {
      case 'newline': return '\n';
      case 'space': return ' ';
      case 'comma': return ', ';
      case 'none': return '';
      case 'custom': return customSep;
      default: return '\n';
    }
  }, [separatorType, customSep]);

  // Generate output whenever inputs change
  useEffect(() => {
    const parsed = Validators.parseRepeatCount(count);
    setWarning(parsed.warning || '');
    const safeCount = parsed.value;

    if (workerRef.current && safeCount >= 500) {
      setIsGenerating(true);
      workerRef.current.postMessage({
        text: text || 'I Love You ❤️',
        count: safeCount,
        opts: {
          separator: getSep(),
          prefix, suffix,
          numbering,
          startNumber,
          numberFormat,
          numberPosition,
          percentage,
          percentagePosition,
          zigzag,
          reverse,
          noise,
          glitch,
        }
      });
      return;
    }

    let out;
    if (preset === 'zigzag') {
      out = Repeater.presetRepeat(text || 'I Love You ❤️', safeCount, 'zigzag');
    } else if (noise) {
      out = Repeater.repeatWithNoise(text || 'I Love You ❤️', safeCount, { separator: getSep() });
    } else {
      out = Repeater.repeat(text || 'I Love You ❤️', safeCount, {
        separator: getSep(),
        prefix, suffix,
        numbering,
        startNumber,
        numberFormat,
        numberPosition,
        percentage,
        percentagePosition,
        zigzag,
        reverse,
      });
    }

    if (glitch && out) {
      out = glitch === 'mild'
        ? FancyFonts.applyStyleByName(out, 'Zalgo (Mild)')
        : FancyFonts.applyStyleByName(out, 'Zalgo (Heavy)');
    }

    setOutput(out);
    setIsGenerating(false);
  }, [text, count, separatorType, customSep, prefix, suffix, numbering, startNumber, numberFormat, numberPosition, percentage, percentagePosition, zigzag, reverse, noise, glitch, preset, getSep]);

  // Fancy text
  useEffect(() => {
    if (fancyInput) {
      setFancyOutput(FancyFonts.applyStyle(fancyInput, fancyStyle));
    } else {
      setFancyOutput('Your fancy text will appear here...');
    }
  }, [fancyInput, fancyStyle]);

  // Counters
  const inputChars = Validators.countChars(text);
  const inputWords = Validators.countWords(text);
  const outputChars = Validators.countChars(output);
  const outputWords = Validators.countWords(output);

  // Handlers
  const handleCopy = async () => {
    if (!output) { showToast('Nothing to copy!', 'warning'); return; }
    const ok = await Clipboard.copyToClipboard(output);
    if (ok) {
      setCopied(true);
      const linesCount = output.split(/\r?\n/).length;
      showToast(`Copied all ${linesCount.toLocaleString()} lines (${output.length.toLocaleString()} chars) to clipboard!`, 'success');
      // Save to history
      const updated = History.add({ text: (text || 'I Love You ❤️').slice(0, 100), count, sep: separatorType, prefix, suffix });
      setUserHistory(updated);
      setTimeout(() => setCopied(false), 2000);
    } else {
      showToast('Copy failed', 'error');
    }
  };

  const handleDownloadTxt = () => {
    if (!output) { showToast('Nothing to download!', 'warning'); return; }
    Clipboard.downloadAsTxt(output);
    showToast('Downloaded as .txt', 'success');
  };

  const handleDownloadPng = () => {
    if (!output) { showToast('Nothing to download!', 'warning'); return; }
    Clipboard.downloadAsPng(output);
    showToast('Generating PNG...', 'success');
  };

  const handleClear = () => { setText(''); setOutput(''); setPreset(''); showToast('Cleared!', 'info'); };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1024 * 1024) { showToast('File too large. Max 1MB.', 'error'); return; }
    const reader = new FileReader();
    reader.onload = (ev) => { setText(ev.target.result); setPreset(''); showToast(`Loaded "${file.name}"`, 'success'); };
    reader.readAsText(file);
  };

  const handlePreset = (presetId) => {
    setPreset(presetId);
    if (presetId === 'withNumbers') {
      setNumbering(true);
      setPercentage(false);
      setZigzag(false);
      setNumberPosition('after');
      setNumberFormat(' {n}');
      setStartNumber(1);
      setNoise(false);
      setGlitch('');
    } else if (presetId === 'withEmojis') {
      setPrefix('');
      setSuffix(' ❤️');
      setNoise(false);
      setGlitch('');
    } else if (presetId === 'withPercentage') {
      setPercentage(true);
      setNumbering(false);
      setZigzag(false);
      setPercentagePosition('after');
      setStartNumber(1);
      setNoise(false);
      setGlitch('');
    } else if (presetId === 'zigzag') {
      setZigzag(true);
      setNoise(false);
      setGlitch('');
    }
    showToast(`Preset "${presetId}" applied!`, 'success');
  };

  const handleGenerate = () => {
    const parsed = Validators.parseRepeatCount(count);
    const safeCount = parsed.value;

    if (workerRef.current && safeCount >= 500) {
      setIsGenerating(true);
      workerRef.current.postMessage({
        text: text || 'I Love You ❤️',
        count: safeCount,
        opts: {
          separator: getSep(),
          prefix, suffix,
          numbering,
          startNumber,
          numberFormat,
          numberPosition,
          percentage,
          percentagePosition,
          zigzag,
          reverse,
          noise,
          glitch,
        }
      });
    } else {
      let out;
      if (preset === 'zigzag') {
        out = Repeater.presetRepeat(text || 'I Love You ❤️', safeCount, 'zigzag');
      } else if (noise) {
        out = Repeater.repeatWithNoise(text || 'I Love You ❤️', safeCount, { separator: getSep() });
      } else {
        out = Repeater.repeat(text || 'I Love You ❤️', safeCount, {
          separator: getSep(),
          prefix, suffix,
          numbering,
          startNumber,
          numberFormat,
          numberPosition,
          percentage,
          percentagePosition,
          zigzag,
          reverse,
        });
      }
      if (glitch && out) {
        out = glitch === 'mild'
          ? FancyFonts.applyStyleByName(out, 'Zalgo (Mild)')
          : FancyFonts.applyStyleByName(out, 'Zalgo (Heavy)');
      }
      setOutput(out);
    }

    showToast('Repeated text generated!', 'success');

    // Save to history
    const updated = History.add({ text: text || 'I Love You ❤️', count: safeCount, sep: separatorType, prefix, suffix });
    setUserHistory(updated);

    if (typeof window !== 'undefined' && window.innerWidth < 1024 && outputBoxRef.current) {
      outputBoxRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBlankCopy = () => {
    const blanks = FancyFonts.generateBlankText();
    Clipboard.copyToClipboard(blanks.wa_blank).then(ok => {
      setBlankMsg(ok ? '(Invisible text copied)' : 'Copy failed');
      showToast(ok ? 'Blank text copied!' : 'Copy failed', ok ? 'success' : 'error');
    });
  };

  const handleEmojiClick = (emoji) => {
    setText(emoji);
    setActiveTab('repeater');
    showToast('Emoji inserted! Adjust count and click Copy.', 'success');
  };

  const handleShare = async (platform) => {
    if (!output) { showToast('Nothing to share!', 'warning'); return; }

    if (platform === 'whatsapp') {
      const encoded = encodeURIComponent(output);
      if (encoded.length <= 1800) {
        const waUrl = `https://api.whatsapp.com/send?text=${encoded}`;
        window.open(waUrl, '_blank', 'noopener,noreferrer');
        showToast('Opening WhatsApp...', 'success');
      } else {
        const ok = await Clipboard.copyToClipboard(output);
        const waUrl = `https://api.whatsapp.com/send`;
        window.open(waUrl, '_blank', 'noopener,noreferrer');
        showToast(ok ? 'Full text copied! Paste directly in WhatsApp 💬' : 'Opening WhatsApp...', ok ? 'success' : 'info');
      }
      return;
    }

    const short = output.slice(0, 2000);
    const urls = Share.getAll(short);
    if (urls[platform]) window.open(urls[platform], '_blank', 'noopener,noreferrer');
  };

  // Blank text characters
  const blankChars = [
    { name: 'Hangul Filler', code: 'U+3164', char: '\u3164', desc: 'Best for WhatsApp, Free Fire & BGMI', best: true, badge: 'Best for WhatsApp' },
    { name: 'Figure Space', code: 'U+2007', char: '\u2007', desc: 'Digit-width space for Notepad', best: true, badge: 'Best for Notepad' },
    { name: 'Braille Blank', code: 'U+2800', char: '\u2800', desc: 'Empty braille for Bios', best: true, badge: 'Best for Bios' },
    { name: 'Em Space', code: 'U+2003', char: '\u2003', desc: 'Full-width space', best: true, badge: 'Wide Space' },
    { name: 'Zero-Width Space', code: 'U+200B', char: '\u200B', desc: 'Zero width space' },
    { name: 'ZWNJ', code: 'U+200C', char: '\u200C', desc: 'Zero width non-joiner' },
    { name: 'ZWJ', code: 'U+200D', char: '\u200D', desc: 'Zero width joiner' },
    { name: 'Word Joiner', code: 'U+2060', char: '\u2060', desc: 'Word joiner' },
    { name: 'BOM', code: 'U+FEFF', char: '\uFEFF', desc: 'No-break space' },
    { name: 'Thin Space', code: 'U+2009', char: '\u2009', desc: 'Narrow space' },
  ];

  // Emoji categories
  const emojiCategories = {
    '❤️ Love': ['❤️', '💕', '💖', '💗', '💘', '💝', '💞', '💟', '♥️', '💋', '😍', '🥰', '😘', '😻', '💑'],
    '🔥 Popular': ['🔥', '💯', '✨', '🎉', '👏', '💪', '🙌', '⚡', '🏆', '💎', '🎯', '🚀', '🌟', '👑', '💫'],
    '😂 Funny': ['😂', '🤣', '😭', '🥺', '😱', '🤯', '😤', '😎', '🤔', '😏', '😈', '👻', '💀', '🙃', '🫠'],
    '🍕 Food': ['🍕', '🍔', '🍟', '🌭', '🍿', '🍩', '🍪', '🎂', '🍰', '🧁', '🍫', '☕', '🍵', '🥤', '🍺'],
    '🎮 Gaming': ['🎮', '🕹️', '🎯', '🏆', '🥇', '🥈', '🥉', '⚔️', '🛡️', '🎲', '🃏', '🎰', '🎳', '🎪', '🎭'],
    '📱 Tech': ['📱', '💻', '🖥️', '⌨️', '🖱️', '📷', '🔋', '💡', '📡', '🔗', '💾', '🖨️', '📟', '☎️', '📺'],
    '🌈 Nature': ['🌈', '☀️', '🌙', '⭐', '🌸', '🌺', '🌻', '🌹', '🍀', '🌿', '🦋', '🐝', '🐬', '🐳', '🦄'],
    '⚽ Sports': ['⚽', '🏀', '🏈', '⚾', '🎾', '🏐', '🏉', '🎱', '🏓', '🏸', '🥊', '🥋', '⛳', '🏊', '🚴'],
  };
  const [emojiCategory, setEmojiCategory] = useState('🔥 Popular');

  const faqs = [
    { q: 'What is a text repeater?', a: 'A text repeater is a free online tool that repeats any text, word, emoji, or sentence a specific number of times — instantly, with no software or signup required. TextBolt supports up to 100,000 repetitions.' },
    { q: 'How do I repeat text online?', a: 'Type or paste your text into the input box, choose how many times to repeat it using the quick preset buttons or type any number, select your output format, then click Copy to copy all repeated text to your clipboard.' },
    { q: 'Can I repeat text on new lines?', a: 'Yes. Select the "New Line" output mode to get each repetition on its own line. You can also choose "Same Line" or "Comma" mode.' },
    { q: 'Can I repeat emojis?', a: 'Yes. Type or paste any emoji into the input field. The text repeater works with all Unicode characters including emojis, symbols, and special characters.' },
    { q: 'Can I use this as a WhatsApp text repeater?', a: 'Yes! Enter your message, set the repeat count, then click the WhatsApp share button to send directly to any contact or group.' },
    { q: 'Is this text repeater free?', a: 'Yes, completely free. No signup, no limits, no hidden fees. Just open the page and start repeating text.' },
    { q: 'Does my text stay private?', a: 'Yes. All processing happens locally in your browser. Your text is never sent to any server, stored, or shared with anyone.' },
    { q: 'How many times can I repeat text?', a: 'TextBolt supports up to 100,000 repetitions. For counts above 10,000, you may see a performance warning, but the tool uses Web Workers to keep your browser responsive.' },
    { q: 'Can I download the repeated text?', a: 'Yes! Click "Download .TXT" to save as a text file, or "Download PNG" to save as an image for sharing on Instagram or WhatsApp Status.' },
    { q: 'Does this work on mobile phones?', a: 'Yes, fully mobile-responsive and optimized for WhatsApp sharing on mobile. Works on Android, iPhone, iPad, and all modern browsers.' },
    { q: 'How do I repeat a word 100 or 1,000 times?', a: 'Type the word, tap the 100 or 1000 preset (or type any count up to 100,000), choose New Line or Same Line format, then click Generate and Copy. The whole repeated block is ready to paste in under a second.' },
    { q: 'Can I repeat text without spaces or commas?', a: 'Yes. Choose the "No Separator" option to join every repetition directly, or type your own custom separator such as a space, comma, dash, or emoji.' },
    { q: 'Why does WhatsApp cut off very long repeated messages?', a: 'WhatsApp limits how much text one message can hold, so extremely long outputs (for example 100,000 repetitions) may be trimmed when pasted. For WhatsApp, counts between 100 and 1,000 usually paste cleanly; use Download .TXT for anything longer.' },
  ];

  const homeSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "TextBolt - Text Repeater",
      "url": "https://textbolt.net/",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "All",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      "description": "Free online text repeater. Repeat any text, word, emoji, or symbol up to 100,000 times instantly with custom separators, numbering, and WhatsApp sharing.",
      "dateModified": "2026-12-14",
      "inLanguage": ["en", "es"]
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "How to Repeat Text Online Using TextBolt",
      "description": "Step-by-step guide to repeating any text, word, emoji, or symbol using TextBolt's free online text repeater.",
      "step": [
        { "@type": "HowToStep", "position": 1, "name": "Enter your text", "text": "Type or paste any word, sentence, emoji, or symbol into the input box." },
        { "@type": "HowToStep", "position": 2, "name": "Set repeat count", "text": "Choose how many times to repeat using quick presets (100, 200, 500, 1000, 10000) or type any number up to 100,000." },
        { "@type": "HowToStep", "position": 3, "name": "Choose format", "text": "Select New Line, Same Line, Comma, or Custom separator." },
        { "@type": "HowToStep", "position": 4, "name": "Generate and copy", "text": "Click Generate, then Copy to clipboard, Download as .TXT/.PNG, or share directly to WhatsApp." }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map(f => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": { "@type": "Answer", "text": f.a }
      }))
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://textbolt.net/" }
      ]
    }
  ];

  return (
    <>
      <SEOHead
        title="Text Repeater — Repeat Text Online Free (Copy & Paste) | TextBolt"
        description="Free online text repeater. Repeat any word, sentence, emoji or symbol 100, 1,000 or up to 100,000 times, then copy & paste for WhatsApp and Instagram. No signup."
        canonical="/" 
        keywords="text repeater, repeat text online, word repeater, text repeater online free, whatsapp text repeater, emoji repeater, repeat text 1000 times, copy paste text repeater, character repeater, symbol repeater, bulk text repeater, repeat text with comma, repeat text with space" 
        schema={homeSchemas} 
      />

      <Toast toasts={toasts} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-950 dark:to-emerald-950/20 py-4 sm:py-10 lg:py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-brand to-emerald-400 bg-clip-text text-transparent">Text Repeater</span>
            <span className="text-gray-800 dark:text-gray-200 mt-1 flex items-center justify-center gap-2 text-base sm:text-3xl lg:text-4xl">
              Repeat Any Text Instantly <FaBolt className="text-brand text-xl sm:text-3xl lg:text-4xl" />
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Free <strong>online text repeater</strong> and word repeater. Repeat any word, sentence, emoji, or symbol <strong>100, 1,000 or up to 100,000 times</strong> — then copy &amp; paste it anywhere. No signup, works on mobile.</p>
        </div>
      </section>

      {/* Main Tool */}
      <section className="max-w-5xl mx-auto px-4 -mt-2 pb-8">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 overflow-hidden">

          {/* Navigation Tabs */}
          <div className="flex border-b border-gray-200 dark:border-gray-800 overflow-x-auto">
            {[
              { id: 'repeater', label: 'Text Repeater', icon: <FaRepeat className="text-brand" /> },
              { id: 'fancy', label: 'Fancy Text', icon: <FaWandMagicSparkles className="text-amber-500" /> },
              { id: 'blank', label: 'Blank Text', icon: <FaGhost className="text-purple-500" /> },
              { id: 'emoji', label: 'Emoji Repeater', icon: <FaFaceSmile className="text-pink-500" /> },
            ].map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-3.5 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === tab.id ? 'border-brand text-brand bg-emerald-50/50 dark:bg-emerald-950/20' : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-brand'}`}>
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>

          {/* TAB 1: REPEATER */}
          {activeTab === 'repeater' && (
            <div className="p-4 sm:p-6 lg:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

                {/* Left Column: Inputs & Controls (7 cols = 58% width for spacious controls) */}
                <div className="lg:col-span-7 space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Enter your text to repeat</label>

                      {/* Text Style Transform Buttons */}
                      <div className="flex items-center gap-1">
                        <button type="button" onClick={() => handleTextTransform('upper')} className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/80 hover:bg-brand hover:text-white transition-all active:scale-95 shadow-xs" title="UPPERCASE">AA</button>
                        <button type="button" onClick={() => handleTextTransform('lower')} className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/80 hover:bg-brand hover:text-white transition-all active:scale-95 shadow-xs" title="lowercase">aa</button>
                        <button type="button" onClick={() => handleTextTransform('title')} className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/80 hover:bg-brand hover:text-white transition-all active:scale-95 shadow-xs" title="Title Case">Aa</button>
                        <button type="button" onClick={() => handleTextTransform('reverse')} className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/80 hover:bg-brand hover:text-white transition-all active:scale-95 shadow-xs flex items-center justify-center" title="Reverse Text"><FaRotateRight className="w-3 h-3" /></button>
                      </div>
                    </div>

                    <div className="relative">
                      <textarea value={text} onChange={e => { setText(e.target.value); setPreset(''); }}
                        className="w-full h-36 p-4 pr-10 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:border-brand resize-none text-base transition-all"
                        placeholder="Type or paste any text, word, emoji, or symbol..." />
                      {text && (
                        <button type="button" onClick={() => { setText(''); setPreset(''); }}
                          className="absolute top-3 right-3 p-1.5 rounded-lg bg-gray-200/80 dark:bg-gray-700/80 hover:bg-red-500 hover:text-white text-gray-500 dark:text-gray-300 transition-all text-xs" title="Clear input text">
                          <FaXmark className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <label className="cursor-pointer text-xs text-gray-500 dark:text-gray-400 hover:text-brand transition-colors flex items-center gap-1">
                        <FaUpload className="text-brand text-xs" /> Upload .txt file
                        <input type="file" ref={fileRef} onChange={handleFileUpload} accept=".txt,.text" className="hidden" />
                      </label>
                      <div className="flex gap-3 text-xs text-gray-500">
                        <span>Chars: <strong>{inputChars.toLocaleString()}</strong></span>
                        <span>Words: <strong>{inputWords.toLocaleString()}</strong></span>
                      </div>
                    </div>

                    {/* Quick Phrases, Templates, Separator & Glitch Dropdowns */}
                    <div className="mt-3 space-y-2">
                      {/* Row 1: Unified Quick Phrases & Templates Tabbed Accordion */}
                      <div className="border border-gray-200 dark:border-gray-700/80 rounded-xl overflow-hidden bg-gray-50/60 dark:bg-gray-800/40">
                        <div className="flex items-center justify-between p-1 bg-gray-100/80 dark:bg-gray-800">
                          <button type="button" onClick={() => { if (showPhrases) { setShowPhrases(false); } else { setShowPhrases(true); setShowTemplates(false); } }}
                            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-[11px] font-bold transition-all ${showPhrases ? 'bg-white dark:bg-gray-900 text-brand shadow-xs border border-gray-200 dark:border-gray-700' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'}`}>
                            <FaQuoteLeft className="text-brand text-xs flex-shrink-0" />
                            <span className="truncate">Quick Phrases ({QUICK_PHRASES.length})</span>
                            <FaChevronDown className={`text-brand text-[9px] transition-transform duration-200 ml-0.5 flex-shrink-0 ${showPhrases ? 'rotate-180' : ''}`} />
                          </button>
                          <button type="button" onClick={() => { if (showTemplates) { setShowTemplates(false); } else { setShowTemplates(true); setShowPhrases(false); } }}
                            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-[11px] font-bold transition-all ${showTemplates ? 'bg-white dark:bg-gray-900 text-emerald-600 dark:text-emerald-400 shadow-xs border border-gray-200 dark:border-gray-700' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'}`}>
                            <FaLayerGroup className="text-emerald-500 text-xs flex-shrink-0" />
                            <span className="truncate">Templates ({READY_TEMPLATES.length})</span>
                            <FaChevronDown className={`text-emerald-600 text-[9px] transition-transform duration-200 ml-0.5 flex-shrink-0 ${showTemplates ? 'rotate-180' : ''}`} />
                          </button>
                        </div>
                        {(showPhrases || showTemplates) && (
                          <div className="p-2 bg-white dark:bg-gray-900/80 border-t border-gray-200 dark:border-gray-700/60 animate-fadeIn">
                            {showPhrases && (
                              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-48 overflow-y-auto">
                                {QUICK_PHRASES.map(phrase => (
                                  <button key={phrase} onClick={() => { setText(phrase); setPreset(''); setShowPhrases(false); }}
                                    className="text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-brand hover:text-white border border-gray-200 dark:border-gray-700 transition-all active:scale-95 truncate">
                                    {phrase}
                                  </button>
                                ))}
                              </div>
                            )}
                            {showTemplates && (
                              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-48 overflow-y-auto">
                                {READY_TEMPLATES.map(tmpl => (
                                  <button key={tmpl.id} onClick={() => { handleTemplate(tmpl); setShowTemplates(false); }}
                                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 hover:bg-brand hover:text-white border border-emerald-200 dark:border-emerald-800/80 transition-all active:scale-95 truncate">
                                    <span className="flex-shrink-0">{tmpl.icon}</span>
                                    <span className="truncate">{tmpl.name}</span>
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Row 2: Separator & Glitch Dropdowns */}
                      <div className="grid grid-cols-2 gap-2">
                        {/* Separator Card Dropdown */}
                        <div className="border border-blue-200 dark:border-blue-800/60 rounded-xl bg-blue-50/50 dark:bg-blue-950/30 px-3 py-2 flex flex-col gap-1">
                          <span className="flex items-center gap-1 text-[11px] font-bold text-blue-700 dark:text-blue-300">
                            <FaFilter className="text-blue-500 text-xs" />
                            Separator
                          </span>
                          <select value={separatorType} onChange={e => { setSeparatorType(e.target.value); setPreset(''); }}
                            className="bg-white dark:bg-gray-800 text-[11px] font-bold text-blue-800 dark:text-blue-200 rounded-lg px-2 py-1 border border-blue-200 dark:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-400 cursor-pointer w-full truncate">
                            <option value="newline">New Line ↵</option>
                            <option value="space">Space [ ]</option>
                            <option value="comma">Comma (,)</option>
                            <option value="none">None</option>
                            <option value="custom">Custom...</option>
                          </select>
                        </div>

                        {/* Glitch Effect Card Dropdown */}
                        <div className="border border-purple-200 dark:border-purple-800/60 rounded-xl bg-purple-50/50 dark:bg-purple-950/30 px-3 py-2 flex flex-col gap-1">
                          <span className="flex items-center gap-1 text-[11px] font-bold text-purple-700 dark:text-purple-300">
                            <FaGhost className="text-purple-500 text-xs" />
                            Glitch Effect
                          </span>
                          <select value={glitch} onChange={e => { setGlitch(e.target.value); setPreset(''); }}
                            className="bg-white dark:bg-gray-800 text-[11px] font-bold text-purple-800 dark:text-purple-200 rounded-lg px-2 py-1 border border-purple-200 dark:border-purple-700 focus:outline-none focus:ring-1 focus:ring-purple-400 cursor-pointer w-full truncate">
                            <option value="">None</option>
                            <option value="mild">Mild Glitch</option>
                            <option value="heavy">Heavy Zalgo</option>
                          </select>
                        </div>
                      </div>

                      {/* Custom Separator Input when selected */}
                      {separatorType === 'custom' && (
                        <div className="animate-fadeIn">
                          <input type="text" value={customSep} onChange={e => { setCustomSep(e.target.value); setPreset(''); }}
                            className="w-full px-3 py-1.5 rounded-xl border border-blue-300 dark:border-blue-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-xs font-bold"
                            placeholder="Enter custom separator (e.g.  |  or ---)..." />
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Repeat Count</label>

                    {/* Stepper Count Input with + and - Buttons */}
                    <div className="flex items-center gap-1.5">
                      <button type="button" onClick={() => { setCount(Math.max(1, count - 10)); setPreset(''); }}
                        className="px-3 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 font-bold text-xs border border-gray-300 dark:border-gray-700 transition-all active:scale-95" title="-10 count">
                        -10
                      </button>
                      <button type="button" onClick={() => { setCount(Math.max(1, count - 1)); setPreset(''); }}
                        className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 font-bold text-base border border-gray-300 dark:border-gray-700 transition-all active:scale-95 flex items-center justify-center" title="-1 count">
                        <FaMinus className="w-3.5 h-3.5" />
                      </button>

                      <input type="number" value={count} onChange={e => { setCount(parseInt(e.target.value) || 1); setPreset(''); }} min="1" max="100000"
                        className="w-full text-center px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 font-bold focus:ring-2 focus:ring-brand focus:border-brand text-base transition-all" />

                      <button type="button" onClick={() => { setCount(count + 1); setPreset(''); }}
                        className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 font-bold text-base border border-gray-300 dark:border-gray-700 transition-all active:scale-95 flex items-center justify-center" title="+1 count">
                        <FaPlus className="w-3.5 h-3.5" />
                      </button>
                      <button type="button" onClick={() => { setCount(count + 10); setPreset(''); }}
                        className="px-3 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 font-bold text-xs border border-gray-300 dark:border-gray-700 transition-all active:scale-95" title="+10 count">
                        +10
                      </button>
                    </div>

                    {warning && <p className="mt-1 text-xs text-amber-600 dark:text-amber-400">{warning}</p>}
                  </div>

                  <div>
                    <p className="text-[11px] font-bold text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wider">Quick Select Repeat Count</p>
                    <div className="grid grid-cols-5 gap-1.5 w-full">
                      {[100, 200, 500, 1000, 10000].map(n => (
                        <button key={n} onClick={() => { setCount(n); setPreset(''); }}
                          className={`w-full py-2 rounded-xl text-xs font-extrabold transition-all duration-200 active:scale-95 border shadow-2xs text-center truncate ${count === n ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white border-transparent shadow-[0_3px_10px_rgba(16,185,129,0.35)]' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-emerald-400 dark:hover:border-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 hover:text-brand'}`}>
                          {n.toLocaleString()}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Primary Generate Text Button */}
                  <div className="pt-1">
                    <button type="button" onClick={handleGenerate}
                      className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 via-brand to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold text-sm sm:text-base shadow-md hover:shadow-lg transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-2 group cursor-pointer">
                      <FaWandMagicSparkles className="text-amber-300 text-base group-hover:rotate-12 transition-transform" />
                      <span>Generate Repeated Text</span>
                      <FaBolt className="text-emerald-200 text-sm group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>

                  {/* Basic Options (Always Visible) */}
                  <div className="space-y-3 pt-1">
                    <p className="text-xs font-bold text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-brand animate-pulse"></span>
                      Basic Formatting Controls
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {[
                        { id: 'num', icon: <FaListOl className="text-brand text-xs" />, label: 'Add Numbers', checked: numbering, onChange: (val) => { setNumbering(val); setPreset(''); } },
                        { id: 'pct', icon: <FaPercent className="text-brand text-xs" />, label: 'Add Percentage', checked: percentage, onChange: (val) => { setPercentage(val); setPreset(''); } },
                        { id: 'zig', icon: <FaWaveSquare className="text-brand text-xs" />, label: 'Zigzag Pattern', checked: zigzag, onChange: (val) => { setZigzag(val); setPreset(''); } },
                      ].map(t => (
                        <div key={t.id} onClick={() => t.onChange(!t.checked)}
                          className={`flex items-center justify-between px-3.5 py-3 rounded-xl border transition-all duration-300 cursor-pointer select-none ${t.checked ? 'bg-emerald-50/80 dark:bg-emerald-950/40 border-brand text-brand shadow-sm font-semibold' : 'bg-gray-50 dark:bg-gray-800/80 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'}`}>
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="text-base font-bold flex-shrink-0 flex items-center justify-center">{t.icon}</span>
                            <span className="text-xs font-bold whitespace-nowrap">{t.label}</span>
                          </div>
                          {/* iOS Toggle Switch */}
                          <div className={`relative w-9 h-5 rounded-full transition-colors duration-300 flex-shrink-0 ml-1.5 ${t.checked ? 'bg-brand shadow-[0_2px_8px_rgba(16,185,129,0.4)]' : 'bg-gray-300 dark:bg-gray-600'}`}>
                            <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-300 transform ${t.checked ? 'translate-x-4' : 'translate-x-0'}`} />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Sub-Panel: Add Numbers Options */}
                    {numbering && (
                      <div className="p-3.5 bg-emerald-50/60 dark:bg-emerald-950/30 rounded-xl border border-emerald-200 dark:border-emerald-800/60 space-y-3 animate-fadeIn">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-gray-800 dark:text-gray-200 flex items-center gap-1.5">
                            <FaListOl className="text-brand text-xs" /> Numbering Settings
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] font-bold text-gray-700 dark:text-gray-300 mb-1">Start Number</label>
                            <input type="number" value={startNumber} onChange={e => { setStartNumber(parseInt(e.target.value) || 1); setPreset(''); }} min="1"
                              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-xs font-bold focus:ring-2 focus:ring-brand focus:border-brand" />
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold text-gray-700 dark:text-gray-300 mb-1.5">Placement Position</label>
                            <div className="grid grid-cols-2 p-1 bg-gray-200/80 dark:bg-gray-800/80 rounded-xl gap-1">
                              <button type="button" onClick={() => { setNumberPosition('before'); setPreset(''); }}
                                className={`py-1.5 px-3 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1 ${numberPosition === 'before' ? 'bg-white dark:bg-gray-900 text-brand shadow-sm border border-emerald-200 dark:border-emerald-800' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'}`}>
                                <span>1. Before</span>
                              </button>
                              <button type="button" onClick={() => { setNumberPosition('after'); setPreset(''); }}
                                className={`py-1.5 px-3 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1 ${numberPosition === 'after' ? 'bg-white dark:bg-gray-900 text-brand shadow-sm border border-emerald-200 dark:border-emerald-800' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'}`}>
                                <span>After 1</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Sub-Panel: Add Percentage Options */}
                    {percentage && (
                      <div className="p-3.5 bg-emerald-50/60 dark:bg-emerald-950/30 rounded-xl border border-emerald-200 dark:border-emerald-800/60 space-y-3 animate-fadeIn">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-gray-800 dark:text-gray-200 flex items-center gap-1.5">
                            <FaPercent className="text-brand text-xs" /> Percentage Settings
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] font-bold text-gray-700 dark:text-gray-300 mb-1">Start Number / %</label>
                            <input type="number" value={startNumber} onChange={e => { setStartNumber(parseInt(e.target.value) || 1); setPreset(''); }} min="1"
                              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-xs font-bold focus:ring-2 focus:ring-brand focus:border-brand" />
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold text-gray-700 dark:text-gray-300 mb-1.5">Placement Position</label>
                            <div className="grid grid-cols-2 p-1 bg-gray-200/80 dark:bg-gray-800/80 rounded-xl gap-1">
                              <button type="button" onClick={() => { setPercentagePosition('before'); setPreset(''); }}
                                className={`py-1.5 px-3 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1 ${percentagePosition === 'before' ? 'bg-white dark:bg-gray-900 text-brand shadow-sm border border-emerald-200 dark:border-emerald-800' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'}`}>
                                <span>1% Before</span>
                              </button>
                              <button type="button" onClick={() => { setPercentagePosition('after'); setPreset(''); }}
                                className={`py-1.5 px-3 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1 ${percentagePosition === 'after' ? 'bg-white dark:bg-gray-900 text-brand shadow-sm border border-emerald-200 dark:border-emerald-800' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'}`}>
                                <span>After 1%</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* ⚙️ Advanced Settings Accordion */}
                  <div className="border-t border-gray-200 dark:border-gray-700/80 pt-3">
                    <button type="button" onClick={() => setShowAdvanced(!showAdvanced)}
                      className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700/80 text-gray-700 dark:text-gray-300 font-bold text-xs border border-gray-200 dark:border-gray-700 transition-all active:scale-98">
                      <span className="flex items-center gap-2">
                        <FaGear className="text-brand text-xs" /> Advance Options
                      </span>
                      <span className="text-brand font-bold text-xs">{showAdvanced ? '▲ Hide' : '▼ Expand'}</span>
                    </button>

                    {showAdvanced && (
                      <div className="mt-3 space-y-3.5 p-3.5 bg-gray-50 dark:bg-gray-800/40 rounded-xl border border-gray-200 dark:border-gray-700/80 animate-fadeIn">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Prefix</label>
                            <input type="text" value={prefix} onChange={e => { setPrefix(e.target.value); setPreset(''); }}
                              className="w-full px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-xs" placeholder="e.g. ❤️ before text" />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Suffix</label>
                            <input type="text" value={suffix} onChange={e => { setSuffix(e.target.value); setPreset(''); }}
                              className="w-full px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-xs" placeholder="e.g. after text ❤️" />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {[
                            { id: 'rev', icon: <FaRotateRight className="text-brand text-xs" />, label: 'Reverse Text', checked: reverse, onChange: (val) => { setReverse(val); setPreset(''); } },
                            { id: 'noise', icon: <FaDice className="text-brand text-xs" />, label: 'Pattern Noise', checked: noise, onChange: (val) => { setNoise(val); setPreset(''); } },
                          ].map(t => (
                            <div key={t.id} onClick={() => t.onChange(!t.checked)}
                              className={`flex items-center justify-between px-3.5 py-3 rounded-xl border transition-all duration-300 cursor-pointer select-none ${t.checked ? 'bg-emerald-50/80 dark:bg-emerald-950/40 border-brand text-brand shadow-sm font-semibold' : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'}`}>
                              <div className="flex items-center gap-2 min-w-0">
                                <span className="text-base font-bold flex-shrink-0 flex items-center justify-center">{t.icon}</span>
                                <span className="text-xs font-bold whitespace-nowrap">{t.label}</span>
                              </div>
                              <div className={`relative w-9 h-5 rounded-full transition-colors duration-300 flex-shrink-0 ml-1.5 ${t.checked ? 'bg-brand shadow-[0_2px_8px_rgba(16,185,129,0.4)]' : 'bg-gray-300 dark:bg-gray-600'}`}>
                                <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-300 transform ${t.checked ? 'translate-x-4' : 'translate-x-0'}`} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column: Output & Actions (5 cols = 42% width) */}
                <div className="lg:col-span-5 bg-gray-50 dark:bg-gray-800/60 p-5 rounded-2xl border border-gray-200 dark:border-gray-700/80 sticky top-4">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-base font-bold text-gray-800 dark:text-gray-200 flex items-center gap-2">
                      <span>Repeated Message Result</span>
                    </h2>
                    <div className="flex gap-2 text-xs text-gray-500 dark:text-gray-400">
                      <span>Chars: <strong>{outputChars.toLocaleString()}</strong></span>
                      <span>Words: <strong>{outputWords.toLocaleString()}</strong></span>
                    </div>
                  </div>

                  <div ref={outputBoxRef} onScroll={(e) => {
                    const el = e.target;
                    setShowScrollBtn(el.scrollHeight > el.clientHeight + 100 && el.scrollTop + el.clientHeight < el.scrollHeight - 50);
                  }}
                    className="output-box relative bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-4 h-[350px] overflow-y-auto overflow-x-hidden shadow-inner">
                    {isGenerating ? (
                      <div className="h-full flex flex-col items-center justify-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm animate-pulse">
                        <FaBolt className="w-6 h-6 animate-spin text-brand" />
                        <span>Processing heavy repetition... ({count.toLocaleString()}x)</span>
                      </div>
                    ) : (
                      <pre className="whitespace-pre-wrap break-words break-all text-sm text-gray-800 dark:text-gray-200 font-mono leading-relaxed select-all cursor-pointer" aria-live="polite">{output}</pre>
                    )}

                    {/* Scroll to bottom button */}
                    {showScrollBtn && (
                      <button onClick={() => outputBoxRef.current?.scrollTo({ top: outputBoxRef.current.scrollHeight, behavior: 'smooth' })}
                        className="sticky bottom-2 left-full ml-2 w-8 h-8 rounded-full bg-brand/90 hover:bg-brand text-white shadow-lg flex items-center justify-center transition-all active:scale-90 z-10"
                        title="Scroll to bottom">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                      </button>
                    )}
                  </div>

                  {/* Action buttons */}
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <button onClick={handleCopy} className={`col-span-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm shadow-sm hover:shadow-md transition-all active:scale-95 ${copied ? 'bg-emerald-600 text-white scale-[1.02]' : 'bg-brand hover:bg-brand-dark text-white pulse-brand'}`}>
                      {copied ? <FaCheck className="w-4 h-4 animate-[bounce_0.5s_ease]" /> : <FaCopy className="w-4 h-4" />}
                      {copied ? 'Copied!' : 'Copy Message'}
                    </button>
                    <button onClick={handleDownloadTxt} className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-medium text-xs transition-all active:scale-95">
                      <FaFileArrowDown className="w-3.5 h-3.5" />
                      .TXT File
                    </button>
                    <button onClick={handleDownloadPng} className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-purple-500 hover:bg-purple-600 text-white font-medium text-xs transition-all active:scale-95">
                      <FaImage className="w-3.5 h-3.5" />
                      PNG Image
                    </button>
                    <button onClick={handleClear} className="col-span-2 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium text-xs transition-all active:scale-95">
                      <FaTrashCan className="w-3.5 h-3.5" />
                      Clear Text
                    </button>
                  </div>

                  {/* Share */}
                  <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2.5">Share Message</p>
                    <div className="flex flex-wrap gap-1.5">
                      <button onClick={() => handleShare('whatsapp')} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366] hover:bg-[#20BA5C] text-white text-xs font-medium transition-all shadow-sm">
                        <FaWhatsapp className="w-3.5 h-3.5" /> WhatsApp
                      </button>
                      <button onClick={() => handleShare('telegram')} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500 hover:bg-blue-600 text-white text-xs font-medium transition-all shadow-sm">
                        <FaTelegram className="w-3.5 h-3.5" /> Telegram
                      </button>
                      <button onClick={() => handleShare('messenger')} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium transition-all shadow-sm">
                        <FaFacebookMessenger className="w-3.5 h-3.5" /> Messenger
                      </button>
                      <button onClick={() => handleShare('twitter')} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-800 hover:bg-gray-900 text-white text-xs font-medium transition-all shadow-sm">
                        <FaXTwitter className="w-3.5 h-3.5" /> Twitter
                      </button>
                      <button onClick={() => handleShare('sms')} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-medium transition-all shadow-sm">
                        <FaMessage className="w-3.5 h-3.5" /> SMS
                      </button>
                      <button onClick={() => handleShare('email')} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-500 hover:bg-gray-600 text-white text-xs font-medium transition-all shadow-sm">
                        <FaEnvelope className="w-3.5 h-3.5" /> Email
                      </button>
                    </div>
                  </div>
                </div>

                {/* ===== HISTORY (MOVED TO VERY END OF REPEATER TOOL) ===== */}
                <div className="lg:col-span-12 border border-gray-200 dark:border-gray-700/80 rounded-xl overflow-hidden mt-4 shadow-2xs">
                  <div className="flex items-center justify-between px-4 py-3 bg-gray-50 dark:bg-gray-800/80 border-b border-gray-200 dark:border-gray-700/60">
                    <button type="button" onClick={() => setShowHistory(!showHistory)}
                      className="flex items-center gap-2 text-xs font-bold text-gray-700 dark:text-gray-300 hover:text-brand transition-colors">
                      <FaClock className="text-gray-500 text-xs" /> Recent Generation History
                      {userHistory.length > 0 && <span className="ml-1 px-2 py-0.5 text-[10px] rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-extrabold">{userHistory.length}</span>}
                    </button>
                    <div className="flex items-center gap-3">
                      {userHistory.length > 0 && (
                        <button type="button" onClick={() => { History.clear(); setUserHistory([]); showToast('History cleared!', 'info'); }}
                          className="flex items-center gap-1 text-[11px] font-bold text-red-500 hover:text-red-600 transition-colors">
                          <FaTrashCan className="w-3 h-3" /> Clear History
                        </button>
                      )}
                      <button type="button" onClick={() => setShowHistory(!showHistory)} className="text-gray-400 text-xs font-bold hover:text-gray-600 dark:hover:text-gray-200">
                        {showHistory ? '▲ Collapse' : '▼ Expand'}
                      </button>
                    </div>
                  </div>
                  {showHistory && (
                    <div className="p-4 bg-white dark:bg-gray-900/60 animate-fadeIn">
                      {userHistory.length === 0 ? (
                        <p className="text-xs text-gray-400 text-center py-3">No history saved yet. Generate or copy text to save automatically.</p>
                      ) : (
                        <div className="space-y-2 max-h-56 overflow-y-auto">
                          {userHistory.map(h => (
                            <div key={h.id} className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                              <div className="flex-1 min-w-0">
                                <p className="text-xs font-bold text-gray-700 dark:text-gray-300 truncate">{h.text.slice(0, 50)}{h.text.length > 50 ? '...' : ''}</p>
                                <p className="text-[10px] text-gray-400">{h.count}x · {h.timestamp}</p>
                              </div>
                              <button onClick={() => { setText(h.text); setCount(h.count); showToast('Loaded!', 'info'); }}
                                className="px-3 py-1 rounded-lg text-xs font-bold bg-brand text-white hover:bg-brand-dark transition-all active:scale-95">Load</button>
                              <button onClick={() => { const updated = History.remove(h.id); setUserHistory(updated); }}
                                className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 transition-all">
                                <FaXmark className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                          <div className="pt-2 text-right">
                            <button onClick={() => { History.clear(); setUserHistory([]); showToast('History cleared!', 'info'); }}
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 border border-red-200 dark:border-red-900 transition-all">
                              <FaTrashCan className="w-3 h-3" /> Clear All History
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* ==================== TAB 2: FANCY TEXT (UPGRADED) ==================== */}
          {activeTab === 'fancy' && (() => {
            const allFancy = FancyFonts.getStyleCatalog();
            const cats = [
              { id: 'all', label: 'All', icon: <FaStar className="text-amber-500 text-xs" /> },
              { id: 'basic', label: 'Basic', icon: <FaPenNib className="text-gray-600 text-xs" /> },
              { id: 'decorative', label: 'Decorative', icon: <FaPalette className="text-purple-500 text-xs" /> },
              { id: 'fun', label: 'Fun', icon: <FaFaceSmile className="text-pink-500 text-xs" /> },
              { id: 'typographic', label: 'Typo', icon: <FaFont className="text-blue-500 text-xs" /> },
              { id: 'special', label: 'Special', icon: <FaBox className="text-orange-500 text-xs" /> },
            ];
            const filtered = allFancy.filter(s => {
              if (fancyCategory !== 'all' && s.category !== fancyCategory) return false;
              if (fancySearch && !s.name.toLowerCase().includes(fancySearch.toLowerCase())) return false;
              return true;
            });
            return (
              <div className="p-4 sm:p-6 lg:p-8">
                <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
                  <FaWandMagicSparkles className="text-amber-500" /> Fancy Text / Stylish Font Generator
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Type text, pick a style, copy instantly. {allFancy.length}+ styles available.</p>

                {/* Input */}
                <div className="flex flex-col sm:flex-row gap-3 mb-4">
                  <input type="text" value={fancyInput} onChange={e => setFancyInput(e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:ring-2 focus:ring-amber-500"
                    placeholder="Type text here..." />
                  <div className="relative">
                    <FaMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
                    <input type="text" value={fancySearch} onChange={e => setFancySearch(e.target.value)}
                      className="w-full sm:w-48 pl-8 pr-3 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-xs"
                      placeholder="Search styles..." />
                  </div>
                </div>

                {/* Category filter */}
                <div className="flex flex-nowrap overflow-x-auto gap-1.5 mb-4 pb-1">
                  {cats.map(c => {
                    const cnt = c.id === 'all' ? allFancy.length : allFancy.filter(s => s.category === c.id).length;
                    return (
                      <button key={c.id} onClick={() => setFancyCategory(c.id)}
                        className={`flex-shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all active:scale-95 ${fancyCategory === c.id ? 'bg-amber-500 text-white border-amber-500' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700'}`}>
                        {c.icon} {c.label} ({cnt})
                      </button>
                    );
                  })}
                </div>

                {/* Styles grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[400px] overflow-y-auto">
                  {filtered.map(s => {
                    const styled = FancyFonts.applyStyle(fancyInput || 'TextBolt', s.index);
                    return (
                      <div key={s.index} className="flex items-center justify-between bg-gray-50 dark:bg-gray-800/80 rounded-xl border border-gray-200 dark:border-gray-700 p-3 hover:border-amber-400 transition-all">
                        <div className="flex-1 min-w-0 mr-2 overflow-hidden">
                          <p className="text-[11px] font-bold text-amber-600 dark:text-amber-400 mb-0.5">{s.name}</p>
                          <p className="text-sm text-gray-800 dark:text-gray-200 break-all font-mono truncate">{styled}</p>
                        </div>
                        <button onClick={async () => { const ok = await Clipboard.copyToClipboard(styled); if (ok) { setFancyCopiedIdx(s.index); setTimeout(() => setFancyCopiedIdx(null), 1500); } }}
                          className={`flex-shrink-0 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all active:scale-95 ${fancyCopiedIdx === s.index ? 'bg-emerald-500 text-white' : 'bg-amber-500 hover:bg-amber-600 text-white'}`}>
                          {fancyCopiedIdx === s.index ? <FaCheck /> : <FaCopy />}
                        </button>
                      </div>
                    );
                  })}
                </div>
                {filtered.length === 0 && <p className="text-center text-gray-400 py-6 text-sm">No styles found.</p>}

                <div className="mt-4 text-center">
                  <a href="/fancy-text-generator" className="text-xs font-bold text-amber-600 hover:underline">View full Fancy Text Generator page →</a>
                </div>
              </div>
            );
          })()}

          {/* ==================== TAB 3: BLANK TEXT (UPGRADED) ==================== */}
          {activeTab === 'blank' && (
            <div className="p-4 sm:p-6 lg:p-8">
              <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-2 flex items-center gap-2">
                <FaGhost className="text-purple-500" /> Blank / Invisible Text Generator
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{blankChars.length} invisible character types. For WhatsApp, Instagram, Discord, gaming.</p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Left: Character selector */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-gray-600 dark:text-gray-400">Choose Character Type</h3>
                  <div className="space-y-1.5 max-h-[300px] overflow-y-auto pr-1">
                    {blankChars.map((ch, i) => {
                      const cardText = blankNewLine ? Array(blankCount).fill(ch.char).join('\n') : ch.char.repeat(blankCount);
                      return (
                        <div key={ch.code} onClick={() => setBlankCharIdx(i)}
                          className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-left cursor-pointer transition-all ${blankCharIdx === i ? 'bg-purple-50 dark:bg-purple-950/30 border-purple-400' : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-purple-300'}`}>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-bold text-gray-800 dark:text-gray-200">{ch.name}</span>
                              {ch.best && <span className="px-1.5 py-0.5 text-[8px] rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 font-bold">{ch.badge || 'Best'}</span>}
                            </div>
                            <p className="text-[10px] text-gray-400 mt-0.5">{ch.code} — {ch.desc}</p>
                          </div>
                          <button onClick={(e) => { e.stopPropagation(); setBlankCharIdx(i); Clipboard.copyToClipboard(cardText).then(ok => { if (ok) showToast(`Copied ${blankCount}x ${ch.name}!`, 'success'); }); }}
                            className="flex-shrink-0 px-2 py-1 rounded-lg text-xs font-bold bg-purple-600 hover:bg-purple-700 text-white transition-all active:scale-95 flex items-center gap-1">
                            <FaCopy /> {blankCount}x
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Count + Mode + Preview */}
                <div className="space-y-3">
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold text-gray-700 dark:text-gray-300">Set Count ({blankChars[blankCharIdx]?.name || 'Blank'})</h3>
                      <button onClick={() => setBlankNewLine(!blankNewLine)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all border flex items-center gap-1 ${blankNewLine ? 'bg-purple-600 text-white border-purple-600' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600'}`}>
                        {blankNewLine ? <><FaArrowsUpDown className="text-xs" /> New Line Mode</> : <><FaArrowRightLong className="text-xs" /> Single Row Mode</>}
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <input type="range" min="1" max="100" value={blankCount} onChange={e => setBlankCount(parseInt(e.target.value))}
                        className="flex-1 accent-purple-500" />
                      <input type="number" min="1" max="500" value={blankCount} onChange={e => setBlankCount(Math.min(500, Math.max(1, parseInt(e.target.value) || 1)))}
                        className="w-16 px-2 py-1 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-center text-xs font-bold" />
                    </div>

                    {/* Live Preview Box */}
                    <div className="p-2.5 rounded-lg border border-dashed border-purple-300 dark:border-purple-800 bg-purple-50/50 dark:bg-purple-950/20">
                      <div className="flex items-center justify-between text-[10px] font-bold text-purple-700 dark:text-purple-300 mb-1">
                        <span>Preview: {blankChars[blankCharIdx]?.name}</span>
                        <span>{blankCount} {blankNewLine ? 'lines (Vertical)' : 'chars (Inline)'}</span>
                      </div>
                      <div className="p-2 bg-white dark:bg-gray-900 rounded border border-gray-200 dark:border-gray-700 font-mono text-[11px] text-gray-400 select-all min-h-[36px] max-h-[90px] overflow-y-auto whitespace-pre-wrap break-all">
                        {blankNewLine ? Array(blankCount).fill(blankChars[blankCharIdx]?.char || '\u3164').join('\n') : (blankChars[blankCharIdx]?.char || '\u3164').repeat(blankCount)}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { label: `Copy (${blankCount}x)`, text: blankNewLine ? Array(blankCount).fill(blankChars[blankCharIdx]?.char || '\u3164').join('\n') : (blankChars[blankCharIdx]?.char || '\u3164').repeat(blankCount), color: 'bg-purple-600 hover:bg-purple-700' },
                        { label: 'Copy 1x', text: blankChars[blankCharIdx]?.char || '\u3164', color: 'bg-blue-600 hover:bg-blue-700' },
                        { label: 'Copy 100x', text: blankNewLine ? Array(100).fill(blankChars[blankCharIdx]?.char || '\u3164').join('\n') : (blankChars[blankCharIdx]?.char || '\u3164').repeat(100), color: 'bg-indigo-600 hover:bg-indigo-700' },
                      ].map(btn => (
                        <button key={btn.label} onClick={() => { Clipboard.copyToClipboard(btn.text).then(ok => { if (ok) showToast(`${btn.label} copied!`, 'success'); }); }}
                          className={`flex items-center justify-center gap-1 py-2 rounded-xl text-white text-xs font-bold transition-all active:scale-95 ${btn.color}`}>
                          <FaCopy /> {btn.label}
                        </button>
                      ))}
                      <button onClick={() => { const text = blankNewLine ? Array(blankCount).fill(blankChars[blankCharIdx]?.char || '\u3164').join('\n') : (blankChars[blankCharIdx]?.char || '\u3164').repeat(blankCount); window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank'); }}
                        className="flex items-center justify-center gap-1.5 py-2 rounded-xl text-white text-xs font-bold bg-emerald-600 hover:bg-emerald-700 transition-all active:scale-95">
                        <FaWhatsapp className="text-sm" /> WhatsApp
                      </button>
                    </div>
                  </div>

                  <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-3 border border-emerald-200 dark:border-emerald-800">
                    <p className="text-[11px] text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                      <FaLightbulb className="text-amber-500 text-xs flex-shrink-0" /> <span><strong>Tip:</strong> <strong>Hangul Filler (U+3164)</strong> &amp; <strong>Figure Space (U+2007)</strong> work 100% reliably in WhatsApp, Free Fire &amp; Notepad at 100x+!</span>
                    </p>
                  </div>

                  <a href="/blank-text-generator" className="block text-center text-xs font-bold text-purple-600 hover:underline">View full Blank Text Generator page →</a>
                </div>
              </div>
            </div>
          )}

          {/* ==================== TAB 4: EMOJI (UPGRADED) ==================== */}
          {activeTab === 'emoji' && (() => {
            const emojiOutput = emojiText ? (emojiText + emojiSep).repeat(emojiRepeatCount) : '';
            return (
              <div className="p-4 sm:p-6 lg:p-8">
                <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-2 flex items-center gap-2">
                  <FaFaceSmile className="text-pink-500" /> Emoji Repeater
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Pick emojis, set count, copy repeated emoji string instantly.</p>

                {/* Category tabs */}
                <div className="flex flex-nowrap overflow-x-auto gap-1.5 mb-3 pb-1">
                  {Object.keys(emojiCategories).map(cat => (
                    <button key={cat} onClick={() => setEmojiCategory(cat)}
                      className={`flex-shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all active:scale-95 ${emojiCategory === cat ? 'bg-pink-500 text-white border-pink-500' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700'}`}>
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Emoji grid */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {(emojiCategories[emojiCategory] || []).map(e => (
                    <button key={e} onClick={() => setEmojiText(prev => prev + e)}
                      className="text-xl p-1.5 rounded-lg hover:bg-pink-100 dark:hover:bg-pink-900/30 transition-colors active:scale-90 cursor-pointer">{e}</button>
                  ))}
                </div>

                {/* Selected + Count + Output */}
                <div className="bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-gray-600 dark:text-gray-400">Selected:</span>
                    <span className="text-lg">{emojiText || '—'}</span>
                    {emojiText && (
                      <button onClick={() => setEmojiText('')} className="ml-auto text-xs text-red-500 hover:underline">Clear</button>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <label className="text-xs font-bold text-gray-600 dark:text-gray-400">Repeat:</label>
                    <input type="range" min="1" max="100" value={emojiRepeatCount} onChange={e => setEmojiRepeatCount(parseInt(e.target.value))}
                      className="flex-1 accent-pink-500" />
                    <input type="number" min="1" max="500" value={emojiRepeatCount} onChange={e => setEmojiRepeatCount(Math.min(500, Math.max(1, parseInt(e.target.value) || 1)))}
                      className="w-16 px-2 py-1 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-center text-sm font-bold" />
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="text-xs font-bold text-gray-600 dark:text-gray-400">Separator:</label>
                    <select value={emojiSep} onChange={e => setEmojiSep(e.target.value)}
                      className="px-2 py-1 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-xs">
                      <option value="">None</option>
                      <option value=" ">Space</option>
                      <option value=", ">Comma</option>
                    </select>
                  </div>
                  {emojiOutput && (
                    <>
                      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-3 max-h-[120px] overflow-y-auto">
                        <p className="text-sm break-all select-all font-mono">{emojiOutput}</p>
                      </div>
                      <button onClick={async () => { const ok = await Clipboard.copyToClipboard(emojiOutput); if (ok) { setEmojiCopied(true); showToast('Copied!', 'success'); setTimeout(() => setEmojiCopied(false), 1500); } }}
                        className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-medium text-sm transition-all active:scale-95 ${emojiCopied ? 'bg-emerald-500 text-white' : 'bg-pink-500 hover:bg-pink-600 text-white'}`}>
                        {emojiCopied ? <><FaCheck /> Copied!</> : <><FaCopy /> Copy Repeated Emojis</>}
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* SEO Content — Rewritten based on competitor analysis */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <div className="prose prose-gray dark:prose-invert max-w-none">

          {/* How it works */}
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6">How to Use the Text Repeater</h2>
          <ol className="text-gray-600 dark:text-gray-400 space-y-3 list-decimal list-inside">
            <li><strong>Enter your text</strong> — Type or paste any word, sentence, emoji, or symbol into the input box above.</li>
            <li><strong>Set repeat count</strong> — Choose how many times to repeat. Use quick presets (100, 200, 500, 1000, 10000) or type any number up to 100,000.</li>
            <li><strong>Choose format</strong> — Select New Line, Same Line, Comma, or Custom separator.</li>
            <li><strong>Generate & copy</strong> — Click Generate, then Copy to clipboard, Download as .TXT/.PNG, or share directly to WhatsApp.</li>
          </ol>

          {/* Trust signals */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 not-prose my-8">
            <div className="text-center p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-100 dark:border-emerald-800">
              <FaRocket className="text-3xl text-emerald-600 dark:text-emerald-400 mx-auto mb-2" />
              <p className="font-bold text-sm text-emerald-800 dark:text-emerald-300">No Download Required</p>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">Works in your browser on any device, instantly.</p>
            </div>
            <div className="text-center p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-100 dark:border-emerald-800">
              <FaUserShield className="text-3xl text-emerald-600 dark:text-emerald-400 mx-auto mb-2" />
              <p className="font-bold text-sm text-emerald-800 dark:text-emerald-300">No Account Needed</p>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">No email, no signup, no usage limits — ever.</p>
            </div>
            <div className="text-center p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-100 dark:border-emerald-800">
              <FaLock className="text-3xl text-emerald-600 dark:text-emerald-400 mx-auto mb-2" />
              <p className="font-bold text-sm text-emerald-800 dark:text-emerald-300">Completely Private</p>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">Your text is processed locally and never sent to any server.</p>
            </div>
          </div>

          {/* Last Updated — GEO freshness signal */}
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-6">Last updated: December 14, 2026 · Reviewed and verified for accuracy.</p>

          {/* What is a Text Repeater */}
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">What Is a Text Repeater?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            A <strong>text repeater</strong> is a free online tool that repeats any text, word, emoji, or sentence a specific number of times — instantly, with no software or signup required.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            These tools are useful for everyday tasks: repeating messages on WhatsApp, creating emoji strings for social media captions, generating test data for development, or just sending repeated phrases to friends. Unlike copying and pasting by hand, a text repeater handles thousands of repetitions in under a second.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            This text repeater gives you full control over the output. Choose between multiple modes — same line with a custom separator, new line, numbered list, or paragraph. Add prefixes, suffixes, numbering, percentage counters, zigzag patterns, and even glitch effects. It works with all text: letters, numbers, symbols, and emojis.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Whether you need a <strong>word repeater</strong> to repeat a single word 100 times, a sentence repeater for a full message, or an emoji repeater for a wall of hearts, the same tool handles all three. If you are sending the result to a chat app, our <a href="/blog/whatsapp-text-repeater-guide" className="text-brand font-semibold hover:underline">WhatsApp text repeater guide</a> shows the counts that paste cleanly, and the ready-made <a href="/blog/i-love-you-1000-times-copy-paste" className="text-brand font-semibold hover:underline">I love you 1000 times</a> messages are one tap away.
          </p>

          {/* Repeat counts — matches the counts people actually search for */}
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-10 mb-4">Repeat Text 100, 1,000 or 100,000 Times</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Most people repeat text at one of three sizes. Here is what each one is good for — and what the output looks like:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 space-y-3 list-disc list-inside mt-3">
            <li><strong>Repeat 100 times</strong> — the classic copy-paste block for chats and captions. Example: type <em>good luck</em>, set the count to 100, and you get 100 lines ready to paste.</li>
            <li><strong>Repeat 1,000 times</strong> — the famous &ldquo;1000 times&rdquo; love messages and emoji walls. This is the largest count that still pastes reliably into WhatsApp and Instagram.</li>
            <li><strong>Repeat 100,000 times</strong> — maximum size for downloads, testing, and pranks. Output this large is best saved with <strong>Download .TXT</strong> instead of pasting, because chat apps trim very long messages.</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            You are not locked to presets: type any count between 1 and 100,000. Counts above 10,000 run in a Web Worker, so the page stays responsive while the repeated text is generated.
          </p>

          {/* Features — structured table for AI extraction */}
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-10 mb-4">TextBolt Features</h2>
          <table className="w-full text-sm border-collapse mb-6">
            <thead><tr className="bg-emerald-50 dark:bg-emerald-900/20"><th className="text-left p-3 font-bold text-emerald-800 dark:text-emerald-300">Feature</th><th className="text-left p-3 font-bold text-emerald-800 dark:text-emerald-300">Details</th></tr></thead>
            <tbody>
              <tr className="border-t border-gray-200 dark:border-gray-700"><td className="p-3 font-semibold">Repeat Limit</td><td className="p-3">Up to 100,000 repetitions in one go, generated in your browser</td></tr>
              <tr className="border-t border-gray-200 dark:border-gray-700"><td className="p-3 font-semibold">Output Modes</td><td className="p-3">New Line, Same Line, Numbered, Paragraph, Custom separator</td></tr>
              <tr className="border-t border-gray-200 dark:border-gray-700"><td className="p-3 font-semibold">Formatting</td><td className="p-3">Prefix, Suffix, Auto Numbering, Percentage counter, Zigzag pattern</td></tr>
              <tr className="border-t border-gray-200 dark:border-gray-700"><td className="p-3 font-semibold">Effects</td><td className="p-3">Glitch / Zalgo text, Pattern noise, Reverse text</td></tr>
              <tr className="border-t border-gray-200 dark:border-gray-700"><td className="p-3 font-semibold">Export</td><td className="p-3">Copy to clipboard, Download .TXT, Download .PNG image</td></tr>
              <tr className="border-t border-gray-200 dark:border-gray-700"><td className="p-3 font-semibold">Sharing</td><td className="p-3">WhatsApp, Telegram, Messenger, Twitter/X, SMS, Email</td></tr>
              <tr className="border-t border-gray-200 dark:border-gray-700"><td className="p-3 font-semibold">Additional Tools</td><td className="p-3">Fancy Text Generator (50+ styles), Blank Text Generator (17 types), Emoji Repeater</td></tr>
              <tr className="border-t border-gray-200 dark:border-gray-700"><td className="p-3 font-semibold">Privacy</td><td className="p-3">100% client-side — text never leaves your browser</td></tr>
              <tr className="border-t border-gray-200 dark:border-gray-700"><td className="p-3 font-semibold">Price</td><td className="p-3">Free forever, no signup, no limits</td></tr>
            </tbody>
          </table>

          {/* Who Uses This */}
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-10 mb-4">How Can I Add Numbers to Each Repeated Line?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Enable the <strong>Add Numbers</strong> toggle to auto-number each repetition. You can customize the start number (default 1), 
            number format (e.g., "1. ", "1) ", "1 - "), and placement position (before or after text). 
            This is perfect for creating numbered lists, countdowns, and progress indicators.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-10 mb-4">Can I Add Text Before and After Each Repetition?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Yes! Use the <strong>Prefix</strong> and <strong>Suffix</strong> fields in Advanced Options to add custom text before and after every repeated instance. 
            For example, add "❤️ " as prefix and " ❤️" as suffix to get decorated messages like "❤️ I Love You ❤️" on every line.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-10 mb-4">What Separator Options Are Available?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            TextBolt offers multiple separator options: <strong>New Line</strong> (each repetition on its own line), 
            <strong>Same Line</strong> (space-separated), <strong>Comma</strong>, <strong>No Separator</strong>, 
            and a <strong>Custom Separator</strong> field where you can type any character or string.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-10 mb-4">Who Uses This Text Repeater?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose">
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
              <h3 className="font-bold text-sm text-gray-800 dark:text-gray-200 mb-1">💬 WhatsApp & Messaging</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">Repeat text or emojis for WhatsApp, Telegram, or any chat app. Create dramatic effect or fill a conversation with love messages.</p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
              <h3 className="font-bold text-sm text-gray-800 dark:text-gray-200 mb-1">📱 Social Media</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">Repeat emojis or phrases for Instagram captions, TikTok bios, or Twitter posts to stand out.</p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
              <h3 className="font-bold text-sm text-gray-800 dark:text-gray-200 mb-1">🎮 Gaming</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">Create stylish names for Free Fire, BGMI, PUBG with fancy text and symbols.</p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
              <h3 className="font-bold text-sm text-gray-800 dark:text-gray-200 mb-1">😄 Pranks & Fun</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">Repeat a funny phrase hundreds of times, send it to a friend, or use it for harmless internet humor.</p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
              <h3 className="font-bold text-sm text-gray-800 dark:text-gray-200 mb-1">💻 Testing & Development</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">Generate bulk repeated text for form testing, UI testing, or creating large text datasets.</p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
              <h3 className="font-bold text-sm text-gray-800 dark:text-gray-200 mb-1">✍️ Content Creation</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">Generate repeated placeholder text, create test data, or build repetitive content patterns quickly.</p>
            </div>
          </div>

          {/* WhatsApp Text Repeater */}
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-10 mb-4">WhatsApp Text Repeater</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            TextBolt is optimized as a <strong>WhatsApp text repeater</strong>. Repeat any message, emoji, or symbol and share directly to WhatsApp with one click.
            Perfect for sending repeated love messages, birthday wishes, emoji bombs, and prank texts to friends and family.
            Works on Android, iPhone, and WhatsApp Web. The share button uses a <code>wa.me</code> deep link to open WhatsApp with your repeated text pre-filled.
            For counts, formats, and the message-length limits to watch, see the full <a href="/blog/whatsapp-text-repeater-guide" className="text-brand font-semibold hover:underline">WhatsApp text repeater guide</a>.
          </p>

          {/* Emoji Repeater */}
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-10 mb-4">Emoji Repeater</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Use the <strong>Emoji Repeater</strong> tab to repeat any emoji or symbol multiple times.
            Choose from 8 categories — Love, Popular, Funny, Food, Gaming, Tech, Nature, Sports.
            Perfect for creating emoji bombs for WhatsApp, Instagram captions, and social media posts.
            Want the repeated text itself to look stylish? Run it through the <a href="/fancy-text-generator" className="text-brand font-semibold hover:underline">Fancy Text Generator</a> first, or grab invisible characters from the <a href="/blank-text-generator" className="text-brand font-semibold hover:underline">Blank Text Generator</a>.
          </p>

          {/* Privacy */}
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-10 mb-4">Is This Text Repeater Safe?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            <strong>Yes, completely safe and private.</strong> TextBolt processes all text in your browser using client-side JavaScript and Web Workers.
            Your text is never transmitted to any server, never stored in any database, and never tracked.
            What you type stays on your device — you can even disconnect from the internet after the page loads and the repeater keeps working.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-8 text-center">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <details key={i} className="group bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 cursor-pointer text-sm font-semibold text-gray-800 dark:text-gray-200 hover:text-brand transition-colors">
                {faq.q}
                <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-5 pb-4 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{faq.a}</div>
            </details>
          ))}
        </div>
      </section>

      {/* Internal Links — Pillar → Cluster */}
      <section className="max-w-4xl mx-auto px-4 py-8 border-t border-gray-200 dark:border-gray-800">
        <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-4">Explore Our Tools & Guides</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { href: '/fancy-text-generator', icon: <FaWandMagicSparkles className="text-amber-500 text-base" />, title: 'Fancy Text Generator', desc: '50+ Unicode font styles for social media.' },
            { href: '/blank-text-generator', icon: <FaGhost className="text-purple-500 text-base" />, title: 'Blank Text Generator', desc: 'Invisible text for WhatsApp and Instagram.' },
            { href: '/character-counter', icon: <FaHashtag className="text-blue-500 text-base" />, title: 'Character Counter', desc: 'Count characters, words, sentences.' },
            { href: '/duplicate-line-remover', icon: <FaBroom className="text-teal-500 text-base" /> , title: 'Duplicate Line Remover', desc: 'Remove repeated lines from text.' },
            { href: '/line-cleanup', icon: <FaBroom className="text-teal-500 text-base" /> , title: 'Line Cleanup', desc: 'Trim whitespace, sort, dedupe.' },
            { href: '/text-art-generator', icon: <FaPalette className="text-pink-500 text-base" /> , title: 'Text Art Generator', desc: 'Hearts, stars, boxes, patterns.' },
            { href: '/blog/how-to-send-blank-message-on-whatsapp', icon: <FaBook className="text-emerald-500 text-base" /> , title: 'Blank WhatsApp Message', desc: 'Step-by-step guide.' },
            { href: '/blog/best-fancy-text-generator-for-instagram', icon: <FaBookOpen className="text-emerald-500" />, title: 'Fancy Text for Instagram', desc: 'Best fonts for bios & captions.' },
            { href: '/blog/free-fire-stylish-name-generator', icon: <FaGamepad className="text-orange-500 text-base" /> , title: 'Free Fire Stylish Names', desc: '1000+ gaming name ideas.' },
            { href: '/blog/whatsapp-text-repeater-guide', icon: <FaBookOpen className="text-emerald-500" />, title: 'WhatsApp Text Repeater', desc: 'How to repeat messages.' },
            { href: '/blog/i-love-you-1000-times-copy-paste', icon: <FaHeart className="text-red-500 text-base" /> , title: 'I Love You 1000 Times', desc: 'Generate romantic messages.' },
            { href: '/blog', icon: <FaBook className="text-blue-500 text-base" /> , title: 'View All Blog Posts', desc: 'Tips, guides, and tutorials.' },
          ].map(tool => (
            <Link key={tool.href} href={tool.href} className="block p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-brand hover:shadow-md transition-all">
              <h3 className="font-bold text-sm text-gray-800 dark:text-gray-200 flex items-center gap-2">{tool.icon} {tool.title}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{tool.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
