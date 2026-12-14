import { useState, useEffect, useCallback, useRef } from 'react';
import SEOHead from '../../components/SEOHead';
import Link from 'next/link';
import { Repeater, FancyFonts, Validators, Clipboard, Share } from '../../lib/engine';
import { History } from '../../lib/history';
import {
  FaBolt, FaWandMagicSparkles, FaGhost, FaFaceSmile, FaRepeat,
  FaCopy, FaFileArrowDown, FaImage, FaTrashCan, FaUpload,
  FaWhatsapp, FaTelegram, FaFacebookMessenger, FaXTwitter, FaMessage, FaEnvelope,
  FaCheck, FaHashtag, FaFilter, FaClock, FaEyeSlash, FaMobileScreenButton, FaTag, FaQuoteLeft,
  FaXmark, FaPlus, FaMinus, FaFont, FaLayerGroup, FaMagnifyingGlass,
  FaListOl, FaPercent, FaWaveSquare, FaGear, FaRotateRight, FaDice, FaAlignJustify, FaBullseye, FaHeart, FaHeartCrack, FaCakeCandles, FaTriangleExclamation, FaAward, FaChevronDown, FaLightbulb, FaArrowsUpDown, FaArrowRightLong,
  FaBookOpen, FaStar, FaPalette, FaBox, FaRocket, FaUserShield, FaLock, FaGamepad, FaBook, FaBroom
} from 'react-icons/fa6';

