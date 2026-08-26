import SEOHead from '../../components/SEOHead';
export default function AvisoLegal() {
  return (
    <>
      <SEOHead lang="es" title="Aviso Legal — TextBolt" description="Aviso legal de TextBolt. Información sobre limitaciones de responsabilidad y uso del servicio." canonical="/es/aviso-legal" hreflangEn="/disclaimer" hreflangEs="/es/aviso-legal" />
      <section className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 mb-2">Aviso Legal</h1>
        <p className="text-sm text-gray-500 mb-8">Última actualización: 1 de enero de 2025</p>
        <div className="space-y-6 text-gray-700 dark:text-gray-300">
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">Limitación de Responsabilidad</h2>
          <p>TextBolt proporciona herramientas de texto de forma gratuita sin garantías de ningún tipo. No somos responsables de: pérdida de datos, uso indebido del texto generado, o daños resultantes del uso de nuestras herramientas.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">Sin Asesoramiento Profesional</h2>
          <p>El contenido del sitio es solo para propósitos informativos y de herramientas. No constituye asesoramiento legal, médico, financiero ni de ningún otro tipo.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">Uso Responsable</h2>
          <p>Los usuarios son responsables de cómo usan el texto generado por las herramientas. TextBolt no endorsa ni apoya el uso del servicio para actividades ilegales o dañinas.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">Contacto</h2>
          <p>Para consultas legales: <a href="mailto:legal@textbolt.net" className="text-brand hover:underline">legal@textbolt.net</a></p>
        </div>
      </section>
    </>
  );
}
