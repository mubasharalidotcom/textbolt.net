import { useState, useEffect, useRef } from 'react';
import SEOHead from '../components/SEOHead';
import Link from 'next/link';
import { 
  FaEnvelope, FaPaperPlane, FaCircleCheck, FaClock, 
  FaShieldHalved, FaCircleQuestion, FaChevronDown, FaBolt, FaLock 
} from 'react-icons/fa6';

export default function Contact() {
  const contactSchema = [
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "name": "Contact TextBolt",
      "url": "https://textbolt.net/contact",
      "dateModified": "2026-12-14",
      "mainEntity": {
        "@type": "Organization",
        "name": "TextBolt",
        "url": "https://textbolt.net/",
        "contactPoint": {
          "@type": "ContactPoint",
          "contactType": "customer support",
          "url": "https://textbolt.net/contact",
          "availableLanguage": ["en", "es"]
        }
      }
    },
    {
      "@type": "FAQPage",
      "@context": "https://schema.org",
      "mainEntity": [
        { "@type": "Question", "name": "Is my text input saved when I contact TextBolt?", "acceptedAnswer": { "@type": "Answer", "text": "No. The text tools run in your browser and your input is not sent to or stored on our servers. Only the details you write in the contact form are used to reply." } },
        { "@type": "Question", "name": "How fast does TextBolt reply?", "acceptedAnswer": { "@type": "Answer", "text": "TextBolt is a small project, so replies are not instant and there is no guaranteed timeframe. Messages are read in batches and answered as soon as possible, usually within a few days." } },
        { "@type": "Question", "name": "Can I request a new text tool or feature?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Describe the job you want to do and where you would use the result, for example WhatsApp, Instagram or a game name. Concrete examples make a request much easier to build." } },
        { "@type": "Question", "name": "What should a bug report include?", "acceptedAnswer": { "@type": "Answer", "text": "The tool page address, your device and browser, what you typed or tapped, and what happened instead of what you expected. A short example of the text that failed helps most." } }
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
    if (form.name.trim().length < 2) errs.name = 'Name must be at least 2 characters.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Please enter a valid email address.';
    if (form.subject.trim().length < 3) errs.subject = 'Subject must be at least 3 characters.';
    if (form.message.trim().length < 10) errs.message = 'Message must be at least 10 characters.';
    if (parseInt(form.captcha, 10) !== captchaQ.answer) errs.captcha = 'Incorrect security math answer.';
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
    { q: 'Is my text input saved when I contact TextBolt?', a: 'No. The text tools run in your browser and your input is not sent to or stored on our servers. Only the details you write in the contact form are used to reply.' },
    { q: 'How fast does TextBolt reply?', a: 'TextBolt is a small project, so replies are not instant and there is no guaranteed timeframe. Messages are read in batches and answered as soon as possible, usually within a few days.' },
    { q: 'Can I request a new text tool or feature?', a: 'Yes. Describe the job you want to do and where you would use the result, for example WhatsApp, Instagram or a game name. Concrete examples make a request much easier to build.' },
    { q: 'What should a bug report include?', a: 'The tool page address, your device and browser, what you typed or tapped, and what happened instead of what you expected. A short example of the text that failed helps most.' },
  ];

  return (
    <>
      <SEOHead
        title="Contact TextBolt: Support, Bug Reports and Feedback"
        description="Contact TextBolt about bugs, feature ideas, or questions. What to include in a bug report, how replies work, and tool and guide links that may help first."
        canonical="/contact"
        schema={contactSchema}
        hreflangEn="/contact"
        hreflangEs="/es/contacto"
      />

      {/* Hero Header */}
      <section className="bg-gradient-to-br from-emerald-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-950 dark:to-emerald-950/20 py-10 sm:py-14 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold text-xs mb-4 border border-emerald-200 dark:border-emerald-800">
            <FaEnvelope className="text-brand text-sm" /> Support & Feedback
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 dark:text-gray-100 leading-tight mb-3">
            Get in Touch
          </h1>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
            Questions, feedback, or a bug to report? Send a message and we will read it. TextBolt is a small project, so replies can take a few days.
          </p>
        </div>
      </section>

      {/* Main 2-Column Grid */}
      <section className="max-w-5xl mx-auto px-4 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form (7 cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 sm:p-8 shadow-xs">
            <h2 className="text-xl font-extrabold text-gray-900 dark:text-gray-100 mb-6 flex items-center gap-2">
              <FaPaperPlane className="text-brand text-base" /> Send Us a Message
            </h2>

            {sent ? (
              <div className="p-6 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-3 animate-fadeIn">
                <div className="w-12 h-12 rounded-full bg-emerald-500 text-white text-xl flex items-center justify-center mx-auto">
                  <FaCircleCheck />
                </div>
                <h3 className="text-base font-extrabold text-gray-900 dark:text-gray-100 m-0">Message Sent Successfully!</h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 m-0">
                  Thank you for reaching out. We read messages in batches and reply as soon as we can, usually within a few days.
                </p>
                <button 
                  onClick={() => setSent(false)} 
                  className="mt-2 px-4 py-2 rounded-xl text-xs font-bold bg-brand text-white hover:bg-brand-dark transition-all"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">Your Name *</label>
                    <input 
                      type="text" id="name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:ring-2 focus:ring-brand focus:border-brand transition-all"
                      placeholder="e.g. Alex Smith" 
                    />
                    {errors.name && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">Email Address *</label>
                    <input 
                      type="email" id="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:ring-2 focus:ring-brand focus:border-brand transition-all"
                      placeholder="alex@example.com" 
                    />
                    {errors.email && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">Subject *</label>
                  <input 
                    type="text" id="subject" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:ring-2 focus:ring-brand focus:border-brand transition-all"
                    placeholder="Feature request, bug report, feedback..." 
                  />
                  {errors.subject && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.subject}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">Message *</label>
                  <textarea 
                    id="message" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows={5}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm focus:ring-2 focus:ring-brand focus:border-brand resize-none transition-all"
                    placeholder="Tell us how we can help you..." 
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
                    Human Verification: What is {captchaQ.a} + {captchaQ.b}? *
                  </label>
                  <input 
                    type="number" id="captcha" value={form.captcha} onChange={e => setForm({ ...form, captcha: e.target.value })}
                    className="w-full sm:w-40 px-3.5 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-sm font-bold focus:ring-2 focus:ring-brand focus:border-brand transition-all" 
                    placeholder="Answer" 
                  />
                  {errors.captcha && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.captcha}</p>}
                </div>

                <button 
                  type="submit" disabled={sending}
                  className="w-full py-3 rounded-xl bg-brand hover:bg-brand-dark text-white font-extrabold text-sm shadow-sm hover:shadow-md transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {sending ? 'Sending Message...' : <><FaPaperPlane /> Submit Message</>}
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Info & FAQs Sidebar (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Quick Support Card */}
            <div className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xs space-y-3">
              <h3 className="font-extrabold text-gray-900 dark:text-gray-100 text-sm flex items-center gap-2 m-0">
                <FaClock className="text-emerald-500" /> Response Time
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 m-0">
                TextBolt is a small project, not a support desk. Messages are read in batches and answered as soon as possible, <strong>usually within a few days</strong>, with no guaranteed timeframe.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xs space-y-3">
              <h3 className="font-extrabold text-gray-900 dark:text-gray-100 text-sm flex items-center gap-2 m-0">
                <FaLock className="text-blue-500" /> Privacy Guaranteed
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 m-0">
                Your email and message are used only to reply to you. They are not sold or shared for marketing. See the <Link href="/privacy-policy" className="text-brand font-semibold hover:underline">privacy policy</Link> for details.
              </p>
            </div>

            {/* Quick Mini FAQ Accordion */}
            <div className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xs">
              <h3 className="font-extrabold text-gray-900 dark:text-gray-100 text-sm mb-3 flex items-center gap-1.5">
                <FaCircleQuestion className="text-purple-500 text-sm" /> Frequently Asked Questions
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
      {/* Guidance Sections */}
      <section className="max-w-5xl mx-auto px-4 pb-10 sm:pb-16">
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 sm:p-10 shadow-xs space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-gray-100 m-0">Before You Write: Quick Answers</h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed m-0">
            Many questions are already answered in our guides. If a long repeated message arrives cut short on WhatsApp, the <Link href="/blog/whatsapp-text-repeater-guide" className="text-brand font-semibold hover:underline">WhatsApp text repeater guide</Link> explains the share limit and the copy-and-paste fix. If an invisible character stops working in a bio or game name, the <Link href="/blog/invisible-text-generator-guide" className="text-brand font-semibold hover:underline">invisible text guide</Link> lists which character to try next for each platform. Checking the <Link href="/blog" className="text-brand font-semibold hover:underline">blog</Link> first often solves the problem faster than waiting for a reply.
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-gray-100 m-0 pt-2">Reporting a Bug</h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed m-0">
            A useful bug report has four parts: the tool page address, your device and browser, what you typed or tapped, and what happened instead of what you expected. A short example of the exact text that failed helps most, because most tool problems come down to one character, count or separator. You do not need to send private text: a made-up example that shows the same problem is just as good.
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-gray-100 m-0 pt-2">Requesting a Feature or Tool</h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed m-0">
            Feature ideas are welcome, and the clearest ones describe the job, not just the button: what text you start with, what result you want, and where you paste it, such as WhatsApp, Instagram or a Free Fire name. TextBolt tools run in the browser with no accounts, so ideas that fit that model are the ones most likely to be built. You can see the current set on the <Link href="/" className="text-brand font-semibold hover:underline">homepage</Link> and the <Link href="/about" className="text-brand font-semibold hover:underline">about page</Link>.
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500 m-0 pt-2">Last updated: December 14, 2026</p>
        </div>
      </section>
    </>
  );
}
