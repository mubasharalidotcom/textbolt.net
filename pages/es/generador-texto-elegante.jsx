import { useState, useMemo } from 'react';
import SEOHead from '../../components/SEOHead';
import Link from 'next/link';
import { FancyFonts, Clipboard } from '../../lib/engine';
import {
  FaWandMagicSparkles, FaCopy, FaCheck, FaMagnifyingGlass,
  FaGhost, FaHashtag, FaRepeat, FaWhatsapp, FaPaintbrush, FaPenFancy,
  FaFaceGrinTongueWink, FaFont, FaBoxOpen, FaBookOpen
} from 'react-icons/fa6';

const CATEGORIES = [
  { id: 'all', label: 'Todos los Estilos', FaIcon: FaWandMagicSparkles },
  { id: 'basic', label: 'Básicos', FaIcon: FaFont },
  { id: 'decorative', label: 'Decorativos', FaIcon: FaPaintbrush },
  { id: 'fun', label: 'Divertidos', FaIcon: FaFaceGrinTongueWink },
  { id: 'typographic', label: 'Tipográficos', FaIcon: FaPenFancy },
  { id: 'special', label: 'Especiales', FaIcon: FaBoxOpen },
];

const EXTRA_STYLES = [
  { name: 'Cursiva con Estrellas', category: 'decorative', transform: (text) => '✨' + FancyFonts.applyStyleByName(text, 'Script / Cursive') + '✨' },
  { name: 'Cursiva con Corazones', category: 'decorative', transform: (text) => '💕' + FancyFonts.applyStyleByName(text, 'Script / Cursive') + '💕' },
  { name: 'Corazones Intercalados', category: 'fun', transform: (text) => text.split('').join('❤️') },
  { name: 'Estrellas Intercaladas', category: 'fun', transform: (text) => text.split('').join('✨') },
  { name: 'Fuego Intercalado', category: 'fun', transform: (text) => text.split('').join('🔥') },
  { name: 'Marcos Elegantes', category: 'decorative', transform: (text) => '꧁' + text + '꧂' },
  { name: 'Corchetes Gruesos', category: 'special', transform: (text) => '【' + text + '】' },
  { name: 'Estilo Japonés', category: 'special', transform: (text) => '「 ' + text + ' 」' },
  { name: 'Borde de Flechas', category: 'special', transform: (text) => '»»-----------► ' + text + ' ◄-----------««' },
  { name: 'Borde Punteado', category: 'special', transform: (text) => '░▒▓█ ' + text + ' █▓▒░' },
  { name: 'Corchetes Puntiagudos', category: 'decorative', transform: (text) => '༺ ' + text + ' ༻' },
  { name: 'Luna y Estrellas', category: 'fun', transform: (text) => '☾ ' + text + ' ☽' },
  { name: 'Lazos y Cintas', category: 'decorative', transform: (text) => '୨୧・' + text + '・୨୧' },
  { name: 'Aplausos', category: 'fun', transform: (text) => text.split(' ').join(' 👏 ') + ' 👏' },
  { name: 'Espaciado Amplio', category: 'typographic', transform: (text) => text.split('').join(' ') },
  { name: 'Invertido', category: 'fun', transform: (text) => Array.from(text).reverse().join('') },
  { name: 'Boca Abajo (Alt)', category: 'fun', transform: (text) => { const map = {'a':'ɐ','b':'q','c':'ɔ','d':'p','e':'ǝ','f':'ɟ','g':'ƃ','h':'ɥ','i':'ᴉ','j':'ɾ','k':'ʞ','l':'l','m':'ɯ','n':'u','o':'o','p':'d','q':'b','r':'ɹ','s':'s','t':'ʇ','u':'n','v':'ʌ','w':'ʍ','x':'x','y':'ʎ','z':'z','A':'∀','B':'q','C':'Ɔ','D':'p','E':'Ǝ','F':'Ⅎ','G':'⅁','H':'H','I':'I','J':'ſ','K':'ʞ','L':'˥','W':'M','N':'N','O':'O','P':'Ԁ','Q':'Q','R':'ɹ','S':'S','T':'⊥','U':'∩','V':'Λ','W':'M','X':'X','Y':'⅄','Z':'Z'}; return Array.from(text).map(c => map[c] || c).reverse().join(''); } },
];

