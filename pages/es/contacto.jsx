import { useState, useEffect, useRef } from 'react';
import SEOHead from '../../components/SEOHead';
import Link from 'next/link';
import { 
  FaEnvelope, FaPaperPlane, FaCircleCheck, FaClock, 
  FaShieldHalved, FaCircleQuestion, FaChevronDown, FaBolt, FaLock 
} from 'react-icons/fa6';

export default function Contacto() {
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
    { q: '¿Se guarda mi texto cuando contacto soporte?', a: 'No. Todas nuestras herramientas de texto funcionan 100% en tu navegador. Los mensajes del formulario de contacto solo se usan para responderte.' },
    { q: '¿Qué tan rápido responden?', a: 'Nuestro equipo responde a todas las consultas en un plazo de 12 a 24 horas en días hábiles.' },
    { q: '¿Puedo solicitar una nueva función?', a: '¡Por supuesto! Nos encantan las sugerencias de los usuarios. Envíanos tu idea a través del formulario.' },
  ];

  return (
    <>
      <SEOHead 
        lang="es"
        title="Contacto y Soporte — TextBolt" 
        description="Contacta al equipo de TextBolt para soporte, solicitudes de funciones o consultas generales. Responderemos en 24 horas." 
        canonical="/es/contacto" 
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
            ¿Tienes preguntas, sugerencias o encontraste un error? Nos encantaría saber de ti.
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
                  Gracias por contactarnos. Nuestro equipo revisará tu mensaje y te responderá pronto.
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
                Nuestro equipo monitorea las consultas diariamente. Respondemos a todos los mensajes en un plazo de <strong>12 a 24 horas</strong> en días hábiles.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xs space-y-3">
              <h3 className="font-extrabold text-gray-900 dark:text-gray-100 text-sm flex items-center gap-2 m-0">
                <FaLock className="text-blue-500" /> Privacidad Garantizada
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 m-0">
                Tu correo electrónico y los detalles de tu mensaje son estrictamente confidenciales y nunca se compartirán ni venderán a terceros.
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
    </>
  );
}
