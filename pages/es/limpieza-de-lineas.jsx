import { useState, useMemo } from 'react';
import SEOHead from '../../components/SEOHead';
import Link from 'next/link';
import { Clipboard } from '../../lib/engine';
import {
  FaBroom, FaCopy, FaCheck, FaRepeat, FaWandMagicSparkles, FaGhost, FaHashtag, FaWhatsapp
} from 'react-icons/fa6';

const FAQS = [
  { q: '¿Qué hace esta herramienta de limpieza de líneas?', a: 'Arregla texto pegado línea por línea: elimina líneas vacías, recorta los espacios del principio y del final de cada renglón, quita líneas duplicadas y ordena de la A a la Z. Tú eliges cuáles de los cuatro arreglos aplicar y el resultado se actualiza al instante en el panel de la derecha.' },
  { q: '¿Cómo elimino las líneas en blanco de una lista copiada?', a: 'Pega la lista en el cuadro de entrada. Las opciones Eliminar Líneas Vacías y Recortar Espacios ya vienen activadas, así que las filas en blanco y las que solo contienen espacios desaparecen de inmediato. Después pulsa Copiar Resultado o Descargar .TXT.' },
  { q: '¿También elimina líneas duplicadas?', a: 'Sí. Activa Eliminar Duplicados y la herramienta conserva la primera copia de cada línea y borra las repeticiones posteriores, sin cambiar el orden de las líneas que quedan. La comparación es exacta, así que líneas que difieren en mayúsculas o en espacios finales se conservan como líneas distintas.' },
  { q: '¿Por qué siguen apareciendo duplicados después de limpiar?', a: 'Porque las líneas no son idénticas carácter a carácter. Las causas más comunes son mayúsculas distintas, como Ana y ana, o un espacio al final de una de las copias. Deja Recortar Espacios activado para resolver lo del espacio y unifica las mayúsculas si quieres que esas variantes se fusionen.' },
  { q: '¿Puedo ordenar de la Z a la A?', a: 'No, en esta página el orden es solo de la A a la Z. Si necesitas el orden inverso, ordena aquí de la A a la Z, pega el resultado en una hoja de cálculo e invierte la columna allí. Ten en cuenta que los números se ordenan como texto, así que el 10 va antes que el 2.' },
  { q: '¿Mi texto se sube a algún servidor?', a: 'No. Toda la limpieza ocurre en tu navegador con JavaScript. Nada de lo que pegas se sube, se guarda ni se rastrea, así que es seguro para listas de contactos, listas de palabras clave y otros datos privados.' },
  { q: '¿Puedo descargar el texto limpio o enviarlo por WhatsApp?', a: 'Sí. Descargar .TXT guarda todo el resultado como archivo de texto y Copiar Resultado lo pone en tu portapapeles. El botón de WhatsApp comparte solo los primeros 1.800 caracteres, así que para listas largas usa copiar o descargar y evitarás que se corte.' },
  { q: '¿En qué se diferencia del eliminador de líneas duplicadas?', a: 'Esta página combina cuatro trabajos en un solo lugar: quitar líneas vacías, recortar espacios, eliminar duplicados y ordenar. La página del eliminador se centra solo en quitar líneas repetidas. Usa esta página cuando tu texto necesita más de un tipo de arreglo.' },
];

