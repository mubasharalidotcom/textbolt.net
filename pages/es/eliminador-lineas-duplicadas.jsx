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

  const faqs = [
    { q: '¿Se mantiene el orden original de las líneas?', a: 'Sí. La herramienta conserva la primera aparición de cada línea en su posición original y elimina solo las repeticiones posteriores. Si tu lista es manzana, pera, manzana, plátano, el resultado es manzana, pera, plátano, en ese orden. Nunca ordena ni reordena tu lista.' },
    { q: '¿Puedo distinguir mayúsculas y minúsculas?', a: 'Sí. Por defecto, "Hola" y "hola" se tratan como la misma línea y se conserva solo la primera. Activa "Distinguir Mayúsculas" si las diferencias de mayúsculas importan, por ejemplo en contraseñas, códigos o nombres de archivo, y ambas versiones se quedarán.' },
    { q: '¿Qué pasa con las líneas vacías?', a: 'Con "Eliminar Líneas Vacías" activado, que es el ajuste por defecto, las líneas en blanco se saltan por completo: no aparecen en el resultado y no cuentan como eliminadas en las estadísticas. Desactívalo si necesitas conservar una línea vacía, aunque las líneas vacías repetidas seguirán contando como duplicados entre sí.' },
    { q: '¿Por qué dos líneas que se ven iguales no se detectan como duplicadas?', a: 'Casi siempre por caracteres invisibles: un espacio o tabulador al final, o un espacio de no separación copiado de una web o un PDF. "Recortar Espacios" limpia los extremos de cada línea antes de comparar y resuelve la mayoría de los casos. Los espacios internos cuentan como parte de la línea, así que "hola mundo" y "hola  mundo" con doble espacio siguen siendo líneas distintas.' },
    { q: '¿Para qué sirve "Ver Líneas Eliminadas"?', a: 'Cambia el panel derecho para mostrar exactamente qué líneas se quitaron, en lugar de las que se quedaron. Es la forma más rápida de comprobar el trabajo antes de copiar: si en la lista de eliminadas aparece algo que querías conservar, ajusta las opciones de mayúsculas o espacios y vuelve a mirar.' },
    { q: '¿Elimina palabras duplicadas dentro de una línea?', a: 'No. La comparación es por línea completa, no por palabra. Una línea que dice "rojo rojo rojo" se queda tal cual, porque ninguna otra línea es idéntica a ella. Si necesitas limpiar también espacios y ordenar, la herramienta de limpieza de líneas hace ese trabajo más amplio.' },
    { q: '¿El botón de WhatsApp envía toda la lista?', a: 'Envía los primeros 1.800 caracteres de las líneas únicas, porque WhatsApp recorta los mensajes muy largos. Para listas más grandes usa "Copiar Líneas Únicas" o "Descargar .TXT", que siempre incluyen el resultado completo.' },
    { q: '¿Mis datos se envían a algún servidor?', a: 'No. Todo el procesamiento ocurre en tu navegador con JavaScript. Tu lista no se sube, no se guarda ni se comparte, así que puedes limpiar correos, registros y documentos de trabajo con tranquilidad. La única excepción es el botón de WhatsApp, que abre WhatsApp con el texto que tú decidas enviar.' },
  ];

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Eliminador de Líneas Duplicadas',
      url: 'https://textbolt.net/es/eliminador-lineas-duplicadas',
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
        title="Eliminador de Líneas Duplicadas: Limpia Listas | TextBolt"
        description="Eliminador de líneas duplicadas gratuito. Pega cualquier lista para quitar líneas repetidas al instante, conserva el orden y copia las líneas únicas."
        canonical="/es/eliminador-lineas-duplicadas"
        keywords="Eliminador de Líneas Duplicadas, Quitar Líneas Repetidas, Depurar Lista de Texto, Limpiar Texto Duplicado Online"
        hreflangEn="/duplicate-line-remover"
        hreflangEs="/es/eliminador-lineas-duplicadas"
        schema={schema}
      />

      <section className="bg-gradient-to-br from-teal-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-950 dark:to-teal-950/20 py-6 sm:py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">Eliminador de Líneas Duplicadas</span>
            <span className="text-gray-800 dark:text-gray-200 mt-1 text-lg sm:text-2xl flex items-center justify-center gap-2">
              Elimina Líneas Repetidas al Instante <FaBroom className="text-teal-500 text-xl" />
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">Eliminador de líneas duplicadas gratuito: pega tu lista, quita las líneas repetidas al instante y conserva el orden original, con control de mayúsculas y espacios.</p>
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
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">¿Qué es un eliminador de líneas duplicadas?</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Un <strong>eliminador de líneas duplicadas</strong> revisa tu lista línea por línea, conserva la primera aparición de cada una y borra todas las repeticiones posteriores, sin cambiar el orden original. Sirve para depurar listas de correos, palabras clave, URLs y exportaciones de hojas de cálculo antes de usarlas.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Ejemplo rápido. Si pegas estas cinco líneas: manzana, pera, manzana, plátano, pera, el resultado son tres líneas únicas (manzana, pera, plátano) y el contador marca 2 eliminadas. La primera "manzana" se queda donde estaba; solo desaparecen las copias posteriores. Si tu lista viene de repetir un mensaje con el <a href="/es/" className="text-brand font-semibold hover:underline">repetidor de texto</a>, esta es la herramienta contraria: deja cada línea una sola vez.
          </p>
          <img src="/images/duplicate-line-remover.webp" alt="Eliminador de líneas duplicadas convirtiendo una lista repetida en líneas únicas" width={1200} height={675} loading="lazy" className="block w-full max-w-3xl h-auto mx-auto rounded-2xl border border-gray-200 dark:border-gray-800 my-6" />

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Cómo eliminar líneas duplicadas</h2>
          <ol className="text-gray-600 dark:text-gray-400 space-y-2 list-decimal list-inside">
            <li>Pega tu texto o lista en el cuadro de entrada de la izquierda. El resultado aparece al instante en el panel derecho, sin pulsar ningún botón.</li>
            <li>Ajusta las opciones si lo necesitas: recortar espacios y eliminar líneas vacías vienen activadas; distinguir mayúsculas viene desactivado.</li>
            <li>Comprueba las estadísticas: líneas de entrada, únicas y eliminadas. Activa "Ver Líneas Eliminadas" para revisar exactamente qué se quitó.</li>
            <li>Pulsa "Copiar Líneas Únicas" o "Descargar .TXT" para llevarte el resultado completo. El botón de WhatsApp envía solo los primeros 1.800 caracteres.</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Las cuatro opciones, explicadas</h2>
          <ul className="text-gray-600 dark:text-gray-400 space-y-2 list-disc list-inside">
            <li><strong>Recortar Espacios (activado por defecto):</strong> limpia los espacios al principio y al final de cada línea antes de comparar, para que "hola" y "hola " con un espacio final cuenten como la misma línea. Ojo: el resultado conserva la primera línea tal como la pegaste, con sus espacios originales.</li>
            <li><strong>Eliminar Líneas Vacías (activado por defecto):</strong> las líneas en blanco se saltan por completo. No aparecen en el resultado y tampoco cuentan como eliminadas en las estadísticas.</li>
            <li><strong>Distinguir Mayúsculas (desactivado por defecto):</strong> sin él, "Hola", "hola" y "HOLA" son la misma línea. Actívalo para códigos, contraseñas o nombres de archivo donde las mayúsculas importan.</li>
            <li><strong>Ver Líneas Eliminadas:</strong> cambia el panel derecho para mostrar las líneas quitadas en lugar de las conservadas. Ideal para auditar el resultado antes de copiarlo.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Ejemplo real: limpiar una lista de correos</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Imagina que juntas suscriptores de dos formularios y pegas esto: ana@ejemplo.com, luis@ejemplo.com, Ana@ejemplo.com, una línea en blanco y luis@ejemplo.com con un espacio al final. Con los ajustes por defecto, el resultado son dos líneas: ana@ejemplo.com y luis@ejemplo.com. La versión con mayúscula cuenta como duplicado porque distinguir mayúsculas está desactivado, el espacio final se recorta antes de comparar y la línea en blanco se salta sin contar como eliminada.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Ese comportamiento es justo el que quieres antes de una campaña de correo: nadie recibe el mismo mensaje dos veces y la lista conserva el orden en que la gente se suscribió. Si después necesitas ordenar la lista o quitar espacios internos, la <a href="/es/limpieza-de-lineas" className="text-brand font-semibold hover:underline">limpieza de líneas</a> hace ese trabajo más amplio sobre el mismo texto.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Por qué algunos duplicados sobreviven</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Cuando dos líneas se ven idénticas pero no se detectan, casi siempre hay un carácter invisible: un tabulador al final, un espacio de no separación copiado de una página web o un retorno de carro de un archivo de Windows. "Recortar Espacios" resuelve los extremos de la línea, que es donde vive la mayoría de estos casos.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
            Lo que la herramienta no hace también importa: compara líneas completas, no palabras. "rojo rojo rojo" en una sola línea se queda intacto, y "hola mundo" frente a "hola  mundo" con doble espacio interno son líneas distintas. Si tu problema es de mensajes repetidos en un chat, la <a href="/es/blog/guia-repetidor-texto-whatsapp" className="text-brand font-semibold hover:underline">guía del repetidor de texto para WhatsApp</a> explica cómo se generan esos mensajes y cómo controlar su longitud.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Casos de uso comunes</h2>
          <ul className="text-gray-600 dark:text-gray-400 space-y-1">
            <li><strong>Listas de correos</strong>: quita suscriptores repetidos antes de una campaña para no enviar dos veces al mismo buzón.</li>
            <li><strong>Palabras clave SEO</strong>: combina listas de varias herramientas y deja cada keyword una sola vez.</li>
            <li><strong>URLs y sitemaps</strong>: depura enlaces duplicados en auditorías técnicas.</li>
            <li><strong>Exportaciones CSV y de bases de datos</strong>: limpia registros repetidos de Excel o JSON antes de importarlos.</li>
            <li><strong>Registros y configuración</strong>: elimina líneas redundantes de logs e imports duplicados en código.</li>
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
