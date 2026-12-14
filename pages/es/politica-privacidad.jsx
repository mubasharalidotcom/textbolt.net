import SEOHead from '../../components/SEOHead';
import Link from 'next/link';

export default function PoliticaPrivacidad() {
  return (
    <>
      <SEOHead lang="es" title="Política de Privacidad | TextBolt Herramientas de Texto" description="Cómo trata TextBolt tus datos: las herramientas funcionan 100% en tu navegador, con cookies de Google Analytics y AdSense, y cómo desactivar anuncios." canonical="/es/politica-privacidad" hreflangEn="/privacy-policy" hreflangEs="/es/politica-privacidad" />
      <section className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 mb-2">Política de Privacidad</h1>
        <p className="text-sm text-gray-500 mb-8">Fecha de vigencia: 1 de enero de 2026 · Última actualización: 14 de diciembre de 2026</p>
        <div className="prose prose-gray dark:prose-invert max-w-none space-y-6 text-gray-700 dark:text-gray-300">
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">1. Tu texto nunca sale de tu dispositivo</h2>
          <p>TextBolt procesa todo el texto <strong>exclusivamente en tu navegador web</strong>, con JavaScript en tu propio teléfono u ordenador. El texto que escribes, repites o estilizas nunca se transmite a nuestros servidores, nunca se almacena y nunca se registra. No podemos verlo ni recuperarlo: al cerrar la pestaña, no queda ningún rastro de tu sesión en nuestros sistemas.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">2. Información que no recopilamos</h2>
          <p>No necesitas cuenta, registro ni correo electrónico para usar las herramientas. No recopilamos tu nombre, tu historial de texto, tus contraseñas ni ningún dato personal que escribas en las herramientas, y no mantenemos bases de datos de perfiles de usuario.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">3. Almacenamiento local en tu navegador</h2>
          <p>Usamos el almacenamiento local (<code>localStorage</code>) de tu navegador para recordar tu preferencia de modo oscuro (<code>textbolt-dark</code>) y, en algunas herramientas, tus elementos recientes. Estos datos se quedan en tu dispositivo, no se envían a nuestros servidores y no sirven para rastrearte en otros sitios. Puedes borrarlos cuando quieras desde la configuración de tu navegador.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">4. Google Analytics</h2>
          <p>Usamos Google Analytics 4 para entender, de forma agregada, cómo se usa el sitio: qué páginas y herramientas son populares, desde qué países y regiones llegan las visitas y qué dispositivos y navegadores se usan. Google Analytics instala cookies (como <code>_ga</code>) y procesa datos técnicos, incluida tu dirección IP, que Google trunca en los informes. Nunca enviamos a Google Analytics el texto que escribes en las herramientas. Puedes bloquearlo con el <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">complemento de inhabilitación de Google Analytics</a> o desactivando las cookies en tu navegador.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">5. Publicidad: Google AdSense</h2>
          <p>TextBolt es gratuito y se financia con publicidad servida por <strong>Google AdSense</strong>. Esto significa lo siguiente:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Google es un proveedor externo.</strong> Google y sus socios usan cookies, incluida la cookie de DoubleClick (DART), para mostrar anuncios en TextBolt según tus visitas anteriores a este y a otros sitios web.</li>
            <li><strong>Anuncios personalizados.</strong> Esas cookies permiten a Google mostrar anuncios que pueden ser más relevantes para tus intereses y medir su rendimiento. AdSense también puede usar almacenamiento local y tecnologías similares en tu dispositivo.</li>
            <li><strong>No controlamos las cookies de Google.</strong> Los datos que Google recopila al servir anuncios se rigen por la <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">política de privacidad publicitaria de Google</a>. TextBolt no recibe tu perfil publicitario personal, y el texto que escribes en nuestras herramientas nunca se comparte con Google ni con ningún anunciante.</li>
            <li><strong>Consentimiento en algunas regiones.</strong> Si nos visitas desde el Espacio Económico Europeo, el Reino Unido o Suiza, Google puede mostrarte un mensaje de consentimiento antes de servir anuncios personalizados, y tu elección se guarda en una cookie.</li>
          </ul>
          <p><strong>Cómo desactivar la personalización:</strong> puedes desactivar la publicidad personalizada en cualquier momento en la <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">configuración de anuncios de Google</a> o excluirte de la publicidad personalizada de muchas redes en <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">aboutads.info/choices</a>. Nuestra <Link href="/es/politica-cookies" className="text-brand hover:underline">Política de Cookies</Link> explica cómo bloquear o borrar cookies. Desactivar la personalización no elimina los anuncios por completo, pero dejarán de basarse en tu historial de navegación.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">6. Menores de edad</h2>
          <p>TextBolt es una herramienta de utilidad para público general. No recopilamos a sabiendas información personal de menores de 13 años. Si crees que un menor nos ha facilitado información personal, contáctanos para eliminarla.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">7. Seguridad</h2>
          <p>Todo el tráfico del sitio viaja cifrado con HTTPS. Como tu texto se procesa solo en tu dispositivo, ni siquiera nosotros podemos acceder a tu texto de entrada ni de salida.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">8. Cambios a esta política</h2>
          <p>Podemos actualizar esta política cuando cambien nuestras herramientas, la analítica o la publicidad. La fecha de "Última actualización" de arriba indica cuándo se hicieron los cambios más recientes; los cambios importantes, como añadir un nuevo proveedor de publicidad o analítica, se reflejarán aquí antes de que entren en vigor o en el momento en que lo hagan.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">9. Contacto</h2>
          <p>Para preguntas sobre privacidad, escríbenos a <a href="mailto:privacy@textbolt.net" className="text-brand hover:underline">privacy@textbolt.net</a> o usa nuestro <Link href="/es/contacto" className="text-brand hover:underline">formulario de contacto</Link>. También puedes conocer más <Link href="/es/acerca-de" className="text-brand hover:underline">sobre TextBolt</Link> o volver a las <Link href="/es" className="text-brand hover:underline">herramientas gratuitas</Link>.</p>
        </div>
      </section>
    </>
  );
}
