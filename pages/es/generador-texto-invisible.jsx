import { useState, useRef } from 'react';
import SEOHead from '../../components/SEOHead';
import Link from 'next/link';
import { Clipboard } from '../../lib/engine';
import {
  FaGhost, FaCopy, FaCheck, FaRepeat, FaWandMagicSparkles, FaHashtag,
  FaWhatsapp, FaVial, FaLightbulb, FaArrowsUpDown, FaArrowRightLong,
  FaUserSlash, FaMobileScreenButton, FaGamepad, FaMessage
} from 'react-icons/fa6';

const BLANK_CHARS = [
  { name: 'Hangul Filler', code: 'U+3164', char: '\u3164', desc: 'Mejor para WhatsApp, Free Fire, BGMI e Instagram (Nunca filtrado)', recommended: true, badge: 'Mejor para WhatsApp y Juegos' },
  { name: 'Figure Space', code: 'U+2007', char: '\u2007', desc: 'Espacio ancho de dígito — 100% fiable para Bloc de Notas', recommended: true, badge: 'Mejor para Notas' },
  { name: 'Braille Blank', code: 'U+2800', char: '\u2800', desc: 'Patrón braille vacío — Ideal para Roblox y Bio de Instagram', recommended: true, badge: 'Mejor para Bios' },
  { name: 'Em Space', code: 'U+2003', char: '\u2003', desc: 'Espacio ancho completo — Espacio visible para mensajería', recommended: true, badge: 'Espacio Ancho' },
  { name: 'Zero-Width Space', code: 'U+200B', char: '\u200B', desc: 'Anchura cero — Nota: Puede ser ocultado en algunas apps' },
  { name: 'Zero-Width Non-Joiner', code: 'U+200C', char: '\u200C', desc: 'Funciona en plataformas que filtran U+200B' },
  { name: 'Zero-Width Joiner', code: 'U+200D', char: '\u200D', desc: 'Variante de carácter invisible' },
  { name: 'Word Joiner', code: 'U+2060', char: '\u2060', desc: 'Reemplazo moderno para BOM' },
  { name: 'No-Break Space', code: 'U+00A0', char: '\u00A0', desc: 'Espacio que previene saltos de línea' },
  { name: 'BOM / No-Break Space', code: 'U+FEFF', char: '\uFEFF', desc: 'Espacio de no-ruptura de ancho cero' },
  { name: 'En Space', code: 'U+2002', char: '\u2002', desc: 'Medio espacio' },
  { name: 'Thin Space', code: 'U+2009', char: '\u2009', desc: 'Espacio muy estrecho' },
  { name: 'Hair Space', code: 'U+200A', char: '\u200A', desc: 'El carácter de espacio más fino' },
  { name: 'Punctuation Space', code: 'U+2008', char: '\u2008', desc: 'Anchura de un punto o coma' },
  { name: 'Ideographic Space', code: 'U+3000', char: '\u3000', desc: 'Espacio ideográfico CJK' },
  { name: 'Mongolian Vowel Separator', code: 'U+180E', char: '\u180E', desc: 'Carácter mongol invisible' },
  { name: 'Soft Hyphen', code: 'U+00AD', char: '\u00AD', desc: 'Guión suave invisible' },
];