const SCHEMA = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Limpieza de Líneas',
    url: 'https://textbolt.net/es/limpieza-de-lineas',
    description: 'Herramienta gratuita de limpieza de líneas para eliminar líneas vacías, recortar espacios, quitar duplicados y ordenar de la A a la Z.',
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
        title="Limpieza de Líneas: Quita Vacíos y Ordena | TextBolt"
        description="Herramienta gratuita de limpieza de líneas para eliminar líneas vacías, recortar espacios, quitar duplicados y ordenar de la A a la Z en tu navegador."
        canonical="/es/limpieza-de-lineas"
        keywords="Limpieza de Líneas, Quitar Líneas en Blanco, Recortar Espacios, Eliminar Duplicados, Limpiador de Texto Online"
        hreflangEn="/line-cleanup"
        hreflangEs="/es/limpieza-de-lineas"
        schema={SCHEMA}
      />

      <section className="bg-gradient-to-br from-teal-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-950 dark:to-teal-950/20 py-6 sm:py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">Limpieza de Líneas</span>
            <span className="text-gray-800 dark:text-gray-200 mt-1 text-lg sm:text-2xl flex items-center justify-center gap-2">
              Quita Vacíos, Espacios, Duplicados y Ordena <FaBroom className="text-teal-500 text-xl" />
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">Herramienta gratuita de <strong>limpieza de líneas</strong>: elimina líneas vacías, recorta espacios, quita duplicados y ordena de la A a la Z. Todo ocurre en tu navegador, sin registro.</p>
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
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">¿Qué es la limpieza de líneas?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            La <strong>limpieza de líneas</strong> es el proceso de arreglar texto desordenado renglón por renglón: quitar líneas en blanco, recortar espacios sobrantes, eliminar repeticiones y ordenar el resultado. Esta herramienta hace esos cuatro trabajos a la vez, justo en tu navegador.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Es el arreglo típico para texto copiado de PDFs, correos, páginas web y hojas de cálculo, donde cada pegado trae huecos y espacios que no se ven. Si solo necesitas quitar repeticiones, el <a href="/es/eliminador-lineas-duplicadas" className="text-brand font-semibold hover:underline">eliminador de líneas duplicadas</a> hace ese único trabajo; esta página es para cuando la lista necesita varias pasadas.
          </p>

          <img src="/images/line-cleanup.webp" alt="Limpieza de líneas barriendo renglones vacíos de un texto desordenado" width={1200} height={675} loading="lazy" className="block w-full max-w-3xl h-auto mx-auto rounded-2xl border border-gray-200 dark:border-gray-800 my-6" />

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Cómo limpiar una lista paso a paso</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Pega el texto, ajusta los cuatro interruptores y copia el resultado. No hay botón de generar: el panel Texto Limpio se actualiza con cada cambio.
          </p>
          <ol className="text-gray-600 dark:text-gray-400 space-y-2 list-decimal list-inside mt-3">
            <li>Pega tu texto en el cuadro Texto de Entrada.</li>
            <li>Revisa los interruptores. Eliminar Líneas Vacías y Recortar Espacios vienen activados; Eliminar Duplicados y Ordenar A→Z empiezan apagados.</li>
            <li>Comprueba el contador sobre el resultado: muestra cuántas líneas quedan y cuántas se eliminaron.</li>
            <li>Pulsa Copiar Resultado, Descargar .TXT o el botón de WhatsApp para compartir.</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Qué hace cada opción, y en qué orden</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Las opciones se aplican siempre en el mismo orden interno: primero recortar, después quitar vacías, luego duplicados y al final ordenar. Ese orden importa, porque recortar primero hace que dos líneas que solo diferían en espacios finales se vuelvan idénticas y el filtro de duplicados las fusione.
          </p>
          <ul className="text-gray-600 dark:text-gray-400 space-y-2 mt-3">
            <li><strong>Recortar Espacios</strong> quita espacios y tabulaciones del principio y del final de cada línea. Los espacios entre palabras no se tocan.</li>
            <li><strong>Eliminar Líneas Vacías</strong> borra los renglones en blanco. Una línea que solo contiene espacios también desaparece, porque el recorte la deja vacía antes de este paso.</li>
            <li><strong>Eliminar Duplicados</strong> conserva la primera aparición de cada línea y descarta las repeticiones exactas posteriores. El orden original se mantiene.</li>
            <li><strong>Ordenar A→Z</strong> ordena alfabéticamente de la A a la Z. No hay opción de la Z a la A en esta página.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Ejemplo: limpiar una lista de correos</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Imagina que pegas esta lista, con una línea en blanco y un correo repetido. Con las cuatro opciones activadas, el resultado queda así:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose my-4">
            <div>
              <p className="text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">Antes (5 líneas)</p>
              <pre className="text-sm font-mono bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 whitespace-pre-wrap">carlos@ejemplo.com{String.fromCharCode(10)}{String.fromCharCode(10)}ana@ejemplo.com{String.fromCharCode(10)}carlos@ejemplo.com{String.fromCharCode(10)}Beatriz@ejemplo.com</pre>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">Después (3 líneas, 2 eliminadas)</p>
              <pre className="text-sm font-mono bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 whitespace-pre-wrap">ana@ejemplo.com{String.fromCharCode(10)}Beatriz@ejemplo.com{String.fromCharCode(10)}carlos@ejemplo.com</pre>
            </div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            La línea en blanco y el duplicado desaparecen, y el orden alfabético pone ana primero. Fíjate en que Beatriz conserva su mayúscula: la herramienta no cambia el contenido de las líneas, solo decide cuáles quedan y en qué orden.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Usos frecuentes</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Los casos más comunes son listas que van a parar a otra herramienta: contactos para un CRM, palabras clave para una hoja de cálculo, nombres para un sorteo o registros para un script. Un solo espacio final basta para que una fórmula BUSCARV no encuentre un valor que a simple vista está ahí.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            También sirve antes de repetir un mensaje: limpia primero la lista y después pásala por el <a href="/es/" className="text-brand font-semibold hover:underline">repetidor de texto</a> si quieres enviarla muchas veces. Y si el texto limpio va para un chat, nuestra <a href="/es/blog/guia-repetidor-texto-whatsapp" className="text-brand font-semibold hover:underline">guía del repetidor para WhatsApp</a> explica qué tamaños se pegan sin cortarse.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Errores comunes y casos límite</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            La mayoría de las sorpresas vienen de la comparación exacta. Ana y ana cuentan como líneas distintas, así que ambas sobreviven al filtro de duplicados. Lo mismo pasa con una línea que lleva una tabulación al final si apagas Recortar Espacios.
          </p>
          <ul className="text-gray-600 dark:text-gray-400 space-y-2 mt-3">
            <li><strong>Los números se ordenan como texto:</strong> el 10 queda antes que el 2, porque la comparación es carácter a carácter. Rellena con ceros (02, 10) si necesitas orden numérico.</li>
            <li><strong>El botón de WhatsApp corta a 1.800 caracteres:</strong> comparte solo el principio del resultado. Para listas largas usa Copiar o Descargar .TXT.</li>
            <li><strong>El contador cuenta líneas, no caracteres:</strong> si necesitas contar letras o palabras del resultado, pégalo en el contador de caracteres.</li>
            <li><strong>Apagar una opción no deshace el pegado:</strong> el resultado siempre se calcula desde tu texto de entrada original, así que puedes probar combinaciones sin miedo a perder datos.</li>
          </ul>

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
