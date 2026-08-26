import { useState, useMemo } from 'react';
import SEOHead from '../../components/SEOHead';
import Link from 'next/link';
import { Clipboard } from '../../lib/engine';
import {
  FaBroom, FaCopy, FaCheck, FaRepeat, FaWandMagicSparkles, FaHashtag, FaGhost, FaWhatsapp
} from 'react-icons/fa6';

export default function EliminadorLineasDuplicadas() {
  const [input, setInput] = useState('');
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [trimFirst, setTrimFirst] = useState(true);
  const [removeEmpty, setRemoveEmpty] = useState(true);
  const [showRemoved, setShowRemoved] = useState(false);
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const lines = input.split('\n');
    const seen = new Set();
    const unique = [];
    const removed = [];

    for (const line of lines) {
      const processed = trimFirst ? line.trim() : line;
      const key = caseSensitive ? processed : processed.toLowerCase();

      if (removeEmpty && processed.length === 0) continue;

      if (seen.has(key)) {
        removed.push(line);
      } else {
        seen.add(key);
        unique.push(line);
      }
    }

    return { unique, removed, uniqueText: unique.join('\n') };
  }, [input, caseSensitive, trimFirst, removeEmpty]);

  const handleCopy = async () => {
    const ok = await Clipboard.copyToClipboard(result.uniqueText);
    if (ok) { setCopied(true); setTimeout(() => setCopied(false), 1500); }
  };

  return (
    <>
      <SEOHead
        lang="es"
        title="✂️ Eliminador de Líneas Duplicadas — Limpia Listas Online"
        description="Elimina líneas repetidas de tus listas y archivos al instante. Limpieza de duplicados con control de mayúsculas y descarga TXT gratuita."
        canonical="/es/eliminador-lineas-duplicadas"
        keywords="Eliminador de Líneas Duplicadas, Quitar Líneas Repetidas, Depurar Lista de Texto, Limpiar Texto Duplicado Online"
        hreflangEn="/duplicate-line-remover"
        hreflangEs="/es/eliminador-lineas-duplicadas"
      />

      <section className="bg-gradient-to-br from-teal-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-950 dark:to-teal-950/20 py-6 sm:py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">Eliminador de Líneas Duplicadas</span>
            <span className="text-gray-800 dark:text-gray-200 mt-1 text-lg sm:text-2xl flex items-center justify-center gap-2">
              Elimina Líneas Repetidas al Instante <FaBroom className="text-teal-500 text-xl" />
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">Pega tu texto y elimina duplicados automáticamente. Control de mayúsculas, espacios y líneas vacías.</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-3 sm:px-4 py-6 sm:py-8">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 p-4 sm:p-6">

          {/* Opciones */}
          <div className="flex flex-wrap gap-2 mb-4">
            {[
              { label: 'Recortar Espacios', checked: trimFirst, onChange: setTrimFirst },
              { label: 'Eliminar Líneas Vacías', checked: removeEmpty, onChange: setRemoveEmpty },
              { label: 'Distinguir Mayúsculas', checked: caseSensitive, onChange: setCaseSensitive },
              { label: 'Ver Líneas Eliminadas', checked: showRemoved, onChange: setShowRemoved },
            ].map(t => (
              <button key={t.label} onClick={() => t.onChange(!t.checked)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all active:scale-95 ${t.checked ? 'bg-teal-500 text-white border-teal-500' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700'}`}>
                {t.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Entrada */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Texto de Entrada</label>
                <span className="text-[11px] text-gray-400">{input ? input.split('\n').length : 0} líneas</span>
              </div>
              <textarea value={input} onChange={e => setInput(e.target.value)}
                className="w-full h-64 p-4 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 resize-none text-sm font-mono focus:ring-2 focus:ring-teal-500"
                placeholder="Pega aquí el texto con líneas duplicadas..." />
            </div>
            {/* Resultado */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
                  {showRemoved ? 'Líneas Eliminadas' : 'Líneas Únicas'}
                </label>
                <span className="text-[11px] text-gray-400">
                  {result.unique.length} únicas · {result.removed.length} eliminadas
                </span>
              </div>
              <div className="w-full h-64 p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm font-mono text-gray-800 dark:text-gray-200 overflow-y-auto whitespace-pre-wrap select-all">
                {(showRemoved ? result.removed.join('\n') : result.uniqueText) || 'El resultado aparecerá aquí...'}
              </div>
            </div>
          </div>

          {/* Barra de Estadísticas */}
          <div className="flex items-center gap-4 mt-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-xs">
            <span className="text-gray-600 dark:text-gray-400">Entrada: <strong>{input ? input.split('\n').length : 0}</strong> líneas</span>
            <span className="text-emerald-600 dark:text-emerald-400">Únicas: <strong>{result.unique.length}</strong></span>
            <span className="text-red-500">Eliminadas: <strong>{result.removed.length}</strong></span>
            <span className="text-gray-400 ml-auto">Ahorro: <strong>{result.removed.length}</strong> líneas</span>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            <button onClick={handleCopy}
              className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-2.5 rounded-xl font-medium text-sm transition-all active:scale-95 ${copied ? 'bg-emerald-500 text-white' : 'bg-teal-600 hover:bg-teal-700 text-white'}`}>
              {copied ? <><FaCheck /> ¡Copiado!</> : <><FaCopy /> Copiar Líneas Únicas</>}
            </button>
            <button onClick={() => window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(result.uniqueText.slice(0, 1800))}`, '_blank')}
              className="flex-1 min-w-[140px] flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm transition-all active:scale-95">
              <FaWhatsapp className="text-base" /> WhatsApp
            </button>
            <button onClick={() => Clipboard.downloadAsTxt(result.uniqueText, 'textbolt-lineas-unicas.txt')}
              className="flex-1 min-w-[140px] flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium text-sm transition-all active:scale-95">
              Descargar .TXT
            </button>
          </div>
        </div>

        {/* Contenido SEO Extenso */}
        <div className="mt-12 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">¿Qué es un Eliminador de Líneas Duplicadas?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Un <strong>eliminador de líneas duplicadas</strong> es una herramienta gratuita que analiza cualquier texto o lista para detectar y suprimir automáticamente todas las filas repetidas, conservando únicamente la primera aparición de cada elemento.
            Es ideal para depurar bases de datos de correos, listas de palabras clave para SEO, URLs de rastreo y exportaciones CSV.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Cómo Eliminar Líneas Duplicadas</h2>
          <ol className="text-gray-600 dark:text-gray-400 space-y-2 list-decimal list-inside">
            <li>Pega tu texto o lista en el cuadro de entrada superior.</li>
            <li>Configura las opciones: recortar espacios, eliminar líneas vacías o distinguir mayúsculas.</li>
            <li>Revisa el resultado generado en tiempo real con el recuento de líneas únicas y repetidas.</li>
            <li>Haz clic en "Copiar Líneas Únicas" o descárgalo como archivo .TXT.</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">¿Por Qué Ocurren Duplicados Ocultos?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Uno de los problemas más comunes al limpiar datos es la presencia de <strong>espacios invisibles al final de las líneas</strong> (trailing whitespaces) o pequeñas variaciones de mayúsculas. Dos líneas que parecen idénticas a simple vista pueden no coincidir en un filtro estricto si una de ellas contiene un espacio extra al final.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Con la opción <strong>"Recortar Espacios"</strong> activada, TextBolt normaliza automáticamente los extremos de cada línea antes de evaluar las coincidencias. Además, nuestro algoritmo preserva con exactitud el orden cronológico original de tus datos, eliminando únicamente las ocurrencias secundarias posteriores.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Casos de Uso Comunes y Beneficios</h2>
          <ul className="text-gray-600 dark:text-gray-400 space-y-1">
            <li><strong>Listas de correos electrónicos</strong> — Limpia duplicados antes de lanzar campañas de email marketing para proteger la reputación de tu dominio.</li>
            <li><strong>Listas de URLs y Sitemaps</strong> — Desduplica enlaces para auditorías SEO técnicas y análisis de rastreo.</li>
            <li><strong>Investigación de palabras clave</strong> — Depura listas de keywords combinadas desde múltiples herramientas de analítica.</li>
            <li><strong>Exportaciones de bases de datos</strong> — Limpia registros duplicados extraídos de archivos Excel, CSV o JSON.</li>
            <li><strong>Desarrollo de software</strong> — Elimina imports duplicados y líneas redundantes en archivos de configuración y logs.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Preguntas Frecuentes</h2>
          <div className="space-y-3 not-prose">
            {[
              { q: '¿Se mantiene el orden original de las líneas?', a: 'Sí, nuestra herramienta respeta estrictamente el orden original y solo remueve las repeticiones posteriores.' },
              { q: '¿Puedo diferenciar mayúsculas y minúsculas?', a: 'Sí, activa la opción "Distinguir Mayúsculas" para que "Hola" y "hola" se traten como elementos diferentes.' },
              { q: '¿Mis datos se envían a algún servidor?', a: 'No, todo el procesamiento se ejecuta 100% de forma local y privada en tu navegador web.' },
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
              { href: '/es/limpieza-de-lineas', icon: <FaBroom className="text-teal-500" />, title: 'Limpieza de Líneas', desc: 'Recorta, ordena y limpia líneas.' },
              { href: '/es/contador-de-caracteres', icon: <FaHashtag className="text-blue-500" />, title: 'Contador de Caracteres', desc: 'Cuenta letras y palabras.' },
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
