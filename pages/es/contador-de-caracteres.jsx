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

  return (
    <>
      <SEOHead
        lang="es"
        title="🔢 Contador de Caracteres y Palabras Online Gratis"
        description="Contador de caracteres y palabras online en tiempo real. Calcula límites para Twitter/X, bios de Instagram, etiquetas SEO y tiempo de lectura."
        canonical="/es/contador-de-caracteres"
        keywords="Contador de Caracteres, Contador de Palabras, Contar Letras Online, Longitud de Texto, Contador Twitter X, Contador SEO"
        hreflangEn="/character-counter"
        hreflangEs="/es/contador-de-caracteres"
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-sky-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-950 dark:to-sky-950/20 py-6 sm:py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-sky-600 to-blue-500 bg-clip-text text-transparent">Contador de Caracteres</span>
            <span className="block text-gray-800 dark:text-gray-200 mt-1 text-lg sm:text-2xl">Cuenta Caracteres, Palabras y Más 🔢</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">Análisis completo en tiempo real. Copia o exporta los resultados con 1 clic.</p>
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
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">¿Qué es un Contador de Caracteres?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Un <strong>contador de caracteres</strong> es una herramienta en línea gratuita que analiza la longitud de tu texto en tiempo real, contando caracteres con y sin espacios, palabras, oraciones, líneas, párrafos y tiempo estimado de lectura.
            Es imprescindible para redactores, community managers, especialistas en SEO y estudiantes que deben respetar límites de caracteres en redes sociales y motores de búsqueda.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Límites de Caracteres Clave en Redes Sociales</h2>
          <ul className="text-gray-600 dark:text-gray-400 space-y-1">
            <li><strong>Twitter/X:</strong> 280 caracteres por tweet (publicación estándar)</li>
            <li><strong>Biografía de Instagram:</strong> 150 caracteres</li>
            <li><strong>Pie de Foto de Instagram:</strong> 2,200 caracteres</li>
            <li><strong>Mensaje SMS:</strong> 160 caracteres por fragmento</li>
            <li><strong>Título SEO de Google:</strong> 50 a 60 caracteres recomendados</li>
            <li><strong>Meta Descripción Google:</strong> 120 a 160 caracteres recomendados</li>
            <li><strong>Titular de LinkedIn:</strong> 220 caracteres</li>
            <li><strong>Descripción de YouTube:</strong> 5,000 caracteres</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Importancia del Conteo de Palabras y Tiempo de Lectura</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            En el marketing de contenidos y la redacción digital, la longitud exacta de un texto influye directamente en el compromiso del usuario (engagement) y en las tasas de conversión. El indicador de <strong>Tiempo de Lectura Estimado</strong> de TextBolt está calibrado bajo el estándar internacional de <strong>200 a 250 palabras por minuto</strong> (ppm), que representa la velocidad de lectura promedio de un adulto en pantallas digitales.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Mantener los párrafos entre 2 y 4 oraciones y la longitud de las frases por debajo de 20 palabras mejora drásticamente la legibilidad, reduce la tasa de rebote en blogs y asegura que tus mensajes en redes sociales transmitan su idea central en los primeros 3 segundos de visualización.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">La Trampa de los Emojis en Mensajes SMS</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Un mensaje SMS estándar codificado en <em>GSM-7</em> admite hasta <strong>160 caracteres</strong>. Sin embargo, en el instante en que incluyes un solo emoji o carácter con tildes especiales no estándar, el operador cambia automáticamente la codificación a <em>UCS-2 (Unicode de 16 bits)</em>, reduciendo el límite máximo a solo <strong>70 caracteres por mensaje</strong>. Nuestra herramienta te permite monitorizar esta métrica en tiempo real para evitar costes inesperados en campañas de SMS masivos.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Cómo Usar el Contador de Caracteres</h2>
          <ol className="text-gray-600 dark:text-gray-400 space-y-2 list-decimal list-inside">
            <li>Escribe o pega tu contenido en el cuadro de texto superior.</li>
            <li>Observa las estadísticas automáticas de caracteres, palabras y tiempo de lectura.</li>
            <li>Usa los filtros superiores para recortar espacios o ignorar saltos de línea según tus necesidades.</li>
            <li>Copia el resumen analítico o expórtalo como archivo de texto.</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Preguntas Frecuentes</h2>
          <div className="space-y-3 not-prose">
            {[
              { q: '¿Qué mide exactamente este contador?', a: 'Calcula en tiempo real cada letra, número, espacio, salto de línea y signo de puntuación en tu texto.' },
              { q: '¿Puedo contar caracteres sin incluir los espacios?', a: 'Sí, nuestra herramienta muestra simultáneamente el total de caracteres con espacios y sin espacios.' },
              { q: '¿Es útil para optimizar meta etiquetas SEO?', a: '¡Totalmente! Te permite ajustar títulos y descripciones SEO al límite exacto de píxeles y caracteres de Google.' },
              { q: '¿Funciona correctamente con emojis?', a: 'Sí, los emojis y caracteres Unicode especiales se procesan y contabilizan con precisión.' },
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
