import SEOHead from '../../components/SEOHead';
import Link from 'next/link';
import { 
  FaBolt, FaShieldHalved, FaWandMagicSparkles, FaMobileScreen, 
  FaRepeat, FaGhost, FaHashtag, FaFilter, FaBroom, FaPalette, 
  FaCheck, FaArrowRight, FaGlobe, FaUsers, FaRocket 
} from 'react-icons/fa6';

export default function AcercaDe() {
  const stats = [
    { value: '100K+', label: 'Límite Máximo de Repeticiones' },
    { value: '0 Bytes', label: 'Datos Almacenados en Servidor' },
    { value: '54', label: 'Estilos Unicode Disponibles' },
    { value: '100%', label: 'Gratis y Privado' },
  ];

  const pillars = [
    {
      icon: <FaBolt className="text-amber-500 text-2xl" />,
      title: 'Velocidad Ultrarrápida',
      desc: 'Repite texto al instante en tu navegador en milisegundos sin demoras de servidor ni latencia de red. Motor optimizado con Web Workers para repeticiones masivas de hasta 100,000 veces.',
    },
    {
      icon: <FaShieldHalved className="text-brand text-2xl" />,
      title: '100% Privado y del Lado del Cliente',
      desc: 'Tu texto nunca sale de tu dispositivo. Todos los cálculos ocurren dentro de tu navegador usando JavaScript local. Sin servidores, sin registros, sin telemetría.',
    },
    {
      icon: <FaWandMagicSparkles className="text-purple-500 text-2xl" />,
      title: 'Estilos Unicode Ricos',
      desc: 'Accede a 54 estilos de fuentes Unicode (Negrita, Cursiva, Gótico, Burbuja, Zalgo), caracteres invisibles, separadores personalizados y plantillas instantáneas.',
    },
    {
      icon: <FaMobileScreen className="text-blue-500 text-2xl" />,
      title: 'Móvil y WhatsApp Ready',
      desc: 'Optimizado para pantallas táctiles móviles con compartir en 1 toque en WhatsApp, Telegram, SMS y portapapeles.',
    },
  ];

  const tools = [
    { href: '/es/', icon: <FaRepeat className="text-brand text-xl" />, title: 'Repetidor de Texto', desc: 'Repite texto, palabras y emojis hasta 100,000 veces al instante' },
    { href: '/es/generador-texto-elegante', icon: <FaWandMagicSparkles className="text-amber-500 text-xl" />, title: 'Generador de Texto Elegante', desc: '54 fuentes Unicode para Instagram, WhatsApp y juegos' },
    { href: '/es/generador-texto-invisible', icon: <FaGhost className="text-purple-500 text-xl" />, title: 'Generador de Texto Invisible', desc: '17 tipos de caracteres invisibles para mensajes en blanco' },
    { href: '/es/contador-de-caracteres', icon: <FaHashtag className="text-blue-500 text-xl" />, title: 'Contador de Caracteres', desc: 'Cuenta caracteres, palabras, oraciones y tiempo de lectura' },
    { href: '/es/eliminador-lineas-duplicadas', icon: <FaFilter className="text-emerald-500 text-xl" />, title: 'Eliminador de Líneas Duplicadas', desc: 'Elimina líneas repetidas con opciones de mayúsculas' },
    { href: '/es/limpieza-de-lineas', icon: <FaBroom className="text-teal-500 text-xl" />, title: 'Limpieza de Líneas', desc: 'Recorta espacios, elimina líneas vacías y ordena texto' },
    { href: '/es/generador-arte-texto', icon: <FaPalette className="text-pink-500 text-xl" />, title: 'Generador de Arte de Texto', desc: '39 patrones: corazones, estrellas y cajas de texto' },
  ];


  const aboutSchema = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "name": "Acerca de TextBolt",
      "url": "https://textbolt.net/es/acerca-de",
      "dateModified": "2026-12-14",
      "inLanguage": "es",
      "mainEntity": {
        "@type": "Organization",
        "name": "TextBolt",
        "url": "https://textbolt.net",
        "description": "Herramientas de texto gratuitas en el navegador: repetidor de texto, generador de texto elegante, texto invisible y más. Sin registro."
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://textbolt.net/es/" },
        { "@type": "ListItem", "position": 2, "name": "Acerca de", "item": "https://textbolt.net/es/acerca-de" }
      ]
    }
  ];

  return (
    <>
      <SEOHead
        lang="es"
        title="Acerca de TextBolt: Herramientas de Texto Gratuitas"
        description="TextBolt reúne herramientas de texto gratuitas en el navegador: repite texto hasta 100.000 veces, crea fuentes elegantes y copia caracteres invisibles."
        canonical="/es/acerca-de"
        keywords="acerca de TextBolt, repetidor de texto gratis, utilidades de texto, fuentes bonitas online, herramientas de texto privadas"
        schema={aboutSchema}
        hreflangEn="/about"
        hreflangEs="/es/acerca-de"
      />

      {/* Hero Header */}
      <section className="bg-gradient-to-br from-emerald-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-950 dark:to-emerald-950/20 py-10 sm:py-16 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold text-xs mb-4 border border-emerald-200 dark:border-emerald-800">
            <FaBolt className="text-brand text-sm" /> Herramientas de Texto Gratis, Sin Registro
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 dark:text-gray-100 leading-tight mb-4">
            Acerca de <span className="bg-gradient-to-r from-brand to-emerald-400 bg-clip-text text-transparent">TextBolt</span>
          </h1>
          <p className="text-base sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Herramientas de texto gratuitas que funcionan en tu navegador: repite, estiliza, cuenta y limpia texto sin cuenta, y sin que tu texto salga de tu dispositivo.
          </p>

          {/* Key Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-8 pt-8 border-t border-gray-200/80 dark:border-gray-800">
            {stats.map(s => (
              <div key={s.label} className="p-3.5 rounded-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xs border border-gray-200 dark:border-gray-800 shadow-2xs">
                <p className="text-xl sm:text-2xl font-black text-brand m-0">{s.value}</p>
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-0.5 m-0">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto px-4 py-10 sm:py-16 space-y-12">
        
        {/* Mission Statement */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 sm:p-10 shadow-xs">
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
            <FaRocket className="text-amber-500" /> Nuestra Misión
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed m-0">
            TextBolt existe porque las tareas simples de texto no deberían exigir descargar una aplicación, crear una cuenta o enviar tu texto a un servidor. Repetir un mensaje, estilizar un nombre o eliminar líneas duplicadas toma segundos en el navegador, y ahí es donde funcionan nuestras herramientas: gratis, rápido y privado por diseño.
          </p>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mt-3 m-0">
            El objetivo es sencillo: que cada herramienta haga bien una tarea, explique sus límites con honestidad y no te pida datos que no necesita.
          </p>
        </div>

        {/* Privacy & Engineering Values */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 sm:p-10 shadow-xs">
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
            <FaShieldHalved className="text-brand" /> Privacidad por Diseño
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
            Muchas utilidades de texto envían lo que escribes a un servidor para procesarlo. Las herramientas de TextBolt hacen el trabajo <strong>en tu navegador, del lado del cliente</strong>, así que tu texto no se transmite ni se guarda en nuestros servidores.
          </p>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mt-3">
            Tanto si limpias una lista de clientes como si preparas un mensaje de WhatsApp, el cálculo ocurre en tu pestaña. Al cerrarla, el texto desaparece. El sitio sí carga scripts de publicidad y analítica, descritos en las políticas de privacidad y cookies, pero esos scripts nunca reciben el texto que escribes en las herramientas.
          </p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { icon: <FaCheck className="text-brand" />, text: 'Sin servidores externos' },
              { icon: <FaCheck className="text-brand" />, text: 'Tu texto no sale del navegador' },
              { icon: <FaCheck className="text-brand" />, text: 'Sin registro ni cuenta' },
            ].map(item => (
              <div key={item.text} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                {item.icon} <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Pillars Grid */}
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-gray-100 mb-6 text-center">
            Por Qué la Gente Usa TextBolt
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map(p => (
              <div key={p.title} className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xs hover:border-emerald-500 transition-all">
                <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/80 w-fit mb-3">{p.icon}</div>
                <h3 className="font-extrabold text-gray-900 dark:text-gray-100 text-base mb-1.5">{p.title}</h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed m-0">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tools Suite Grid */}
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-gray-100 mb-6 text-center">
            Explora Nuestras Herramientas Gratuitas
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {tools.map(t => (
              <Link key={t.href} href={t.href} className="group p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-brand hover:shadow-md transition-all">
                <div className="mb-2.5">{t.icon}</div>
                <h3 className="font-bold text-sm text-gray-900 dark:text-gray-100 group-hover:text-brand transition-colors mb-1">{t.title}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-normal m-0">{t.desc}</p>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-brand mt-3 group-hover:translate-x-1 transition-transform">
                  Probar Herramienta <FaArrowRight className="text-[10px]" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Who Uses TextBolt */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 sm:p-10 shadow-xs">
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
            <FaUsers className="text-purple-500" /> ¿Quién Usa TextBolt?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: 'Estudiantes', desc: 'Para tareas, proyectos y presentaciones que requieren texto formateado.' },
              { title: 'Creadores de Contenido', desc: 'Para bios de Instagram, captions de TikTok y nombres de Discord.' },
              { title: 'Gamers', desc: 'Para nombres estilosos en Free Fire, BGMI, PUBG y Valorant.' },
              { title: 'Profesionales de Marketing', desc: 'Para campañas de WhatsApp, mensajes repetitivos y pruebas de texto.' },
            ].map(u => (
              <div key={u.title} className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700">
                <h3 className="font-bold text-sm text-gray-900 dark:text-gray-100 mb-1">{u.title}</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 m-0">{u.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Qué es TextBolt / Cómo funciona / Para quién */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 sm:p-10 shadow-xs space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-gray-100 m-0">Qué es TextBolt</h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed m-0">
            TextBolt es un conjunto de herramientas de texto gratuitas que funcionan en tu navegador. La herramienta principal es el <Link href="/es/" className="text-brand font-semibold hover:underline">repetidor de texto</Link>, que repite una palabra, una frase o un emoji hasta 100.000 veces para mensajes de WhatsApp, pies de foto y bromas. Junto a él hay seis herramientas más: un <Link href="/es/generador-texto-elegante" className="text-brand font-semibold hover:underline">generador de texto elegante</Link> con 54 estilos Unicode, un <Link href="/es/generador-texto-invisible" className="text-brand font-semibold hover:underline">generador de texto invisible</Link> con 17 caracteres, un contador de caracteres, un eliminador de líneas duplicadas, una herramienta de limpieza de líneas y un generador de arte de texto con 39 patrones. Todo es gratis, sin cuenta, en móvil y ordenador.
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-gray-100 m-0 pt-2">Cómo funcionan las herramientas</h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed m-0">
            Cuando escribes en una herramienta de TextBolt, el trabajo ocurre en tu dispositivo. El repetidor usa un Web Worker para cantidades grandes y así la página no se congela, y las demás herramientas convierten o limpian tu texto con JavaScript en la pestaña. El texto que introduces no se envía ni se guarda en nuestros servidores. El sitio se sostiene con publicidad, así que las páginas cargan scripts de anuncios y analítica descritos en la <Link href="/es/politica-cookies" className="text-brand font-semibold hover:underline">política de cookies</Link> y la <Link href="/es/politica-privacidad" className="text-brand font-semibold hover:underline">política de privacidad</Link>. Eso es independiente de tu texto, que se queda en tu navegador. Un detalle honesto: la ñ y las vocales con tilde no tienen versiones con estilo en Unicode, así que quedan en fuente normal dentro del texto elegante.
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-gray-100 m-0 pt-2">Para quién es TextBolt</h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed m-0">
            La mayoría llega con una tarea pequeña: enviar un mensaje repetido por WhatsApp, crear un nombre estiloso para un juego, dejar una biografía de Instagram en blanco o limpiar una lista de líneas. El <Link href="/es/blog" className="text-brand font-semibold hover:underline">blog de TextBolt</Link> explica esas tareas paso a paso, incluidos los límites que sorprenden, como el recorte de WhatsApp en mensajes largos compartidos. Si algo no funciona como se describe, o quieres una herramienta que aún no tenemos, la <Link href="/es/contacto" className="text-brand font-semibold hover:underline">página de contacto</Link> es el lugar para contárnoslo.
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500 m-0 pt-2">Última actualización: 14 de diciembre de 2026</p>
        </div>

        {/* Call to Action Banner */}
        <div className="p-8 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-center shadow-lg">
          <h3 className="text-xl sm:text-2xl font-black mb-2">¿Listo para repetir o formatear tu texto?</h3>
          <p className="text-xs sm:text-sm text-emerald-100 mb-6 max-w-lg mx-auto">
            Sin registro. Genera mensajes repetidos, fuentes elegantes y texto invisible al instante.
          </p>
          <Link href="/es/" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-emerald-700 font-extrabold text-sm shadow-md hover:bg-emerald-50 transition-all active:scale-95">
            <FaBolt className="text-emerald-600" /> Iniciar Repetidor de Texto
          </Link>
        </div>
      </section>
    </>
  );
}
