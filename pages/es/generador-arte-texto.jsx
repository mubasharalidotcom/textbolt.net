import { useState } from 'react';
import SEOHead from '../../components/SEOHead';
import Link from 'next/link';
import { Clipboard } from '../../lib/engine';
import {
  FaStar, FaCopy, FaCheck, FaRepeat, FaWandMagicSparkles, FaGhost, FaHashtag, FaWhatsapp, FaPalette,
  FaHeart, FaBoxOpen, FaBorderAll, FaFaceSmile, FaChampagneGlasses
} from 'react-icons/fa6';

const FAQS = [
  { q: '¿Cuántos diseños incluye este generador de arte de texto?', a: 'Incluye 39 patrones listos para copiar, repartidos en seis categorías: Amor (6), Estrellas (4), Cajas (5), Bordes (10), Caritas (10) y Fiesta (4). No genera diseños nuevos a partir de tu texto: eliges un patrón, lo copias y, si es una caja, sustituyes el texto de ejemplo por el tuyo.' },
  { q: '¿Cómo copio un diseño para WhatsApp?', a: 'Pulsa el botón Copiar de la tarjeta y pega el diseño en tu chat de WhatsApp, o usa el botón verde de WhatsApp de la misma tarjeta para abrir el chat con el diseño ya escrito. Como todo es texto Unicode normal, funciona en Android, iPhone y WhatsApp Web sin instalar nada.' },
  { q: '¿Puedo poner mi nombre dentro de una caja ASCII?', a: 'Sí. Copia una caja, pégala donde la vayas a enviar y reemplaza el texto HOLA MUNDO por tu nombre o mensaje. Mantén la misma longitud total rellenando con espacios si tu texto es más corto; si es más largo, alarga también las filas superior e inferior para que los bordes sigan alineados.' },
  { q: '¿Por qué el dibujo se ve desalineado al pegarlo?', a: 'Porque la mayoría de las apps de chat usan fuentes proporcionales, donde una W es mucho más ancha que una I, y los dibujos de varias filas dependen de que cada carácter ocupe el mismo ancho. En Discord puedes envolver el diseño en un bloque de código con tres acentos graves para forzar una fuente monoespaciada y recuperar la forma.' },
  { q: '¿Funciona en Discord, Instagram y TikTok?', a: 'Sí, porque los patrones son texto plano con emojis y símbolos Unicode, no imágenes. Se pegan en descripciones y biografías de Instagram, canales y perfiles de Discord y comentarios de TikTok. Solo ten en cuenta que cada app dibuja los emojis con su propio estilo, así que un corazón puede verse ligeramente distinto en cada sitio.' },
  { q: '¿Cuál es la diferencia entre bordes y cajas?', a: 'Un borde es una sola fila decorativa, como una línea de flores o de fuego, pensada para separar secciones de un mensaje o una biografía. Una caja es un marco de varias filas que rodea un texto central, como HOLA MUNDO o FELIZ CUMPLEAÑOS, y funciona como una pequeña pancarta dentro del chat.' },
  { q: '¿Es gratis y necesito registrarme?', a: 'Es completamente gratis y no necesitas cuenta ni registro. Todo ocurre en tu navegador: filtras por categoría, copias el patrón y lo pegas donde quieras, las veces que quieras.' },
];

const SCHEMA = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Generador de Arte de Texto',
    url: 'https://textbolt.net/es/generador-arte-texto',
    description: 'Generador de arte de texto gratuito con 39 patrones para copiar y pegar: corazones, estrellas, cajas, bordes y caritas para WhatsApp e Instagram.',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    inLanguage: 'es',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    dateModified: '2026-12-14',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'es',
    mainEntity: FAQS.map(faq => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  },
];