export default function GeneradorTextoElegante() {
  const [input, setInput] = useState('TextBolt');
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [copiedSelected, setCopiedSelected] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState(0);

  const allStyles = useMemo(() => {
    const builtIn = FancyFonts.getStyleCatalog().map(s => ({
      name: s.name,
      category: s.category,
      text: FancyFonts.applyStyle(input || 'TextBolt', s.index),
      index: s.index,
      isBuiltIn: true,
    }));
    const extra = EXTRA_STYLES.map((s, i) => ({
      name: s.name,
      category: s.category,
      text: s.transform(input || 'TextBolt'),
      index: builtIn.length + i,
      isBuiltIn: false,
    }));
    return [...builtIn, ...extra];
  }, [input]);

  const filteredStyles = useMemo(() => {
    let styles = allStyles;
    if (activeCategory !== 'all') styles = styles.filter(s => s.category === activeCategory);
    if (search) styles = styles.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));
    return styles;
  }, [allStyles, activeCategory, search]);

  const categoryCounts = useMemo(() => {
    const counts = { all: allStyles.length };
    allStyles.forEach(s => { counts[s.category] = (counts[s.category] || 0) + 1; });
    return counts;
  }, [allStyles]);

  const selectedOutput = allStyles[selectedStyle]?.text || '';

  const handleCopy = async (text, index) => {
    const ok = await Clipboard.copyToClipboard(text);
    if (ok) {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1500);
    }
  };

  const handleCopySelected = async () => {
    const ok = await Clipboard.copyToClipboard(selectedOutput);
    if (ok) {
      setCopiedSelected(true);
      setTimeout(() => setCopiedSelected(false), 1500);
    }
  };

  const handleWhatsAppSelected = () => {
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(selectedOutput)}`;
    window.open(url, '_blank');
  };

  const faqs = [
    { q: '¿Qué es un generador de texto elegante?', a: 'Convierte texto normal en caracteres Unicode con aspecto de otra fuente. Escribes tu texto, eliges uno de los 54 estilos, lo copias y lo pegas en una bio, un nombre, un pie de foto o un chat. El resultado es texto real, no una imagen, así que conserva su estilo al pegarlo.' },
    { q: '¿Este generador de texto elegante es gratis?', a: 'Sí. Los 54 estilos son gratis, sin registro y sin límite de conversiones. Todo funciona en tu navegador, así que tu texto no se envía a ningún servidor.' },
    { q: '¿Funciona el texto elegante en Instagram y WhatsApp?', a: 'Sí, en el nombre para mostrar, la bio, los pies de foto, los estados y los mensajes. No funciona en el nombre de usuario con @, porque solo admite letras, números y guiones bajos normales. Si un estilo decorativo se ve roto en un teléfono antiguo, cambia a Negrita o Cursiva.' },
    { q: '¿Puedo usar texto elegante para mi nombre en un juego?', a: 'Sí. El Gótico, la Burbuja y los estilos con marcos o corchetes son populares en Free Fire, BGMI y PUBG. Mantén el nombre corto y evita demasiados símbolos, porque tus compañeros aún deben poder buscarte y escribir tu nombre.' },
    { q: '¿Por qué la ñ y las vocales con acento se quedan normales?', a: 'Unicode solo incluye versiones estilizadas de las letras de la A a la Z sin acentos. La ñ, á, é, í, ó, ú y los signos ¡ y ¿ no tienen equivalente decorativo, así que permanecen en la fuente normal dentro del texto estilizado. Es normal y le pasa a todos los generadores de este tipo.' },
    { q: '¿Por qué los números se quedan normales en algunos estilos?', a: 'Unicode solo incluye dígitos estilizados para algunos alfabetos. Negrita, Monoespaciado y Ancho completo sí los tienen, así que 101 se convierte en 𝟭𝟬𝟭. Cursiva, Caligrafía y Gótico no, por lo que los números quedan en la fuente normal.' },
    { q: '¿Encontrarán mi perfil si mi bio está en texto elegante?', a: 'Los buscadores y la búsqueda dentro de las apps coinciden con letras normales, así que una bio escrita solo con caracteres elegantes no aparecerá en búsquedas normales. Deja tu nombre o tu palabra clave principal en texto normal en alguna parte de la bio y usa el texto elegante como decoración.' },
    { q: '¿Qué es el texto Zalgo o glitch?', a: 'El Zalgo apila pequeñas marcas combinantes encima y debajo de cada letra y crea un aspecto corrupto y distorsionado. Esta página tiene versiones suave y fuerte. Algunas apps recortan esas marcas, así que el Zalgo fuerte puede romperse o verse distinto al pegarlo. Pruébalo antes en la app de destino.' },
  ];

  const fancySchemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Generador de Texto Elegante",
      "url": "https://textbolt.net/es/generador-texto-elegante",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Any",
      "inLanguage": "es",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      "dateModified": "2026-12-14",
      "description": "Convierte texto en 54 fuentes Unicode elegantes: negrita, cursiva, gótico, burbuja, Zalgo y versalitas."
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
        title="Generador de texto elegante gratis: 54 fuentes bonitas"
        description="Usa este generador de texto elegante gratis para convertir tu texto en 54 fuentes Unicode. Copia y pega negrita, cursiva, gótico y burbuja donde quieras."
        canonical="/es/generador-texto-elegante"
        keywords="Generador de Texto Elegante, Fuentes Bonitas, Letras Bonitas, Conversor de Letras, Fuentes para Instagram, Nombres para Free Fire, Fuentes Unicode"
        schema={fancySchemas}
        hreflangEn="/fancy-text-generator"
        hreflangEs="/es/generador-texto-elegante"
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-amber-50 via-white to-orange-50 dark:from-gray-900 dark:via-gray-950 dark:to-amber-950/20 py-6 sm:py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Generador de Texto Elegante</span>
            <span className="block text-gray-800 dark:text-gray-200 mt-1 text-lg sm:text-2xl">54 estilos de fuentes Unicode para copiar</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">Este <strong>generador de texto elegante</strong> gratis convierte tu texto en 54 fuentes Unicode. Escribe, elige un estilo, copia y pega donde quieras. Sin registro.</p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-3 sm:px-4 py-6 sm:py-8">

        {/* Input + Vista Previa Seleccionada */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 p-4 sm:p-6 mb-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Tu Texto</label>
              <input type="text" value={input} onChange={e => setInput(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-base focus:ring-2 focus:ring-amber-500 transition-all"
                placeholder="Escribe tu texto aquí..." />
              {/* Frases rápidas */}
              <div className="flex flex-nowrap overflow-x-auto gap-1.5 mt-2 pb-1">
                {['Te Quiero ❤️','¡Feliz Cumpleaños! 🎂','Buenos Días ☀️','URGENTE 🚨','Eres El Mejor 🌟'].map(p => (
                  <button key={p} onClick={() => setInput(p)}
                    className="flex-shrink-0 px-2.5 py-1 rounded-full text-[11px] font-medium bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:bg-amber-100 transition-all active:scale-95 whitespace-nowrap">{p}</button>
                ))}
              </div>
            </div>
            {/* Vista Previa Seleccionada */}
            <div className="bg-gray-50 dark:bg-gray-800/60 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Vista Previa ({allStyles[selectedStyle]?.name || 'Por defecto'})</label>
              <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-4 min-h-[80px] shadow-inner flex items-center">
                <p className="text-xl text-gray-800 dark:text-gray-200 break-all select-all font-mono">{selectedOutput}</p>
              </div>
              <div className="flex gap-2 mt-2">
                <button onClick={handleCopySelected}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-medium text-sm transition-all active:scale-95 ${copiedSelected ? 'bg-emerald-600 text-white' : 'bg-amber-500 hover:bg-amber-600 text-white'}`}>
                  {copiedSelected ? <><FaCheck /> ¡Copiado!</> : <><FaCopy /> Copiar Estilo</>}
                </button>
                <button onClick={handleWhatsAppSelected}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-medium text-sm bg-emerald-600 hover:bg-emerald-700 text-white transition-all active:scale-95">
                  <FaWhatsapp className="text-base" /> WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Filtro de Categorías */}
        <div className="flex flex-nowrap overflow-x-auto gap-1.5 mb-4 pb-1">
          {CATEGORIES.map(cat => {
            const CatIcon = cat.FaIcon;
            return (
              <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-bold transition-all active:scale-95 border flex items-center gap-1 ${activeCategory === cat.id ? 'bg-amber-500 text-white border-amber-500' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700'}`}>
                <CatIcon className="text-[10px]" /> {cat.label} <span className="ml-1 opacity-70">{categoryCounts[cat.id] || 0}</span>
              </button>
            );
          })}
        </div>

        {/* Buscador */}
        <div className="relative mb-4">
          <FaMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-amber-500"
            placeholder="Buscar estilos de fuentes..." />
        </div>

        {/* Lista de Estilos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {filteredStyles.map((s) => (
            <div key={s.index} onClick={() => setSelectedStyle(s.index)}
              className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${selectedStyle === s.index ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-400 shadow-sm' : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 hover:border-amber-300'}`}>
              <div className="flex-1 min-w-0 mr-2 overflow-hidden">
                <p className="text-[11px] font-bold text-amber-600 dark:text-amber-400 mb-0.5">{s.name}</p>
                <p className="text-sm text-gray-800 dark:text-gray-200 break-all font-mono truncate">{s.text}</p>
              </div>
              <button onClick={(e) => { e.stopPropagation(); handleCopy(s.text, s.index); }}
                className={`flex-shrink-0 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all active:scale-95 ${copiedIndex === s.index ? 'bg-emerald-500 text-white' : 'bg-amber-500 hover:bg-amber-600 text-white'}`}>
                {copiedIndex === s.index ? <FaCheck /> : <FaCopy />}
              </button>
            </div>
          ))}
        </div>

        {filteredStyles.length === 0 && (
          <p className="text-center text-gray-400 py-8">No se encontraron estilos para esta búsqueda.</p>
        )}

        {/* Contenido SEO Extenso */}
        <div className="mt-12 prose prose-gray dark:prose-invert max-w-none">
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-6">Última actualización: 14 de diciembre de 2026</p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">¿Qué es un generador de texto elegante?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Un <strong>generador de texto elegante</strong> convierte las letras normales en caracteres Unicode con
            aspecto de otra fuente, listos para copiar y pegar. No se instala nada y no se crea ninguna imagen. El
            resultado es texto real, así que se pega en bios de Instagram, mensajes de WhatsApp, apodos de Discord,
            pies de foto de TikTok y perfiles de juegos igual que el texto normal. TextBolt incluye 54 estilos en
            cinco grupos: Básicos, Decorativos, Divertidos, Tipográficos y Especiales.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            La gente lo usa sobre todo para tres cosas: que un nombre o una bio destaque, dar estilo a un mensaje
            corto antes de enviarlo y crear un nombre de jugador con símbolos. Si en lugar de dar estilo una vez
            quieres enviar la misma palabra muchas veces, el <a href="/es/" className="text-brand font-semibold hover:underline">repetidor de texto</a> de
            nuestra página principal hace ese trabajo.
          </p>

          <img src="/images/fancy-text-generator.webp" alt="Generador de texto elegante con fuentes Unicode en negrita cursiva y gótico" width="1200" height="630" loading="lazy" className="block w-full max-w-3xl h-auto mx-auto rounded-2xl border border-gray-200 dark:border-gray-800 my-6" />

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Cómo usar este generador de texto elegante</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Escribe tu texto una vez y todos los estilos se actualizan al instante. No hay botón de generar ni
            registro.
          </p>
          <ol className="text-gray-600 dark:text-gray-400 space-y-2 list-decimal list-inside mt-3">
            <li><strong>Escribe o pega tu texto</strong> en el campo de arriba. El texto corto funciona mejor: un nombre, una línea de bio o un pie de foto. Los botones de frases rápidas rellenan mensajes comunes como &quot;¡Feliz Cumpleaños!&quot; para probar estilos enseguida.</li>
            <li><strong>Acota la lista.</strong> Usa las pestañas de categorías (Básicos, Decorativos, Divertidos, Tipográficos, Especiales) o busca por nombre de estilo, por ejemplo &quot;gótico&quot; o &quot;burbuja&quot;. Cada pestaña muestra cuántos estilos contiene.</li>
            <li><strong>Haz clic en cualquier tarjeta de estilo</strong> para cargarla en la vista previa de arriba, donde puedes leerla en tamaño grande antes de copiarla.</li>
            <li><strong>Cópialo.</strong> Usa el icono de copiar de la tarjeta o el botón &quot;Copiar Estilo&quot; bajo la vista previa. El botón de WhatsApp abre WhatsApp con el texto ya rellenado.</li>
            <li><strong>Pégalo</strong> en tu bio, campo de nombre, pie de foto o chat. Si un estilo se ve roto en una app, prueba un estilo básico como Negrita, que se muestra bien en casi todas partes.</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Ejemplos de texto elegante para copiar</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Aquí está el mismo texto, &quot;Feliz Cumpleaños&quot;, en ocho de los estilos de arriba. Son las salidas exactas
            que produce la herramienta, así que lo que ves aquí es lo que pegarás. Fíjate en la ñ: se queda normal en
            todos los estilos, porque Unicode no tiene una ñ decorativa.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 not-prose mt-4">
            {[
              { name: 'Negrita', example: '𝗙𝗲𝗹𝗶𝘇 𝗖𝘂𝗺𝗽𝗹𝗲𝗮ñ𝗼𝘀', use: 'Bios, títulos y énfasis' },
              { name: 'Caligrafía', example: '𝐹𝑒𝓁𝒾𝓏 𝒞𝓊𝓂𝓅𝓁𝑒𝒶ñ𝑜𝓈', use: 'Nombres y bios decorativas' },
              { name: 'Gótico', example: '𝔉𝔢𝔩𝔦𝔷 ℭ𝔲𝔪𝔭𝔩𝔢𝔞ñ𝔬𝔰', use: 'Nombres en juegos y texto dramático' },
              { name: 'Burbuja', example: 'Ⓕⓔⓛⓘⓩ Ⓒⓤⓜⓟⓛⓔⓐñⓞⓢ', use: 'Perfiles divertidos y pies de foto' },
              { name: 'Versalitas', example: 'Fᴇʟɪᴢ Cᴜᴍᴘʟᴇᴀñᴏs', use: 'Aspecto limpio y ordenado en el perfil' },
              { name: 'Ancho completo', example: 'Ｆｅｌｉｚ Ｃｕｍｐｌｅａñｏｓ', use: 'Texto ancho y espaciado' },
              { name: 'Monoespaciado', example: '𝙵𝚎𝚕𝚒𝚣 𝙲𝚞𝚖𝚙𝚕𝚎𝚊ñ𝚘𝚜', use: 'Perfiles de tecnología y código' },
              { name: 'Doble trazo', example: '𝔽𝕖𝕝𝕚𝕫 ℂ𝕦𝕞𝕡𝕝𝕖𝕒ñ𝕠𝕤', use: 'Contornos y nombres estilo matemático' },
            ].map(s => (
              <div key={s.name} className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-3 border border-amber-100 dark:border-amber-800">
                <p className="font-bold text-amber-800 dark:text-amber-300 text-sm">{s.name}</p>
                <p className="text-lg text-gray-800 dark:text-gray-200 font-mono mt-1">{s.example}</p>
                <p className="text-[11px] text-amber-600 dark:text-amber-400 mt-1">{s.use}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-4">
            Además de los estilos de letras, los grupos Decorativos y Especiales añaden marcos y símbolos alrededor
            de tu texto, como estrellas, corazones, corchetes y bordes. Esos vienen bien para nombres en juegos,
            porque los símbolos hacen que un nombre común se distinga de todos los demás que lo usan.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">¿Qué estilo funciona mejor en cada sitio?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Lo decide la legibilidad. Cuanto más sencillo es el estilo, en más sitios sobrevive y más fácil se lee en
            tamaños pequeños.
          </p>
          <ul className="text-gray-600 dark:text-gray-400 space-y-2 mt-3">
            <li><strong>Bio y nombre para mostrar en Instagram:</strong> Caligrafía, Versalitas y Negrita son los favoritos. Nuestra guía de <a href="/es/blog/texto-elegante-instagram" className="text-brand font-semibold hover:underline">texto elegante para Instagram</a> repasa ejemplos de bios línea por línea.</li>
            <li><strong>Estado e información de WhatsApp:</strong> Negrita y Cursiva se leen con claridad en pantallas pequeñas. Los estilos muy decorativos pueden verse desordenados en la lista de estados.</li>
            <li><strong>Nombres en juegos (Free Fire, BGMI, PUBG):</strong> Gótico, Burbuja y los estilos con corchetes o bordes del grupo Especiales. Mantén el nombre corto, porque los nombres cargados de símbolos cuestan de buscar y de añadir para tus compañeros.</li>
            <li><strong>Apodo y nombres de servidor en Discord:</strong> casi cualquier estilo funciona, incluido el Zalgo. Los dueños de servidores deberían dejar los nombres de canales en texto normal para que los miembros los encuentren.</li>
            <li><strong>Nombres en blanco o invisibles:</strong> las letras elegantes siguen siendo visibles. Para un nombre que parezca vacío, usa el <a href="/es/generador-texto-invisible" className="text-brand font-semibold hover:underline">generador de texto invisible</a>.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Cómo funcionan en realidad las fuentes Unicode</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            No son archivos de fuente. Unicode, el estándar de caracteres que usa cada teléfono y ordenador, ya
            contiene versiones estilizadas del alfabeto, sobre todo en el bloque de símbolos alfanuméricos
            matemáticos. Esta herramienta cambia cada letra que escribes por su gemela estilizada: una &quot;A&quot; normal se
            convierte en 𝗔 en Negrita o en 𝒜 en Caligrafía. Como los caracteres forman parte del estándar, el
            dispositivo que los recibe los dibuja con sus propias fuentes integradas. Por eso el texto conserva su
            estilo al pegarlo, sin descargar nada.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Algunos estilos se construyen de otra manera. El tachado, el subrayado y el Zalgo añaden pequeñas marcas
            combinantes sobre cada letra. Los estilos con marco envuelven tu texto en símbolos. Ambos se pegan como
            texto plano.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Límites y errores comunes</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            El texto elegante tiene límites reales, y conocerlos ahorra mucho prueba y error.
          </p>
          <ul className="text-gray-600 dark:text-gray-400 space-y-2 mt-3">
            <li><strong>Los nombres de usuario suelen rechazarlo.</strong> El nombre con @ en Instagram, TikTok y la mayoría de juegos solo acepta letras, números y guiones bajos normales. Pon el texto elegante en el nombre para mostrar y en la bio.</li>
            <li><strong>La ñ y los acentos no existen en estos estilos.</strong> Unicode no incluye versiones decorativas de ñ, á, é, í, ó, ú ni de los signos ¡ y ¿, así que quedan en la fuente normal dentro del texto estilizado. Si tu nombre lleva ñ, se notará la mezcla; los estilos Básicos la disimulan mejor que los decorativos.</li>
            <li><strong>Los números tampoco existen en todos los estilos.</strong> Negrita, Monoespaciado, Ancho completo y algunos más incluyen dígitos estilizados. Cursiva, Caligrafía y Gótico no, así que &quot;Sala 101&quot; queda como 𝘚𝘢𝘭𝘢 101 con números normales. Si el número importa, elige un estilo con dígitos.</li>
            <li><strong>La búsqueda no lo encontrará.</strong> Una bio escrita entera con letras elegantes no coincide con búsquedas normales, ni en Instagram ni en Google. Deja tu palabra clave o tu nombre principal en texto normal en alguna parte de la bio.</li>
            <li><strong>Los lectores de pantalla sufren.</strong> El software de asistencia suele leer estos caracteres por su nombre técnico, como &quot;A mayúscula matemática en negrita&quot;. Nunca pongas datos de contacto, precios o instrucciones solo en texto elegante.</li>
            <li><strong>El texto largo se vuelve difícil de leer.</strong> Una línea estilizada se ve bien. Un párrafo entero en Gótico o Zalgo cuesta de leer, y algunas apps recortan o aplanan las marcas combinantes, lo que puede romper el Zalgo por completo.</li>
            <li><strong>Los dispositivos antiguos pueden mostrar cuadros.</strong> Teléfonos muy viejos o apps poco comunes a veces no tienen un glifo y muestran un cuadro vacío. Los estilos Básicos son la opción más segura.</li>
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
        <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-800">
          <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-4">Herramientas y Artículos Relacionados</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { href: '/es/', icon: <FaRepeat className="text-brand" />, title: 'Repetidor de Texto', desc: 'Repite texto hasta 100K veces.' },
              { href: '/es/generador-texto-invisible', icon: <FaGhost className="text-purple-500" />, title: 'Texto Invisible', desc: 'Caracteres en blanco.' },
              { href: '/es/contador-de-caracteres', icon: <FaHashtag className="text-blue-500" />, title: 'Contador de Caracteres', desc: 'Cuenta letras y palabras.' },
              { href: '/es/blog/texto-elegante-instagram', icon: <FaBookOpen className="text-emerald-500" />, title: 'Fuentes para Instagram', desc: 'Guía: Cómo usar fuentes en Instagram.' },
              { href: '/es/blog/generador-nombres-free-fire', icon: <FaBookOpen className="text-emerald-500" />, title: 'Nombres Free Fire', desc: 'Guía: +1000 ideas con símbolos.' },
              { href: '/es/blog/nombres-estilo-bgmi', icon: <FaBookOpen className="text-emerald-500" />, title: 'Nombres Estilo BGMI', desc: 'Guía: Símbolos y fuentes en tendencia.' },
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
