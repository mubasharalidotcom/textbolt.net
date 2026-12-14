import SEOHead from '../../components/SEOHead';
import Link from 'next/link';

export default function TerminosCondiciones() {
  return (
    <>
      <SEOHead lang="es" title="Términos y Condiciones | Uso de TextBolt y sus Herramientas" description="Términos de uso de las herramientas gratuitas de TextBolt: uso aceptable, propiedad intelectual, publicidad, responsabilidad y cambios en los términos." canonical="/es/terminos-condiciones" hreflangEn="/terms-and-conditions" hreflangEs="/es/terminos-condiciones" />
      <section className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 mb-2">Términos y Condiciones</h1>
        <p className="text-sm text-gray-500 mb-8">Fecha de vigencia: 1 de enero de 2026 · Última actualización: 14 de diciembre de 2026</p>
        <div className="prose prose-gray dark:prose-invert max-w-none space-y-6 text-gray-700 dark:text-gray-300">
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">1. Aceptación de los términos</h2>
          <p>Al acceder y usar textbolt.net aceptas estos Términos y Condiciones. Si no estás de acuerdo con alguna parte, por favor no uses el sitio.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">2. Descripción del servicio</h2>
          <p>TextBolt ofrece herramientas gratuitas de texto que funcionan en tu navegador: repetidor de texto, generador de texto elegante, generador de texto invisible, contador de caracteres y más. Todo el procesamiento ocurre en tu dispositivo; tu texto nunca se sube a nuestros servidores. El servicio es gratuito para uso personal y comercial y se financia con publicidad de Google AdSense, como se describe en nuestra <Link href="/es/politica-privacidad" className="text-brand hover:underline">Política de Privacidad</Link>. Podemos añadir, cambiar o retirar herramientas y funciones en cualquier momento y sin aviso.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">3. Uso aceptable</h2>
          <p>Aceptas usar TextBolt de forma responsable y solo con fines lícitos. <strong>No debes:</strong></p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Usar las herramientas para spam malicioso, acoso automatizado o saturar canales de mensajería.</li>
            <li>Enviar mensajes repetidos a personas que no han dado su consentimiento, suplantar a otros o evadir filtros y bloqueos de plataformas.</li>
            <li>Usar el texto generado para fraude, phishing, distribución de malware o cualquier actividad ilegal, engañosa o dañina.</li>
            <li>Intentar eludir límites de uso o reutilizar el código del sitio para bots maliciosos.</li>
          </ul>
          <p>Eres el único responsable del texto que generas y de cómo y dónde lo envías, incluido cumplir las normas de WhatsApp, Instagram, Discord, los juegos y cualquier otra plataforma donde lo pegues. Un mensaje divertido entre amigos es el uso previsto; saturar, hacer spam o acosar a otras personas no lo es, y puede hacer que esas plataformas restrinjan tus cuentas.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">4. Propiedad intelectual</h2>
          <p>Conservas el 100% de la propiedad del texto que escribes y del resultado que generas con TextBolt; no reclamamos ningún derecho sobre tu texto. El diseño, el código, el logotipo y la marca del sitio son propiedad de TextBolt. No puedes copiar, redistribuir ni vender el sitio web sin permiso.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">5. Publicidad</h2>
          <p>TextBolt muestra anuncios servidos por Google AdSense. Los anuncios los selecciona Google, no TextBolt, y su aparición en este sitio no significa que respaldemos los productos o servicios anunciados. Tus interacciones con los anunciantes son exclusivamente entre tú y ellos. Nuestra <Link href="/es/politica-cookies" className="text-brand hover:underline">Política de Cookies</Link> explica cómo funcionan las cookies publicitarias y cómo desactivar la personalización.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">6. Limitación de responsabilidad</h2>
          <p>TextBolt se proporciona "tal cual" y "según disponibilidad", sin garantías de ningún tipo. En ningún caso seremos responsables de daños indirectos, incidentales o consecuentes derivados del uso o de la imposibilidad de usar el servicio, ni de las consecuencias de cómo uses el texto generado.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">7. Cambios a los términos</h2>
          <p>Podemos actualizar estos términos de vez en cuando, por ejemplo cuando cambien las herramientas o la publicidad. La fecha de "Última actualización" de arriba indica la revisión más reciente. Seguir usando TextBolt después de una actualización significa que aceptas los términos revisados.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">8. Contacto</h2>
          <p>Para preguntas sobre estos términos, usa nuestro <Link href="/es/contacto" className="text-brand hover:underline">formulario de contacto</Link>, conoce más <Link href="/es/acerca-de" className="text-brand hover:underline">sobre TextBolt</Link> o vuelve a la <Link href="/es" className="text-brand hover:underline">página principal</Link>.</p>
        </div>
      </section>
    </>
  );
}