const TEXT_ARTS = [
  {
    name: 'Corazón',
    category: 'love',
    arts: [
      { label: 'Corazón Pequeño', art: '❤️' },
      { label: 'Línea de Corazones', art: '❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️' },
      { label: 'Caja de Corazones', art: '❤️❤️❤️❤️❤️❤️❤️❤️\n❤️              ❤️\n❤️              ❤️\n❤️❤️❤️❤️❤️❤️❤️❤️' },
      { label: 'Patrón de Corazón', art: '  ❤️   ❤️  \n ❤️❤️ ❤️❤️ \n❤️❤️❤️❤️❤️❤️\n ❤️❤️❤️❤️ \n  ❤️❤️❤️  \n   ❤️❤️   \n    ❤️    ' },
      { label: 'Flecha con Corazón', art: '----❤️----❤️----\n--❤️----❤️--❤️--\n❤️--------❤️❤️--\n--❤️----❤️--❤️--\n----❤️----❤️----\n------❤️❤️------\n--------❤️------' },
      { label: 'Marco de Te Amo', art: '❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️\n❤️                ❤️\n❤️   TE QUIERO    ❤️\n❤️                ❤️\n❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️' },
    ],
  },
  {
    name: 'Estrellas y Brillos',
    category: 'sparkle',
    arts: [
      { label: 'Línea de Estrellas', art: '⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐' },
      { label: 'Marco Brillante', art: '✨✨✨✨✨✨✨✨✨✨\n✨                ✨\n✨   ¡ERES GENIAL!✨\n✨                ✨\n✨✨✨✨✨✨✨✨✨✨' },
      { label: 'Patrón de Estrella', art: '    ⭐    \n   ⭐⭐⭐   \n  ⭐⭐⭐⭐⭐  \n ⭐⭐⭐⭐⭐⭐⭐ \n⭐⭐⭐⭐⭐⭐⭐⭐⭐\n ⭐⭐⭐⭐⭐⭐⭐ \n  ⭐⭐⭐⭐⭐  \n   ⭐⭐⭐   \n    ⭐    ' },
      { label: 'Corona', art: '    👑    \n   👑👑👑   \n  👑👑👑👑👑  \n 👑👑👑👑👑👑👑 \n👑👑👑👑👑👑👑👑👑' },
    ],
  },
  {
    name: 'Cajas de Texto ASCII',
    category: 'box',
    arts: [
      { label: 'Caja Doble', art: '╔══════════════════╗\n║                  ║\n║    HOLA MUNDO    ║\n║                  ║\n╚══════════════════╝' },
      { label: 'Caja Simple', art: '┌──────────────────┐\n│                  │\n│    HOLA MUNDO    │\n│                  │\n└──────────────────┘' },
      { label: 'Caja Gruesa', art: '┏━━━━━━━━━━━━━━━━━━┓\n┃                  ┃\n┃    HOLA MUNDO    ┃\n┃                  ┃\n┗━━━━━━━━━━━━━━━━━━┛' },
      { label: 'Caja Redondeada', art: '╭──────────────────╮\n│                  │\n│    HOLA MUNDO    │\n│                  │\n╰──────────────────╯' },
      { label: 'Caja con Estrellas', art: '★━━━━━━━━━━━━━━━━━━★\n┃                  ┃\n┃    HOLA MUNDO    ┃\n┃                  ┃\n★━━━━━━━━━━━━━━━━━━★' },
    ],
  },
  {
    name: 'Bordes Decorativos',
    category: 'border',
    arts: [
      { label: 'Borde Floral', art: '🌸🌺🌸🌺🌸🌺🌸🌺🌸🌺' },
      { label: 'Ola', art: '〰️〰️〰️〰️〰️〰️〰️〰️〰️〰️' },
      { label: 'Línea de Flechas', art: '►►►►►►►►►►►►►►►►►►►►' },
      { label: 'Línea de Diamantes', art: '◆◇◆◇◆◇◆◇◆◇◆◇◆◇◆◇◆◇◆◇' },
      { label: 'Notas Musicales', art: '🎵🎶🎵🎶🎵🎶🎵🎶🎵🎶' },
      { label: 'Línea de Fuego', art: '🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥' },
      { label: 'Rayos', art: '⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡' },
      { label: 'Línea Punteada', art: '• • • • • • • • • • • • • • • • • • • •' },
      { label: 'Guiones', art: '— — — — — — — — — — — — — — — — — — — —' },
      { label: 'Iguales', art: '════════════════════════════════════════' },
    ],
  },
  {
    name: 'Animales y Caritas',
    category: 'animals',
    arts: [
      { label: 'Gatito', art: '  /\\_/\\  \n ( o.o ) \n  > ^ <  \n /|   |\\\n(_|   |_)' },
      { label: 'Osito', art: ' ʕっ•ᴥ•ʔっ ' },
      { label: 'Encogerse de Hombros', art: '¯\\_(ツ)_/¯' },
      { label: 'Tirar la Mesa', art: '(╯°□°)╯︵ ┻━┻' },
      { label: 'Poner la Mesa', art: '┬─┬ノ( º _ ºノ)' },
      { label: 'Lenny Face', art: '( ͡° ͜ʖ ͡°)' },
      { label: 'Desaprobación', art: 'ಠ_ಠ' },
      { label: 'Feliz', art: '(◕‿◕)' },
      { label: 'Triste', art: '(ಥ﹏ಥ)' },
      { label: 'Emocionado', art: '٩(ˊᗜˋ*)و' },
    ],
  },
  {
    name: 'Celebración y Fiesta',
    category: 'party',
    arts: [
      { label: 'Confeti', art: '🎉🎊🎉🎊🎉🎊🎉🎊🎉🎊' },
      { label: 'Marco de Cumpleaños', art: '🎉✨🎉✨🎉✨🎉✨🎉✨\n✨                ✨\n🎉FELIZ CUMPLEAÑOS🎉\n✨                ✨\n🎉✨🎉✨🎉✨🎉✨🎉✨' },
      { label: 'Fuegos Artificiales', art: '🎆🎇🎆🎇🎆🎇🎆🎇🎆🎇' },
      { label: 'Trofeo', art: '🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆\n🏆                  🏆\n🏆 ¡FELICITACIONES! 🏆\n🏆                  🏆\n🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆' },
    ],
  },
];

