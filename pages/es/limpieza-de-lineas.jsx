import { useState, useMemo } from 'react';
import SEOHead from '../../components/SEOHead';
import Link from 'next/link';
import { Clipboard } from '../../lib/engine';
import {
  FaBroom, FaCopy, FaCheck, FaRepeat, FaWandMagicSparkles, FaGhost, FaHashtag, FaWhatsapp
} from 'react-icons/fa6';

export default function LimpiezaDeLineas() {
  const [input, setInput] = useState('');
  const [removeEmpty, setRemoveEmpty] = useState(true);
  const [trimLines, setTrimLines] = useState(true);
  const [removeDuplicates, setRemoveDuplicates] = useState(false);
  const [sortLines, setSortLines] = useState(false);
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => {
    let lines = input.split('\n');
    if (trimLines) lines = lines.map(l => l.trim());
    if (removeEmpty) lines = lines.filter(l => l.length > 0);
    if (removeDuplicates) {
      const seen = new Set();
      lines = lines.filter(l => { if (seen.has(l)) return false; seen.add(l); return true; });
    }
    if (sortLines) lines = [...lines].sort((a, b) => a.localeCompare(b));
    return lines.join('\n');
  }, [input, removeEmpty, trimLines, removeDuplicates, sortLines]);

  const stats = useMemo(() => ({
    inputLines: input ? input.split('\n').length : 0,
    outputLines: output ? output.split('\n').length : 0,
    removed: (input ? input.split('\n').length : 0) - (output ? output.split('\n').length : 0),
  }), [input, output]);

  const handleCopy = async () => {
    const ok = await Clipboard.copyToClipboard(output);
    if (ok) { setCopied(true); setTimeout(() => setCopied(false), 1500); }
  };

  return (
    <>
      <SEOHead
        lang="es"
        title="🧹 Limpieza de Líneas de Texto — Quita Espacios y Ordena"
        description="Limpia texto y listas al instante. Elimina líneas vacías, recorta espacios sobrantes, quita duplicados y ordena alfabéticamente A-Z gratis."
        canonical="/es/limpieza-de-lineas"
        keywords="Limpieza de Líneas, Quitar Líneas en Blanco, Recortar Espacios, Eliminar Duplicados, Limpiador de Texto Online"
        hreflangEn="/line-cleanup"
        hreflangEs="/es/limpieza-de-lineas"
      />

      <section className="bg-gradient-to-br from-teal-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-950 dark:to-teal-950/20 py-6 sm:py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">Limpieza de Líneas</span>
            <span className="text-gray-800 dark:text-gray-200 mt-1 text-lg sm:text-2xl flex items-center justify-center gap-2">
              Quita Vacíos, Espacios, Duplicados y Ordena <FaBroom className="text-teal-500 text-xl" />
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">Limpia y da formato a textos y listas al instante. 100% en el navegador, seguro y privado.</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-3 sm:px-4 py-6 sm:py-8">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 p-4 sm:p-6">

          {/* Opciones */}
          <div className="flex flex-wrap gap-2 mb-4">
            {[
              { label: 'Eliminar Líneas Vacías', checked: removeEmpty, onChange: setRemoveEmpty },
              { label: 'Recortar Espacios', checked: trimLines, onChange: setTrimLines },
              { label: 'Eliminar Duplicados', checked: removeDuplicates, onChange: setRemoveDuplicates },
              { label: 'Ordenar A→Z', checked: sortLines, onChange: setSortLines },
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
                <span className="text-[11px] text-gray-400">{stats.inputLines} líneas</span>
              </div>
              <textarea value={input} onChange={e => setInput(e.target.value)}
                className="w-full h-64 p-4 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 resize-none text-sm font-mono focus:ring-2 focus:ring-teal-500"
                placeholder="Pega aquí el texto que deseas limpiar..." />
            </div>
            {/* Resultado */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Texto Limpio</label>
                <span className="text-[11px] text-gray-400">{stats.outputLines} líneas · {stats.removed > 0 ? `${stats.removed} eliminadas` : 'limpio'}</span>
              </div>
              <div className="w-full h-64 p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm font-mono text-gray-800 dark:text-gray-200 overflow-y-auto whitespace-pre-wrap select-all">
                {output || 'El texto limpio aparecerá aquí...'}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            <button onClick={handleCopy}
              className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 py-2.5 rounded-xl font-medium text-sm transition-all active:scale-95 ${copied ? 'bg-emerald-500 text-white' : 'bg-teal-600 hover:bg-teal-700 text-white'}`}>
              {copied ? <><FaCheck /> ¡Copiado!</> : <><FaCopy /> Copiar Resultado</>}
            </button>
            <button onClick={() => window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(output.slice(0, 1800))}`, '_blank')}
              className="flex-1 min-w-[140px] flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm transition-all active:scale-95">
              <FaWhatsapp className="text-base" /> WhatsApp
            </button>
            <button onClick={() => Clipboard.downloadAsTxt(output, 'textbolt-limpio.txt')}
              className="flex-1 min-w-[140px] flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium text-sm transition-all active:scale-95">
              Descargar .TXT
            </button>
          </div>
        </div>

        {/* Contenido SEO Extenso */}
        <div className="mt-12 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">¿Qué es una Herramienta de Limpieza de Líneas?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Una <strong>herramienta de limpieza de líneas</strong> es una utilidad online gratuita diseñada para formatear y pulir textos desordenados.
            Elimina automáticamente saltos de línea sobrantes, espacios al principio o al final de cada renglón, entradas repetidas y ordena los datos alfabéticamente.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Cómo Limpiar Texto y Listas</h2>
          <ol className="text-gray-600 dark:text-gray-400 space-y-2 list-decimal list-inside">
            <li>Pega tu texto sin formato en el campo de entrada.</li>
            <li>Activa las opciones según tus necesidades: Eliminar Vacías, Recortar Espacios, Quitar Duplicados o Ordenar A→Z.</li>
            <li>Observa el texto formateado al instante en la columna derecha.</li>
            <li>Copia el resultado o descárgalo como archivo .TXT.</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Funciones de Limpieza Disponibles</h2>
          <ul className="text-gray-600 dark:text-gray-400 space-y-1">
            <li><strong>Eliminar Líneas Vacías</strong> — Suprime líneas en blanco y saltos innecesarios generados al copiar desde documentos PDF o páginas web.</li>
            <li><strong>Recortar Espacios (Trim)</strong> — Elimina espacios sobrantes y tabulaciones al inicio y final de cada línea sin afectar el contenido interior.</li>
            <li><strong>Eliminar Duplicados</strong> — Filtra y conserva únicamente los elementos únicos preservando el orden.</li>
            <li><strong>Ordenar A→Z y Z→A</strong> — Organiza alfabéticamente cualquier listado numérico o de texto en milisegundos.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">La Importancia de la Normalización de Texto</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Al extraer datos de correos electrónicos, tablas de bases de datos o archivos escaneados, el texto frecuentemente contiene irregularidades invisibles como retornos de carro (\r\n), espacios dobles y líneas vacías dispersas. Estos defectos suelen provocar errores en scripts de programación, fórmulas de hojas de cálculo (VLOOKUP / BUSCARV) y cargas masivas en sistemas CRM.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            El motor de limpieza de TextBolt unifica los saltos de línea al estándar UNIX (\n), purga espacios accidentales y entrega un bloque de texto listo para producción en un solo clic, garantizando que tu flujo de trabajo sea eficiente y libre de fallos manuales.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Preguntas Frecuentes</h2>
          <div className="space-y-3 not-prose">
            {[
              { q: '¿Qué hace esta herramienta de limpieza?', a: 'Elimina líneas vacías, recorta espacios, remueve duplicados y ordena alfabéticamente tu texto.' },
              { q: '¿Es seguro para datos confidenciales?', a: 'Sí, todo el formateo se realiza localmente en tu navegador sin enviar nada a servidores externos.' },
              { q: '¿Puedo ordenar listas alfabéticamente?', a: 'Sí, activa "Ordenar A→Z" para organizar instantáneamente cualquier lista.' },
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
              { href: '/es/eliminador-lineas-duplicadas', icon: <FaBroom className="text-teal-500" />, title: 'Eliminador de Duplicados', desc: 'Quita líneas repetidas.' },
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
