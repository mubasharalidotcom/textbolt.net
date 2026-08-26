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

  const fancySchemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Generador de Texto Elegante",
      "url": "https://textbolt.net/es/generador-texto-elegante",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "All",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "EUR" },
      "description": "Convierte texto normal en más de 50 fuentes Unicode elegantes: Negrita, Cursiva, Gótico, Círculos, Burbuja, Zalgo y Versalitas."
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://textbolt.net/es/" },
        { "@type": "ListItem", "position": 2, "name": "Generador de Texto Elegante", "item": "https://textbolt.net/es/generador-texto-elegante" }
      ]
    }
  ];

  return (
    <>
      <SEOHead
        lang="es"
        title="✨ Generador de Texto Elegante — +50 Fuentes Bonitas Online"
        description="Convierte texto en +50 fuentes bonitas: Negrita, Cursiva, Gótico y Burbuja. Copia al instante para Instagram, WhatsApp, TikTok y Free Fire."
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
            <span className="block text-gray-800 dark:text-gray-200 mt-1 text-lg sm:text-2xl">Más de 50 Estilos de Fuentes Unicode ✨</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">Escribe texto, selecciona tu estilo favorito y cópialo al instante. Gratis y sin registro.</p>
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
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">¿Qué es un Generador de Texto Elegante?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Un <strong>generador de texto elegante</strong> (o conversor de fuentes bonitas) es una herramienta online gratuita que transforma el texto ordinario en tipografías estilizadas mediante caracteres Unicode especiales.
            En lugar de instalar fuentes externas en tu dispositivo, el generador aprovecha los bloques tipográficos del estándar Unicode (Negrita matemática, Cursiva, Gótico, Versalitas, Símbolos circulares y Burbujas). Al ser caracteres de texto reales y no imágenes, funcionan en todas partes: biografías de Instagram, estados de WhatsApp, publicaciones de Facebook, perfiles de Twitter/X y nicks de videojuegos como Free Fire y PUBG.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Cómo Usar el Generador de Fuentes Bonitas</h2>
          <ol className="text-gray-600 dark:text-gray-400 space-y-2 list-decimal list-inside">
            <li><strong>Escribe tu texto</strong> en el campo de entrada superior — tu nombre, frase para bio o publicación.</li>
            <li><strong>Explora más de 50 estilos</strong> — revisa las categorías Básicos, Decorativos, Divertidos o Tipográficos.</li>
            <li><strong>Haz clic en "Copiar"</strong> en el estilo que más te guste.</li>
            <li><strong>Pega donde quieras</strong> — en tu biografía de Instagram, chat de WhatsApp o perfil de juego.</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Estilos de Fuentes Populares Disponibles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 not-prose mt-4">
            {[
              { name: 'Negrita (Bold)', example: '𝗧𝗲𝘅𝘁𝗕𝗼𝗹𝗱', use: 'Biografías de Instagram, títulos y énfasis' },
              { name: 'Cursiva (Italic)', example: '𝘛𝘦𝘹𝘵𝘉𝘰𝘭𝘥', use: 'Perfiles elegantes y descripciones estéticas' },
              { name: 'Caligrafía (Script / Cursive)', example: '𝒯𝑒𝓍𝓉𝐵𝑜𝓁𝒹', use: 'Nombres decorativos y cartas románticas' },
              { name: 'Gótico (Fraktur)', example: '𝔗𝔢𝔰𝔱𝔅𝔬𝔩𝔡', use: 'Nombres en juegos y estilo dramático' },
              { name: 'Burbuja / Círculos', example: 'Ⓣⓔⓢ𝑡', use: 'Perfiles divertidos y juveniles' },
              { name: 'Versalitas (Small Caps)', example: 'ᴛᴇxᴛʙᴏʟᴅ', use: 'Estilo limpio, profesional y minimalista' },
              { name: 'Monoespaciado (Monospace)', example: '𝚝𝚎𝚡𝚝𝚋𝚘𝚕𝚍', use: 'Aspecto de código y tecnología' },
              { name: 'Zalgo / Glitch', example: 'T̛e̋x̋t̋', use: 'Efectos terroríficos, estéticos y memes' },
            ].map(s => (
              <div key={s.name} className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-3 border border-amber-100 dark:border-amber-800">
                <p className="font-bold text-amber-800 dark:text-amber-300 text-sm">{s.name}</p>
                <p className="text-lg text-gray-800 dark:text-gray-200 font-mono mt-1">{s.example}</p>
                <p className="text-[11px] text-amber-600 dark:text-amber-400 mt-1">{s.use}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">¿Cómo Funcionan las Fuentes Unicode en Realidad?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Cuando utilizas esta herramienta, no estás instalando un archivo de tipografía tradicional (.ttf o .woff) ni alterando las hojas de estilo CSS. Lo que hace TextBolt es mapear cada letra ordinaria de tu teclado al bloque de <strong>Símbolos Alfanuméricos Matemáticos de Unicode</strong> (U+1D400 a U+1D7FF).
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Dado que estos caracteres están integrados directamente en el estándar global Unicode universal, se muestran de forma idéntica en cualquier dispositivo moderno, sin importar si el lector tiene una fuente especial instalada o si navega desde un iPhone, un terminal Android o un ordenador de sobremesa.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Buenas Prácticas de Accesibilidad y Diseño</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose mb-6">
            <div className="bg-amber-50/60 dark:bg-amber-950/20 p-4 rounded-xl border border-amber-200 dark:border-amber-800">
              <h3 className="font-bold text-amber-900 dark:text-amber-300 text-sm mb-1.5">Uso Estratégico en Títulos</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                Utiliza las fuentes estilizadas principalmente en nombres, títulos cortos, llamadas a la acción y biografías. Evita escribir párrafos enteros en fuentes decorativas densas para no cansar la vista de tus seguidores.
              </p>
            </div>
            <div className="bg-amber-50/60 dark:bg-amber-950/20 p-4 rounded-xl border border-amber-200 dark:border-amber-800">
              <h3 className="font-bold text-amber-900 dark:text-amber-300 text-sm mb-1.5">Compatibilidad con Lectores de Pantalla</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                Los lectores de pantalla para personas con discapacidad visual leen estos glifos con su descripción técnica (por ejemplo, "A mayúscula matemática en negrita"). Mantén la información de contacto crítica en texto estándar.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">¿Dónde Puedes Usar el Texto Elegante?</h2>
          <ul className="text-gray-600 dark:text-gray-400 space-y-1">
            <li><strong>Instagram</strong> — Biografías, pies de foto, nombres para mostrar y comentarios.</li>
            <li><strong>WhatsApp</strong> — Estados, información de perfil y nombres de grupos.</li>
            <li><strong>TikTok</strong> — Nombre para mostrar, descripción y comentarios.</li>
            <li><strong>Discord</strong> — Nombres de usuario, nombres de canales y apodos de servidor.</li>
            <li><strong>Videojuegos</strong> — Free Fire, BGMI, PUBG Mobile, Valorant y Roblox.</li>
            <li><strong>Twitter/X y Facebook</strong> — Publicaciones, nombres y biografías.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Preguntas Frecuentes</h2>
          <div className="space-y-3 not-prose">
            {[
              { q: '¿Funcionan las fuentes bonitas en todos los teléfonos?', a: '¡Sí! Al tratarse de caracteres Unicode oficiales, se visualizan correctamente en Android, iPhone, iPad, Windows y Mac.' },
              { q: '¿Instagram puede banearme por usar fuentes elegantes?', a: 'No. El texto Unicode es completamente legal y soportado por Instagram. Millones de creadores lo usan en sus biografías a diario.' },
              { q: '¿Puedo usar texto elegante en mi nombre de usuario (@handle)?', a: 'No. Los nombres de usuario @handle solo admiten letras y números estándar. Debes colocarlo en el campo "Nombre para mostrar" o en la "Biografía".' },
              { q: '¿Es 100% gratis este generador?', a: 'Sí, totalmente gratis, sin registros, sin anuncios invasivos y sin límites de generación.' },
              { q: '¿Qué es el texto Zalgo o Glitch?', a: 'Es un efecto que superpone marcas diacríticas arriba y abajo de las letras, creando una apariencia misteriosa y distorsionada.' },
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
