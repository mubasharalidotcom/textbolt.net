import { useState } from 'react';
import { FaCopy, FaCheck, FaWhatsapp, FaBolt, FaHeart, FaFire, FaCakeCandles, FaFaceLaughSquint, FaBomb } from 'react-icons/fa6';

// 1. Blank Character Interactive Copy Matrix Widget (EN & ES)
export function BlankCharacterMatrix({ isSpanish = false }) {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const characters = [
    {
      name: 'Hangul Filler (U+3164)',
      char: '\u3164',
      badge: isSpanish ? 'Mejor para WhatsApp' : 'Best for WhatsApp',
      desc: isSpanish ? 'Primera opción para WhatsApp, Free Fire y BGMI' : 'First choice for WhatsApp, Free Fire & BGMI'
    },
    {
      name: 'Braille Blank (U+2800)',
      char: '\u2800',
      badge: isSpanish ? 'Alta Compatibilidad' : 'High Compatibility',
      desc: isSpanish ? 'Bueno para bios de Instagram y nombres en juegos' : 'Good for Instagram bios and gaming names'
    },
    { 
      name: 'Zero Width Space (U+200B)', 
      char: '\u200B', 
      badge: isSpanish ? 'Ancho Cero' : 'Super Compact', 
      desc: isSpanish ? 'Carácter invisible sin espacio visible' : 'Invisible zero-width character' 
    },
    { 
      name: 'Zero Width Non-Joiner (U+200C)', 
      char: '\u200C', 
      badge: isSpanish ? 'Alternativa' : 'Fallback Hero', 
      desc: isSpanish ? 'Funciona cuando U+200B está bloqueado' : 'Works when U+200B is filtered' 
    },
  ];

  const handleCopy = async (char, index) => {
    const textToCopy = char.repeat(5);
    await navigator.clipboard.writeText(textToCopy);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="my-6 p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent border border-emerald-200 dark:border-emerald-800/80 shadow-xs">
      <div className="flex items-center gap-2 mb-3">
        <span className="p-1.5 rounded-lg bg-emerald-500 text-white text-xs"><FaBolt /></span>
        <h3 className="text-sm font-extrabold text-gray-900 dark:text-gray-100 m-0">
          {isSpanish ? 'Copia Rápida en 1-Clic de Caracteres Invisibles' : '1-Click Blank Character Copier (Tested 2026)'}
        </h3>
      </div>
      <p className="text-xs text-gray-600 dark:text-gray-400 mb-4 m-0">
        {isSpanish ? 'Haz clic en cualquier tarjeta para copiar 5x caracteres invisibles al portapapeles:' : 'Tap any character card below to instantly copy 5x invisible characters to your clipboard:'}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {characters.map((item, idx) => (
          <div key={item.name} className="p-3.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-emerald-500 dark:hover:border-emerald-500 transition-all shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-bold text-gray-800 dark:text-gray-200">{item.name}</span>
                <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">{item.badge}</span>
              </div>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 mb-3 m-0">{item.desc}</p>
            </div>
            <button
              onClick={() => handleCopy(item.char, idx)}
              className={`w-full py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 active:scale-95 ${
                copiedIndex === idx
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-500 hover:text-white'
              }`}
            >
              {copiedIndex === idx ? <><FaCheck className="w-3.5 h-3.5" /> {isSpanish ? '¡Copiado!' : 'Copied to Clipboard!'}</> : <><FaCopy className="w-3.5 h-3.5" /> {isSpanish ? 'Copiar Texto Invisible' : 'Copy Blank Text'}</>}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// 2. "I Love You 1000x" / "Te Quiero 1000x" Interactive Widget
export function LoveMessageGenerator({ isSpanish = false }) {
  const defaultText = isSpanish ? 'Te Quiero ❤️' : 'I Love You ❤️';
  const [count, setCount] = useState(1000);
  const [phrase, setPhrase] = useState(defaultText);
  const [copied, setCopied] = useState(false);

  const presets = isSpanish ? [
    { label: '100x ❤️', count: 100, text: 'Te Quiero ❤️' },
    { label: '500x 💖', count: 500, text: 'Te Amo Infinitamente 💖' },
    { label: '1000x 💕', count: 1000, text: 'Te Quiero Mucho 💕' },
    { label: '3000x 💖', count: 3000, text: 'Te Quiero 3000 💖' },
  ] : [
    { label: '100x ❤️', count: 100, text: 'I Love You ❤️' },
    { label: '500x 💖', count: 500, text: 'I Love You 💖' },
    { label: '1000x 💕', count: 1000, text: 'I Love You 💕' },
    { label: '3000x 💖', count: 3000, text: 'I Love You 3000 💖' },
  ];

  const generatedText = Array(Math.min(count, 3000)).fill(phrase).join('\n');

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(generatedText.slice(0, 4000))}`;
    window.open(url, '_blank');
  };

  return (
    <div className="my-6 p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-rose-500/10 via-pink-500/5 to-transparent border border-rose-200 dark:border-rose-900/80 shadow-xs">
      <div className="flex items-center gap-2 mb-3">
        <span className="p-1.5 rounded-lg bg-rose-500 text-white text-xs"><FaHeart /></span>
        <h3 className="text-sm font-extrabold text-gray-900 dark:text-gray-100 m-0">
          {isSpanish ? 'Generador en Vivo: "Te Quiero" 1000 Veces' : 'Live "I Love You" Message Generator'}
        </h3>
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        {presets.map(p => (
          <button
            key={p.label}
            onClick={() => { setCount(p.count); setPhrase(p.text); }}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all active:scale-95 ${
              count === p.count && phrase === p.text
                ? 'bg-rose-500 text-white shadow-sm'
                : 'bg-white dark:bg-gray-900 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900 hover:bg-rose-50'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-xl p-3 border border-rose-200 dark:border-rose-950 mb-3 max-h-32 overflow-y-auto font-mono text-xs text-gray-700 dark:text-gray-300 leading-relaxed custom-scrollbar whitespace-pre-wrap">
        {generatedText}
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleCopy}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 active:scale-95 ${
            copied ? 'bg-rose-600 text-white' : 'bg-rose-500 hover:bg-rose-600 text-white shadow-sm'
          }`}
        >
          {copied ? <><FaCheck /> {isSpanish ? `¡Copiado ${count}x!` : `Copied ${count}x!`}</> : <><FaCopy /> {isSpanish ? `Copiar ${count}x Mensajes` : `Copy ${count}x Messages`}</>}
        </button>
        <button
          onClick={handleWhatsApp}
          className="py-2 px-4 rounded-xl text-xs font-bold bg-[#25D366] hover:bg-[#20bd5a] text-white transition-all flex items-center justify-center gap-1.5 shadow-sm active:scale-95"
          title="Share to WhatsApp"
        >
          <FaWhatsapp className="w-4 h-4" /> {isSpanish ? 'Enviar a WhatsApp' : 'Send WhatsApp'}
        </button>
      </div>
    </div>
  );
}

// 3. Gaming Names Interactive Copy Grid with 100+ Categorized Names
export function GamingNameGrid({ names = [], title = "1-Click Copy Gaming Names", isSpanish = false }) {
  const [copiedName, setCopiedName] = useState(null);

  const handleCopy = async (name) => {
    await navigator.clipboard.writeText(name);
    setCopiedName(name);
    setTimeout(() => setCopiedName(null), 1500);
  };

  return (
    <div className="my-6">
      <div className="flex items-center justify-between gap-2 mb-3">
        <h3 className="text-sm font-extrabold text-gray-900 dark:text-gray-100 m-0 flex items-center gap-1.5">
          <FaBolt className="text-amber-500 text-xs" /> {title} ({names.length})
        </h3>
        <span className="text-[10px] text-gray-500">{isSpanish ? 'Pulsa para copiar' : 'Click any to copy'}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {names.map((name, i) => (
          <button
            key={i}
            onClick={() => handleCopy(name)}
            className={`p-3 rounded-xl border text-left font-mono text-xs font-bold transition-all flex items-center justify-between gap-2 active:scale-95 group ${
              copiedName === name
                ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm'
                : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-gray-800 dark:text-gray-200 hover:border-amber-500 hover:shadow-xs'
            }`}
          >
            <span className="truncate">{name}</span>
            <span className={`text-[10px] flex-shrink-0 px-2 py-0.5 rounded-md font-sans ${copiedName === name ? 'bg-white text-emerald-700' : 'bg-gray-100 dark:bg-gray-800 text-gray-500 group-hover:bg-amber-100 group-hover:text-amber-800'}`}>
              {copiedName === name ? (isSpanish ? '¡Copiado!' : 'Copied!') : (isSpanish ? 'Copiar' : 'Copy')}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

// 4. Live Bold Text Interactive Generator Widget
export function LiveBoldConverter({ isSpanish = false }) {
  const [inputText, setInputText] = useState(isSpanish ? 'Texto en Negrita' : 'Bold Text Example');
  const [copiedType, setCopiedType] = useState(null);

  // Unicode Mathematical bold mapping
  const toBoldSans = (str) => {
    return str.split('').map(c => {
      const code = c.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D5D4 + (code - 65));
      if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D5EE + (code - 97));
      if (code >= 48 && code <= 57) return String.fromCodePoint(0x1D7EC + (code - 48));
      return c;
    }).join('');
  };

  const toBoldSerif = (str) => {
    return str.split('').map(c => {
      const code = c.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D400 + (code - 65));
      if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D41A + (code - 97));
      if (code >= 48 && code <= 57) return String.fromCodePoint(0x1D7CE + (code - 48));
      return c;
    }).join('');
  };

  const toGothicBold = (str) => {
    return str.split('').map(c => {
      const code = c.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D56C + (code - 65));
      if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D586 + (code - 97));
      return c;
    }).join('');
  };

  const styles = [
    { label: isSpanish ? 'Negrita Sans (Moderno)' : 'Bold Sans (Modern)', value: toBoldSans(inputText) },
    { label: isSpanish ? 'Negrita Serif (Elegante)' : 'Bold Serif (Classic)', value: toBoldSerif(inputText) },
    { label: isSpanish ? 'Gótico Negrita (Dark)' : 'Gothic Bold (Dark)', value: toGothicBold(inputText) },
  ];

  const handleCopy = async (val, type) => {
    await navigator.clipboard.writeText(val);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 1500);
  };

  return (
    <div className="my-6 p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-blue-500/10 via-indigo-500/5 to-transparent border border-blue-200 dark:border-blue-800/80 shadow-xs">
      <div className="flex items-center gap-2 mb-3">
        <span className="p-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold">𝗕</span>
        <h3 className="text-sm font-extrabold text-gray-900 dark:text-gray-100 m-0">
          {isSpanish ? 'Convertidor de Negrita en Vivo' : 'Live Bold Text Generator Widget'}
        </h3>
      </div>
      <input
        type="text"
        value={inputText}
        onChange={e => setInputText(e.target.value)}
        placeholder={isSpanish ? 'Escribe cualquier texto aquí...' : 'Type any text here...'}
        className="w-full p-2.5 mb-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
      />
      <div className="space-y-2">
        {styles.map((s, idx) => (
          <div key={idx} className="p-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 flex items-center justify-between gap-3">
            <div className="overflow-hidden">
              <span className="block text-[10px] font-bold text-gray-400">{s.label}</span>
              <span className="text-sm font-mono text-gray-900 dark:text-gray-100 truncate block">{s.value || '...'}</span>
            </div>
            <button
              onClick={() => handleCopy(s.value, idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 active:scale-95 ${
                copiedType === idx ? 'bg-emerald-500 text-white' : 'bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-300 hover:bg-blue-600 hover:text-white'
              }`}
            >
              {copiedType === idx ? <><FaCheck /> {isSpanish ? '¡Copiado!' : 'Copied!'}</> : <><FaCopy /> {isSpanish ? 'Copiar' : 'Copy'}</>}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// 5. Emoji Bomb Instant Copy Widget
export function EmojiBombWidget({ isSpanish = false }) {
  const [copiedType, setCopiedType] = useState(null);

  const emojiPacks = [
    { title: isSpanish ? 'Lluvia de Corazones (100x)' : '100x Hearts Bomb', icon: <FaHeart className="text-rose-500" />, emojis: '❤️'.repeat(100) },
    { title: isSpanish ? 'Lluvia de Fuego (100x)' : '100x Fire / Hype Bomb', icon: <FaFire className="text-orange-500" />, emojis: '🔥'.repeat(100) },
    { title: isSpanish ? 'Feliz Cumpleaños (50x)' : '50x Birthday Party Bomb', icon: <FaCakeCandles className="text-pink-500" />, emojis: '🎂🎉🥳🎈🎁'.repeat(10) },
    { title: isSpanish ? 'Risas y Bromas (100x)' : '100x Laughing Troll Bomb', icon: <FaFaceLaughSquint className="text-amber-500" />, emojis: '😂🤣💀'.repeat(33) },
  ];

  const handleCopy = async (emojis, idx) => {
    await navigator.clipboard.writeText(emojis);
    setCopiedType(idx);
    setTimeout(() => setCopiedType(null), 1500);
  };

  return (
    <div className="my-6 p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-transparent border border-amber-200 dark:border-amber-800/80 shadow-xs">
      <div className="flex items-center gap-2 mb-3">
        <span className="p-1.5 rounded-lg bg-amber-500 text-white text-xs font-bold"><FaBomb /></span>
        <h3 className="text-sm font-extrabold text-gray-900 dark:text-gray-100 m-0">
          {isSpanish ? 'Bombas de Emojis Listas para Copiar en 1-Clic' : 'Instant 1-Click Emoji Bombs for WhatsApp'}
        </h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {emojiPacks.map((pack, i) => (
          <div key={i} className="p-3 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 flex flex-col justify-between gap-2">
            <div className="flex items-center gap-2 font-bold text-xs text-gray-800 dark:text-gray-200">
              {pack.icon} <span>{pack.title}</span>
            </div>
            <div className="p-2 rounded-lg bg-gray-50 dark:bg-gray-800/60 text-xs font-mono truncate text-gray-600 dark:text-gray-400">
              {pack.emojis.slice(0, 30)}...
            </div>
            <button
              onClick={() => handleCopy(pack.emojis, i)}
              className={`w-full py-1.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 active:scale-95 ${
                copiedType === i ? 'bg-emerald-500 text-white' : 'bg-amber-500 hover:bg-amber-600 text-white'
              }`}
            >
              {copiedType === i ? <><FaCheck /> {isSpanish ? '¡Bomba Copiada!' : 'Bomb Copied!'}</> : <><FaCopy /> {isSpanish ? 'Copiar Bomba' : 'Copy Emoji Bomb'}</>}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
