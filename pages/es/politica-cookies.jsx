import SEOHead from '../../components/SEOHead';
export default function PoliticaCookies() {
  return (
    <>
      <SEOHead lang="es" title="Política de Cookies — TextBolt" description="Política de cookies de TextBolt. Información sobre el uso de cookies esenciales y de análisis." canonical="/es/politica-cookies" hreflangEn="/cookie-policy" hreflangEs="/es/politica-cookies" />
      <section className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 mb-2">Política de Cookies</h1>
        <p className="text-sm text-gray-500 mb-8">Última actualización: 1 de enero de 2025</p>
        <div className="space-y-6 text-gray-700 dark:text-gray-300">
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">¿Qué son las Cookies?</h2>
          <p>Las cookies son pequeños archivos de texto almacenados en tu dispositivo cuando visitas un sitio web. Ayudan al sitio a recordar tus preferencias entre visitas.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">Cookies que Usamos</h2>
          <div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr className="bg-gray-100 dark:bg-gray-800"><th className="border border-gray-200 dark:border-gray-700 p-2 text-left">Cookie</th><th className="border border-gray-200 dark:border-gray-700 p-2 text-left">Propósito</th><th className="border border-gray-200 dark:border-gray-700 p-2 text-left">Duración</th></tr></thead><tbody>{[{n:'theme',p:'Recordar preferencia de modo oscuro/claro',d:'1 año'},{n:'lang',p:'Recordar preferencia de idioma',d:'1 año'},{n:'_ga',p:'Google Analytics (análisis anónimos)',d:'2 años'}].map(c => (<tr key={c.n} className="border-b border-gray-200 dark:border-gray-700"><td className="p-2 font-mono text-xs">{c.n}</td><td className="p-2">{c.p}</td><td className="p-2">{c.d}</td></tr>))}</tbody></table></div>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">Cómo Gestionar las Cookies</h2>
          <p>Puedes controlar las cookies a través de la configuración de tu navegador. Eliminar cookies puede afectar la funcionalidad del sitio (como las preferencias de tema).</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">No Usamos Cookies de Marketing</h2>
          <p>TextBolt no usa cookies de marketing, retargeting ni rastreo de terceros con fines publicitarios.</p>
        </div>
      </section>
    </>
  );
}
