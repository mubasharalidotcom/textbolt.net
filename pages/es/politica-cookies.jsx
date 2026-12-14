import SEOHead from '../../components/SEOHead';
import Link from 'next/link';

export default function PoliticaCookies() {
  const rows = [
    { n: 'textbolt-dark (localStorage)', p: 'Recordar tu preferencia de modo oscuro o claro. No es una cookie y nunca sale de tu dispositivo.', d: 'Hasta que borres los datos del sitio' },
    { n: '_ga, _ga_*', p: 'Google Analytics: distinguir visitantes y medir el tráfico de forma agregada.', d: 'Hasta 2 años' },
    { n: 'IDE, DSID (DoubleClick)', p: 'Google AdSense: servir anuncios personalizados según tus visitas anteriores y medir su rendimiento.', d: 'Hasta 13 meses (IDE)' },
    { n: 'NID', p: 'Google: personalización de anuncios y preferencias en servicios de Google.', d: '6 meses' },
    { n: '__gads, __gpi', p: 'Google AdSense: limitar la frecuencia de anuncios y medir interacciones con ellos.', d: 'Hasta 13 meses' },
  ];
  return (
    <>
      <SEOHead lang="es" title="Política de Cookies | Cookies y Almacenamiento de TextBolt" description="Qué cookies y almacenamiento local usa TextBolt: modo oscuro, Google Analytics y cookies publicitarias de Google AdSense, y cómo desactivarlas todas." canonical="/es/politica-cookies" hreflangEn="/cookie-policy" hreflangEs="/es/politica-cookies" />
      <section className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 mb-2">Política de Cookies</h1>
        <p className="text-sm text-gray-500 mb-8">Fecha de vigencia: 1 de enero de 2026 · Última actualización: 14 de diciembre de 2026</p>
        <div className="space-y-6 text-gray-700 dark:text-gray-300">
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">¿Qué son las cookies y el almacenamiento local?</h2>
          <p>Las cookies son pequeños archivos de texto que un sitio web guarda en tu dispositivo para recordar información entre visitas. El almacenamiento local (<code>localStorage</code>) es una tecnología similar del navegador que guarda datos clave-valor en tu dispositivo sin enviarlos con cada solicitud. TextBolt usa ambos, y esta página explica exactamente para qué.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">1. Almacenamiento esencial de preferencias</h2>
          <p>TextBolt no instala cookies propias. Solo usamos el almacenamiento local de tu navegador para recordar tu preferencia de modo oscuro (<code>textbolt-dark</code>) y, en algunas herramientas, tus elementos recientes. Estos datos se quedan en tu dispositivo, nunca se envían a nuestros servidores y no pueden rastrearte en otros sitios web.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">2. Cookies de análisis: Google Analytics</h2>
          <p>Usamos Google Analytics 4 para medir el tráfico de forma agregada: páginas visitadas, región aproximada, tipo de dispositivo y navegador. Google Analytics instala cookies como <code>_ga</code> para distinguir visitantes. El texto que escribes en nuestras herramientas nunca se envía a Google Analytics.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">3. Cookies publicitarias: Google AdSense</h2>
          <p>TextBolt muestra anuncios mediante <strong>Google AdSense</strong>. Google, como proveedor externo, y sus socios usan cookies, incluida la cookie de DoubleClick (DART), para servir anuncios personalizados basados en tus visitas anteriores a este y a otros sitios, limitar la frecuencia con la que ves un anuncio y medir su rendimiento. Si nos visitas desde el Espacio Económico Europeo, el Reino Unido o Suiza, Google puede pedirte primero tu consentimiento y guardar tu elección en una cookie. Consulta <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">cómo usa Google las cookies en publicidad</a>.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">Cookies y almacenamiento que encontrarás</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-100 dark:bg-gray-800">
                  <th className="border border-gray-200 dark:border-gray-700 p-2 text-left">Nombre</th>
                  <th className="border border-gray-200 dark:border-gray-700 p-2 text-left">Propósito</th>
                  <th className="border border-gray-200 dark:border-gray-700 p-2 text-left">Duración</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(c => (
                  <tr key={c.n} className="border-b border-gray-200 dark:border-gray-700">
                    <td className="p-2 font-mono text-xs">{c.n}</td>
                    <td className="p-2">{c.p}</td>
                    <td className="p-2">{c.d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">Cómo gestionar o desactivar las cookies</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Desactivar anuncios personalizados:</strong> visita la <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">configuración de anuncios de Google</a> o <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">aboutads.info/choices</a>. Seguirás viendo anuncios, pero no estarán basados en tu historial de navegación.</li>
            <li><strong>Controles del navegador:</strong> todos los navegadores modernos permiten bloquear o borrar cookies y datos de sitios en su configuración de privacidad (Chrome: Configuración, Privacidad y seguridad, Cookies de terceros; Safari: Ajustes, Privacidad; Firefox: Ajustes, Privacidad y seguridad).</li>
            <li><strong>Exclusión de Analytics:</strong> instala el <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">complemento de inhabilitación de Google Analytics</a>.</li>
          </ul>
          <p>Como todas nuestras herramientas procesan el texto en tu propio navegador, <strong>siguen funcionando aunque bloquees todas las cookies</strong>; solo dejarán de recordarse tu modo oscuro y tus elementos recientes.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">Contacto</h2>
          <p>¿Preguntas sobre esta política? Escríbenos desde nuestro <Link href="/es/contacto" className="text-brand hover:underline">formulario de contacto</Link>, lee la <Link href="/es/politica-privacidad" className="text-brand hover:underline">Política de Privacidad</Link> o vuelve a las <Link href="/es" className="text-brand hover:underline">herramientas gratuitas</Link>.</p>
        </div>
      </section>
    </>
  );
}
