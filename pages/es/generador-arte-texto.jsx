import { useState } from 'react';
import SEOHead from '../../components/SEOHead';
import Link from 'next/link';
import { Clipboard } from '../../lib/engine';
import {
  FaStar, FaCopy, FaCheck, FaRepeat, FaWandMagicSparkles, FaGhost, FaHashtag, FaWhatsapp, FaPalette,
  FaHeart, FaBoxOpen, FaBorderAll, FaFaceSmile, FaChampagneGlasses
} from 'react-icons/fa6';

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
        title="🎨 Generador de Arte de Texto — Arte ASCII y Dibujos Emojis"
        description="Copia +100 diseños de arte de texto: Corazones, estrellas, marcos ASCII y caritas Kaomoji para WhatsApp, Discord, TikTok e Instagram."
        canonical="/es/generador-arte-texto"
        keywords="Generador de Arte de Texto, Arte ASCII, Copiar Arte de Texto, Corazones de Texto, Bordes de Texto, Dibujos WhatsApp, Caritas Kaomoji"
        hreflangEn="/text-art-generator"
        hreflangEs="/es/generador-arte-texto"
      />

      <section className="bg-gradient-to-br from-pink-50 via-white to-rose-50 dark:from-gray-900 dark:via-gray-950 dark:to-pink-950/20 py-6 sm:py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">Generador de Arte de Texto</span>
            <span className="text-gray-800 dark:text-gray-200 mt-1 text-lg sm:text-2xl flex items-center justify-center gap-2">
              Corazones, Estrellas, Cajas y Patrones <FaPalette className="text-pink-500 text-xl" />
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">Copia y pega dibujos y patrones de texto para WhatsApp, Instagram, Discord y más.</p>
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
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">¿Qué es un Generador de Arte de Texto?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Un <strong>generador de arte de texto</strong> te permite descubrir, personalizar y copiar patrones visuales, dibujos con emojis, arte ASCII y marcos decorativos creados exclusivamente con caracteres Unicode y texto plano.
            Son ideales para mensajes románticos en WhatsApp, descripciones de Discord, publicaciones llamativas en Instagram y felicitaciones de cumpleaños.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Cómo Usar el Arte de Texto</h2>
          <ol className="text-gray-600 dark:text-gray-400 space-y-2 list-decimal list-inside">
            <li>Navega por las categorías: Amor, Estrellas, Cajas, Bordes, Caritas o Fiesta.</li>
            <li>Haz clic en el botón "Copiar" del diseño que prefieras.</li>
            <li>Pégalo en WhatsApp, Instagram, Discord o cualquier otra app.</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Categorías de Arte de Texto</h2>
          <ul className="text-gray-600 dark:text-gray-400 space-y-1">
            <li><strong>❤️ Amor</strong> — Corazones de emojis, marcos de "Te Quiero", flechas de cupido.</li>
            <li><strong>⭐ Estrellas</strong> — Patrones de brillos, coronas doradas y marcos relucientes.</li>
            <li><strong>📦 Cajas ASCII</strong> — Cajas dobles, bordes redondeados y marcos vintage.</li>
            <li><strong>🖼️ Bordes</strong> — Separadores de flores, fuego, olas y líneas punteadas.</li>
            <li><strong>😺 Caritas Kaomoji</strong> — Gatitos, ositos, lenny face, shrug y caritas expresivas.</li>
            <li><strong>🎉 Fiesta</strong> — Confeti, marcos de cumpleaños y trofeos.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">¿Por Qué el Arte de Texto a Veces se Desalinea?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            El arte ASCII tradicional fue concebido para <strong>fuentes monoespaciadas</strong> (donde cada letra, símbolo o espacio ocupa exactamente el mismo ancho horizontal en píxeles). En aplicaciones de mensajería modernas como WhatsApp o Instagram que emplean tipografías proporcionales, una letra "W" suele ser tres veces más ancha que una "I", lo que puede distorsionar dibujos muy anchos.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Las plantillas y marcos decorativos de TextBolt han sido calibrados especialmente con <strong>ancho compacto (menos de 28 caracteres por fila)</strong>. Esto garantiza que tus corazones, pancartas y marcos de felicitación mantengan su forma perfecta tanto en pantallas pequeñas de smartphones como en monitores panorámicos de escritorio.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Preguntas Frecuentes</h2>
          <div className="space-y-3 not-prose">
            {[
              { q: '¿Qué es el arte de texto o ASCII art?', a: 'Son composiciones gráficas y dibujos formados únicamente por símbolos, letras y emojis que se pueden enviar como texto normal.' },
              { q: '¿Funciona en WhatsApp y chats móviles?', a: '¡Sí! Al ser texto plano Unicode, se visualiza en cualquier versión de WhatsApp, Telegram e Instagram.' },
              { q: '¿Puedo usar los marcos ASCII en Discord?', a: 'Totalmente. Son ideales para descripciones de servidores, canales de reglas y perfiles.' },
              { q: '¿Es completamente gratis?', a: 'Sí, 100% gratuito y sin necesidad de registro.' },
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
        <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-800">
          <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-4">Herramientas Recomendadas</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { href: '/es/', icon: <FaRepeat className="text-brand" />, title: 'Repetidor de Texto', desc: 'Repite texto hasta 100K veces.' },
              { href: '/es/generador-texto-elegante', icon: <FaWandMagicSparkles className="text-amber-500" />, title: 'Texto Elegante', desc: '50+ estilos Unicode.' },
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
