import BlogLayoutES from '../../../components/BlogLayoutES';
import Link from 'next/link';
import { LiveBoldConverter } from '../../../components/InteractiveBlogWidgets';

const FAQS = [
  {
    q: '¿Cómo pongo negrita en los chats normales de WhatsApp?',
    a: 'Dentro de un mensaje de WhatsApp encierra la palabra entre un solo asterisco por lado, por ejemplo *hola*, y WhatsApp la muestra en negrita. Para la biografía, el estado, tu información y los nombres de grupo, donde los asteriscos no funcionan, usa el texto en negrita Unicode de esta página.'
  },
  {
    q: '¿Cómo se pone negrita en Discord?',
    a: 'En los mensajes de Discord la negrita nativa usa dos asteriscos por lado, por ejemplo **hola**. En apodos, nombres de servidor y tu biografía no hay formato, así que ahí necesitas caracteres Unicode en negrita copiados desde el generador.'
  },
  {
    q: '¿Por qué la ñ y las tildes se quedan normales en la negrita?',
    a: 'Unicode no incluye versiones en negrita de la ñ ni de á, é, í, ó, ú, y tampoco de ¡ y ¿. Esas letras quedan en la fuente normal dentro del texto en negrita, por ejemplo 𝗙𝗲𝗹𝗶𝘇 𝗖𝘂𝗺𝗽𝗹𝗲𝗮ñ𝗼𝘀. Es normal y le pasa a todos los generadores, no es un fallo de tu teléfono.'
  },
  {
    q: '¿Qué estilos de negrita incluyen números?',
    a: 'La Negrita normal y la Negrita Serif sí incluyen dígitos estilizados, como 𝟭𝟮𝟯 y 𝟏𝟐𝟑. La Negrita Cursiva y la Negrita Serif Cursiva no, así que un nombre como 𝙎𝙉𝙄𝙋𝙀𝙍99 conserva los números normales. Si el número importa, elige uno de los dos primeros estilos.'
  },
  {
    q: '¿El texto en negrita funciona en Instagram?',
    a: 'Sí, en la biografía, el nombre para mostrar, los pies de foto y los comentarios, porque son caracteres de texto normales. No funciona en el nombre de usuario con @, que solo admite letras, números y guiones bajos sin estilo.'
  },
  {
    q: '¿Por qué a veces la negrita se ve como cuadritos?',
    a: 'En teléfonos muy antiguos o apps con fuentes limitadas, algunos caracteres Unicode se dibujan como cuadros vacíos. La Negrita normal es el estilo más compatible de todos; si un estilo decorativo se ve roto en el teléfono de alguien, cambia a Negrita o Negrita Serif.'
  },
  {
    q: '¿La negrita Unicode afecta a la búsqueda y a los lectores de pantalla?',
    a: 'Sí. Para un buscador, 𝗵𝗼𝗹𝗮 y hola son caracteres distintos, así que una palabra clave escrita solo en negrita puede no aparecer en búsquedas. Los lectores de pantalla también pueden leerla letra por letra. Úsala para destacar títulos cortos y deja el texto importante en letras normales.'
  },
  {
    q: '¿Es gratis y necesito crear una cuenta?',
    a: 'Es gratis y no necesitas cuenta ni instalar nada. La conversión se hace en tu navegador, así que el texto que escribes no se sube a ningún servidor.'
  },
];

