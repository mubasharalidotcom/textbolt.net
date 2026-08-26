import SEOHead from '../../../components/SEOHead';
import Link from 'next/link';
import { FaCalendarDays, FaClock, FaArrowRight } from 'react-icons/fa6';
const POSTS = [
  { slug: 'como-enviar-mensaje-en-blanco-whatsapp', title: 'Cómo Enviar un Mensaje en Blanco en WhatsApp (2026)', desc: 'Guía paso a paso para enviar mensajes invisibles en WhatsApp usando caracteres Unicode.', date: '27 Ago 2026', mins: 5, tags: ['WhatsApp','Texto Invisible'] },
  { slug: 'guia-repetidor-texto-whatsapp', title: 'Guía Completa: Repetidor de Texto para WhatsApp', desc: 'Cómo usar el repetidor de texto para spamear a tu amigo con mensajes de amor y disculpas.', date: '27 Ago 2026', mins: 7, tags: ['WhatsApp','Repetidor'] },
  { slug: 'generador-texto-invisible-guia', title: 'Guía del Generador de Texto Invisible', desc: 'Todo sobre caracteres invisibles: Hangul Filler, Braille Blank y más para cada plataforma.', date: '27 Ago 2026', mins: 6, tags: ['Texto Invisible','Guía'] },
  { slug: 'generador-nombres-estilosos-juegos', title: 'Generador de Nombres Estilosos para Juegos (2026)', desc: 'Cómo crear nombres épicos para gaming con fuentes Unicode y símbolos especiales.', date: '27 Ago 2026', mins: 8, tags: ['Gaming','Nombres'] },
  { slug: 'generador-nombres-free-fire', title: 'Nombres Estilosos para Free Fire (2026): +1000 Ideas', desc: '+1000 ideas de nombres de Free Fire con símbolos, fuentes y estilos únicos.', date: '27 Ago 2026', mins: 10, tags: ['Free Fire','Gaming'] },
  { slug: 'nombres-estilo-bgmi', title: 'Nombres Estilosos para BGMI y PUBG (2026)', desc: 'Los mejores nombres y símbolos para BGMI/PUBG Mobile con guías de estilos Unicode.', date: '27 Ago 2026', mins: 9, tags: ['BGMI','PUBG','Gaming'] },
  { slug: 'texto-elegante-instagram', title: 'Cómo Usar Texto Elegante en Instagram (2026)', desc: 'Guía definitiva para fuentes y texto estiloso en tu bio, posts y comentarios de Instagram.', date: '27 Ago 2026', mins: 7, tags: ['Instagram','Texto Elegante'] },
  { slug: 'texto-en-negrita-generador', title: 'Generador de Texto en Negrita Unicode Gratis', desc: 'Cómo poner texto en negrita en WhatsApp, Instagram y Discord sin apps especiales.', date: '27 Ago 2026', mins: 5, tags: ['Negrita','WhatsApp'] },
  { slug: 'spam-emojis-whatsapp', title: 'Cómo Hacer Spam de Emojis en WhatsApp (Legalmente)', desc: 'Repite emojis miles de veces para expresar amor, risa y felicidad en WhatsApp.', date: '27 Ago 2026', mins: 4, tags: ['WhatsApp','Emojis'] },
  { slug: 'te-quiero-1000-veces-copiar-pegar', title: 'Te Quiero 1000 Veces — Copiar y Pegar', desc: 'Genera "Te Quiero" 1000 veces listo para copiar y pegar en WhatsApp, SMS o Instagram.', date: '27 Ago 2026', mins: 3, tags: ['Amor','WhatsApp'] },
  { slug: 'texto-invisible-para-discord', title: 'Texto Invisible para Discord: Nombres y Mensajes en Blanco', desc: 'Aprende a poner un nombre invisible en Discord y enviar mensajes vacíos con caracteres Unicode.', date: '27 Ago 2026', mins: 4, tags: ['Discord','Texto Invisible'] },
];
export default function BlogES() {
  return (
    <>
      <SEOHead
        lang="es"
        title="Blog de TextBolt — Guías de Texto, WhatsApp y Gaming"
        description="Guías, consejos y tutoriales sobre texto invisible, fuentes elegantes, trucos de WhatsApp y nombres para gaming. Artículos gratuitos en español."
        canonical="/es/blog"
        hreflangEn="/blog"
        hreflangEs="/es/blog"
      />
      <section className="bg-gradient-to-br from-emerald-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-950 dark:to-emerald-950/20 py-8 sm:py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold"><span className="bg-gradient-to-r from-brand to-emerald-400 bg-clip-text text-transparent">Blog de TextBolt</span><span className="block text-gray-800 dark:text-gray-200 mt-1 text-lg">Guías, Consejos y Trucos de Texto</span></h1>
          <p className="mt-3 text-gray-600 dark:text-gray-400">Todo lo que necesitas saber sobre texto invisible, texto elegante y herramientas de WhatsApp.</p>
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {POSTS.map(post => (
            <Link key={post.slug} href={`/es/blog/${post.slug}`} className="group block p-5 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-brand hover:shadow-md transition-all">
              <div className="flex flex-wrap gap-1.5 mb-3">{post.tags.map(t => (<span key={t} className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">{t}</span>))}</div>
              <h2 className="text-base font-extrabold text-gray-800 dark:text-gray-200 group-hover:text-brand transition-colors mb-2 leading-tight">{post.title}</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-3">{post.desc}</p>
              <div className="flex items-center gap-3 text-xs text-gray-400">
                <span className="flex items-center gap-1"><FaCalendarDays className="text-[10px]" />{post.date}</span>
                <span className="flex items-center gap-1"><FaClock className="text-[10px]" />{post.mins} min</span>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-brand mt-3 group-hover:translate-x-1 transition-transform">Leer artículo <FaArrowRight className="text-[10px]" /></span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