/* ============================================================
 * COMPONENTE DE NOTIFICACIONES (TOAST)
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
  'Te Quiero ❤️',
  'Lo Siento Mucho 🥺',
  'Feliz Cumpleaños 🎂🎉',
  'Te Extraño 💔',
  'Buenos Días ☀️',
  'Buenas Noches 🌙',
  'Muchas Gracias 🙏',
  '¡Felicidades! 👏✨',
  'Llámame Urgente 📞',
  'URGENTE 🚨',
  'Por Favor Responde 💬',
  'Eres El Mejor 🌟',
];

const READY_TEMPLATES = [
  { id: 'sorry_bomb', name: 'Bomba de Disculpas', icon: <FaHeartCrack className="text-rose-500 text-xs" />, text: 'Lo Siento Mucho 🥺 Por Favor Perdóname 🙏', count: 100, sep: 'newline', prefix: '💔 ', suffix: ' 💔' },
  { id: 'bday_wish', name: 'Felicitación de Cumpleaños', icon: <FaCakeCandles className="text-amber-500 text-xs" />, text: '¡Feliz Cumpleaños! 🎂🎉 ¡Que lo pases increíble! ✨', count: 50, sep: 'newline', prefix: '🥳 ', suffix: ' 🎈' },
  { id: 'love_spam', name: 'Spam de Amor', icon: <FaHeart className="text-red-500 text-xs" />, text: 'Te Amo Para Siempre y Por Siempre ❤️', count: 100, sep: 'space', prefix: '💖 ', suffix: ' 💕' },
  { id: 'urgent_call', name: 'Alerta Urgente', icon: <FaTriangleExclamation className="text-amber-500 text-xs" />, text: 'URGENTE: ¡Llámame ahora mismo! 📞', count: 20, sep: 'newline', prefix: '🚨 ', suffix: ' 🚨' },
  { id: 'congrats_spam', name: 'Felicitaciones', icon: <FaAward className="text-yellow-500 text-xs" />, text: '¡Muy Orgulloso de Ti! ¡Muchas Felicidades! 👏🎉', count: 30, sep: 'newline', prefix: '🌟 ', suffix: ' ⭐' },
];

export default function HomeES() {
  // Estados principales
  const [text, setText] = useState('Te Quiero ❤️');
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
  const [glitch, setGlitch] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showPhrases, setShowPhrases] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [output, setOutput] = useState('');
  const [activeTab, setActiveTab] = useState('repeater');
  const [fancyInput, setFancyInput] = useState('');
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

  useEffect(() => { setUserHistory(History.getAll()); }, []);
  const [toasts, setToasts] = useState([]);
  const [warning, setWarning] = useState('');
  const [copied, setCopied] = useState(false);
  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const outputBoxRef = useRef(null);
  const fileRef = useRef(null);
  const workerRef = useRef(null);

  // Inicialización de Web Worker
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
        console.warn('Web Worker fallback', err);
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
    showToast(`¡Plantilla "${tmpl.name}" cargada!`, 'info');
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

  const showToast = useCallback((msg, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, msg, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  }, []);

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

  useEffect(() => {
    const parsed = Validators.parseRepeatCount(count);
    setWarning(parsed.warning || '');
    const safeCount = parsed.value;

    if (workerRef.current && safeCount >= 500) {
      setIsGenerating(true);
      workerRef.current.postMessage({
        text: text || 'Te Quiero ❤️',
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
      out = Repeater.presetRepeat(text || 'Te Quiero ❤️', safeCount, 'zigzag');
    } else if (noise) {
      out = Repeater.repeatWithNoise(text || 'Te Quiero ❤️', safeCount, { separator: getSep() });
    } else {
      out = Repeater.repeat(text || 'Te Quiero ❤️', safeCount, {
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

  const inputChars = Validators.countChars(text);
  const inputWords = Validators.countWords(text);
  const outputChars = Validators.countChars(output);
  const outputWords = Validators.countWords(output);

  const handleCopy = async () => {
    if (!output) { showToast('¡Nada para copiar!', 'warning'); return; }
    const ok = await Clipboard.copyToClipboard(output);
    if (ok) {
      setCopied(true);
      const linesCount = output.split(/\r?\n/).length;
      showToast(`¡Copiadas ${linesCount.toLocaleString()} líneas (${output.length.toLocaleString()} caracteres)!`, 'success');
      const updated = History.add({ text: (text || 'Te Quiero ❤️').slice(0, 100), count, sep: separatorType, prefix, suffix });
      setUserHistory(updated);
      setTimeout(() => setCopied(false), 2000);
    } else {
      showToast('Error al copiar', 'error');
    }
  };

  const handleDownloadTxt = () => {
    if (!output) { showToast('¡Nada para descargar!', 'warning'); return; }
    Clipboard.downloadAsTxt(output);
    showToast('Descargado como .txt', 'success');
  };

  const handleDownloadPng = () => {
    if (!output) { showToast('¡Nada para descargar!', 'warning'); return; }
    Clipboard.downloadAsPng(output);
    showToast('Generando PNG...', 'success');
  };

  const handleClear = () => { setText(''); setOutput(''); setPreset(''); showToast('¡Limpiado!', 'info'); };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1024 * 1024) { showToast('Archivo muy grande. Máx 1MB.', 'error'); return; }
    const reader = new FileReader();
    reader.onload = (ev) => { setText(ev.target.result); setPreset(''); showToast(`Cargado "${file.name}"`, 'success'); };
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
    showToast(`¡Preset "${presetId}" aplicado!`, 'success');
  };

  const handleGenerate = () => {
    const parsed = Validators.parseRepeatCount(count);
    const safeCount = parsed.value;

    if (workerRef.current && safeCount >= 500) {
      setIsGenerating(true);
      workerRef.current.postMessage({
        text: text || 'Te Quiero ❤️',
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
        out = Repeater.presetRepeat(text || 'Te Quiero ❤️', safeCount, 'zigzag');
      } else if (noise) {
        out = Repeater.repeatWithNoise(text || 'Te Quiero ❤️', safeCount, { separator: getSep() });
      } else {
        out = Repeater.repeat(text || 'Te Quiero ❤️', safeCount, {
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

    showToast('¡Texto repetido generado!', 'success');
    const updated = History.add({ text: text || 'Te Quiero ❤️', count: safeCount, sep: separatorType, prefix, suffix });
    setUserHistory(updated);

    if (typeof window !== 'undefined' && window.innerWidth < 1024 && outputBoxRef.current) {
      outputBoxRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleShare = async (platform) => {
    if (!output) { showToast('¡Nada para compartir!', 'warning'); return; }

    if (platform === 'whatsapp') {
      const encoded = encodeURIComponent(output);
      if (encoded.length <= 1800) {
        const waUrl = `https://api.whatsapp.com/send?text=${encoded}`;
        window.open(waUrl, '_blank', 'noopener,noreferrer');
        showToast('Abriendo WhatsApp...', 'success');
      } else {
        const ok = await Clipboard.copyToClipboard(output);
        if (ok) {
          showToast('Texto muy largo copiado al portapapeles. ¡Pégalo en WhatsApp!', 'info');
          window.open('https://api.whatsapp.com/send', '_blank', 'noopener,noreferrer');
        }
      }
    } else if (platform === 'telegram') {
      const encoded = encodeURIComponent(output.slice(0, 4000));
      window.open(`https://t.me/share/url?url=&text=${encoded}`, '_blank', 'noopener,noreferrer');
    } else if (platform === 'messenger') {
      await Clipboard.copyToClipboard(output);
      showToast('¡Texto copiado! Pégalo en Messenger.', 'info');
      window.open('https://www.messenger.com', '_blank', 'noopener,noreferrer');
    } else if (platform === 'twitter') {
      const tweetText = output.length > 250 ? output.slice(0, 240) + '...' : output;
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`, '_blank', 'noopener,noreferrer');
    } else if (platform === 'sms') {
      window.open(`sms:?body=${encodeURIComponent(output.slice(0, 1500))}`, '_blank');
    } else if (platform === 'email') {
      window.open(`mailto:?subject=${encodeURIComponent('Texto Repetido')}&body=${encodeURIComponent(output.slice(0, 5000))}`, '_blank');
    }
  };

  const blankChars = [
    { name: 'Hangul Filler', code: 'U+3164', char: '\u3164', desc: 'Mejor para WhatsApp, Free Fire e Instagram', badge: 'Recomendado' },
    { name: 'Figure Space', code: 'U+2007', char: '\u2007', desc: 'Espacio ancho de dígito para notas', badge: 'Bloc de Notas' },
    { name: 'Braille Blank', code: 'U+2800', char: '\u2800', desc: 'Patrón braille para Roblox y bios', badge: 'Bios' },
    { name: 'Zero-Width Space', code: 'U+200B', char: '\u200B', desc: 'Anchura cero para Discord y formato', badge: 'Discord' },
    { name: 'Em Space', code: 'U+2003', char: '\u2003', desc: 'Espacio ancho completo visible' },
    { name: 'Word Joiner', code: 'U+2060', char: '\u2060', desc: 'Sin separación de palabras' },
  ];

  const emojiCategories = {
    '❤️ Amor': ['❤️', '💕', '💖', '💗', '💘', '💝', '💞', '💟', '♥️', '💋', '😍', '🥰', '😘', '😻', '💑'],
    '🔥 Popular': ['🔥', '💯', '✨', '🎉', '👏', '💪', '🙌', '⚡', '🏆', '💎', '🎯', '🚀', '🌟', '👑', '💫'],
    '😂 Divertido': ['😂', '🤣', '😭', '🥺', '😱', '🤯', '😤', '😎', '🤔', '😏', '😈', '👻', '💀', '🙃', '🫠'],
    '🍕 Comida': ['🍕', '🍔', '🍟', '🌭', '🍿', '🍩', '🍪', '🎂', '🍰', '🧁', '🍫', '☕', '🍵', '🥤', '🍺'],
    '🎮 Gaming': ['🎮', '🕹️', '🎯', '🏆', '🥇', '🥈', '🥉', '⚔️', '🛡️', '🎲', '🃏', '🎰', '🎳', '🎪', '🎭'],
    '📱 Tecnología': ['📱', '💻', '🖥️', '⌨️', '🖱️', '📷', '🔋', '💡', '📡', '🔗', '💾', '🖨️', '📟', '☎️', '📺'],
    '🌈 Naturaleza': ['🌈', '☀️', '🌙', '⭐', '🌸', '🌺', '🌻', '🌹', '🍀', '🌿', '🦋', '🐝', '🐬', '🐳', '🦄'],
    '⚽ Deportes': ['⚽', '🏀', '🏈', '⚾', '🎾', '🏐', '🏐', '🎱', '🏓', '🏸', '🥊', '🥋', '⛳', '🏊', '🚴'],
  };
  const [emojiCategory, setEmojiCategory] = useState('🔥 Popular');

  const faqs = [
    { q: '¿Qué es un repetidor de texto?', a: 'Un repetidor de texto es una herramienta online gratuita que duplica cualquier palabra, frase, emoji o símbolo el número de veces que elijas. En TextBolt puedes repetir texto hasta 100.000 veces, con separadores, prefijos, sufijos y numeración automática, y copiar el resultado con un toque.' },
    { q: '¿Cómo repito texto con TextBolt?', a: 'Escribe o pega tu texto en el cuadro de arriba, elige cuántas veces quieres repetirlo (hay botones rápidos de 100, 200, 500, 1.000 y 10.000), selecciona el separador y pulsa Copiar. El texto repetido aparece al instante, listo para pegar en WhatsApp, Instagram o donde quieras.' },
    { q: '¿Cuál es el máximo de veces que puedo repetir texto?', a: 'El máximo es 100.000 repeticiones. Las cantidades grandes se generan en un Web Worker, así que la página no se congela mientras se crea el bloque. Para 100.000 repeticiones lo práctico es descargar el archivo .TXT, porque las apps de chat recortan los mensajes demasiado largos.' },
    { q: '¿Cómo envío "te quiero" 1.000 veces por WhatsApp?', a: 'Escribe "Te Quiero ❤️", pon la cantidad en 1.000, elige el separador Salto de línea y pulsa Copiar; después pega el bloque en el chat. Copiar y pegar es la ruta fiable: el botón de compartir de WhatsApp solo envía los primeros 1.800 caracteres, así que un mensaje de 1.000 líneas compartido con un toque llega recortado.' },
    { q: '¿Por qué mi mensaje repetido llega cortado a WhatsApp?', a: 'Por dos límites distintos. El botón de compartir pasa el texto dentro de un enlace y solo viajan los primeros 1.800 caracteres. Y WhatsApp también recorta textos pegados extremadamente largos, según el teléfono. Para 500 o 1.000 repeticiones usa Copiar y pegar, y si el final falta, envía el resto en un segundo mensaje.' },
    { q: '¿Puedo repetir una sola palabra o una frase completa?', a: 'Sí, ambas cosas. Funciona igual con una palabra ("gracias" 100 veces), una frase ("Feliz cumpleaños" 50 veces) o un párrafo corto. Cuanto más largo sea el texto, menor debería ser la cantidad para que el bloque quepa en un solo mensaje.' },
    { q: '¿Puedo añadir números a cada línea repetida?', a: 'Sí. Activa la opción "Añadir Números" y cada repetición se numera automáticamente, con el número inicial y el formato que elijas. Es la forma de demostrar que un mensaje de 1.000 veces lleva de verdad las 1.000 líneas.' },
    { q: '¿Puedo poner texto antes y después de cada repetición?', a: 'Sí, con los campos Prefijo y Sufijo de las opciones avanzadas. Por ejemplo, un corazón antes y después de cada línea convierte "Te Quiero" en "❤️ Te Quiero ❤️" en todas las repeticiones sin escribirlo a mano.' },
    { q: '¿Puedo repetir emojis?', a: 'Sí, con la pestaña Repetidor de Emojis (8 categorías, hasta 500 repeticiones) o pegando emojis en el repetidor principal, que llega a 100.000. Ten en cuenta que cada emoji cuenta como 2 caracteres: 1.000 corazones son 2.000 caracteres, más que el límite de 1.800 del botón de compartir.' },
    { q: '¿Qué separadores puedo usar?', a: 'Salto de línea (cada repetición en su renglón, lo mejor para WhatsApp), Misma línea, Coma, Ninguno y un separador personalizado donde escribes cualquier carácter o texto, como guiones o barras.' },
    { q: '¿El repetidor de texto es gratis?', a: 'Sí, es gratuito y no pide registro ni descargar ninguna aplicación. Abres la página en el móvil o el ordenador y repites texto al momento.' },
    { q: '¿Mi texto es privado?', a: 'Sí. Todo el procesamiento ocurre en tu navegador con JavaScript del lado del cliente: tu texto no se envía a ningún servidor ni se almacena en ninguna base de datos. Lo que escribes se queda en tu dispositivo.' },
    { q: '¿Puedo descargar el texto repetido?', a: 'Sí. Puedes copiarlo al portapapeles, descargarlo como archivo de texto .TXT o como imagen PNG. La descarga .TXT es la mejor opción para cantidades muy grandes, como 10.000 o 100.000 repeticiones.' },
  ];

  const homeSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "TextBolt - Repetidor de Texto",
      "url": "https://textbolt.net/es/",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "All",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "EUR" },
      "description": "Repetidor de texto online gratuito. Repite una palabra, frase o emoji 100, 1.000 o hasta 100.000 veces y cópialo para WhatsApp e Instagram.",
      "inLanguage": "es",
      "dateModified": "2026-12-14"
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map(f => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.a
        }
      }))
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Inicio",
          "item": "https://textbolt.net/es/"
        }
      ]
    }
  ];

  return (
    <>
      <SEOHead
        lang="es"
        title="Repetidor de Texto: Repite Texto Online Gratis | TextBolt"
        description="Repetidor de texto online gratis: repite una palabra, frase o emoji 100, 1.000 o hasta 100.000 veces y cópialo para WhatsApp e Instagram. Sin registro."
        canonical="/es/"
        keywords="repetidor de texto, repetir texto, repetidor de texto 1000 veces, repetir texto online gratis, duplicador de texto, repetir texto whatsapp, repetir emojis"
        schema={homeSchemas}
        hreflangEn="/"
        hreflangEs="/es/"
      />

      <Toast toasts={toasts} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-950 dark:to-emerald-950/20 py-4 sm:py-10 lg:py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-brand to-emerald-400 bg-clip-text text-transparent">Repetidor de Texto</span>
            <span className="text-gray-800 dark:text-gray-200 mt-1 flex items-center justify-center gap-2 text-base sm:text-3xl lg:text-4xl">
              Repite Cualquier Texto al Instante <FaBolt className="text-brand text-xl sm:text-3xl lg:text-4xl" />
            </span>
          </h1>
          <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Repetidor de texto online gratuito: repite una palabra, frase, emoji o símbolo 100, 1.000 o hasta <strong>100.000 veces</strong> y cópialo para WhatsApp o Instagram. Sin registro y sin descargar nada.
          </p>
        </div>
      </section>

      {/* Herramienta Principal */}
      <section className="max-w-5xl mx-auto px-4 -mt-2 pb-8">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 overflow-hidden">

          {/* Pestañas de Navegación */}
          <div className="flex border-b border-gray-200 dark:border-gray-800 overflow-x-auto">
            {[
              { id: 'repeater', label: 'Repetidor de Texto', icon: <FaRepeat className="text-brand" /> },
              { id: 'fancy', label: 'Texto Elegante', icon: <FaWandMagicSparkles className="text-amber-500" /> },
              { id: 'blank', label: 'Texto Invisible', icon: <FaGhost className="text-purple-500" /> },
              { id: 'emoji', label: 'Repetidor de Emojis', icon: <FaFaceSmile className="text-pink-500" /> },
            ].map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-3.5 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === tab.id ? 'border-brand text-brand bg-emerald-50/50 dark:bg-emerald-950/20' : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-brand'}`}>
                {tab.icon} <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* PESTAÑA 1: REPETIDOR */}
          {activeTab === 'repeater' && (
            <div className="p-4 sm:p-6 lg:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

                {/* Columna Izquierda: Entradas y Controles */}
                <div className="lg:col-span-7 space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Introduce el texto a repetir</label>

                      {/* Botones de Transformación */}
                      <div className="flex items-center gap-1">
                        <button type="button" onClick={() => handleTextTransform('upper')} className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/80 hover:bg-brand hover:text-white transition-all active:scale-95 shadow-xs" title="MAYÚSCULAS">AA</button>
                        <button type="button" onClick={() => handleTextTransform('lower')} className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/80 hover:bg-brand hover:text-white transition-all active:scale-95 shadow-xs" title="minúsculas">aa</button>
                        <button type="button" onClick={() => handleTextTransform('title')} className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/80 hover:bg-brand hover:text-white transition-all active:scale-95 shadow-xs" title="Tipo Título">Aa</button>
                        <button type="button" onClick={() => handleTextTransform('reverse')} className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/80 hover:bg-brand hover:text-white transition-all active:scale-95 shadow-xs flex items-center justify-center" title="Invertir Texto"><FaRotateRight className="w-3 h-3" /></button>
                      </div>
                    </div>

                    <div className="relative">
                      <textarea value={text} onChange={e => { setText(e.target.value); setPreset(''); }}
                        className="w-full h-36 p-4 pr-10 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:ring-2 focus:ring-brand focus:border-brand resize-none text-base transition-all"
                        placeholder="Escribe o pega cualquier texto, palabra, emoji o símbolo..." />
                      {text && (
                        <button type="button" onClick={() => { setText(''); setPreset(''); }}
                          className="absolute top-3 right-3 p-1.5 rounded-lg bg-gray-200/80 dark:bg-gray-700/80 hover:bg-red-500 hover:text-white text-gray-500 dark:text-gray-300 transition-all text-xs" title="Limpiar texto">
                          <FaXmark className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <label className="cursor-pointer text-xs text-gray-500 dark:text-gray-400 hover:text-brand transition-colors flex items-center gap-1">
                        <FaUpload className="text-brand text-xs" /> Subir archivo .txt
                        <input type="file" ref={fileRef} onChange={handleFileUpload} accept=".txt,.text" className="hidden" />
                      </label>
                      <div className="flex gap-3 text-xs text-gray-500">
                        <span>Caracteres: <strong>{inputChars.toLocaleString()}</strong></span>
                        <span>Palabras: <strong>{inputWords.toLocaleString()}</strong></span>
                      </div>
                    </div>

                    {/* Frases Rápidas, Plantillas, Separador y Glitch */}
                    <div className="mt-3 space-y-2">
                      <div className="border border-gray-200 dark:border-gray-700/80 rounded-xl overflow-hidden bg-gray-50/60 dark:bg-gray-800/40">
                        <div className="flex items-center justify-between p-1 bg-gray-100/80 dark:bg-gray-800">
                          <button type="button" onClick={() => { if (showPhrases) { setShowPhrases(false); } else { setShowPhrases(true); setShowTemplates(false); } }}
                            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-[11px] font-bold transition-all ${showPhrases ? 'bg-white dark:bg-gray-900 text-brand shadow-xs border border-gray-200 dark:border-gray-700' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'}`}>
                            <FaQuoteLeft className="text-brand text-xs flex-shrink-0" />
                            <span className="truncate">Frases Rápidas ({QUICK_PHRASES.length})</span>
                            <FaChevronDown className={`text-brand text-[9px] transition-transform duration-200 ml-0.5 flex-shrink-0 ${showPhrases ? 'rotate-180' : ''}`} />
                          </button>
                          <button type="button" onClick={() => { if (showTemplates) { setShowTemplates(false); } else { setShowTemplates(true); setShowPhrases(false); } }}
                            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-[11px] font-bold transition-all ${showTemplates ? 'bg-white dark:bg-gray-900 text-emerald-600 dark:text-emerald-400 shadow-xs border border-gray-200 dark:border-gray-700' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'}`}>
                            <FaLayerGroup className="text-emerald-500 text-xs flex-shrink-0" />
                            <span className="truncate">Plantillas ({READY_TEMPLATES.length})</span>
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

                      {/* Separador y Glitch */}
                      <div className="grid grid-cols-2 gap-2">
                        <div className="border border-blue-200 dark:border-blue-800/60 rounded-xl bg-blue-50/50 dark:bg-blue-950/30 px-3 py-2 flex flex-col gap-1">
                          <span className="flex items-center gap-1 text-[11px] font-bold text-blue-700 dark:text-blue-300">
                            <FaFilter className="text-blue-500 text-xs" />
                            Separador
                          </span>
                          <select value={separatorType} onChange={e => { setSeparatorType(e.target.value); setPreset(''); }}
                            className="bg-white dark:bg-gray-800 text-[11px] font-bold text-blue-800 dark:text-blue-200 rounded-lg px-2 py-1 border border-blue-200 dark:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-400 cursor-pointer w-full truncate">
                            <option value="newline">Nueva Línea ↵</option>
                            <option value="space">Espacio [ ]</option>
                            <option value="comma">Coma (,)</option>
                            <option value="none">Sin Separador</option>
                            <option value="custom">Personalizado...</option>
                          </select>
                        </div>

                        <div className="border border-purple-200 dark:border-purple-800/60 rounded-xl bg-purple-50/50 dark:bg-purple-950/30 px-3 py-2 flex flex-col gap-1">
                          <span className="flex items-center gap-1 text-[11px] font-bold text-purple-700 dark:text-purple-300">
                            <FaGhost className="text-purple-500 text-xs" />
                            Efecto Glitch
                          </span>
                          <select value={glitch} onChange={e => { setGlitch(e.target.value); setPreset(''); }}
                            className="bg-white dark:bg-gray-800 text-[11px] font-bold text-purple-800 dark:text-purple-200 rounded-lg px-2 py-1 border border-purple-200 dark:border-purple-700 focus:outline-none focus:ring-1 focus:ring-purple-400 cursor-pointer w-full truncate">
                            <option value="">Ninguno</option>
                            <option value="mild">Glitch Suave</option>
                            <option value="heavy">Zalgo Pesado</option>
                          </select>
                        </div>
                      </div>

                      {separatorType === 'custom' && (
                        <div className="animate-fadeIn">
                          <input type="text" value={customSep} onChange={e => { setCustomSep(e.target.value); setPreset(''); }}
                            className="w-full px-3 py-1.5 rounded-xl border border-blue-300 dark:border-blue-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-xs font-bold"
                            placeholder="Introduce separador personalizado (ej.  |  o ---)..." />
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Cantidad de Repeticiones</label>

                    {/* Stepper Count Input */}
                    <div className="flex items-center gap-1.5">
                      <button type="button" onClick={() => { setCount(Math.max(1, count - 10)); setPreset(''); }}
                        className="px-3 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 font-bold text-xs border border-gray-300 dark:border-gray-700 transition-all active:scale-95" title="-10 repeticiones">
                        -10
                      </button>
                      <button type="button" onClick={() => { setCount(Math.max(1, count - 1)); setPreset(''); }}
                        className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 font-bold text-base border border-gray-300 dark:border-gray-700 transition-all active:scale-95 flex items-center justify-center" title="-1 repetición">
                        <FaMinus className="w-3.5 h-3.5" />
                      </button>

                      <input type="number" value={count} onChange={e => { setCount(parseInt(e.target.value) || 1); setPreset(''); }} min="1" max="100000"
                        className="w-full text-center px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 font-bold focus:ring-2 focus:ring-brand focus:border-brand text-base transition-all" />

                      <button type="button" onClick={() => { setCount(count + 1); setPreset(''); }}
                        className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 font-bold text-base border border-gray-300 dark:border-gray-700 transition-all active:scale-95 flex items-center justify-center" title="+1 repetición">
                        <FaPlus className="w-3.5 h-3.5" />
                      </button>
                      <button type="button" onClick={() => { setCount(count + 10); setPreset(''); }}
                        className="px-3 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 font-bold text-xs border border-gray-300 dark:border-gray-700 transition-all active:scale-95" title="+10 repeticiones">
                        +10
                      </button>
                    </div>

                    {warning && <p className="mt-1 text-xs text-amber-600 dark:text-amber-400">{warning}</p>}
                  </div>

                  <div>
                    <p className="text-[11px] font-bold text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wider">Selección Rápida de Cantidad</p>
                    <div className="grid grid-cols-5 gap-1.5 w-full">
                      {[100, 200, 500, 1000, 10000].map(n => (
                        <button key={n} onClick={() => { setCount(n); setPreset(''); }}
                          className={`w-full py-2 rounded-xl text-xs font-extrabold transition-all duration-200 active:scale-95 border shadow-2xs text-center truncate ${count === n ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white border-transparent shadow-[0_3px_10px_rgba(16,185,129,0.35)]' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-emerald-400 dark:hover:border-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 hover:text-brand'}`}>
                          {n.toLocaleString()}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Botón Principal Generar */}
                  <div className="pt-1">
                    <button type="button" onClick={handleGenerate}
                      className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 via-brand to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold text-sm sm:text-base shadow-md hover:shadow-lg transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-2 group cursor-pointer">
                      <FaWandMagicSparkles className="text-amber-300 text-base group-hover:rotate-12 transition-transform" />
                      <span>Generar Texto Repetido</span>
                      <FaBolt className="text-emerald-200 text-sm group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>

                  {/* Opciones Básicas de Formato */}
                  <div className="space-y-3 pt-1">
                    <p className="text-xs font-bold text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-brand animate-pulse"></span>
                      Opciones de Formato Básicas
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {[
                        { id: 'num', icon: <FaListOl className="text-brand text-xs" />, label: 'Añadir Números', checked: numbering, onChange: (val) => { setNumbering(val); setPreset(''); } },
                        { id: 'pct', icon: <FaPercent className="text-brand text-xs" />, label: 'Añadir Porcentaje', checked: percentage, onChange: (val) => { setPercentage(val); setPreset(''); } },
                        { id: 'zig', icon: <FaWaveSquare className="text-brand text-xs" />, label: 'Patrón Zigzag', checked: zigzag, onChange: (val) => { setZigzag(val); setPreset(''); } },
                      ].map(t => (
                        <div key={t.id} onClick={() => t.onChange(!t.checked)}
                          className={`flex items-center justify-between px-3.5 py-3 rounded-xl border transition-all duration-300 cursor-pointer select-none ${t.checked ? 'bg-emerald-50/80 dark:bg-emerald-950/40 border-brand text-brand shadow-sm font-semibold' : 'bg-gray-50 dark:bg-gray-800/80 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'}`}>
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

                    {/* Sub-Panel: Numeración */}
                    {numbering && (
                      <div className="p-3 bg-emerald-50/60 dark:bg-emerald-950/30 rounded-xl border border-emerald-200 dark:border-emerald-800/60 space-y-2.5 animate-fadeIn">
                        <p className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300">Configuración de Numeración</p>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[10px] font-semibold text-gray-600 dark:text-gray-400 mb-1">Iniciar Desde</label>
                            <input type="number" value={startNumber} onChange={e => { setStartNumber(parseInt(e.target.value) || 1); setPreset(''); }} min="0"
                              className="w-full px-2.5 py-1.5 rounded-lg border border-emerald-200 dark:border-emerald-700 bg-white dark:bg-gray-900 text-xs font-bold" />
                          </div>
                          <div>
                            <label className="block text-[10px] font-semibold text-gray-600 dark:text-gray-400 mb-1">Posición del Número</label>
                            <div className="grid grid-cols-2 gap-1 bg-gray-100 dark:bg-gray-800 p-0.5 rounded-lg">
                              <button type="button" onClick={() => { setNumberPosition('before'); setPreset(''); }}
                                className={`py-1 text-[10px] font-bold rounded ${numberPosition === 'before' ? 'bg-white dark:bg-gray-900 text-brand shadow-xs' : 'text-gray-500'}`}>Antes</button>
                              <button type="button" onClick={() => { setNumberPosition('after'); setPreset(''); }}
                                className={`py-1 text-[10px] font-bold rounded ${numberPosition === 'after' ? 'bg-white dark:bg-gray-900 text-brand shadow-xs' : 'text-gray-500'}`}>Después</button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Sub-Panel: Porcentaje */}
                    {percentage && (
                      <div className="p-3 bg-emerald-50/60 dark:bg-emerald-950/30 rounded-xl border border-emerald-200 dark:border-emerald-800/60 space-y-2.5 animate-fadeIn">
                        <p className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300">Posición de Porcentaje</p>
                        <div className="grid grid-cols-2 gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
                          <button type="button" onClick={() => { setPercentagePosition('before'); setPreset(''); }}
                            className={`py-1.5 text-xs font-bold rounded-lg ${percentagePosition === 'before' ? 'bg-white dark:bg-gray-900 text-brand shadow-xs' : 'text-gray-500'}`}>1% Antes</button>
                          <button type="button" onClick={() => { setPercentagePosition('after'); setPreset(''); }}
                            className={`py-1.5 text-xs font-bold rounded-lg ${percentagePosition === 'after' ? 'bg-white dark:bg-gray-900 text-brand shadow-xs' : 'text-gray-500'}`}>Después 1%</button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* ⚙️ Opciones Avanzadas */}
                  <div className="border-t border-gray-200 dark:border-gray-700/80 pt-3">
                    <button type="button" onClick={() => setShowAdvanced(!showAdvanced)}
                      className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700/80 text-gray-700 dark:text-gray-300 font-bold text-xs border border-gray-200 dark:border-gray-700 transition-all active:scale-98">
                      <span className="flex items-center gap-2">
                        <FaGear className="text-brand text-xs" /> Opciones Avanzadas
                      </span>
                      <span className="text-brand font-bold text-xs">{showAdvanced ? '▲ Ocultar' : '▼ Expandir'}</span>
                    </button>

                    {showAdvanced && (
                      <div className="mt-3 space-y-3.5 p-3.5 bg-gray-50 dark:bg-gray-800/40 rounded-xl border border-gray-200 dark:border-gray-700/80 animate-fadeIn">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Prefijo</label>
                            <input type="text" value={prefix} onChange={e => { setPrefix(e.target.value); setPreset(''); }}
                              className="w-full px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-xs" placeholder="ej. ❤️ antes" />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Sufijo</label>
                            <input type="text" value={suffix} onChange={e => { setSuffix(e.target.value); setPreset(''); }}
                              className="w-full px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-xs" placeholder="ej. después ❤️" />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {[
                            { id: 'rev', icon: <FaRotateRight className="text-brand text-xs" />, label: 'Invertir Texto', checked: reverse, onChange: (val) => { setReverse(val); setPreset(''); } },
                            { id: 'noise', icon: <FaDice className="text-brand text-xs" />, label: 'Ruido de Patrón', checked: noise, onChange: (val) => { setNoise(val); setPreset(''); } },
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

                {/* Columna Derecha: Resultado y Acciones */}
                <div className="lg:col-span-5 bg-gray-50 dark:bg-gray-800/60 p-5 rounded-2xl border border-gray-200 dark:border-gray-700/80 sticky top-4">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-base font-bold text-gray-800 dark:text-gray-200 flex items-center gap-2">
                      <span>Resultado del Mensaje</span>
                    </h2>
                    <div className="flex gap-2 text-xs text-gray-500 dark:text-gray-400">
                      <span>Chars: <strong>{outputChars.toLocaleString()}</strong></span>
                      <span>Palabras: <strong>{outputWords.toLocaleString()}</strong></span>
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
                        <span>Procesando repetición pesada... ({count.toLocaleString()}x)</span>
                      </div>
                    ) : (
                      <pre className="whitespace-pre-wrap break-words break-all text-sm text-gray-800 dark:text-gray-200 font-mono leading-relaxed select-all cursor-pointer" aria-live="polite">{output}</pre>
                    )}

                    {showScrollBtn && (
                      <button onClick={() => outputBoxRef.current?.scrollTo({ top: outputBoxRef.current.scrollHeight, behavior: 'smooth' })}
                        className="sticky bottom-2 left-full ml-2 w-8 h-8 rounded-full bg-brand/90 hover:bg-brand text-white shadow-lg flex items-center justify-center transition-all active:scale-90 z-10"
                        title="Ir al final">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                      </button>
                    )}
                  </div>

                  {/* Botones de Acción */}
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <button onClick={handleCopy} className={`col-span-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm shadow-sm hover:shadow-md transition-all active:scale-95 ${copied ? 'bg-emerald-600 text-white scale-[1.02]' : 'bg-brand hover:bg-brand-dark text-white pulse-brand'}`}>
                      {copied ? <FaCheck className="w-4 h-4 animate-[bounce_0.5s_ease]" /> : <FaCopy className="w-4 h-4" />}
                      {copied ? '¡Copiado!' : 'Copiar Mensaje'}
                    </button>
                    <button onClick={handleDownloadTxt} className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-medium text-xs transition-all active:scale-95">
                      <FaFileArrowDown className="w-3.5 h-3.5" />
                      Archivo .TXT
                    </button>
                    <button onClick={handleDownloadPng} className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-purple-500 hover:bg-purple-600 text-white font-medium text-xs transition-all active:scale-95">
                      <FaImage className="w-3.5 h-3.5" />
                      Imagen PNG
                    </button>
                    <button onClick={handleClear} className="col-span-2 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium text-xs transition-all active:scale-95">
                      <FaTrashCan className="w-3.5 h-3.5" />
                      Limpiar Texto
                    </button>
                  </div>

                  {/* Compartir */}
                  <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2.5">Compartir Mensaje</p>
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

                {/* HISTORIAL */}
                <div className="lg:col-span-12 border border-gray-200 dark:border-gray-700/80 rounded-xl overflow-hidden mt-4 shadow-2xs">
                  <div className="flex items-center justify-between px-4 py-3 bg-gray-50 dark:bg-gray-800/80 border-b border-gray-200 dark:border-gray-700/60">
                    <button type="button" onClick={() => setShowHistory(!showHistory)}
                      className="flex items-center gap-2 text-xs font-bold text-gray-700 dark:text-gray-300 hover:text-brand transition-colors">
                      <FaClock className="text-gray-500 text-xs" /> Historial Reciente de Generación
                      {userHistory.length > 0 && <span className="ml-1 px-2 py-0.5 text-[10px] rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-extrabold">{userHistory.length}</span>}
                    </button>
                    <div className="flex items-center gap-3">
                      {userHistory.length > 0 && (
                        <button type="button" onClick={() => { History.clear(); setUserHistory([]); showToast('¡Historial borrado!', 'info'); }}
                          className="flex items-center gap-1 text-[11px] font-bold text-red-500 hover:text-red-600 transition-colors">
                          <FaTrashCan className="w-3 h-3" /> Borrar Historial
                        </button>
                      )}
                      <button type="button" onClick={() => setShowHistory(!showHistory)} className="text-gray-400 text-xs font-bold hover:text-gray-600 dark:hover:text-gray-200">
                        {showHistory ? '▲ Contraer' : '▼ Expandir'}
                      </button>
                    </div>
                  </div>
                  {showHistory && (
                    <div className="p-4 bg-white dark:bg-gray-900/60 animate-fadeIn">
                      {userHistory.length === 0 ? (
                        <p className="text-xs text-gray-400 text-center py-3">No hay historial guardado aún. Genera o copia texto para guardar automáticamente.</p>
                      ) : (
                        <div className="space-y-2 max-h-56 overflow-y-auto">
                          {userHistory.map(h => (
                            <div key={h.id} className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                              <div className="flex-1 min-w-0">
                                <p className="text-xs font-bold text-gray-700 dark:text-gray-300 truncate">{h.text.slice(0, 50)}{h.text.length > 50 ? '...' : ''}</p>
                                <p className="text-[10px] text-gray-400">{h.count}x · {h.timestamp}</p>
                              </div>
                              <button onClick={() => { setText(h.text); setCount(h.count); showToast('¡Cargado!', 'info'); }}
                                className="px-3 py-1 rounded-lg text-xs font-bold bg-brand text-white hover:bg-brand-dark transition-all active:scale-95">Cargar</button>
                              <button onClick={() => { const updated = History.remove(h.id); setUserHistory(updated); }}
                                className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 transition-all">
                                <FaXmark className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                          <div className="pt-2 text-right">
                            <button onClick={() => { History.clear(); setUserHistory([]); showToast('¡Historial borrado!', 'info'); }}
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 border border-red-200 dark:border-red-900 transition-all">
                              <FaTrashCan className="w-3 h-3" /> Borrar Todo el Historial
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

          {/* PESTAÑA 2: TEXTO ELEGANTE */}
          {activeTab === 'fancy' && (() => {
            const allFancy = FancyFonts.getStyleCatalog();
            const cats = [
              { id: 'all', label: 'Todos', icon: <FaStar className="text-amber-500 text-xs" /> },
              { id: 'basic', label: 'Básicos', icon: <FaFont className="text-gray-600 text-xs" /> },
              { id: 'decorative', label: 'Decorativos', icon: <FaPalette className="text-purple-500 text-xs" /> },
              { id: 'fun', label: 'Divertidos', icon: <FaFaceSmile className="text-pink-500 text-xs" /> },
              { id: 'typographic', label: 'Tipográficos', icon: <FaFont className="text-blue-500 text-xs" /> },
              { id: 'special', label: 'Especiales', icon: <FaBox className="text-orange-500 text-xs" /> },
            ];
            const filtered = allFancy.filter(s => {
              if (fancyCategory !== 'all' && s.category !== fancyCategory) return false;
              if (fancySearch && !s.name.toLowerCase().includes(fancySearch.toLowerCase())) return false;
              return true;
            });
            return (
              <div className="p-4 sm:p-6 lg:p-8">
                <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
                  <FaWandMagicSparkles className="text-amber-500" /> Generador de Texto Elegante / Fuentes Estilosas
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Escribe texto, elige un estilo y copia al instante. Más de {allFancy.length} estilos disponibles.</p>

                <div className="flex flex-col sm:flex-row gap-3 mb-4">
                  <input type="text" value={fancyInput} onChange={e => setFancyInput(e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:ring-2 focus:ring-amber-500"
                    placeholder="Escribe tu texto aquí..." />
                  <div className="relative">
                    <FaMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
                    <input type="text" value={fancySearch} onChange={e => setFancySearch(e.target.value)}
                      className="w-full sm:w-48 pl-8 pr-3 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-xs"
                      placeholder="Buscar estilos..." />
                  </div>
                </div>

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
                {filtered.length === 0 && <p className="text-center text-gray-400 py-6 text-sm">No se encontraron estilos.</p>}

                <div className="mt-4 text-center">
                  <Link href="/es/generador-texto-elegante" className="text-xs font-bold text-amber-600 hover:underline">Ver página completa del Generador de Texto Elegante →</Link>
                </div>
              </div>
            );
          })()}

          {/* PESTAÑA 3: TEXTO INVISIBLE */}
          {activeTab === 'blank' && (
            <div className="p-4 sm:p-6 lg:p-8">
              <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-2 flex items-center gap-2">
                <FaGhost className="text-purple-500" /> Generador de Texto en Blanco / Texto Invisible
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{blankChars.length} tipos de caracteres invisibles. Para WhatsApp, Instagram, Discord y videojuegos.</p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-gray-600 dark:text-gray-400">Elige Tipo de Carácter</h3>
                  <div className="space-y-1.5 max-h-[300px] overflow-y-auto pr-1">
                    {blankChars.map((ch, i) => {
                      const cardText = blankNewLine ? Array(blankCount).fill(ch.char).join('\n') : ch.char.repeat(blankCount);
                      return (
                        <div key={ch.code} onClick={() => setBlankCharIdx(i)}
                          className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-left cursor-pointer transition-all ${blankCharIdx === i ? 'bg-purple-50 dark:bg-purple-950/30 border-purple-400' : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-purple-300'}`}>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-bold text-gray-800 dark:text-gray-200">{ch.name}</span>
                              {ch.badge && <span className="px-1.5 py-0.5 text-[8px] rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 font-bold">{ch.badge}</span>}
                            </div>
                            <p className="text-[10px] text-gray-400 mt-0.5">{ch.code} — {ch.desc}</p>
                          </div>
                          <button onClick={(e) => { e.stopPropagation(); setBlankCharIdx(i); Clipboard.copyToClipboard(cardText).then(ok => { if (ok) showToast(`¡Copiado ${blankCount}x ${ch.name}!`, 'success'); }); }}
                            className="flex-shrink-0 px-2 py-1 rounded-lg text-xs font-bold bg-purple-600 hover:bg-purple-700 text-white transition-all active:scale-95 flex items-center gap-1">
                            <FaCopy /> {blankCount}x
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold text-gray-700 dark:text-gray-300">Cantidad ({blankChars[blankCharIdx]?.name || 'Invisible'})</h3>
                      <button onClick={() => setBlankNewLine(!blankNewLine)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all border flex items-center gap-1 ${blankNewLine ? 'bg-purple-600 text-white border-purple-600' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600'}`}>
                        {blankNewLine ? <><FaArrowsUpDown className="text-xs" /> Modo Salto de Línea</> : <><FaArrowRightLong className="text-xs" /> Modo Una Línea</>}
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <input type="range" min="1" max="100" value={blankCount} onChange={e => setBlankCount(parseInt(e.target.value))}
                        className="flex-1 accent-purple-500" />
                      <input type="number" min="1" max="500" value={blankCount} onChange={e => setBlankCount(Math.min(500, Math.max(1, parseInt(e.target.value) || 1)))}
                        className="w-16 px-2 py-1 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-center text-xs font-bold" />
                    </div>

                    <div className="p-2.5 rounded-lg border border-dashed border-purple-300 dark:border-purple-800 bg-purple-50/50 dark:bg-purple-950/20">
                      <div className="flex items-center justify-between text-[10px] font-bold text-purple-700 dark:text-purple-300 mb-1">
                        <span>Vista Previa: {blankChars[blankCharIdx]?.name}</span>
                        <span>{blankCount} {blankNewLine ? 'líneas (Vertical)' : 'caracteres (Horizontal)'}</span>
                      </div>
                      <div className="p-2 bg-white dark:bg-gray-900 rounded border border-gray-200 dark:border-gray-700 font-mono text-[11px] text-gray-400 select-all min-h-[36px] max-h-[90px] overflow-y-auto whitespace-pre-wrap break-all">
                        {blankNewLine ? Array(blankCount).fill(blankChars[blankCharIdx]?.char || '\u3164').join('\n') : (blankChars[blankCharIdx]?.char || '\u3164').repeat(blankCount)}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { label: `Copiar (${blankCount}x)`, text: blankNewLine ? Array(blankCount).fill(blankChars[blankCharIdx]?.char || '\u3164').join('\n') : (blankChars[blankCharIdx]?.char || '\u3164').repeat(blankCount), color: 'bg-purple-600 hover:bg-purple-700' },
                        { label: 'Copiar 1x', text: blankChars[blankCharIdx]?.char || '\u3164', color: 'bg-blue-600 hover:bg-blue-700' },
                        { label: 'Copiar 100x', text: blankNewLine ? Array(100).fill(blankChars[blankCharIdx]?.char || '\u3164').join('\n') : (blankChars[blankCharIdx]?.char || '\u3164').repeat(100), color: 'bg-indigo-600 hover:bg-indigo-700' },
                      ].map(btn => (
                        <button key={btn.label} onClick={() => { Clipboard.copyToClipboard(btn.text).then(ok => { if (ok) showToast(`¡${btn.label} copiado!`, 'success'); }); }}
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
                      <FaLightbulb className="text-amber-500 text-xs flex-shrink-0" /> <span><strong>Consejo:</strong> <strong>Hangul Filler (U+3164)</strong> y <strong>Figure Space (U+2007)</strong> son la primera opción para WhatsApp y Free Fire; si un carácter es filtrado, prueba con el otro.</span>
                    </p>
                  </div>

                  <Link href="/es/generador-texto-invisible" className="block text-center text-xs font-bold text-purple-600 hover:underline">Ver página completa del Generador de Texto Invisible →</Link>
                </div>
              </div>
            </div>
          )}

          {/* PESTAÑA 4: REPETIDOR DE EMOJIS */}
          {activeTab === 'emoji' && (() => {
            const emojiOutput = emojiText ? (emojiText + emojiSep).repeat(emojiRepeatCount) : '';
            return (
              <div className="p-4 sm:p-6 lg:p-8">
                <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-2 flex items-center gap-2">
                  <FaFaceSmile className="text-pink-500" /> Repetidor de Emojis
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Elige emojis, define la cantidad y copia al instante.</p>

                <div className="flex flex-nowrap overflow-x-auto gap-1.5 mb-3 pb-1">
                  {Object.keys(emojiCategories).map(cat => (
                    <button key={cat} onClick={() => setEmojiCategory(cat)}
                      className={`flex-shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all active:scale-95 ${emojiCategory === cat ? 'bg-pink-500 text-white border-pink-500' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700'}`}>
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {(emojiCategories[emojiCategory] || []).map(e => (
                    <button key={e} onClick={() => setEmojiText(prev => prev + e)}
                      className="text-xl p-1.5 rounded-lg hover:bg-pink-100 dark:hover:bg-pink-900/30 transition-colors active:scale-90 cursor-pointer">{e}</button>
                  ))}
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-gray-600 dark:text-gray-400">Seleccionados:</span>
                    <span className="text-lg">{emojiText || '—'}</span>
                    {emojiText && (
                      <button onClick={() => setEmojiText('')} className="ml-auto text-xs text-red-500 hover:underline">Limpiar</button>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <label className="text-xs font-bold text-gray-600 dark:text-gray-400">Repetir:</label>
                    <input type="range" min="1" max="100" value={emojiRepeatCount} onChange={e => setEmojiRepeatCount(parseInt(e.target.value))}
                      className="flex-1 accent-pink-500" />
                    <input type="number" min="1" max="500" value={emojiRepeatCount} onChange={e => setEmojiRepeatCount(Math.min(500, Math.max(1, parseInt(e.target.value) || 1)))}
                      className="w-16 px-2 py-1 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-center text-sm font-bold" />
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="text-xs font-bold text-gray-600 dark:text-gray-400">Separador:</label>
                    <select value={emojiSep} onChange={e => setEmojiSep(e.target.value)}
                      className="px-2 py-1 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-xs">
                      <option value="">Ninguno</option>
                      <option value=" ">Espacio</option>
                      <option value=", ">Coma</option>
                    </select>
                  </div>
                  {emojiOutput && (
                    <>
                      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-3 max-h-[120px] overflow-y-auto">
                        <p className="text-sm break-all select-all font-mono">{emojiOutput}</p>
                      </div>
                      <button onClick={async () => { const ok = await Clipboard.copyToClipboard(emojiOutput); if (ok) { setEmojiCopied(true); showToast('¡Copiado!', 'success'); setTimeout(() => setEmojiCopied(false), 1500); } }}
                        className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-medium text-sm transition-all active:scale-95 ${emojiCopied ? 'bg-emerald-500 text-white' : 'bg-pink-500 hover:bg-pink-600 text-white'}`}>
                        {emojiCopied ? <><FaCheck /> ¡Copiado!</> : <><FaCopy /> Copiar Emojis Repetidos</>}
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* SEO Content — Exact translation of English version */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <div className="prose prose-gray dark:prose-invert max-w-none">

          {/* How it works */}
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6">Cómo Usar el Repetidor de Texto</h2>
          <ol className="text-gray-600 dark:text-gray-400 space-y-3 list-decimal list-inside">
            <li><strong>Ingresa tu texto</strong> — Escribe o pega cualquier palabra, oración, emoji o símbolo en el cuadro de entrada de arriba.</li>
            <li><strong>Establece la cantidad de repeticiones</strong> — Elige cuántas veces repetir. Usa preajustes rápidos (100, 200, 500, 1000, 10000) o escribe cualquier número hasta 100,000.</li>
            <li><strong>Elige el formato</strong> — Selecciona Nueva Línea, Misma Línea, Coma o Separador personalizado.</li>
            <li><strong>Genera y copia</strong> — Haz clic en Generar, luego Copiar al portapapeles, Descargar como .TXT/.PNG o compartir directamente en WhatsApp.</li>
          </ol>

          {/* Trust signals */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 not-prose my-8">
            <div className="text-center p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-100 dark:border-emerald-800">
              <FaRocket className="text-3xl text-emerald-600 dark:text-emerald-400 mx-auto mb-2" />
              <p className="font-bold text-sm text-emerald-800 dark:text-emerald-300">Sin Descargas</p>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">Funciona en tu navegador en cualquier dispositivo, al instante.</p>
            </div>
            <div className="text-center p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-100 dark:border-emerald-800">
              <FaUserShield className="text-3xl text-emerald-600 dark:text-emerald-400 mx-auto mb-2" />
              <p className="font-bold text-sm text-emerald-800 dark:text-emerald-300">Sin Registro</p>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">Sin email y sin registro: abre la página y repite texto al instante.</p>
            </div>
            <div className="text-center p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-100 dark:border-emerald-800">
              <FaLock className="text-3xl text-emerald-600 dark:text-emerald-400 mx-auto mb-2" />
              <p className="font-bold text-sm text-emerald-800 dark:text-emerald-300">Completamente Privado</p>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">Tu texto se procesa localmente y nunca se envía a ningún servidor.</p>
            </div>
          </div>

          {/* Last Updated */}
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-6">Última actualización: 14 de diciembre de 2026 · Revisado y verificado para precisión.</p>

          {/* What is a Text Repeater */}
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">¿Qué es un Repetidor de Texto?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Un <strong>repetidor de texto</strong> es una herramienta gratuita en línea que repite cualquier texto, palabra, emoji o frase un número específico de veces — al instante, sin necesidad de software ni registro.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Estas herramientas son útiles para tareas cotidianas: repetir mensajes en WhatsApp, crear cadenas de emojis para publicaciones en redes sociales, generar datos de prueba para desarrollo, o simplemente enviar frases repetidas a amigos. A diferencia de copiar y pegar manualmente, un repetidor de texto maneja miles de repeticiones en menos de un segundo.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Funciona igual con una sola palabra que con una frase completa: repetir &ldquo;gracias&rdquo; 100 veces para un mensaje de agradecimiento, &ldquo;Feliz cumpleaños&rdquo; 50 veces para un muro de cumpleaños o &ldquo;Te Quiero&rdquo; 1.000 veces para el gesto romántico clásico. Si buscas ese último caso ya preparado, nuestra página de <Link href="/es/blog/te-quiero-1000-veces-copiar-pegar" className="text-brand font-semibold hover:underline">te quiero 1000 veces para copiar y pegar</Link> trae versiones listas en varias cantidades.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Este repetidor de texto te da control total sobre la salida: separador de salto de línea, misma línea, coma o personalizado, además de prefijos, sufijos y numeración automática. Y si antes de repetir quieres darle estilo al texto, el <Link href="/es/generador-texto-elegante" className="text-brand font-semibold hover:underline">generador de texto elegante</Link> convierte tus letras en 54 estilos Unicode que se pegan en cualquier app.
          </p>

          {/* Counts */}
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-10 mb-4">Repite Texto 100, 1.000 o 100.000 Veces</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            La mayoría de la gente repite texto en tres tamaños. Esto es lo que sirve cada uno y dónde encaja:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 space-y-3 list-disc list-inside mt-3">
            <li><strong>Repetir 100 veces</strong> — el bloque clásico para chats y pies de foto. Ejemplo: escribe <em>buena suerte</em>, pon la cantidad en 100 y obtienes 100 líneas listas para pegar.</li>
            <li><strong>Repetir 1.000 veces</strong> — los famosos mensajes de amor y paredes de emojis. Es la cantidad grande que todavía se pega bien en WhatsApp e Instagram si usas copiar y pegar.</li>
            <li><strong>Repetir 100.000 veces</strong> — el tamaño máximo, pensado para descargas, pruebas y bromas. Un bloque así se guarda mejor con <strong>Descargar .TXT</strong> que pegándolo, porque las apps de chat recortan los mensajes muy largos.</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            No estás atado a los botones rápidos: escribe cualquier cantidad entre 1 y 100.000. Las cantidades altas se generan en un Web Worker, así que la página sigue respondiendo mientras se crea el texto repetido.
          </p>

          {/* Features table */}
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-10 mb-4">Características de TextBolt</h2>
          <table className="w-full text-sm border-collapse mb-6">
            <thead><tr className="bg-emerald-50 dark:bg-emerald-900/20"><th className="text-left p-3 font-bold text-emerald-800 dark:text-emerald-300">Característica</th><th className="text-left p-3 font-bold text-emerald-800 dark:text-emerald-300">Detalles</th></tr></thead>
            <tbody>
              <tr className="border-t border-gray-200 dark:border-gray-700"><td className="p-3 font-semibold">Límite de Repeticiones</td><td className="p-3">Hasta 100.000 repeticiones por bloque</td></tr>
              <tr className="border-t border-gray-200 dark:border-gray-700"><td className="p-3 font-semibold">Modos de Salida</td><td className="p-3">Nueva Línea, Misma Línea, Numerado, Párrafo, Separador personalizado</td></tr>
              <tr className="border-t border-gray-200 dark:border-gray-700"><td className="p-3 font-semibold">Formato</td><td className="p-3">Prefijo, Sufijo, Numeración automática, Contador de porcentaje, Patrón zigzag</td></tr>
              <tr className="border-t border-gray-200 dark:border-gray-700"><td className="p-3 font-semibold">Efectos</td><td className="p-3">Texto Glitch / Zalgo, Ruido de patrón, Texto invertido</td></tr>
              <tr className="border-t border-gray-200 dark:border-gray-700"><td className="p-3 font-semibold">Exportar</td><td className="p-3">Copiar al portapapeles, Descargar .TXT, Descargar imagen .PNG</td></tr>
              <tr className="border-t border-gray-200 dark:border-gray-700"><td className="p-3 font-semibold">Compartir</td><td className="p-3">WhatsApp, Telegram, Messenger, Twitter/X, SMS, Email</td></tr>
              <tr className="border-t border-gray-200 dark:border-gray-700"><td className="p-3 font-semibold">Herramientas Adicionales</td><td className="p-3">Generador de Texto Elegante (54 estilos), Generador de Texto Invisible (17 caracteres), Repetidor de Emojis</td></tr>
              <tr className="border-t border-gray-200 dark:border-gray-700"><td className="p-3 font-semibold">Privacidad</td><td className="p-3">Del lado del cliente: tu texto se procesa en tu navegador</td></tr>
              <tr className="border-t border-gray-200 dark:border-gray-700"><td className="p-3 font-semibold">Precio</td><td className="p-3">Gratuito, sin registro ni descargas</td></tr>
            </tbody>
          </table>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-10 mb-4">¿Cómo Puedo Añadir Números a Cada Línea Repetida?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Activa la casilla <strong>"Añadir Números"</strong> para numerar automáticamente cada repetición. Puedes personalizar el número de inicio (por defecto 1), el formato del número (ej. "1. ", "1) ", "1 - ") y la posición de colocación (antes o después del texto). Esto es perfecto para crear listas numeradas, cuentas regresivas e indicadores de progreso.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-10 mb-4">¿Puedo Añadir Texto Antes y Después de Cada Repetición?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            ¡Sí! Usa los campos de <strong>Prefijo</strong> y <strong>Sufijo</strong> en Opciones Avanzadas para añadir texto personalizado antes y después de cada instancia repetida. Por ejemplo, añade "❤️ " como prefijo y " ❤️" como sufijo para obtener mensajes decorados como "❤️ Te Quiero ❤️" en cada línea.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-10 mb-4">¿Qué Opciones de Separador Están Disponibles?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            TextBolt ofrece múltiples opciones de separador: <strong>Nueva Línea</strong> (cada repetición en su propia línea), <strong>Misma Línea</strong> (separado por espacios), <strong>Coma</strong>, <strong>Sin Separador</strong> y un campo de <strong>Separador Personalizado</strong> donde puedes escribir cualquier carácter o cadena.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-10 mb-4">¿Quién Usa Este Repetidor de Texto?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose">
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
              <h3 className="font-bold text-sm text-gray-800 dark:text-gray-200 mb-1">WhatsApp y Mensajería</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">Repite texto o emojis para WhatsApp, Telegram o cualquier app de chat. Crea efecto dramático o llena una conversación con mensajes de amor.</p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
              <h3 className="font-bold text-sm text-gray-800 dark:text-gray-200 mb-1">Redes Sociales</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">Repite emojis o frases para captions de Instagram, bios de TikTok o publicaciones de Twitter para destacar.</p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
              <h3 className="font-bold text-sm text-gray-800 dark:text-gray-200 mb-1">Gaming</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">Crea nombres estilosos para Free Fire, BGMI y PUBG con texto elegante y símbolos; hay 64 ideas listas en la guía de nombres para Free Fire.</p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
              <h3 className="font-bold text-sm text-gray-800 dark:text-gray-200 mb-1">Bromas y Diversión</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">Repite una frase divertida cientos de veces, envíala a un amigo o úsala para humor inofensivo en internet.</p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
              <h3 className="font-bold text-sm text-gray-800 dark:text-gray-200 mb-1">Pruebas y Desarrollo</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">Genera texto repetido en masa para pruebas de formularios, pruebas de interfaz o creación de grandes conjuntos de datos de texto.</p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
              <h3 className="font-bold text-sm text-gray-800 dark:text-gray-200 mb-1">Creación de Contenido</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">Genera texto de marcador de posición repetido, crea datos de prueba o construye patrones de contenido repetitivos rápidamente.</p>
            </div>
          </div>

          {/* WhatsApp Text Repeater */}
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-10 mb-4">Repetidor de Texto para WhatsApp</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            TextBolt funciona como <strong>repetidor de texto para WhatsApp</strong> en Android, iPhone y WhatsApp Web: repites el mensaje, lo copias y lo pegas en el chat, o usas el botón verde para compartirlo con un toque. Un detalle honesto que casi ninguna herramienta menciona: el botón de compartir solo envía los <strong>primeros 1.800 caracteres</strong>, porque el texto viaja dentro de un enlace. Para bloques cortos compartir es lo más rápido; para 500 o 1.000 repeticiones, copiar y pegar es la ruta que llega completa. Nuestra <Link href="/es/blog/guia-repetidor-texto-whatsapp" className="text-brand font-semibold hover:underline">guía del repetidor de texto para WhatsApp</Link> explica qué cantidades se pegan limpias y por qué se cortan los bloques largos.
          </p>

          {/* Emoji Repeater */}
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-10 mb-4">Repetidor de Emojis</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Usa la pestaña de <strong>Repetidor de Emojis</strong> para repetir cualquier emoji o combinación hasta 500 veces, eligiendo entre 8 categorías: Amor, Popular, Divertido, Comida, Gaming, Tecnología, Naturaleza y Deportes. Si necesitas más, pega la misma cadena de emojis en el repetidor principal, que llega a 100.000. Recuerda que cada emoji cuenta como 2 caracteres, así que las combinaciones grandes alcanzan rápido el límite de WhatsApp; la guía de <Link href="/es/blog/spam-emojis-whatsapp" className="text-brand font-semibold hover:underline">spam de emojis para WhatsApp</Link> trae las cuentas hechas por ocasión.
          </p>

          {/* Privacy */}
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-10 mb-4">¿Es Seguro Este Repetidor de Texto?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            <strong>Sí.</strong> TextBolt procesa todo el texto en tu navegador usando JavaScript del lado del cliente y Web Workers. Tu texto no se transmite a ningún servidor ni se almacena en ninguna base de datos: lo que escribes permanece en tu dispositivo. Si además quieres enviar un mensaje aparentemente vacío, el <Link href="/es/generador-texto-invisible" className="text-brand font-semibold hover:underline">generador de texto invisible</Link> guarda 17 caracteres en blanco para WhatsApp, Instagram y juegos.
          </p>
        </div>
      </section>

      {/* Preguntas Frecuentes */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-8 text-center">Preguntas Frecuentes</h2>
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

      {/* Enlaces Internos a Otras Herramientas */}
      <section className="max-w-4xl mx-auto px-4 py-8 border-t border-gray-200 dark:border-gray-800">
        <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-4">Explora Nuestras Otras Herramientas Gratuitas</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { href: '/es/generador-texto-elegante', icon: <FaWandMagicSparkles className="text-amber-500 text-base" />, title: 'Generador de Texto Elegante', desc: '54 estilos de fuentes Unicode para redes sociales.' },
            { href: '/es/generador-texto-invisible', icon: <FaGhost className="text-purple-500 text-base" />, title: 'Generador de Texto Invisible', desc: 'Texto en blanco para WhatsApp, Discord e Instagram.' },
            { href: '/es/contador-de-caracteres', icon: <FaHashtag className="text-blue-500 text-base" />, title: 'Contador de Caracteres', desc: 'Cuenta caracteres, palabras, frases y tiempos de lectura.' },
            { href: '/es/blog/como-enviar-mensaje-en-blanco-whatsapp', icon: <FaBookOpen className="text-emerald-500" />, title: 'Mensaje en Blanco en WhatsApp', desc: 'Guía paso a paso con caracteres Unicode invisibles.' },
            { href: '/es/blog/generador-nombres-free-fire', icon: <FaBookOpen className="text-emerald-500" />, title: 'Nombres para Free Fire', desc: '64 ideas de nombres de gaming con símbolos.' },
            { href: '/es/blog', icon: <FaBookOpen className="text-emerald-500" />, title: 'Ver Todos los Artículos del Blog', desc: 'Consejos, guías y tutoriales completos de texto.' },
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