const CATEGORIES = [
  { id: 'all', label: 'Todos', FaIcon: FaPalette },
  { id: 'love', label: 'Amor', FaIcon: FaHeart },
  { id: 'sparkle', label: 'Estrellas', FaIcon: FaStar },
  { id: 'box', label: 'Cajas', FaIcon: FaBoxOpen },
  { id: 'border', label: 'Bordes', FaIcon: FaBorderAll },
  { id: 'animals', label: 'Caritas', FaIcon: FaFaceSmile },
  { id: 'party', label: 'Fiesta', FaIcon: FaChampagneGlasses },
];

export default function GeneradorArteTexto() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [copiedIdx, setCopiedIdx] = useState(null);

  const allArts = TEXT_ARTS.flatMap(cat =>
    cat.arts.map(a => ({ ...a, category: cat.category, fullId: cat.category + '-' + a.label }))
  );

  const filtered = activeCategory === 'all'
    ? allArts
    : allArts.filter(a => a.category === activeCategory);

  const handleCopy = async (text, idx) => {
    const ok = await Clipboard.copyToClipboard(text);
    if (ok) {
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1500);
    }
  };

  return (
    <>
      <SEOHead
        lang="es"
        title="Generador de Arte de Texto: Corazones y ASCII | TextBolt"
        description="Generador de arte de texto gratuito con 39 patrones para copiar y pegar: corazones, estrellas, cajas, bordes y caritas para WhatsApp e Instagram."
        canonical="/es/generador-arte-texto"
        keywords="Generador de Arte de Texto, Arte ASCII, Copiar Arte de Texto, Corazones de Texto, Bordes de Texto, Dibujos WhatsApp, Caritas Kaomoji"
        hreflangEn="/text-art-generator"
        hreflangEs="/es/generador-arte-texto"
        schema={SCHEMA}
      />

      <section className="bg-gradient-to-br from-pink-50 via-white to-rose-50 dark:from-gray-900 dark:via-gray-950 dark:to-pink-950/20 py-6 sm:py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">Generador de Arte de Texto</span>
            <span className="text-gray-800 dark:text-gray-200 mt-1 text-lg sm:text-2xl flex items-center justify-center gap-2">
              Corazones, Estrellas, Cajas y Patrones <FaPalette className="text-pink-500 text-xl" />
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">Este <strong>generador de arte de texto</strong> reúne 39 patrones de corazones, estrellas, cajas ASCII, bordes y caritas listos para copiar y pegar en WhatsApp, Instagram y Discord.</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-3 sm:px-4 py-6 sm:py-8">

        {/* Filtro de Categorías */}
        <div className="flex flex-nowrap overflow-x-auto gap-1.5 mb-4 pb-1">
          {CATEGORIES.map(cat => {
            const CatIcon = cat.FaIcon;
            return (
              <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-bold border transition-all active:scale-95 flex items-center gap-1 ${activeCategory === cat.id ? 'bg-pink-500 text-white border-pink-500' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700'}`}>
                <CatIcon className="text-[10px]" /> {cat.label}
              </button>
            );
          })}
        </div>

        {/* Cuadrícula de Arte */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filtered.map((item) => (
            <div key={item.fullId} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-4 hover:border-pink-300 transition-all">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-pink-600 dark:text-pink-400">{item.label}</span>
                <div className="flex items-center gap-1.5">
                  <button onClick={() => handleCopy(item.art, item.fullId)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all active:scale-95 flex items-center gap-1 ${copiedIdx === item.fullId ? 'bg-emerald-500 text-white' : 'bg-pink-600 hover:bg-pink-700 text-white'}`}>
                    {copiedIdx === item.fullId ? <><FaCheck /> Copiado</> : <><FaCopy /> Copiar</>}
                  </button>
                  <button onClick={() => window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(item.art)}`, '_blank')}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-emerald-600 hover:bg-emerald-700 text-white transition-all active:scale-95 flex items-center gap-1">
                    <FaWhatsapp className="text-sm" />
                  </button>
                </div>
              </div>
              <pre className="text-sm text-gray-800 dark:text-gray-200 font-mono whitespace-pre-wrap break-all leading-relaxed select-all">{item.art}</pre>
            </div>
          ))}
        </div>

        {filtered.length === 0 && <p className="text-center text-gray-400 py-8">No se encontraron patrones en esta categoría.</p>}

        {/* Contenido SEO Extenso */}
        <div className="mt-12 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">¿Qué es un generador de arte de texto?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Un <strong>generador de arte de texto</strong> es una colección de dibujos y patrones hechos solo con caracteres: emojis, símbolos Unicode y arte ASCII que se copian y se pegan como texto normal. Esta página reúne 39 patrones en seis categorías, cada uno con su botón de copiar.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Como no son imágenes, los diseños viajan dentro del propio mensaje y se ven en cualquier app que acepte texto. Sirven para felicitar, decorar una biografía o separar secciones de un anuncio sin adjuntar archivos.
          </p>

          <img src="/images/text-art-generator.webp" alt="Generador de arte de texto con corazones estrellas y caritas para chats" width={1200} height={675} loading="lazy" className="block w-full max-w-3xl h-auto mx-auto rounded-2xl border border-gray-200 dark:border-gray-800 my-6" />

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Cómo copiar y pegar un diseño</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Filtra por categoría, pulsa Copiar en la tarjeta que te guste y pega el diseño en tu chat. El botón cambia a Copiado durante un segundo para confirmar que ya está en tu portapapeles.
          </p>
          <ol className="text-gray-600 dark:text-gray-400 space-y-2 list-decimal list-inside mt-3">
            <li>Elige una categoría arriba: Todos, Amor, Estrellas, Cajas, Bordes, Caritas o Fiesta.</li>
            <li>Pulsa Copiar en la tarjeta del diseño, o el botón verde para abrir WhatsApp con el diseño ya escrito.</li>
            <li>Pega el diseño en WhatsApp, Instagram, Discord o donde lo necesites.</li>
            <li>Si es una caja o un marco, sustituye el texto de ejemplo (HOLA MUNDO, TE QUIERO, FELIZ CUMPLEAÑOS) por el tuyo antes de enviar.</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Las seis categorías, con sus patrones</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Hay 39 patrones en total. Estos son los que encontrarás en cada categoría, para que vayas directo al que buscas:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 space-y-2 mt-3">
            <li><strong>Amor (6):</strong> corazón pequeño, línea de corazones, caja de corazones, patrón de corazón, flecha con corazón y marco de Te Quiero.</li>
            <li><strong>Estrellas (4):</strong> línea de estrellas, marco brillante, patrón de estrella y corona.</li>
            <li><strong>Cajas (5):</strong> caja doble, simple, gruesa, redondeada y con estrellas, todas con HOLA MUNDO en el centro para reemplazar.</li>
            <li><strong>Bordes (10):</strong> floral, ola, flechas, diamantes, notas musicales, fuego, rayos, línea punteada, guiones e iguales.</li>
            <li><strong>Caritas (10):</strong> gatito, osito, encogerse de hombros, tirar la mesa, poner la mesa, Lenny Face, desaprobación, feliz, triste y emocionado.</li>
            <li><strong>Fiesta (4):</strong> confeti, marco de cumpleaños, fuegos artificiales y trofeo de felicitaciones.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Ideas: dónde se usa el arte de texto</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            El uso más común es el mensaje de felicitación: un marco de cumpleaños o un trofeo dice más que un texto plano y se copia en dos toques. Los bordes funcionan como separadores en biografías de Instagram y en descripciones de servidores de Discord, donde una línea de flores o de fuego ordena el texto sin necesidad de imágenes.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Las caritas kaomoji encajan en chats informales cuando un emoji normal se queda corto, y la línea de corazones es el clásico acompañamiento de un mensaje romántico. Si quieres que un borde se repita muchas veces seguidas, pásalo por el <a href="/es/" className="text-brand font-semibold hover:underline">repetidor de texto</a> y elige cuántas copias quieres; y si buscas letras con estilo para acompañar el diseño, el <a href="/es/generador-texto-elegante" className="text-brand font-semibold hover:underline">generador de texto elegante</a> tiene 54 estilos Unicode.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Poner tus palabras dentro de una caja</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Las cajas y marcos traen un texto de ejemplo en el centro. Para personalizarlos, pega el diseño en tu chat, selecciona solo el texto central y escribe el tuyo encima, sin tocar los bordes.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            La clave es conservar la longitud total de la fila central. Si tu nombre es más corto que HOLA MUNDO, añade espacios a ambos lados para centrarlo; si es más largo, alarga también las filas de arriba y abajo con el mismo carácter del borde. Con ese ajuste, la caja mantiene su forma rectangular.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Por qué a veces se desalinea</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Los dibujos de varias filas se diseñaron pensando en fuentes monoespaciadas, donde cada carácter ocupa el mismo ancho. WhatsApp e Instagram usan fuentes proporcionales, así que una fila con muchas letras anchas se estira y la figura se deforma un poco.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Hay tres trucos prácticos. En Discord, envuelve el diseño en un bloque de código con tres acentos graves y se mostrará monoespaciado. Los bordes de una sola fila nunca se deforman, porque no dependen de alinear filas entre sí. Y antes de enviar un marco grande, míralo en tu propio chat: los emojis se dibujan distinto en Android y en iPhone, y el ancho real puede variar. Para bombardear un chat con emojis repetidos, nuestra guía de <a href="/es/blog/spam-emojis-whatsapp" className="text-brand font-semibold hover:underline">spam de emojis en WhatsApp</a> explica los tamaños que se pegan bien.
          </p>

          <p className="text-xs text-gray-400 dark:text-gray-500 mt-8">Última actualización: 14 de diciembre de 2026</p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Preguntas Frecuentes</h2>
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

        {/* Herramientas Relacionadas */}
        <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-800">
          <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-4">Herramientas Recomendadas</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { href: '/es/', icon: <FaRepeat className="text-brand" />, title: 'Repetidor de Texto', desc: 'Repite texto hasta 100K veces.' },
              { href: '/es/generador-texto-elegante', icon: <FaWandMagicSparkles className="text-amber-500" />, title: 'Texto Elegante', desc: '54 estilos Unicode.' },
              { href: '/es/generador-texto-invisible', icon: <FaGhost className="text-purple-500" />, title: 'Texto Invisible', desc: 'Caracteres en blanco.' },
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
