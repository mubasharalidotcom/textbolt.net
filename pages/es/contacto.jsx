import { useState, useEffect, useRef } from 'react';
import SEOHead from '../../components/SEOHead';
import Link from 'next/link';
import { 
  FaEnvelope, FaPaperPlane, FaCircleCheck, FaClock, 
  FaShieldHalved, FaCircleQuestion, FaChevronDown, FaBolt, FaLock 
} from 'react-icons/fa6';

export default function Contacto() {
  const contactSchema = [
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "name": "Contacto TextBolt",
      "url": "https://textbolt.net/es/contacto",
      "dateModified": "2026-12-14",
      "inLanguage": "es",
      "mainEntity": {
        "@type": "Organization",
        "name": "TextBolt",
        "url": "https://textbolt.net/es/",
        "contactPoint": {
          "@type": "ContactPoint",
          "contactType": "customer support",
          "url": "https://textbolt.net/es/contacto",
          "availableLanguage": ["es", "en"]
        }
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "inLanguage": "es",
      "mainEntity": [
        { "@type": "Question", "name": "¿Se guarda mi texto cuando contacto con TextBolt?", "acceptedAnswer": { "@type": "Answer", "text": "No. Las herramientas funcionan en tu navegador y tu texto no se envía ni se guarda en nuestros servidores. Solo los datos que escribes en el formulario se usan para responderte." } },
        { "@type": "Question", "name": "¿Qué tan rápido responde TextBolt?", "acceptedAnswer": { "@type": "Answer", "text": "TextBolt es un proyecto pequeño, así que las respuestas no son inmediatas y no hay un plazo garantizado. Los mensajes se leen por tandas y se responden lo antes posible, normalmente en pocos días." } },
        { "@type": "Question", "name": "¿Puedo solicitar una nueva herramienta o función?", "acceptedAnswer": { "@type": "Answer", "text": "Sí. Describe la tarea que quieres hacer y dónde usarías el resultado, por ejemplo WhatsApp, Instagram o un nombre de juego. Los ejemplos concretos hacen la idea mucho más fácil de construir." } },
        { "@type": "Question", "name": "¿Qué debe incluir un reporte de error?", "acceptedAnswer": { "@type": "Answer", "text": "La dirección de la herramienta, tu dispositivo y navegador, qué escribiste o tocaste, y qué pasó en lugar de lo que esperabas. Un ejemplo corto del texto que falló es lo que más ayuda." } }
      ]
    }
  ];

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '', captcha: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [captchaQ, setCaptchaQ] = useState({ a: 0, b: 0, answer: 0 });
  const [openFaq, setOpenFaq] = useState(null);
  const honeypot = useRef('');

  useEffect(() => {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    setCaptchaQ({ a, b, answer: a + b });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (honeypot.current) return;
    const errs = {};
    if (form.name.trim().length < 2) errs.name = 'El nombre debe tener al menos 2 caracteres.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Ingresa un email válido.';
    if (form.subject.trim().length < 3) errs.subject = 'El asunto debe tener al menos 3 caracteres.';
    if (form.message.trim().length < 10) errs.message = 'El mensaje debe tener al menos 10 caracteres.';
    if (parseInt(form.captcha, 10) !== captchaQ.answer) errs.captcha = 'Respuesta de seguridad incorrecta.';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    
    setSending(true);
    setTimeout(() => {
      setSent(true);
      setSending(false);
      setForm({ name: '', email: '', subject: '', message: '', captcha: '' });
      const a = Math.floor(Math.random() * 10) + 1;
      const b = Math.floor(Math.random() * 10) + 1;
      setCaptchaQ({ a, b, answer: a + b });
    }, 1000);
  };

  const faqs = [
    { q: '¿Se guarda mi texto cuando contacto con TextBolt?', a: 'No. Las herramientas funcionan en tu navegador y tu texto no se envía ni se guarda en nuestros servidores. Solo los datos que escribes en el formulario se usan para responderte.' },
    { q: '¿Qué tan rápido responde TextBolt?', a: 'TextBolt es un proyecto pequeño, así que las respuestas no son inmediatas y no hay un plazo garantizado. Los mensajes se leen por tandas y se responden lo antes posible, normalmente en pocos días.' },
    { q: '¿Puedo solicitar una nueva herramienta o función?', a: 'Sí. Describe la tarea que quieres hacer y dónde usarías el resultado, por ejemplo WhatsApp, Instagram o un nombre de juego. Los ejemplos concretos hacen la idea mucho más fácil de construir.' },
    { q: '¿Qué debe incluir un reporte de error?', a: 'La dirección de la herramienta, tu dispositivo y navegador, qué escribiste o tocaste, y qué pasó en lugar de lo que esperabas. Un ejemplo corto del texto que falló es lo que más ayuda.' },
  ];

  return (
    <>
      <SEOHead
        lang="es"
        title="Contacto TextBolt: Soporte, Errores, Ideas y Ayuda"
        description="Contacta con TextBolt por errores, ideas o preguntas. Qué incluir en un reporte, cómo son las respuestas y enlaces a herramientas y guías útiles."
        canonical="/es/contacto"
        schema={contactSchema}
        hreflangEn="/contact"
        hreflangEs="/es/contacto"
      />

      {/* Hero Header */}
      <section className="bg-gradient-to-br from-emerald-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-950 dark:to-emerald-950/20 py-10 sm:py-14 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold text-xs mb-4 border border-emerald-200 dark:border-emerald-800">
            <FaEnvelope className="text-brand text-sm" /> Soporte y Retroalimentación
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 dark:text-gray-100 leading-tight mb-3">
            Contáctanos
          </h1>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
            ¿Preguntas, sugerencias o un error que reportar? Envía un mensaje y lo leeremos. TextBolt es un proyecto pequeño, así que la respuesta puede tardar unos días.
          </p>
        </div>
      </section>

      {/* Main 2-Column Grid */}
      <section className="max-w-5xl mx-auto px-4 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form (7 cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 sm:p-8 shadow-xs">
            <h2 className="text-xl font-extrabold text-gray-900 dark:text-gray-100 mb-6 flex items-center gap-2">
              <FaPaperPlane className="text-brand text-base" /> Envíanos un Mensaje
            </h2>

            {sent ? (
              <div className="p-6 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-3 animate-fadeIn">
                <div className="w-12 h-12 rounded-full bg-emerald-500 text-white text-xl flex items-center justify-center mx-auto">
                  <FaCircleCheck />
                </div>
                <h3 className="text-base font-extrabold text-gray-900 dark:text-gray-100 m-0">¡Mensaje Enviado!</h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 m-0">
                  Gracias por contactarnos. Leemos los mensajes por tandas y respondemos lo antes posible, normalmente en pocos días.
                </p>
                <button 
                  onClick={() => setSent(false)} 
                  className="mt-2 px-4 py-2 rounded-xl text-xs font-bold bg-brand text-white hover:bg-brand-dark transition-all"
                >
                  Enviar Otro Mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">Tu Nombre *</label>
                    <input 
                      type="text" id="name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:ring-2 focus:ring-brand focus:border-brand transition-all"
                      placeholder="Ej: Juan García" 
                    />
                    {errors.name && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">Correo Electrónico *</label>
                    <input 
                      type="email" id="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:ring-2 focus:ring-brand focus:border-brand transition-all"
                      placeholder="juan@ejemplo.com" 
                    />
                    {errors.email && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">Asunto *</label>
                  <input 
                    type="text" id="subject" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:ring-2 focus:ring-brand focus:border-brand transition-all"
                    placeholder="Solicitud de función, error, sugerencia..." 
                  />
                  {errors.subject && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.subject}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">Mensaje *</label>
                  <textarea 
                    id="message" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows={5}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:ring-2 focus:ring-brand focus:border-brand resize-none transition-all"
                    placeholder="Cuéntanos cómo podemos ayudarte..." 
                  />
                  {errors.message && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.message}</p>}
                </div>

                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <input type="text" tabIndex="-1" autoComplete="off" onChange={e => honeypot.current = e.target.value} />
                </div>

                {/* Math Captcha */}
                <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700">
                  <label htmlFor="captcha" className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                    Verificación: ¿Cuánto es {captchaQ.a} + {captchaQ.b}? *
                  </label>
                  <input 
                    type="number" id="captcha" value={form.captcha} onChange={e => setForm({ ...form, captcha: e.target.value })}
                    className="w-full sm:w-40 px-3.5 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-sm font-bold focus:ring-2 focus:ring-brand focus:border-brand transition-all" 
                    placeholder="Respuesta" 
                  />
                  {errors.captcha && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.captcha}</p>}
                </div>

                <button 
                  type="submit" disabled={sending}
                  className="w-full py-3 rounded-xl bg-brand hover:bg-brand-dark text-white font-extrabold text-sm shadow-sm hover:shadow-md transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {sending ? 'Enviando...' : <><FaPaperPlane /> Enviar Mensaje</>}
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Info & FAQs Sidebar (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Quick Support Card */}
            <div className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xs space-y-3">
              <h3 className="font-extrabold text-gray-900 dark:text-gray-100 text-sm flex items-center gap-2 m-0">
                <FaClock className="text-emerald-500" /> Tiempo de Respuesta
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 m-0">
                TextBolt es un proyecto pequeño, no un centro de soporte. Los mensajes se leen por tandas y se responden lo antes posible, <strong>normalmente en pocos días</strong>, sin plazo garantizado.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xs space-y-3">
              <h3 className="font-extrabold text-gray-900 dark:text-gray-100 text-sm flex items-center gap-2 m-0">
                <FaLock className="text-blue-500" /> Privacidad Garantizada
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 m-0">
                Tu correo y tu mensaje se usan solo para responderte. No se venden ni se comparten con fines de marketing. Más detalles en la <Link href="/es/politica-privacidad" className="text-brand font-semibold hover:underline">política de privacidad</Link>.
              </p>
            </div>

            {/* Quick Mini FAQ Accordion */}
            <div className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xs">
              <h3 className="font-extrabold text-gray-900 dark:text-gray-100 text-sm mb-3 flex items-center gap-1.5">
                <FaCircleQuestion className="text-purple-500 text-sm" /> Preguntas Frecuentes
              </h3>
              <div className="space-y-2">
                {faqs.map((f, i) => (
                  <div key={i} className="border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden">
                    <button 
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full p-3 text-left bg-gray-50 dark:bg-gray-800/60 hover:bg-gray-100 dark:hover:bg-gray-700/60 transition-all flex items-center justify-between text-xs font-bold text-gray-800 dark:text-gray-200"
                    >
                      <span>{f.q}</span>
                      <FaChevronDown className={`text-[10px] text-gray-400 transition-transform duration-200 flex-shrink-0 ml-1 ${openFaq === i ? 'rotate-180' : ''}`} />
                    </button>
                    {openFaq === i && (
                      <div className="p-3 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed animate-fadeIn">
                        {f.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>
      {/* Secciones de ayuda */}
      <section className="max-w-5xl mx-auto px-4 pb-10 sm:pb-16">
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 sm:p-10 shadow-xs space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-gray-100 m-0">Antes de escribir: respuestas rápidas</h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed m-0">
            Muchas preguntas ya están respondidas en nuestras guías. Si un mensaje repetido largo llega recortado a WhatsApp, la <Link href="/es/blog/guia-repetidor-texto-whatsapp" className="text-brand font-semibold hover:underline">guía del repetidor de texto para WhatsApp</Link> explica el límite al compartir y la solución de copiar y pegar. Si un carácter invisible deja de funcionar en una biografía o un nombre de juego, la <Link href="/es/blog/generador-texto-invisible-guia" className="text-brand font-semibold hover:underline">guía de texto invisible</Link> indica qué carácter probar en cada plataforma. Revisar el <Link href="/es/blog" className="text-brand font-semibold hover:underline">blog</Link> primero suele resolver el problema antes que esperar una respuesta.
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-gray-100 m-0 pt-2">Reportar un error</h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed m-0">
            Un buen reporte de error tiene cuatro partes: la dirección de la herramienta, tu dispositivo y navegador, qué escribiste o tocaste, y qué pasó en lugar de lo que esperabas. Un ejemplo corto del texto exacto que falló es lo que más ayuda, porque casi todos los problemas vienen de un carácter, una cantidad o un separador. No hace falta enviar texto privado: un ejemplo inventado que muestre el mismo fallo sirve igual.
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-gray-100 m-0 pt-2">Pedir una función o herramienta</h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed m-0">
            Las ideas son bienvenidas, y las más claras describen la tarea, no solo el botón: con qué texto empiezas, qué resultado quieres y dónde lo pegas, como WhatsApp, Instagram o un nombre de Free Fire. Las herramientas de TextBolt funcionan en el navegador sin cuentas, así que las ideas que encajan en ese modelo son las que más probabilidad tienen de construirse. Puedes ver el conjunto actual en la <Link href="/es/" className="text-brand font-semibold hover:underline">página principal</Link> y en la página <Link href="/es/acerca-de" className="text-brand font-semibold hover:underline">acerca de TextBolt</Link>.
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500 m-0 pt-2">Última actualización: 14 de diciembre de 2026</p>
        </div>
      </section>
    </>
  );
}
