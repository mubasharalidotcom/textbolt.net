import SEOHead from '../../components/SEOHead';
export default function PoliticaPrivacidad() {
  return (
    <>
      <SEOHead lang="es" title="Política de Privacidad — TextBolt" description="Política de privacidad de TextBolt. Todo el procesamiento de texto ocurre en tu navegador. No se almacenan datos en servidores." canonical="/es/politica-privacidad" hreflangEn="/privacy-policy" hreflangEs="/es/politica-privacidad" />
      <section className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 mb-2">Política de Privacidad</h1>
        <p className="text-sm text-gray-500 mb-8">Última actualización: 1 de enero de 2025</p>
        <div className="prose prose-gray dark:prose-invert max-w-none space-y-6 text-gray-700 dark:text-gray-300">
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">1. Procesamiento Solo en el Navegador</h2>
          <p>TextBolt procesa todo el texto <strong>exclusivamente en tu navegador web</strong>. Tu texto nunca se transmite a nuestros servidores, nunca se almacena y nunca se registra. Una vez que cierras la pestaña, no queda ningún rastro de tu sesión.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">2. Información que Recopilamos</h2>
          <p>No recopilamos información personal identificable de los visitantes del sitio. Los análisis anónimos del sitio web pueden recopilar: páginas visitadas, tipo de dispositivo y país general (sin datos de ciudad/IP). No recopilamos: tu texto, historial de texto, nombre, correo electrónico ni contraseñas.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">3. Cookies</h2>
          <p>Usamos cookies esenciales para preferencias del sitio web (modo oscuro/claro, selecciones de idioma). No usamos cookies de seguimiento ni de marketing de terceros.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">4. Servicios de Terceros</h2>
          <p>TextBolt puede usar proveedores de análisis de terceros (Google Analytics) que recopilan datos de uso anónimos según sus propias políticas de privacidad.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">5. Seguridad</h2>
          <p>El texto que escribes en TextBolt nunca deja tu dispositivo. No podemos acceder a tu texto de entrada ni a tu texto de salida.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">6. Cambios a esta Política</h2>
          <p>Podemos actualizar esta política periódicamente. La fecha "Última actualización" de arriba indica cuándo se realizaron los cambios más recientes.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">7. Contacto</h2>
          <p>Para preguntas sobre privacidad, contáctanos en <a href="mailto:privacy@textbolt.net" className="text-brand hover:underline">privacy@textbolt.net</a></p>
        </div>
      </section>
    </>
  );
}
