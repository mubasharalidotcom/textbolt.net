import { useState, useMemo } from 'react';
import SEOHead from '../../components/SEOHead';
import Link from 'next/link';
import { Clipboard } from '../../lib/engine';
import {
  FaHashtag, FaCopy, FaCheck, FaFileArrowDown, FaRepeat,
  FaWandMagicSparkles, FaGhost
} from 'react-icons/fa6';

export default function ContadorDeCaracteres() {
  const [text, setText] = useState('');
  const [trimSpaces, setTrimSpaces] = useState(false);
  const [ignoreBreaks, setIgnoreBreaks] = useState(false);
  const [normalizeSpacing, setNormalizeSpacing] = useState(false);
  const [copied, setCopied] = useState(false);

  const processedText = useMemo(() => {
    let t = text;
    if (trimSpaces) t = t.replace(/^\s+|\s+$/gm, '');
    if (ignoreBreaks) t = t.replace(/[\r\n]+/g, ' ');
    if (normalizeSpacing) t = t.replace(/\s+/g, ' ');
    return t;
  }, [text, trimSpaces, ignoreBreaks, normalizeSpacing]);

  const stats = useMemo(() => {
    const t = processedText;
    return {
      chars: t.length,
      charsNoSpace: t.replace(/\s/g, '').length,
      words: t.trim() ? t.trim().split(/\s+/).length : 0,
      lines: t ? t.split('\n').length : 0,
      paragraphs: t.trim() ? t.trim().split(/\n\s*\n/).length : 0,
      sentences: (t.match(/[.!?]+/g) || []).length,
      readingTime: (() => {
        const w = t.trim() ? t.trim().split(/\s+/).length : 0;
        const s = Math.ceil(w / 3.5);
        return s < 60 ? s + 's' : Math.ceil(s / 60) + 'm ' + (s % 60) + 's';
      })(),
    };
  }, [processedText]);

  const handleCopyAnalysis = async () => {
    const report = `Análisis de Contador de Caracteres
========================
Caracteres: ${stats.chars}
Sin Espacios: ${stats.charsNoSpace}
Palabras: ${stats.words}
Líneas: ${stats.lines}
Párrafos: ${stats.paragraphs}
Oraciones: ${stats.sentences}
Tiempo de Lectura: ${stats.readingTime}
========================
TextBolt.net`;
    const ok = await Clipboard.copyToClipboard(report);
    if (ok) { setCopied(true); setTimeout(() => setCopied(false), 1500); }
  };

  const handleExport = () => {
    const report = `Análisis de Contador de Caracteres\n========================\nCaracteres: ${stats.chars}\nSin Espacios: ${stats.charsNoSpace}\nPalabras: ${stats.words}\nLíneas: ${stats.lines}\nPárrafos: ${stats.paragraphs}\nOraciones: ${stats.sentences}\nTiempo de Lectura: ${stats.readingTime}\n\nTexto:\n${processedText}`;
    Clipboard.downloadAsTxt(report, 'textbolt-analisis.txt');
  };

  const limits = [
    { name: 'Twitter/X', limit: 280, color: 'sky' },
    { name: 'SMS', limit: 160, color: 'emerald' },
    { name: 'Bio Instagram', limit: 150, color: 'purple' },
    { name: 'Título SEO Google', limit: 60, color: 'orange' },
    { name: 'Meta Descripción', limit: 160, color: 'rose' },
    { name: 'Post de LinkedIn', limit: 3000, color: 'blue' },
  ];

  const faqs = [
    { q: '¿Qué mide exactamente este contador de caracteres?', a: 'Cuenta cada carácter de tu texto, incluidas letras, números, espacios y signos de puntuación, y actualiza el total en vivo mientras escribes. En pantalla también ves caracteres sin espacios, palabras, líneas, párrafos y tiempo estimado de lectura. El número de oraciones se calcula igual y aparece en el informe al pulsar "Copiar Análisis" o "Exportar Informe".' },
    { q: '¿Los espacios cuentan como caracteres?', a: 'Sí. Un espacio es un carácter, y plataformas como X (Twitter) o el SMS lo descuentan de tu límite. Si necesitas la cifra sin espacios, mira el número "Sin Espacios" junto al total principal. Por ejemplo, "Hola mundo" son 10 caracteres con el espacio y 9 sin él.' },
    { q: '¿Cómo se cuentan los emojis?', a: 'La mayoría de los emojis cuentan como 2 caracteres aquí, porque el contador mide el texto igual que los navegadores y muchas plataformas lo guardan (UTF-16). Un corazón o una carita suma 2 al total, y los emojis combinados, como banderas o familias, pueden sumar más. Si una plataforma muestra otra cifra, usa su propia regla de conteo, así que deja un pequeño margen cuando estés cerca del límite.' },
    { q: '¿Cuál es el límite de caracteres de un tuit o publicación en X?', a: 'Una publicación estándar en X (Twitter) permite 280 caracteres, espacios incluidos. Las barras bajo la herramienta comparan tu texto con 280 para X, 160 para SMS, 150 para la bio de Instagram, 60 para un título SEO, 160 para una meta descripción y 3.000 para una publicación de LinkedIn. Una barra se pone roja en cuanto te pasas.' },
    { q: '¿Puedo contar caracteres sin espacios ni saltos de línea?', a: 'Sí. El dato "Sin Espacios" siempre muestra el total sin ningún espacio en blanco. Los interruptores sobre el cuadro de texto van más lejos: "Recortar Espacios" quita los espacios al principio y al final de cada línea, "Ignorar Saltos de Línea" une las líneas con un espacio y "Normalizar Espacios" convierte espacios dobles y líneas en blanco en espacios simples antes de contar.' },
    { q: '¿Sirve este contador para etiquetas meta SEO?', a: 'Sí. Google suele mostrar unos 50 a 60 caracteres del título y de 120 a 160 de la meta descripción antes de cortarlos. Pega tu título o descripción, compáralo con las barras de Título SEO y Meta Descripción y acórtalo si una barra se pone roja. Pon las palabras importantes al principio, porque Google mide el ancho en píxeles, no solo el número de caracteres.' },
    { q: '¿Cómo se calcula el tiempo de lectura?', a: 'El tiempo de lectura se estima a unas 210 palabras por minuto, una velocidad típica de lectura adulta en pantalla. Un texto de 420 palabras muestra así unos 2 minutos. Es una estimación para planificar, no una promesa: el texto técnico, las tablas y las listas suelen tardar más de lo que sugiere la cifra.' },
    { q: '¿Mi texto es privado?', a: 'Sí. El conteo ocurre por completo en tu navegador con JavaScript. Tu texto no se sube, no se guarda ni se envía a ningún servidor, así que puedes pegar borradores, mensajes y documentos de trabajo con tranquilidad.' },
  ];

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Contador de Caracteres',
      url: 'https://textbolt.net/es/contador-de-caracteres',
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
      mainEntity: faqs.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  return (
    <>
      <SEOHead
        lang="es"
        title="Contador de Caracteres: Cuenta Palabras Gratis | TextBolt"
        description="Contador de caracteres gratuito que cuenta caracteres, palabras, líneas y tiempo de lectura al escribir. Revisa límites de X, SMS, Instagram y SEO."
        canonical="/es/contador-de-caracteres"
        keywords="Contador de Caracteres, Contador de Palabras, Contar Letras Online, Longitud de Texto, Contador Twitter X, Contador SEO"
        hreflangEn="/character-counter"
        hreflangEs="/es/contador-de-caracteres"
        schema={schema}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-sky-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-950 dark:to-sky-950/20 py-6 sm:py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-sky-600 to-blue-500 bg-clip-text text-transparent">Contador de Caracteres</span>
            <span className="block text-gray-800 dark:text-gray-200 mt-1 text-lg sm:text-2xl">Cuenta Caracteres, Palabras y Más 🔢</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">Contador de caracteres gratuito y en tiempo real: cuenta caracteres, palabras y tiempo de lectura, y comprueba los límites de X, SMS e Instagram mientras escribes.</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-3 sm:px-4 py-6 sm:py-8">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 p-4 sm:p-6">

          {/* Opciones Rápidas */}
          <div className="flex flex-wrap gap-2 mb-4">
            {[
              { label: 'Recortar Espacios', checked: trimSpaces, onChange: setTrimSpaces },
              { label: 'Ignorar Saltos de Línea', checked: ignoreBreaks, onChange: setIgnoreBreaks },
              { label: 'Normalizar Espacios', checked: normalizeSpacing, onChange: setNormalizeSpacing },
            ].map(t => (
              <button key={t.label} onClick={() => t.onChange(!t.checked)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all active:scale-95 ${t.checked ? 'bg-sky-500 text-white border-sky-500' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700'}`}>
                {t.label}
              </button>
            ))}
          </div>

          {/* Área de Texto */}
          <textarea value={text} onChange={e => setText(e.target.value)}
            className="w-full h-48 p-4 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 resize-none text-sm focus:ring-2 focus:ring-sky-500 transition-all"
            placeholder="Escribe o pega tu texto aquí..." />

          {/* Cuadrícula de Estadísticas */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-4">
            {[
              { label: 'Caracteres', value: stats.chars, bg: 'bg-sky-50 dark:bg-sky-950/40 border-sky-200 dark:border-sky-800', text: 'text-sky-600 dark:text-sky-400', sub: 'text-sky-500' },
              { label: 'Sin Espacios', value: stats.charsNoSpace, bg: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800', text: 'text-emerald-600 dark:text-emerald-400', sub: 'text-emerald-500' },
              { label: 'Palabras', value: stats.words, bg: 'bg-purple-50 dark:bg-purple-950/40 border-purple-200 dark:border-purple-800', text: 'text-purple-600 dark:text-purple-400', sub: 'text-purple-500' },
              { label: 'Líneas', value: stats.lines, bg: 'bg-orange-50 dark:bg-orange-950/40 border-orange-200 dark:border-orange-800', text: 'text-orange-600 dark:text-orange-400', sub: 'text-orange-500' },
              { label: 'Párrafos', value: stats.paragraphs, bg: 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800', text: 'text-rose-600 dark:text-rose-400', sub: 'text-rose-500' },
              { label: 'T. Lectura', value: stats.readingTime, bg: 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800', text: 'text-amber-600 dark:text-amber-400', sub: 'text-amber-500' },
            ].map(stat => (
              <div key={stat.label} className={`rounded-xl p-3 text-center border ${stat.bg}`}>
                <p className={`text-xl font-extrabold ${stat.text}`}>{typeof stat.value === 'number' ? stat.value.toLocaleString() : stat.value}</p>
                <p className={`text-[10px] ${stat.sub} mt-0.5 font-medium`}>{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Botones de Acción */}
          <div className="flex flex-wrap gap-2 mt-4">
            <button onClick={handleCopyAnalysis}
              className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-2.5 rounded-xl font-medium text-sm transition-all active:scale-95 ${copied ? 'bg-emerald-500 text-white' : 'bg-sky-600 hover:bg-sky-700 text-white'}`}>
              {copied ? <><FaCheck /> ¡Copiado!</> : <><FaCopy /> Copiar Análisis</>}
            </button>
            <button onClick={() => Clipboard.copyToClipboard(processedText)}
              className="flex-1 min-w-[140px] flex items-center justify-center gap-2 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm transition-all active:scale-95">
              <FaCopy /> Copiar Texto Limpio
            </button>
            <button onClick={handleExport}
              className="flex-1 min-w-[140px] flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium text-sm transition-all active:scale-95">
              <FaFileArrowDown /> Exportar Informe
            </button>
          </div>

          {/* Límites de Caracteres en Redes Sociales */}
          <div className="mt-6 bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
            <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">Límites de Caracteres Populares</h3>
            <div className="space-y-2">
              {limits.map(l => {
                const pct = Math.min(100, (stats.chars / l.limit) * 100);
                const over = stats.chars > l.limit;
                return (
                  <div key={l.name} className="flex items-center gap-3">
                    <span className="text-xs font-medium text-gray-600 dark:text-gray-400 w-28 flex-shrink-0">{l.name}</span>
                    <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full transition-all ${over ? 'bg-red-500' : 'bg-sky-500'}`} style={{ width: `${pct}%` }} />
                    </div>
                    <span className={`text-[10px] font-bold w-16 text-right ${over ? 'text-red-500' : 'text-gray-400'}`}>
                      {stats.chars}/{l.limit}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Contenido SEO Extenso */}
        <div className="mt-12 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">¿Qué es un contador de caracteres?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Un <strong>contador de caracteres</strong> cuenta cada carácter de tu texto, incluidas letras, números, espacios y signos de puntuación, y muestra el total en vivo mientras escribes. Lo usan redactores, estudiantes, especialistas en SEO y community managers siempre que una plataforma impone un límite de longitud, desde los 280 caracteres de una publicación en X hasta los 150 de una bio de Instagram.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Un ejemplo rápido: la frase "¡Hola, mundo!" tiene 13 caracteres contando el espacio y los signos de exclamación, 12 sin espacios, 2 palabras y 1 oración. Pégala en el cuadro de arriba y verás exactamente esos números, además de líneas, párrafos y tiempo estimado de lectura.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Contar a mano es donde aparecen los errores, sobre todo con espacios y saltos de línea. Si además necesitas repetir un texto, el <a href="/es/" className="text-brand font-semibold hover:underline">repetidor de texto</a> de nuestra página principal genera texto repetido hasta 100.000 veces, y puedes pegar el resultado aquí para comprobar su longitud antes de enviarlo.
          </p>
          <img src="/images/character-counter.webp" alt="Contador de caracteres contando letras y palabras en un mensaje" width={1200} height={800} loading="lazy" className="block w-full max-w-3xl h-auto mx-auto rounded-2xl border border-gray-200 dark:border-gray-800 my-6" />

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">¿Qué mide este contador?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Los seis números bajo el cuadro de texto se actualizan con cada tecla: <strong>Caracteres</strong> (todo, espacios incluidos), <strong>Sin Espacios</strong> (sin ningún espacio en blanco), <strong>Palabras</strong>, <strong>Líneas</strong>, <strong>Párrafos</strong> (bloques separados por una línea en blanco) y <strong>T. Lectura</strong>. El número de oraciones también se calcula y aparece en el informe al pulsar "Copiar Análisis" o "Exportar Informe".
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Tres interruptores cambian qué se cuenta. <strong>Recortar Espacios</strong> quita los espacios al principio y al final de cada línea, algo frecuente al copiar desde una hoja de cálculo. <strong>Ignorar Saltos de Línea</strong> une las líneas con un espacio, útil para revisar un pie de foto que se pegará como un solo párrafo. <strong>Normalizar Espacios</strong> convierte espacios dobles y líneas en blanco en espacios simples. El botón "Copiar Texto Limpio" copia el texto ya limpio, así que el conteo y el texto copiado siempre coinciden.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Límites de caracteres que conviene conocer</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Casi todas las plataformas cuentan los espacios dentro del límite, así que fíjate siempre en el número principal de Caracteres, no en el de Sin Espacios. Estos son los límites que más se alcanzan:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 space-y-1 mt-3">
            <li><strong>Publicación en Twitter/X:</strong> 280 caracteres</li>
            <li><strong>Bio de Instagram:</strong> 150 caracteres</li>
            <li><strong>Pie de foto de Instagram:</strong> 2.200 caracteres</li>
            <li><strong>SMS:</strong> 160 caracteres por segmento (70 si el mensaje lleva un emoji o vocales con tilde como á, í, ó, ú)</li>
            <li><strong>Título SEO de Google:</strong> unos 50 a 60 caracteres antes de cortarse</li>
            <li><strong>Meta descripción de Google:</strong> unos 120 a 160 caracteres</li>
            <li><strong>Titular de LinkedIn:</strong> 220 caracteres</li>
            <li><strong>Publicación de LinkedIn:</strong> 3.000 caracteres</li>
            <li><strong>Descripción de YouTube:</strong> 5.000 caracteres</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Las barras bajo la herramienta vigilan seis de estos límites y se ponen rojas en cuanto te pasas, para que recortes mientras escribes y no después. La bio de Instagram es el caso clásico: 150 caracteres se acaban rápido entre el puesto, la ciudad y una llamada a la acción. Nuestra guía de <a href="/es/blog/texto-elegante-instagram" className="text-brand font-semibold hover:underline">texto elegante para Instagram</a> explica cómo hacer que esos caracteres destaquen, y el <a href="/es/generador-texto-elegante" className="text-brand font-semibold hover:underline">generador de texto elegante</a> crea el texto con estilo. Comprueba aquí la versión final antes de pegarla en tu perfil.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Cómo usar el contador de caracteres</h2>
          <ol className="text-gray-600 dark:text-gray-400 space-y-2 list-decimal list-inside">
            <li>Escribe o pega tu texto en el cuadro de arriba. El conteo se actualiza al instante, sin pulsar ningún botón.</li>
            <li>Vigila las barras de límites si escribes para X, SMS, una bio de Instagram o una etiqueta meta.</li>
            <li>Activa Recortar Espacios, Ignorar Saltos de Línea o Normalizar Espacios si el texto copiado trae espacios desordenados.</li>
            <li>Pulsa "Copiar Análisis" para un informe en texto plano con las siete estadísticas, "Copiar Texto Limpio" para el texto limpio o "Exportar Informe" para descargar el informe y el texto en un archivo .txt.</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">El tiempo de lectura, explicado con honestidad</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            La estimación de lectura supone unas <strong>210 palabras por minuto</strong>, una velocidad típica de lectura adulta en pantalla. Una introducción de blog de 420 palabras muestra así unos 2 minutos, y un artículo de 1.050 palabras, unos 5 minutos.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Tómalo como una cifra de planificación. Los párrafos y frases cortos se leen más rápido que un texto técnico denso, y todo lo que lleve tablas, código o instrucciones tarda más que la estimación. Si el número te sorprende, el conteo de palabras de al lado te dice por qué.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">La trampa del SMS: de 160 a 70 caracteres</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Un SMS normal en caracteres latinos usa la codificación GSM-7 y admite <strong>160 caracteres</strong> por segmento. Añade un solo emoji, o vocales con tilde como á, í, ó o ú, que no están en el alfabeto GSM-7, y el operador pasa todo el mensaje a la codificación UCS-2, que solo admite <strong>70 caracteres</strong> por segmento. Los mensajes largos se dividen y se cobran por segmento, y la capacidad por segmento baja aún más (153 o 67 caracteres) cuando el mensaje se divide.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Ejemplo práctico: un mensaje de oferta de 155 caracteres es un solo SMS. Añade un emoji de fuego al final y se convierte en tres segmentos UCS-2, triplicando el coste de un envío masivo. Este contador muestra el total de caracteres, así que si tu mensaje lleva emojis o tildes, compáralo con 70, no con 160.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Errores comunes al contar</h2>
          <ul className="text-gray-600 dark:text-gray-400 space-y-2 list-disc list-inside">
            <li><strong>Olvidar que los espacios cuentan.</strong> "Hola mundo" son 10 caracteres, no 9. Todos los límites de las plataformas incluyen los espacios.</li>
            <li><strong>Esperar que cada emoji cuente como uno.</strong> La mayoría de los emojis cuentan como 2 caracteres aquí y en muchas plataformas. Diez corazones suman 20 a tu total, no 10.</li>
            <li><strong>Confiar a ciegas en el conteo de oraciones.</strong> Las oraciones se cuentan por puntos, signos de interrogación y exclamación, así que abreviaturas como "etc." o decimales como "3.5" añaden conteos extra.</li>
            <li><strong>Escribir etiquetas meta al carácter exacto.</strong> Google corta los títulos por ancho en píxeles. Un título de 60 caracteres estrechos cabe; uno de 60 caracteres anchos, con muchas W y M, puede no caber. Quédate unos caracteres por debajo del límite.</li>
            <li><strong>Pegar texto con formato.</strong> El texto copiado de Word o un PDF suele traer espacios al final y dobles saltos de línea. Activa Recortar Espacios y Normalizar Espacios, y luego usa Copiar Texto Limpio.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Preguntas Frecuentes</h2>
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
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-6">Última actualización: 14 de diciembre de 2026</p>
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