export default function GeneradorTextoInvisible() {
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

    const visibleChars = text.replace(/[\s\u200B\u200C\u200D\u2060\uFEFF\u00A0\u2002\u2003\u2009\u200A\u2007\u2008\u3000\u180E\u00AD\u2800\u3164]/g, '');

    if (visibleChars.length === 0) {
      setPasteResult(`🎉 ¡ÉXITO! Se detectaron ${text.length} carácter(es) invisible(s). ¡El texto aparece 100% en blanco!`);
    } else {
      setPasteResult(`⚠️ Advertencia: Se detectaron ${visibleChars.length} carácter(es) visibles.`);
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
      "name": "Generador de Texto Invisible",
      "url": "https://textbolt.net/es/generador-texto-invisible",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "All",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "EUR" },
      "description": "Copia más de 17 caracteres Unicode invisibles para enviar mensajes en blanco en WhatsApp, biografías de Instagram y nombres en Free Fire y BGMI."
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://textbolt.net/es/" },
        { "@type": "ListItem", "position": 2, "name": "Generador de Texto Invisible", "item": "https://textbolt.net/es/generador-texto-invisible" }
      ]
    }
  ];

  return (
    <>
      <SEOHead
        lang="es"
        title="👻 Generador de Texto Invisible — Copia Caracteres en Blanco"
        description="Copia caracteres Unicode invisibles para enviar mensajes en blanco en WhatsApp, bios de Instagram y nombres ocultos para Free Fire."
        canonical="/es/generador-texto-invisible"
        keywords="Generador de Texto Invisible, Texto en Blanco, Mensaje Vacío WhatsApp, Zero Width Space, Copiar Carácter Invisible, Bio Vacía Instagram, Nombres Invisibles Juegos"
        schema={blankSchemas}
        hreflangEn="/blank-text-generator"
        hreflangEs="/es/generador-texto-invisible"
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-violet-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-950 dark:to-violet-950/20 py-6 sm:py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-violet-600 to-purple-500 bg-clip-text text-transparent">Generador de Texto Invisible</span>
            <span className="text-gray-800 dark:text-gray-200 mt-1 text-lg sm:text-2xl flex items-center justify-center gap-2">
              Copia Caracteres Unicode en Blanco <FaGhost className="text-purple-500 text-xl" />
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">Más de 17 tipos de caracteres invisibles para WhatsApp, Instagram, Discord y videojuegos.</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-3 sm:px-4 py-6 sm:py-8">

        {/* Selector de Tipo de Carácter */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 p-4 sm:p-6 mb-4">
          <h2 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">Elige Tipo de Carácter Invisible</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[320px] overflow-y-auto pr-1">
            {BLANK_CHARS.map((ch, i) => {
              const cardText = newLine ? Array(count).fill(ch.char).join('\n') : ch.char.repeat(count);
              return (
                <div key={ch.code} onClick={() => setSelected(i)}
                  className={`flex items-center justify-between gap-2 p-3 rounded-xl border text-left cursor-pointer transition-all ${selected === i ? 'bg-violet-50 dark:bg-violet-950/30 border-violet-400 shadow-sm' : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-violet-300'}`}>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-gray-800 dark:text-gray-200">{ch.name}</span>
                      {ch.recommended && <span className="px-1.5 py-0.5 text-[9px] rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 font-bold">{ch.badge || 'Recomendado'}</span>}
                    </div>
                    <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">{ch.code} — {ch.desc}</p>
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); setSelected(i); handleCopy(`card-${i}`, cardText); }}
                    className={`flex-shrink-0 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all active:scale-95 flex items-center gap-1 ${copiedType === `card-${i}` ? 'bg-emerald-500 text-white' : 'bg-violet-600 text-white hover:bg-violet-700'}`}>
                    {copiedType === `card-${i}` ? <><FaCheck /> Copiado</> : <><FaCopy /> Copiar {count}x</>}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Cantidad + Modo + Vista Previa */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 p-4 sm:p-6 mb-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-gray-700 dark:text-gray-300">Cantidad de Repeticiones ({current.name})</h2>
            <div className="flex items-center gap-2">
              <button onClick={() => setNewLine(!newLine)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border flex items-center gap-1 ${newLine ? 'bg-violet-600 text-white border-violet-600 shadow-sm' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-700'}`}>
                {newLine ? <><FaArrowsUpDown className="text-xs" /> Modo Salto de Línea (Vertical)</> : <><FaArrowRightLong className="text-xs" /> Modo Una Línea (Horizontal)</>}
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
              <span>Vista Previa: {current.name}</span>
              <span>{count} {newLine ? 'líneas (Vertical)' : 'caracteres (Horizontal)'}</span>
            </div>
            <div className="p-3 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 font-mono text-xs text-gray-400 select-all min-h-[42px] max-h-[120px] overflow-y-auto whitespace-pre-wrap break-all">
              {generateBlank(count)}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {[
              { label: `Copiar (${count}x)`, type: 'blank', text: generateBlank(count), color: 'bg-violet-600 hover:bg-violet-700' },
              { label: 'Copiar 1x', type: 'small', text: generateBlank(1), color: 'bg-blue-600 hover:bg-blue-700' },
              { label: 'Copiar 10x', type: 'medium', text: generateBlank(10), color: 'bg-indigo-600 hover:bg-indigo-700' },
              { label: 'Copiar 100x', type: 'large', text: generateBlank(100), color: 'bg-purple-600 hover:bg-purple-700' },
            ].map(btn => (
              <button key={btn.type} onClick={() => handleCopy(btn.type, btn.text)}
                className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-white text-xs font-bold transition-all active:scale-95 ${copiedType === btn.type ? 'bg-emerald-500' : btn.color}`}>
                {copiedType === btn.type ? <><FaCheck /> ¡Copiado!</> : <><FaCopy /> {btn.label}</>}
              </button>
            ))}
            <button onClick={handleWhatsAppShare}
              className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-white text-xs font-bold bg-emerald-600 hover:bg-emerald-700 transition-all active:scale-95 col-span-2 sm:col-span-1">
              <FaWhatsapp className="text-base" /> WhatsApp
            </button>
          </div>
        </div>

        {/* Cuadro de Prueba de Pegado */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 p-4 sm:p-6 mb-4">
          <h2 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-1.5">
            <FaVial className="text-violet-500 text-sm" /> Prueba de Pegado
          </h2>
          <p className="text-xs text-gray-500 mb-3">Pega aquí tu texto invisible copiado para verificar que funciona correctamente.</p>
          <input ref={pasteRef} type="text" value={pasteTest} onChange={handlePasteTest}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:ring-2 focus:ring-violet-500"
            placeholder="Haz clic derecho o mantén presionado y Pega aquí..." />
          {pasteResult && (
            <div className={`mt-3 p-3 rounded-xl text-xs font-bold ${pasteResult.includes('ÉXITO') ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800' : 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border border-amber-200 dark:border-amber-800'}`}>
              {pasteResult}
            </div>
          )}
        </div>

        {/* Recomendación de Formato */}
        <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-4 border border-emerald-200 dark:border-emerald-800 mb-4">
          <h3 className="text-sm font-bold text-emerald-800 dark:text-emerald-300 mb-2 flex items-center gap-1.5">
            <FaLightbulb className="text-amber-500 text-sm" /> Recomendación de Formato
          </h3>
          <p className="text-xs text-emerald-700 dark:text-emerald-400 leading-relaxed">
            <strong>U+200B (Zero-Width Space)</strong> funciona en la mayoría de aplicaciones. Si alguna plataforma lo bloquea, prueba <strong>U+2800 (Braille Blank)</strong> o <strong>U+3164 (Hangul Filler)</strong> — generalmente superan la validación sin problemas en WhatsApp, Instagram y juegos.
          </p>
        </div>

        {/* Casos de Uso */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {[
            { icon: <FaUserSlash className="text-xl text-violet-500 mx-auto" />, title: 'Nombres Invisibles', desc: 'Apodos que parecen vacíos' },
            { icon: <FaMobileScreenButton className="text-xl text-emerald-500 mx-auto" />, title: 'Bios en Blanco', desc: 'Bio vacía en Instagram/WhatsApp' },
            { icon: <FaGamepad className="text-xl text-amber-500 mx-auto" />, title: 'Nombres en Juegos', desc: 'Free Fire, BGMI, PUBG' },
            { icon: <FaMessage className="text-xl text-blue-500 mx-auto" />, title: 'Mensajes Vacíos', desc: 'Mensajes invisibles en WhatsApp' },
          ].map(uc => (
            <div key={uc.title} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-3 border border-gray-200 dark:border-gray-700 text-center">
              <div className="mb-1.5 flex justify-center">{uc.icon}</div>
              <p className="text-xs font-bold text-gray-700 dark:text-gray-300">{uc.title}</p>
              <p className="text-[10px] text-gray-500 mt-0.5">{uc.desc}</p>
            </div>
          ))}
        </div>

        {/* Contenido SEO Extenso */}
        <div className="mt-12 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">¿Qué es un Generador de Texto Invisible?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Un <strong>generador de texto invisible</strong> crea caracteres Unicode especiales que no tienen representación visual visible pero cuentan como texto válido para los sistemas informáticos.
            Estos caracteres — como Hangul Filler (U+3164), Braille Blank (U+2800) y Zero Width Space (U+200B) — se utilizan para enviar mensajes vacíos en WhatsApp, crear biografías minimalistas en Instagram, nombres de usuario invisibles en Discord y nicks ocultos en videojuegos como Free Fire y PUBG.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">¿Por Qué los Espacios Normales No Funcionan?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            La mayoría de aplicaciones de mensajería y redes sociales aplican una función automática de recorte (denominada <em>trim</em>) antes de enviar o guardar cualquier texto. Cuando intentas presionar la barra espaciadora ordinaria e intentas enviar el mensaje, la aplicación detecta que la cadena solo contiene espacios convencionales (código ASCII 32) y deshabilita el botón de envío. 
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Los caracteres invisibles proporcionados por TextBolt pertenecen a bloques de alfabetos internacionales reconocidos (como el bloque Hangul coreano o el sistema Braille de 6 puntos). Dado que el software los interpreta como símbolos lingüísticos legítimos con dimensión física pero sin tinta visual, superan todos los filtros de validación sin ser recortados ni eliminados.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Consejos Prácticos y Solución de Problemas</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose mb-6">
            <div className="bg-purple-50/60 dark:bg-purple-950/20 p-4 rounded-xl border border-purple-200 dark:border-purple-800">
              <h3 className="font-bold text-purple-900 dark:text-purple-300 text-sm mb-1.5">Espaciado Limpio en Instagram</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                Si deseas crear párrafos separados en el pie de foto de tus publicaciones o en tu biografía sin que Instagram junte las líneas, pega un carácter <strong>Hangul Filler (U+3164)</strong> en la línea intermedia vacía.
              </p>
            </div>
            <div className="bg-purple-50/60 dark:bg-purple-950/20 p-4 rounded-xl border border-purple-200 dark:border-purple-800">
              <h3 className="font-bold text-purple-900 dark:text-purple-300 text-sm mb-1.5">Nombres Fantasma en Videojuegos</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                Para juegos como Free Fire o Among Us, si el sistema dice "el nombre ya está en uso", combina dos o tres caracteres invisibles diferentes seguidos (por ejemplo Hangul Filler + Figure Space).
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Cómo Enviar un Mensaje en Blanco en WhatsApp</h2>
          <ol className="text-gray-600 dark:text-gray-400 space-y-2 list-decimal list-inside">
            <li>Elige un tipo de carácter arriba (se recomienda Hangul Filler o Braille Blank).</li>
            <li>Define la cantidad deseada (1 a 100 caracteres invisibles).</li>
            <li>Haz clic en "Copiar".</li>
            <li>Abre WhatsApp y mantén presionado el campo de texto de cualquier chat para pegar.</li>
            <li>Toca el botón Enviar — ¡el mensaje se enviará completamente vacío!</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">¿Qué Carácter Invisible Funciona Mejor?</h2>
          <ul className="text-gray-600 dark:text-gray-400 space-y-1">
            <li><strong>Hangul Filler (U+3164)</strong> — El más compatible para WhatsApp, Instagram, Free Fire y BGMI.</li>
            <li><strong>Braille Blank (U+2800)</strong> — Ideal para WhatsApp, Roblox, Steam y biografías.</li>
            <li><strong>Zero Width Space (U+200B)</strong> — Perfecto para Discord y formato tipográfico.</li>
            <li><strong>Zero Width Non-Joiner (U+200C)</strong> — Alternativa fiable si otra plataforma bloquea U+200B.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Preguntas Frecuentes</h2>
          <div className="space-y-3 not-prose">
            {[
              { q: '¿Cómo envío un mensaje en blanco en WhatsApp?', a: 'Copia el carácter invisible desde la herramienta arriba, abre WhatsApp, pégalo en el chat y pulsa enviar. El mensaje se enviará vacío.' },
              { q: '¿Es seguro usar texto invisible?', a: 'Sí, son caracteres Unicode estándar reconocidos por todos los sistemas operativos modernos. No infringen ninguna política de uso.' },
              { q: '¿Puedo usar texto en blanco para mi biografía de Instagram?', a: '¡Sí! Copia el texto invisible y pégalo en el campo de Biografía de tu perfil de Instagram para crear espacios limpios o dejarla en blanco.' },
              { q: '¿Funciona el texto invisible en Discord?', a: 'Sí, Hangul Filler y Zero Width Space funcionan excelente para nombres de servidor, canales y nicks.' },
              { q: '¿Puedo usarlo para mi nombre en Free Fire?', a: '¡Sí! Hangul Filler (U+3164) es el carácter preferido por los jugadores para crear nombres invisibles en Free Fire y PUBG.' },
              { q: '¿Cuál es la diferencia entre los caracteres invisibles?', a: 'Cada carácter Unicode tiene un propósito y compatibilidad diferente. Hangul Filler es el más compatible con apps de mensajería, mientras que Braille Blank es el más ancho.' },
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

        {/* Herramientas Relacionadas */}
        <div className="pt-6 border-t border-gray-200 dark:border-gray-800 mt-10">
          <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-4">Herramientas y Guías Relacionadas</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { href: '/es/', icon: <FaRepeat className="text-brand" />, title: 'Repetidor de Texto', desc: 'Repite texto hasta 100K veces.' },
              { href: '/es/generador-texto-elegante', icon: <FaWandMagicSparkles className="text-amber-500" />, title: 'Texto Elegante', desc: '50+ estilos Unicode.' },
              { href: '/es/contador-de-caracteres', icon: <FaHashtag className="text-blue-500" />, title: 'Contador de Caracteres', desc: 'Cuenta letras y palabras.' },
              { href: '/es/blog/como-enviar-mensaje-en-blanco-whatsapp', icon: null, title: '📖 Guía WhatsApp en Blanco', desc: 'Tutorial paso a paso.' },
              { href: '/es/blog/generador-texto-invisible-guia', icon: null, title: '📖 Guía Texto Invisible', desc: 'Todo sobre caracteres vacíos.' },
              { href: '/es/blog/guia-repetidor-texto-whatsapp', icon: null, title: '📖 Repetidor WhatsApp', desc: 'Repite mensajes y emojis.' },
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
