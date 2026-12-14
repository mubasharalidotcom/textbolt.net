import SEOHead from '../../components/SEOHead';
import Link from 'next/link';

export default function AvisoLegal() {
  return (
    <>
      <SEOHead lang="es" title="Aviso Legal de TextBolt | Limitaciones y Uso del Servicio" description="Aviso legal de TextBolt: herramientas gratuitas tal cual, el renderizado Unicode varía según el dispositivo y los anuncios los sirve Google AdSense." canonical="/es/aviso-legal" hreflangEn="/disclaimer" hreflangEs="/es/aviso-legal" />
      <section className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 mb-2">Aviso Legal</h1>
        <p className="text-sm text-gray-500 mb-8">Fecha de vigencia: 1 de enero de 2026 · Última actualización: 14 de diciembre de 2026</p>
        <div className="space-y-6 text-gray-700 dark:text-gray-300">
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">1. Información general</h2>
          <p>Las herramientas y la información de textbolt.net se ofrecen solo con fines informativos, educativos y de utilidad. Aunque buscamos mantener las herramientas precisas y disponibles, todo el servicio se proporciona "tal cual" y "según disponibilidad", sin garantías de ningún tipo, expresas o implícitas. Nada de lo publicado en este sitio constituye asesoramiento legal, médico, financiero ni profesional de ningún tipo.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">2. Compatibilidad de fuentes y símbolos Unicode</h2>
          <p>Las letras elegantes, los caracteres invisibles y los símbolos que genera TextBolt siguen el estándar Unicode, pero su apariencia depende del sistema operativo, las fuentes y la aplicación de quien los recibe (WhatsApp, Instagram, Discord, Free Fire, BGMI, etc.). Los sistemas antiguos o algunas aplicaciones pueden mostrar cuadros vacíos o fuentes de sustitución. No garantizamos que el texto se vea idéntico en todas las plataformas; pruébalo antes de usarlo en un nombre importante.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">3. Sin afiliación con terceros</h2>
          <p>TextBolt es una utilidad web independiente y <strong>no está afiliado, asociado, autorizado ni respaldado por WhatsApp, Meta, Instagram, Discord, Krafton, Garena ni ninguna de sus filiales</strong>. Todos los nombres de productos, logotipos y marcas pertenecen a sus respectivos propietarios y se mencionan solo con fines descriptivos.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">4. Publicidad y enlaces externos</h2>
          <p>TextBolt muestra anuncios servidos por Google AdSense. No elegimos los anuncios individuales ni respaldamos los productos, servicios o afirmaciones que contienen. Al hacer clic en un anuncio o en un enlace externo llegas a un sitio de terceros cuyo contenido y prácticas de privacidad no controlamos. Revisa los términos y la política de privacidad de cualquier sitio externo que visites. Nuestra <Link href="/es/politica-cookies" className="text-brand hover:underline">Política de Cookies</Link> explica cómo funcionan las cookies publicitarias.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">5. Uso responsable</h2>
          <p>Eres responsable de cómo usas el texto generado. TextBolt no respalda ni apoya el uso del servicio para spam, acoso ni actividades ilegales o dañinas, como se detalla en nuestros <Link href="/es/terminos-condiciones" className="text-brand hover:underline">Términos y Condiciones</Link>.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">6. Limitación de responsabilidad</h2>
          <p>En ningún caso TextBolt será responsable de daños directos, indirectos o consecuentes derivados del uso del texto generado, de los límites o sanciones que impongan aplicaciones de terceros, o del contenido que envíes con nuestras herramientas.</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">7. Contacto</h2>
          <p>Para consultas legales: <a href="mailto:legal@textbolt.net" className="text-brand hover:underline">legal@textbolt.net</a> o nuestro <Link href="/es/contacto" className="text-brand hover:underline">formulario de contacto</Link>. También puedes conocer más <Link href="/es/acerca-de" className="text-brand hover:underline">sobre TextBolt</Link> o volver a las <Link href="/es" className="text-brand hover:underline">herramientas gratuitas</Link>.</p>
        </div>
      </section>
    </>
  );
}
