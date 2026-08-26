import SEOHead from '../components/SEOHead';
import Link from 'next/link';
import { 
  FaBolt, FaShieldHalved, FaWandMagicSparkles, FaMobileScreen, 
  FaRepeat, FaGhost, FaHashtag, FaFilter, FaBroom, FaPalette, FaCheck, FaArrowRight 
} from 'react-icons/fa6';

export default function About() {
  const stats = [
    { value: '100K+', label: 'Max Repeat Limit' },
    { value: '0 Bytes', label: 'Server Data Stored' },
    { value: '50+', label: 'Unicode Styles' },
    { value: '100%', label: 'Free & Private' },
  ];

  const pillars = [
    {
      icon: <FaBolt className="text-amber-500 text-2xl" />,
      title: 'Blazing Fast Speed',
      desc: 'Repeats text instantly in your browser in milliseconds without server delays or network latency.',
    },
    {
      icon: <FaShieldHalved className="text-brand text-2xl" />,
      title: '100% Private & Client-Side',
      desc: 'Your text never leaves your device. All calculations happen inside your browser using local JavaScript.',
    },
    {
      icon: <FaWandMagicSparkles className="text-purple-500 text-2xl" />,
      title: 'Rich Unicode Styling',
      desc: 'Access 50+ Unicode font styles, invisible characters, custom separators, and instant preset templates.',
    },
    {
      icon: <FaMobileScreen className="text-blue-500 text-2xl" />,
      title: 'Mobile First & WhatsApp Ready',
      desc: 'Optimized for mobile touchscreens with 1-tap WhatsApp, Telegram, SMS, and clipboard sharing.',
    },
  ];

  const tools = [
    { href: '/', icon: <FaRepeat className="text-brand text-xl" />, title: 'Text Repeater', desc: 'Repeat text up to 100,000 times instantly' },
    { href: '/fancy-text-generator', icon: <FaWandMagicSparkles className="text-amber-500 text-xl" />, title: 'Fancy Text Generator', desc: '50+ Unicode fonts for social media' },
    { href: '/blank-text-generator', icon: <FaGhost className="text-purple-500 text-xl" />, title: 'Blank Text Generator', desc: 'Invisible characters for blank messages' },
    { href: '/character-counter', icon: <FaHashtag className="text-blue-500 text-xl" />, title: 'Character Counter', desc: 'Count characters, words & sentences' },
    { href: '/duplicate-line-remover', icon: <FaFilter className="text-emerald-500 text-xl" />, title: 'Duplicate Line Remover', desc: 'Clean duplicate lines & sort text' },
    { href: '/line-cleanup', icon: <FaBroom className="text-teal-500 text-xl" />, title: 'Line Cleanup', desc: 'Trim spaces & remove empty lines' },
  ];

  return (
    <>
      <SEOHead 
        title="⚡ About TextBolt — Free Text Utilities & Generator" 
        description="Learn about TextBolt, the leading 100% free online text repeater and fancy font tool. Built for maximum speed, client-side privacy, and instant sharing." 
        canonical="/about" 
      />

      {/* Hero Header */}
      <section className="bg-gradient-to-br from-emerald-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-950 dark:to-emerald-950/20 py-10 sm:py-16 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold text-xs mb-4 border border-emerald-200 dark:border-emerald-800">
            <FaBolt className="text-brand text-sm" /> The Future of Text Utilities
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 dark:text-gray-100 leading-tight mb-4">
            About <span className="bg-gradient-to-r from-brand to-emerald-400 bg-clip-text text-transparent">TextBolt</span>
          </h1>
          <p className="text-base sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            The all-in-one text processing platform built for maximum speed, complete privacy, and creative messaging.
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
            🚀 Our Mission
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed m-0">
            TextBolt was created to solve a common frustration: slow, ad-cluttered text repeater tools that require app downloads or store private text data on external servers. We believe web utilities should be <strong>lightning fast, 100% free, private, and beautifully designed</strong>.
          </p>
        </div>

        {/* Privacy & Engineering Values */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 sm:p-10 shadow-xs">
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
            🔒 Privacy by Design &amp; Zero Telemetry
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
            Unlike many traditional text manipulation tools that transmit user inputs to remote backends or store query logs, TextBolt operates on a strict <strong>client-side Zero-Knowledge architecture</strong>.
          </p>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mt-3">
            Whether you are formatting sensitive database exports, deduplicating internal customer lists, or crafting playful messages, all calculations execute locally within your browser's memory sandbox. The moment you close the tab, all unsaved text is purged completely without ever touching an external server.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-gray-100 mb-6 text-center">
            Why Millions Choose TextBolt
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map(p => (
              <div key={p.title} className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xs hover:border-emerald-500 dark:hover:border-emerald-500 transition-all">
                <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/80 w-fit mb-3">
                  {p.icon}
                </div>
                <h3 className="font-extrabold text-gray-900 dark:text-gray-100 text-base mb-1.5">{p.title}</h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed m-0">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tools Suite Grid */}
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-gray-100 mb-6 text-center">
            Explore Our Free Tools
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {tools.map(t => (
              <Link key={t.href} href={t.href} className="group p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-brand hover:shadow-md transition-all">
                <div className="mb-2.5">{t.icon}</div>
                <h3 className="font-bold text-sm text-gray-900 dark:text-gray-100 group-hover:text-brand transition-colors mb-1">{t.title}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-normal m-0">{t.desc}</p>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-brand mt-3 group-hover:translate-x-1 transition-transform">
                  Try Tool <FaArrowRight className="text-[10px]" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Call to Action Banner */}
        <div className="p-8 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-center shadow-lg">
          <h3 className="text-xl sm:text-2xl font-black mb-2">Ready to repeat or format your text?</h3>
          <p className="text-xs sm:text-sm text-emerald-100 mb-6 max-w-lg mx-auto">
            No signup needed. Start generating repeated messages, fancy fonts, and invisible text instantly.
          </p>
          <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-emerald-700 font-extrabold text-sm shadow-md hover:bg-emerald-50 transition-all active:scale-95">
            <FaBolt className="text-emerald-600" /> Start Text Repeater Now
          </Link>
        </div>

      </section>
    </>
  );
}