export default function BlogPost() {
  return (
    <BlogLayoutES
      title="Texto en Negrita: Copiar y Pegar Gratis"
      description="Texto en negrita para copiar y pegar en WhatsApp, Instagram y Discord: 4 estilos Unicode, ejemplos y cuándo usar asteriscos en lugar de caracteres."
      date="27 de Agosto de 2026"
      readTime="6 min de lectura"
      tags={['Negrita', 'Texto en Negrita', 'WhatsApp', 'Instagram', 'Unicode']}
      canonical="/es/blog/texto-en-negrita-generador"
      currentSlug="texto-en-negrita-generador"
      hreflangEn="/blog/bold-text-generator"
      image="/images/blog-bold-text-generator.webp"
      imageAlt="Letra B gigante en negrita negra con letras normales difuminadas detrás"
      faqs={FAQS}
      updated="14 de diciembre de 2026"
      dateISO="2026-08-27"
      updatedISO="2026-12-14"
    >
      <p>
        Un generador de <strong>texto en negrita</strong> convierte tus letras normales en caracteres Unicode en negrita que puedes copiar y pegar en cualquier sitio, incluso en apps sin botón de formato. Escribe tu texto, elige un estilo, copia y pégalo en tu biografía de Instagram, tu estado de WhatsApp o tu nombre de juego. No es formato: los caracteres mismos son gruesos, así que se mantienen en negrita en toda app que los muestre.
      </p>

      {/* Widget Interactivo de Conversión en Vivo */}
      <LiveBoldConverter isSpanish={true} />

      <div className="p-4 my-6 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl border border-emerald-200 dark:border-emerald-800">
        <strong>💡 Método rápido:</strong> Escribe tu frase en la caja de arriba y copia el estilo que te guste. Para ver los 54 estilos completos, visita el <Link href="/es/generador-texto-elegante" className="text-brand font-bold hover:underline">generador de texto elegante</Link>; la negrita es la opción más segura para que se lea bien.
      </div>

      <h2>Cómo generar texto en negrita paso a paso</h2>
      <p>
        Generar texto en negrita toma cuatro pasos y funciona igual en el móvil y en el ordenador. Nada se sube a un servidor: la conversión ocurre en tu navegador.
      </p>
      <ol className="space-y-2 my-4 list-decimal list-inside text-gray-700 dark:text-gray-300">
        <li>Escribe o pega tu texto en la caja interactiva de arriba, o abre el <Link href="/es/generador-texto-elegante" className="text-brand font-bold hover:underline">generador de texto elegante</Link> completo.</li>
        <li>Elige un estilo de negrita: en la caja de esta página tienes <strong>Negrita Sans</strong>, <strong>Negrita Serif</strong> y <strong>Gótico Negrita</strong>.</li>
        <li>Pulsa <strong>Copiar</strong> junto al estilo que te guste.</li>
        <li>Pégalo en Instagram, WhatsApp, Discord o la app que quieras.</li>
      </ol>
      <p>
        Si quieres esa línea en negrita repetida muchas veces, para un pie de foto o un muro de mensajes, pégala en el <Link href="/es/" className="text-brand font-bold hover:underline">repetidor de texto</Link> y genera hasta 100,000 copias con el separador y la numeración que elijas.
      </p>

      <h2>Los 4 estilos de negrita, comparados</h2>
      <p>
        Hay cuatro estilos de negrita en el generador completo y no son intercambiables: solo dos incluyen números. Elige según si tu texto lleva dígitos y qué tan formal quieres que se vea.
      </p>
      <div className="overflow-x-auto my-4">
        <table className="w-full text-sm border-collapse">
          <thead><tr className="bg-gray-100 dark:bg-gray-800"><th className="border border-gray-200 dark:border-gray-700 p-2 text-left">Estilo</th><th className="border border-gray-200 dark:border-gray-700 p-2 text-left">Ejemplo</th><th className="border border-gray-200 dark:border-gray-700 p-2 text-left">¿Números?</th><th className="border border-gray-200 dark:border-gray-700 p-2 text-left">Ideal para</th></tr></thead>
          <tbody>
            <tr className="border-b border-gray-200 dark:border-gray-700"><td className="p-2 font-bold">Negrita</td><td className="p-2 font-mono">𝗛𝗼𝗹𝗮 𝟭𝟮𝟯</td><td className="p-2">Sí</td><td className="p-2">Nombres, bios, casi todo</td></tr>
            <tr className="border-b border-gray-200 dark:border-gray-700"><td className="p-2 font-bold">Negrita Serif</td><td className="p-2 font-mono">𝐇𝐨𝐥𝐚 𝟏𝟐𝟑</td><td className="p-2">Sí</td><td className="p-2">Títulos formales, encabezados</td></tr>
            <tr className="border-b border-gray-200 dark:border-gray-700"><td className="p-2 font-bold">Negrita Cursiva</td><td className="p-2 font-mono">𝙃𝙤𝙡𝙖</td><td className="p-2">No</td><td className="p-2">Énfasis con movimiento</td></tr>
            <tr className="border-b border-gray-200 dark:border-gray-700"><td className="p-2 font-bold">Negrita Serif Cursiva</td><td className="p-2 font-mono">𝑯𝒐𝒍𝒂</td><td className="p-2">No</td><td className="p-2">Citas, pies de foto elegantes</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        El detalle de los números sorprende a mucha gente: en Negrita Cursiva, un nombre como 𝙎𝙉𝙄𝙋𝙀𝙍99 conserva los dígitos normales entre letras estilizadas, y esa mezcla se ve rota en lugar de elegante. Si el número es parte de tu identidad, quédate con Negrita o Negrita Serif.
      </p>

      <h2>La ñ y las tildes no tienen negrita</h2>
      <p>
        Este es el detalle que casi ninguna guía en español menciona: Unicode no incluye versiones en negrita de la ñ ni de las vocales con tilde á, é, í, ó, ú, y tampoco de los signos ¡ y ¿. Esas letras quedan normales dentro del texto en negrita, como en 𝗙𝗲𝗹𝗶𝘇 𝗖𝘂𝗺𝗽𝗹𝗲𝗮ñ𝗼𝘀 o 𝗦í𝗴𝘂𝗲𝗺𝗲.
      </p>
      <p>
        No es un fallo del generador ni de tu teléfono, y le pasa a cualquier herramienta que use caracteres Unicode. Tienes dos salidas: aceptar la letra normal, que la mayoría de la gente ni nota en una línea corta, o escribir la palabra sin tilde solo en el título decorado y mantener la ortografía correcta en el resto del texto. Para un nombre propio con ñ, como Iñaki o Núñez, la primera opción suele verse mejor que quitar la letra.
      </p>

      <h2>Ejemplos de texto en negrita para copiar</h2>
      <p>
        Estas son las frases que más se ponen en negrita, mostradas en el estilo Negrita normal. Genera tu propia versión arriba para que el texto diga exactamente lo que necesitas.
      </p>
      <div className="overflow-x-auto my-4">
        <table className="w-full text-sm border-collapse">
          <thead><tr className="bg-gray-100 dark:bg-gray-800"><th className="border border-gray-200 dark:border-gray-700 p-2 text-left">Texto normal</th><th className="border border-gray-200 dark:border-gray-700 p-2 text-left">Texto en negrita</th><th className="border border-gray-200 dark:border-gray-700 p-2 text-left">Uso recomendado</th></tr></thead>
          <tbody>
            <tr className="border-b border-gray-200 dark:border-gray-700"><td className="p-2">Hola Mundo</td><td className="p-2 font-mono">𝗛𝗼𝗹𝗮 𝗠𝘂𝗻𝗱𝗼</td><td className="p-2">Encabezados de bio</td></tr>
            <tr className="border-b border-gray-200 dark:border-gray-700"><td className="p-2">Te Quiero</td><td className="p-2 font-mono">𝗧𝗲 𝗤𝘂𝗶𝗲𝗿𝗼</td><td className="p-2">Mensajes románticos</td></tr>
            <tr className="border-b border-gray-200 dark:border-gray-700"><td className="p-2">Feliz Cumpleaños</td><td className="p-2 font-mono">𝗙𝗲𝗹𝗶𝘇 𝗖𝘂𝗺𝗽𝗹𝗲𝗮ñ𝗼𝘀</td><td className="p-2">Felicitaciones, nota la ñ normal</td></tr>
            <tr className="border-b border-gray-200 dark:border-gray-700"><td className="p-2">Buenos Días</td><td className="p-2 font-mono">𝗕𝘂𝗲𝗻𝗼𝘀 𝗗í𝗮𝘀</td><td className="p-2">Estados de WhatsApp</td></tr>
            <tr className="border-b border-gray-200 dark:border-gray-700"><td className="p-2">Sígueme</td><td className="p-2 font-mono">𝗦í𝗴𝘂𝗲𝗺𝗲</td><td className="p-2">Llamadas a la acción</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Dónde funciona la negrita y dónde ganan los asteriscos</h2>
      <p>
        Algunas apps ya ponen negrita de forma nativa dentro de los mensajes, y ahí la nativa es más limpia: es formato real, los lectores de pantalla la entienden y la búsqueda sigue encontrando las palabras. La negrita Unicode gana su lugar donde no existe formato: nombres, bios y campos de perfil.
      </p>
      <div className="overflow-x-auto my-4">
        <table className="w-full text-sm border-collapse">
          <thead><tr className="bg-gray-100 dark:bg-gray-800"><th className="border border-gray-200 dark:border-gray-700 p-2 text-left">Plataforma</th><th className="border border-gray-200 dark:border-gray-700 p-2 text-left">Negrita nativa</th><th className="border border-gray-200 dark:border-gray-700 p-2 text-left">Usa negrita Unicode para</th></tr></thead>
          <tbody>
            <tr className="border-b border-gray-200 dark:border-gray-700"><td className="p-2 font-bold">WhatsApp</td><td className="p-2 font-mono">*texto* en mensajes</td><td className="p-2">Info, nombres de grupo, estado</td></tr>
            <tr className="border-b border-gray-200 dark:border-gray-700"><td className="p-2 font-bold">Discord</td><td className="p-2 font-mono">**texto** en mensajes</td><td className="p-2">Apodos, nombres de servidor, bio</td></tr>
            <tr className="border-b border-gray-200 dark:border-gray-700"><td className="p-2 font-bold">Instagram</td><td className="p-2">No tiene</td><td className="p-2">Bio, pies de foto, nombre para mostrar</td></tr>
            <tr className="border-b border-gray-200 dark:border-gray-700"><td className="p-2 font-bold">TikTok</td><td className="p-2">No tiene</td><td className="p-2">Nombre visible, biografía</td></tr>
            <tr className="border-b border-gray-200 dark:border-gray-700"><td className="p-2 font-bold">X (Twitter)</td><td className="p-2">No tiene</td><td className="p-2">Nombre para mostrar, bio, publicaciones</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Ojo con la diferencia que más se confunde: WhatsApp usa un solo asterisco por lado, *así*, mientras Discord usa dos, **así**. Si pegas el formato de una app en la otra, los asteriscos se verán como texto normal.
      </p>

      <h2>Texto en negrita para nombres de juegos</h2>
      <p>
        La negrita es de los estilos más usados en nombres de Free Fire, BGMI y PUBG Mobile porque se lee bien en el feed de bajas y se dibuja en casi cualquier teléfono. Aun así, ningún estilo se ve perfecto en el 100% de dispositivos: en modelos muy antiguos puede aparecer algún cuadrito, así que prueba tu nombre en el perfil antes de gastar una tarjeta de cambio de nombre.
      </p>
      <p>
        Para un nombre de juego, combina una palabra corta en negrita con un solo par de símbolos, por ejemplo ꧁𝗦𝗵𝗮𝗱𝗼𝘄꧂, y cuenta los caracteres totales antes de pegarlo. Si tu nombre lleva números, usa Negrita o Negrita Serif para que los dígitos también salgan estilizados. Nuestra guía de <Link href="/es/blog/generador-nombres-free-fire" className="text-brand font-bold hover:underline">nombres para Free Fire</Link> trae ideas listas para copiar con símbolos que sí se dibujan en el juego.
      </p>

      <div className="p-4 my-6 bg-amber-50 dark:bg-amber-950/40 rounded-xl border border-amber-200 dark:border-amber-800">
        <strong>⚠️ Accesibilidad:</strong> Para un buscador, 𝗵𝗼𝗹𝗮 no es lo mismo que hola, y un lector de pantalla puede deletrear el texto en negrita letra por letra. Destaca solo títulos y líneas cortas con negrita Unicode, y deja la información importante, como tu ciudad o tu oficio, en letras normales para que la gente te encuentre.
      </div>

      <h2>Preguntas frecuentes</h2>
      <div className="space-y-3 my-6">
        {FAQS.map((f) => (
          <div key={f.q} className="p-4 bg-gray-50 dark:bg-gray-800/60 rounded-xl border border-gray-200 dark:border-gray-700">
            <strong className="block text-gray-900 dark:text-gray-100 font-bold mb-1">{f.q}</strong>
            <p className="text-sm text-gray-600 dark:text-gray-400">{f.a}</p>
          </div>
        ))}
      </div>

      <h2>Lecturas relacionadas</h2>
      <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1 my-4">
        <li><Link href="/es/blog/texto-elegante-instagram" className="text-brand hover:underline">Texto Elegante para Instagram</Link></li>
        <li><Link href="/es/blog/generador-texto-invisible-guia" className="text-brand hover:underline">Guía del Texto Invisible</Link></li>
        <li><Link href="/es/blog/como-enviar-mensaje-en-blanco-whatsapp" className="text-brand hover:underline">Mensaje en Blanco en WhatsApp</Link></li>
      </ul>
    </BlogLayoutES>
  );
}
