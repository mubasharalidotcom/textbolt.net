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
    { value: '50+', label: 'Estilos Unicode Disponibles' },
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
      desc: 'Accede a 50+ estilos de fuentes Unicode (Negrita, Cursiva, Gótico, Burbuja, Zalgo), caracteres invisibles, separadores personalizados y plantillas instantáneas.',
    },
    {
      icon: <FaMobileScreen className="text-blue-500 text-2xl" />,
      title: 'Móvil y WhatsApp Ready',
      desc: 'Optimizado para pantallas táctiles móviles con compartir en 1 toque en WhatsApp, Telegram, SMS y portapapeles. Diseño mobile-first para usuarios de India y Latinoamérica.',
    },
  ];

  const tools = [
    { href: '/es/', icon: <FaRepeat className="text-brand text-xl" />, title: 'Repetidor de Texto', desc: 'Repite texto, palabras y emojis hasta 100,000 veces al instante' },
    { href: '/es/generador-texto-elegante', icon: <FaWandMagicSparkles className="text-amber-500 text-xl" />, title: 'Generador de Texto Elegante', desc: '50+ fuentes Unicode para Instagram, WhatsApp y juegos' },
    { href: '/es/generador-texto-invisible', icon: <FaGhost className="text-purple-500 text-xl" />, title: 'Generador de Texto Invisible', desc: '17 tipos de caracteres invisibles para mensajes en blanco' },
    { href: '/es/contador-de-caracteres', icon: <FaHashtag className="text-blue-500 text-xl" />, title: 'Contador de Caracteres', desc: 'Cuenta caracteres, palabras, oraciones y tiempo de lectura' },
    { href: '/es/eliminador-lineas-duplicadas', icon: <FaFilter className="text-emerald-500 text-xl" />, title: 'Eliminador de Líneas Duplicadas', desc: 'Elimina líneas repetidas con opciones de mayúsculas' },
    { href: '/es/limpieza-de-lineas', icon: <FaBroom className="text-teal-500 text-xl" />, title: 'Limpieza de Líneas', desc: 'Recorta espacios, elimina líneas vacías y ordena texto' },
    { href: '/es/generador-arte-texto', icon: <FaPalette className="text-pink-500 text-xl" />, title: 'Generador de Arte de Texto', desc: 'Corazones, estrellas, cajas ASCII y patrones decorativos' },
  ];

  const timeline = [
    { year: '2024', title: 'Inicio del Proyecto', desc: 'TextBolt nace como una herramienta simple de repetición de texto en PHP.' },
    { year: '2025', title: 'Migración a Next.js', desc: 'Reescritura completa con Next.js, Tailwind CSS y motor client-side para máxima velocidad.' },
    { year: '2026', title: 'Plataforma Completa', desc: 'Expansión a 7 herramientas, 11+ artículos de blog, soporte en español y optimización GEO para IA.' },
  ];

  const aboutSchema = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "name": "Acerca de TextBolt",
      "url": "https://textbolt.net/es/acerca-de",
      "mainEntity": {
        "@type": "Organization",
        "name": "TextBolt",
        "url": "https://textbolt.net",
        "description": "Plataforma gratuita de utilidades de texto: repetidor de texto, generador de fuentes elegantes y texto invisible.",
        "foundingDate": "2024"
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
        title="Acerca de TextBolt — Utilidades de Texto Gratuitas y Privadas"
        description="Conoce TextBolt: la plataforma gratuita de repetidor de texto, fuentes bonitas y texto invisible. 100% privado, client-side, sin registro. Repite texto hasta 100,000 veces."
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
            <FaBolt className="text-brand text-sm" /> El Futuro de las Utilidades de Texto
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 dark:text-gray-100 leading-tight mb-4">
            Acerca de <span className="bg-gradient-to-r from-brand to-emerald-400 bg-clip-text text-transparent">TextBolt</span>
          </h1>
          <p className="text-base sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            La plataforma de procesamiento de texto todo en uno creada para máxima velocidad, privacidad total y mensajería creativa. Usada por miles de personas en India, Latinoamérica y todo el mundo.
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
            TextBolt fue creado para resolver una frustración común: herramientas de repetición de texto lentas y llenas de anuncios que requieren descargas o almacenan datos privados. Creemos que las utilidades web deben ser <strong>ultrarrápidas, 100% gratuitas, privadas y hermosamente diseñadas</strong>.
          </p>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mt-3 m-0">
            Nuestro objetivo es ser la plataforma de referencia para estudiantes, creadores de contenido, gamers y profesionales de marketing que necesitan herramientas de texto confiables y sin complicaciones.
          </p>
        </div>

        {/* Privacy & Engineering Values */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 sm:p-10 shadow-xs">
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
            <FaShieldHalved className="text-brand" /> Privacidad por Diseño y Cero Telemetría
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
            A diferencia de la mayoría de utilidades de texto en línea que envían tus datos a servidores externos para su procesamiento o recopilan registros de tus mensajes, TextBolt opera bajo una estricta arquitectura <strong>Zero-Knowledge del lado del cliente</strong>.
          </p>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mt-3">
            Esto significa que tus contraseñas de prueba, listas de clientes, mensajes personales de WhatsApp o extractos confidenciales de bases de datos se procesan exclusivamente en la memoria RAM de tu navegador. Al cerrar la pestaña, cualquier dato no guardado en tu propio almacenamiento local desaparece por completo sin dejar rastro en ningún servidor.
          </p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { icon: <FaCheck className="text-brand" />, text: 'Sin servidores externos' },
              { icon: <FaCheck className="text-brand" />, text: 'Sin cookies de rastreo' },
              { icon: <FaCheck className="text-brand" />, text: 'Sin recopilación de datos' },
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
            Por Qué Millones Eligen TextBolt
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

        {/* Timeline */}
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-gray-100 mb-6 text-center">
            Nuestra Historia
          </h2>
          <div className="space-y-4">
            {timeline.map((t, i) => (
              <div key={t.year} className="flex gap-4 items-start">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-brand text-white flex items-center justify-center font-bold text-sm">{t.year}</div>
                  {i < timeline.length - 1 && <div className="w-0.5 h-8 bg-emerald-200 dark:bg-emerald-800 mt-1" />}
                </div>
                <div className="pb-4">
                  <h3 className="font-bold text-gray-900 dark:text-gray-100 text-sm">{t.title}</h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">{t.desc}</p>
                </div>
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
