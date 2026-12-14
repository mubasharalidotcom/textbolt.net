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
  { name: 'Hangul Filler', code: 'U+3164', char: '\u3164', desc: 'Primera opción para WhatsApp, Free Fire, BGMI e Instagram', recommended: true, badge: 'Mejor para WhatsApp y Juegos' },
  { name: 'Figure Space', code: 'U+2007', char: '\u2007', desc: 'Espacio con ancho de dígito, útil para notas y alineación', recommended: true, badge: 'Mejor para Notas' },
  { name: 'Braille Blank', code: 'U+2800', char: '\u2800', desc: 'Patrón braille vacío — Ideal para Roblox y Bio de Instagram', recommended: true, badge: 'Mejor para Bios' },
  { name: 'Em Space', code: 'U+2003', char: '\u2003', desc: 'Espacio ancho completo para separar texto en mensajes', recommended: true, badge: 'Espacio Ancho' },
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

  const faqs = [
    { q: '¿Cómo envío un mensaje en blanco en WhatsApp?', a: 'Elige Hangul Filler (U+3164), pon la cantidad en 50 o 100, copia, pega en un chat de WhatsApp y toca enviar. El mensaje llega con aspecto vacío. Usa el modo Salto de Línea con cantidad 100 para el mensaje en blanco alto. Si el botón de enviar sigue en gris, WhatsApp eliminó ese carácter, así que cambia a Braille Blank (U+2800).' },
    { q: '¿Qué carácter invisible funciona mejor?', a: 'Depende de la app. Hangul Filler (U+3164) es la primera opción para WhatsApp y para nombres en Free Fire, BGMI y PUBG. Braille Blank (U+2800) va bien en bios de Instagram, Roblox y Steam. Zero-Width Space (U+200B) es común en Discord, pero WhatsApp puede eliminarlo. Si uno falla, prueba el siguiente en lugar de añadir más copias.' },
    { q: '¿Puedo usar texto invisible en mi bio de Instagram?', a: 'Sí. Copia uno o dos caracteres Braille Blank o Hangul Filler y pégalos en el campo de bio o de nombre para mostrar, luego guarda. El mismo carácter en una línea vacía del pie de foto también evita que Instagram junte tus párrafos y pierdas el espaciado.' },
    { q: '¿Funciona el texto invisible en Discord?', a: 'Normalmente sí. Zero-Width Space (U+200B) y Hangul Filler funcionan en apodos y mensajes de Discord para la mayoría de usuarios. Los campos de nombre de usuario estrictos, que solo permiten letras y números normales, seguirán rechazando caracteres invisibles, y las normas de un servidor pueden prohibir apodos en blanco aunque el campo los acepte.' },
    { q: '¿Puedo usar caracteres invisibles para mi nombre en un juego?', a: 'Sí, Hangul Filler (U+3164) es la opción habitual para Free Fire, BGMI y PUBG. Si el juego dice que el nombre ya está en uso, combina dos caracteres invisibles distintos o cambia la cantidad. Seguirá viéndose en blanco, pero el juego lo tratará como un nombre diferente.' },
    { q: '¿Por qué un espacio normal no funciona?', a: 'Las apps recortan los espacios normales y luego comprueban si queda algo, así que un mensaje de espacios cuenta como vacío y no se puede enviar. Los caracteres Unicode invisibles no son espacios normales. Hangul Filler es una letra coreana y Braille Blank es un patrón braille, así que los validadores los cuentan como contenido real.' },
    { q: '¿Es seguro usar texto invisible?', a: 'Los caracteres en sí son Unicode estándar e inofensivos para tu dispositivo. Que un nombre o mensaje en blanco esté permitido depende de cada plataforma y, en Discord, de cada servidor. Revisa las normas donde importe y ten en cuenta que una actualización de la app puede empezar a filtrar un carácter que hoy funciona.' },
    { q: '¿Cuántos caracteres en blanco necesito?', a: 'Uno o dos para un nombre o una bio en blanco. Entre 50 y 100 para un mensaje vacío grande en WhatsApp, mejor en modo Salto de Línea. Este generador de texto invisible copia hasta 500 de una vez, más de lo que cualquiera de estos usos necesita.' },
  ];

  const blankSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Generador de Texto Invisible",
      "url": "https://textbolt.net/es/generador-texto-invisible",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Any",
      "inLanguage": "es",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      "dateModified": "2026-12-14",
      "description": "Copia 17 caracteres Unicode invisibles para mensajes en blanco en WhatsApp, bios de Instagram y nombres en Free Fire y BGMI."
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "inLanguage": "es",
      "mainEntity": faqs.map(f => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": { "@type": "Answer", "text": f.a }
      }))
    }
  ];

  return (
    <>
      <SEOHead
        lang="es"
        title="Generador de texto invisible: copia caracteres en blanco"
        description="Generador de texto invisible gratis: 17 caracteres Unicode en blanco para mensajes vacíos de WhatsApp, bios de Instagram y nombres en juegos."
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
          <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">Este <strong>generador de texto invisible</strong> gratis copia 17 caracteres Unicode en blanco para mensajes vacíos de WhatsApp, bios de Instagram, Discord y nombres en juegos.</p>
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
            Para WhatsApp y juegos empieza con <strong>U+3164 (Hangul Filler)</strong> y para bios con <strong>U+2800 (Braille Blank)</strong>. El famoso <strong>U+200B (Zero-Width Space)</strong> es el que más apps eliminan, así que déjalo como alternativa para Discord y formato.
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
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-6">Última actualización: 14 de diciembre de 2026</p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">¿Qué es un generador de texto invisible?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Un <strong>generador de texto invisible</strong> te da caracteres Unicode que se ven vacíos en pantalla
            pero cuentan como texto real. Las apps los aceptan donde un espacio normal se rechaza, así que puedes
            enviar un mensaje en blanco en WhatsApp, dejar vacía una bio de Instagram o usar un nombre en un juego
            que parece no tener letras. Esta página ofrece 17 caracteres invisibles distintos, porque ninguno
            funciona en todas partes.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            El carácter importa más que la cantidad. WhatsApp, Instagram, Discord y cada juego filtran los
            caracteres invisibles de forma distinta, y un carácter que hoy funciona puede quedar bloqueado tras una
            actualización de la app. Por eso la herramienta te deja cambiar de tipo y probar el resultado antes de
            confiar en él.
          </p>

          <img src="/images/blank-text-generator.webp" alt="Generador de texto invisible copiando caracteres Unicode para WhatsApp e Instagram" width="1200" height="630" loading="lazy" className="block w-full max-w-3xl h-auto mx-auto rounded-2xl border border-gray-200 dark:border-gray-800 my-6" />

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Cómo copiar texto invisible</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Elige un carácter, decide cuántas copias quieres y copia. Todo lleva unos segundos y, como este
            generador de texto invisible funciona en tu navegador, nada de lo que copias se envía a ningún sitio.
          </p>
          <ol className="text-gray-600 dark:text-gray-400 space-y-2 list-decimal list-inside mt-3">
            <li><strong>Elige un tipo de carácter</strong> en la lista de arriba. Empieza con Hangul Filler (U+3164) para WhatsApp y juegos, o Braille Blank (U+2800) para bios. Cada tarjeta muestra el nombre del carácter, su código Unicode y dónde suele funcionar.</li>
            <li><strong>Define la cantidad.</strong> Arrastra el control deslizante (1 a 100) o escribe un número hasta 500. Un carácter basta para un nombre o una bio en blanco. Un mensaje vacío grande en WhatsApp suele necesitar de 50 a 100.</li>
            <li><strong>Elige el modo.</strong> &quot;Una Línea&quot; pone los caracteres uno al lado del otro. &quot;Salto de Línea&quot; los apila en vertical, lo que crea un mensaje en blanco alto o líneas vacías extra en una bio.</li>
            <li><strong>Copia.</strong> Usa el botón principal de copiar para tu cantidad elegida, o los botones rápidos Copiar 1x, 10x y 100x. El botón de WhatsApp abre WhatsApp con el texto en blanco listo para enviar.</li>
            <li><strong>Prueba antes de confiar.</strong> Pega en el cuadro Prueba de Pegado de esta página para confirmar que los caracteres se copiaron bien, luego pega en la app de destino y comprueba que el botón de enviar o guardar se activa.</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">¿Qué carácter invisible deberías usar?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Empieza con la primera opción para tu plataforma. Si la app lo rechaza o muestra un cuadro, pasa a la
            siguiente opción en lugar de añadir más copias de un carácter que ya está siendo filtrado.
          </p>
          <ul className="text-gray-600 dark:text-gray-400 space-y-2 mt-3">
            <li><strong>Hangul Filler (U+3164):</strong> la primera opción para mensajes en blanco en WhatsApp y para nombres en Free Fire, BGMI y PUBG. Se trata como una letra real, así que la mayoría de comprobaciones de campo vacío lo aceptan.</li>
            <li><strong>Braille Blank (U+2800):</strong> un patrón vacío y ancho que funciona bien en bios de Instagram y TikTok y en nombres de Roblox y Steam. Su anchura también lo hace útil para espaciado.</li>
            <li><strong>Figure Space (U+2007) y Em Space (U+2003):</strong> espacios con anchura visible. Úsalos cuando quieres un hueco real, como separar palabras en un nombre o alinear texto, en lugar de un resultado totalmente invisible.</li>
            <li><strong>Zero-Width Space (U+200B):</strong> anchura realmente cero y común en el formato de Discord. WhatsApp puede eliminarlo, así que es una mala primera opción para mensajes en blanco allí.</li>
            <li><strong>Zero-Width Non-Joiner (U+200C) y Word Joiner (U+2060):</strong> alternativas para plataformas que filtran U+200B. Pruébalos cuando las opciones comunes fallen.</li>
            <li><strong>Espacios fino, de pelo y de puntuación (U+2009, U+200A, U+2008):</strong> huecos estrechos para espaciado fino en bios y pies de foto donde un espacio normal es demasiado ancho.</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            La lista completa de esta página tiene 17 caracteres, incluidos No-Break Space, Ideographic Space y
            Soft Hyphen. La mayoría de la gente solo necesita los cuatro primeros. El resto existe para el día en
            que una plataforma bloquee tu opción habitual.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Cómo enviar un mensaje en blanco en WhatsApp</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Copia de 50 a 100 caracteres Hangul Filler, pégalos en un chat de WhatsApp y toca enviar. La burbuja del
            mensaje llega con aspecto completamente vacío. Un solo carácter también se envía, pero la burbuja es
            diminuta. Para el mensaje en blanco grande que la gente comparte como broma, usa el modo Salto de Línea
            con cantidad 100 para que la burbuja vacía llene la pantalla. Nuestra guía paso a paso sobre <a href="/es/blog/como-enviar-mensaje-en-blanco-whatsapp" className="text-brand font-semibold hover:underline">cómo enviar un mensaje en blanco en WhatsApp</a> cubre
            Android, iPhone y WhatsApp Web por separado.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Si el botón de enviar sigue en gris, WhatsApp eliminó el carácter que elegiste. Cambia de Zero-Width
            Space a Hangul Filler o Braille Blank e inténtalo de nuevo. No sigas pegando más del mismo carácter,
            porque el filtrado los elimina todos a la vez.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Bios, nombres de usuario y nombres en juegos en blanco</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Uno o dos caracteres invisibles bastan para un nombre o una bio con aspecto vacío. Pégalos en el campo
            de nombre o bio y guarda. Funciona en nombres para mostrar de Instagram, bios de TikTok, apodos de
            Discord y muchos perfiles de juegos, siempre que el campo acepte el carácter.
          </p>
          <ul className="text-gray-600 dark:text-gray-400 space-y-2 mt-3">
            <li><strong>Espaciado en pies de foto de Instagram:</strong> pon un Hangul Filler en la línea vacía entre párrafos. Instagram junta las líneas realmente vacías y el carácter invisible lo evita, dando un espaciado limpio sin puntos.</li>
            <li><strong>Nombre en juego ya en uso:</strong> los nombres invisibles son populares, así que el tuyo puede estar ya registrado. Combina dos caracteres distintos, por ejemplo Hangul Filler más Figure Space, o cambia la cantidad. El resultado sigue viéndose en blanco, pero para el juego es un nombre diferente.</li>
            <li><strong>Nombre visible con relleno invisible:</strong> añade caracteres invisibles antes o después de un nombre normal para centrarlo o separar símbolos. Si quieres dar estilo a las letras en sí, combínalo con el <a href="/es/generador-texto-elegante" className="text-brand font-semibold hover:underline">generador de texto elegante</a>.</li>
            <li><strong>Líneas en blanco repetidas:</strong> para un bloque vacío largo en un pie de foto o mensaje, copia el texto en blanco una vez y pásalo por el <a href="/es/" className="text-brand font-semibold hover:underline">repetidor de texto</a> en lugar de tocar pegar una y otra vez.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Por qué un espacio normal no funciona</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Las apps recortan los espacios normales del principio y el final de un campo y luego comprueban si
            queda algo. Un mensaje hecho solo de espacios queda vacío tras el recorte, así que el botón de enviar
            sigue desactivado. Los caracteres Unicode invisibles sobreviven porque no se clasifican como espacios
            normales. Hangul Filler es una letra del alfabeto coreano y Braille Blank es un patrón braille, así que
            los validadores los cuentan como contenido aunque tus ojos no vean nada.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Esto también explica los fallos. Las plataformas que bloquean específicamente estos caracteres los
            eliminan antes de la misma comprobación y el campo vuelve a parecer vacío. Cuando eso pasa, la solución
            es un carácter distinto de la lista, no una cantidad mayor.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Errores comunes</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            La mayoría de fallos con un generador de texto invisible se deben a las mismas causas. Revísalas antes
            de suponer que la plataforma ha bloqueado el texto invisible por completo.
          </p>
          <ul className="text-gray-600 dark:text-gray-400 space-y-2 mt-3">
            <li><strong>Usar Zero-Width Space en WhatsApp.</strong> Es el carácter invisible más famoso y el que más se elimina. Empieza allí con Hangul Filler.</li>
            <li><strong>Copiar desde un mensaje de chat.</strong> Los caracteres invisibles a menudo se recortan al reenviarlos o copiarlos desde algunas apps. Copia de nuevo desde esta página y usa el cuadro Prueba de Pegado para confirmar.</li>
            <li><strong>Esperar que funcione en todos los campos.</strong> Algunos campos de nombre de usuario solo permiten letras y números normales y ningún carácter invisible pasará. Los nombres para mostrar y las bios son mucho más permisivos.</li>
            <li><strong>Demasiado pocos caracteres para un mensaje en blanco grande.</strong> Un carácter envía una burbuja vacía pequeña. Para el mensaje en blanco alto, usa el modo Salto de Línea con una cantidad alta.</li>
            <li><strong>Suponer que es permanente.</strong> Una actualización de la app puede empezar a filtrar un carácter que antes funcionaba y un nombre en blanco puede dejar de guardarse. Ten un segundo tipo de carácter en mente como reserva.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Preguntas frecuentes</h2>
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
        </div>

        {/* Herramientas Relacionadas */}
        <div className="pt-6 border-t border-gray-200 dark:border-gray-800 mt-10">
          <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-4">Herramientas y Guías Relacionadas</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { href: '/es/', icon: <FaRepeat className="text-brand" />, title: 'Repetidor de Texto', desc: 'Repite texto hasta 100K veces.' },
              { href: '/es/generador-texto-elegante', icon: <FaWandMagicSparkles className="text-amber-500" />, title: 'Texto Elegante', desc: '54 estilos Unicode.' },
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
