import { useState, useEffect, useRef } from 'react';
import SEOHead from '../../components/SEOHead';
import { FaEnvelope, FaPaperPlane, FaCircleCheck, FaClock, FaShieldHalved } from 'react-icons/fa6';
export default function Contacto() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '', captcha: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [captchaQ, setCaptchaQ] = useState({ a: 0, b: 0, answer: 0 });
  const honeypot = useRef('');
  useEffect(() => { const a = Math.floor(Math.random()*10)+1; const b = Math.floor(Math.random()*10)+1; setCaptchaQ({ a, b, answer: a+b }); }, []);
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
    setTimeout(() => { setSent(true); setSending(false); setForm({ name:'',email:'',subject:'',message:'',captcha:'' }); }, 1000);
  };
  return (
    <>
      <SEOHead
        lang="es"
        title="📬 Contacto y Soporte al Usuario — TextBolt"
        description="Contacta al equipo de TextBolt para soporte, solicitudes de funciones o consultas generales. Responderemos a tu mensaje lo antes posible."
        canonical="/es/contacto"
        hreflangEn="/contact"
        hreflangEs="/es/contacto"
      />
      <section className="bg-gradient-to-br from-emerald-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-950 dark:to-emerald-950/20 py-8 sm:py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold"><span className="bg-gradient-to-r from-brand to-emerald-400 bg-clip-text text-transparent">Contáctanos</span></h1>
          <p className="mt-3 text-gray-600 dark:text-gray-400">¿Tienes preguntas? Estamos aquí para ayudarte.</p>
        </div>
      </section>
      <section className="max-w-2xl mx-auto px-4 py-8">
        {sent ? (
          <div className="text-center py-12"><FaCircleCheck className="text-6xl text-emerald-500 mx-auto mb-4" /><h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">¡Mensaje Enviado!</h2><p className="text-gray-600 dark:text-gray-400">Respondemos en 12-24 horas en días hábiles.</p></div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 p-6 sm:p-8 space-y-4">
            <input type="text" name="website" className="hidden" onChange={e => { honeypot.current = e.target.value; }} tabIndex="-1" autoComplete="off" />
            {[{id:'name',label:'Tu Nombre',type:'text',ph:'Juan García'},{id:'email',label:'Tu Email',type:'email',ph:'juan@ejemplo.com'},{id:'subject',label:'Asunto',type:'text',ph:'Solicitud de función, error...'}].map(f => (
              <div key={f.id}><label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">{f.label}</label><input type={f.type} value={form[f.id]} onChange={e => setForm({...form,[f.id]:e.target.value})} placeholder={f.ph} className={`w-full px-4 py-3 rounded-xl border ${errors[f.id] ? 'border-red-400' : 'border-gray-300 dark:border-gray-700'} bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-brand`} />{errors[f.id] && <p className="text-xs text-red-500 mt-1">{errors[f.id]}</p>}</div>
            ))}
            <div><label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Mensaje</label><textarea value={form.message} onChange={e => setForm({...form,message:e.target.value})} rows={5} placeholder="Describe tu problema o idea..." className={`w-full px-4 py-3 rounded-xl border ${errors.message ? 'border-red-400' : 'border-gray-300 dark:border-gray-700'} bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-brand resize-none`} />{errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}</div>
            <div><label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Seguridad: ¿Cuánto es {captchaQ.a} + {captchaQ.b}?</label><input type="number" value={form.captcha} onChange={e => setForm({...form,captcha:e.target.value})} className={`w-32 px-4 py-3 rounded-xl border ${errors.captcha ? 'border-red-400' : 'border-gray-300 dark:border-gray-700'} bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-brand`} />{errors.captcha && <p className="text-xs text-red-500 mt-1">{errors.captcha}</p>}</div>
            <button type="submit" disabled={sending} className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-extrabold text-base flex items-center justify-center gap-2 hover:shadow-lg transition-all active:scale-[0.98] disabled:opacity-60">
              {sending ? 'Enviando...' : <><FaPaperPlane /> Enviar Mensaje</>}
            </button>
          </form>
        )}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[{icon:<FaEnvelope className="text-brand text-xl" />,t:'Email',d:'Respuesta en 24h'},{icon:<FaClock className="text-brand text-xl" />,t:'Tiempo de Respuesta',d:'12-24 horas hábiles'},{icon:<FaShieldHalved className="text-brand text-xl" />,t:'Privacidad',d:'Tu info nunca se comparte'}].map(c => (<div key={c.t} className="p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 text-center">{c.icon}<p className="font-bold text-sm text-gray-800 dark:text-gray-200 mt-2">{c.t}</p><p className="text-xs text-gray-500">{c.d}</p></div>))}
        </div>
      </section>
    </>
  );
}
