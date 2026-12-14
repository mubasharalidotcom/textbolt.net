import SEOHead from '../components/SEOHead';
import Link from 'next/link';
import { 
  FaBolt, FaShieldHalved, FaWandMagicSparkles, FaMobileScreen, 
  FaRepeat, FaGhost, FaHashtag, FaFilter, FaBroom, FaPalette, FaCheck, FaArrowRight 
} from 'react-icons/fa6';

export default function About() {
  const aboutSchema = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "name": "About TextBolt",
      "url": "https://textbolt.net/about",
      "dateModified": "2026-12-14",
      "mainEntity": {
        "@type": "Organization",
        "name": "TextBolt",
        "url": "https://textbolt.net/",
        "description": "Free browser-based text tools: text repeater, fancy text generator, blank text generator and more. Tools run client-side, no signup."
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://textbolt.net/" },
        { "@type": "ListItem", "position": 2, "name": "About", "item": "https://textbolt.net/about" }
      ]
    }
  ];

  const stats = [
    { value: '100K+', label: 'Max Repeat Limit' },
    { value: '0 Bytes', label: 'Server Data Stored' },
    { value: '54', label: 'Unicode Styles' },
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
      desc: 'Access 54 Unicode font styles, invisible characters, custom separators, and instant preset templates.',
    },
    {
      icon: <FaMobileScreen className="text-blue-500 text-2xl" />,
      title: 'Mobile First & WhatsApp Ready',
      desc: 'Optimized for mobile touchscreens with 1-tap WhatsApp, Telegram, SMS, and clipboard sharing.',
    },
  ];

  const tools = [
    { href: '/', icon: <FaRepeat className="text-brand text-xl" />, title: 'Text Repeater', desc: 'Repeat text up to 100,000 times instantly' },
    { href: '/fancy-text-generator', icon: <FaWandMagicSparkles className="text-amber-500 text-xl" />, title: 'Fancy Text Generator', desc: '54 Unicode fonts for social media' },
    { href: '/blank-text-generator', icon: <FaGhost className="text-purple-500 text-xl" />, title: 'Blank Text Generator', desc: 'Invisible characters for blank messages' },
    { href: '/character-counter', icon: <FaHashtag className="text-blue-500 text-xl" />, title: 'Character Counter', desc: 'Count characters, words & sentences' },
    { href: '/duplicate-line-remover', icon: <FaFilter className="text-emerald-500 text-xl" />, title: 'Duplicate Line Remover', desc: 'Clean duplicate lines & sort text' },
    { href: '/line-cleanup', icon: <FaBroom className="text-teal-500 text-xl" />, title: 'Line Cleanup', desc: 'Trim spaces & remove empty lines' },
    { href: '/text-art-generator', icon: <FaPalette className="text-pink-500 text-xl" />, title: 'Text Art Generator', desc: '39 hearts, stars & box patterns' },
  ];

  return (
    <>
      <SEOHead
        title="About TextBolt: Free Online Text Tools and Utilities"
        description="TextBolt is a free set of browser text tools: repeat text up to 100,000 times, style fonts, copy invisible characters. No signup, text stays on device."
        canonical="/about"
        schema={aboutSchema}
        hreflangEn="/about"
        hreflangEs="/es/acerca-de"
      />

      {/* Hero Header */}
      <section className="bg-gradient-to-br from-emerald-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-950 dark:to-emerald-950/20 py-10 sm:py-16 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold text-xs mb-4 border border-emerald-200 dark:border-emerald-800">
            <FaBolt className="text-brand text-sm" /> Free Text Tools, No Signup
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 dark:text-gray-100 leading-tight mb-4">
            About <span className="bg-gradient-to-r from-brand to-emerald-400 bg-clip-text text-transparent">TextBolt</span>
          </h1>
          <p className="text-base sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Free text tools that run in your browser: repeat, style, count and clean text without an account, and without your text leaving your device.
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
            Our Mission
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed m-0">
            TextBolt exists because simple text jobs should not need an app download, an account, or sending your text to a server. Repeating a message, styling a name or removing duplicate lines takes seconds in a browser, so that is where our tools run: free, fast, and private by design.
          </p>
        </div>

        {/* Privacy & Engineering Values */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 sm:p-10 shadow-xs">
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
            Privacy by Design
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
            Many text tools send what you type to a server to process it. TextBolt tools do the work <strong>client-side, inside your browser</strong>, so your input is not transmitted to or stored on our servers.
          </p>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mt-3">
            Whether you are deduplicating a customer list or crafting a playful WhatsApp message, the calculation happens in your browser tab. Close the tab and the text is gone. The site does load advertising and analytics scripts, covered in our privacy and cookie policies, but those never receive the text you type into the tools.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-gray-100 mb-6 text-center">
            Why People Use TextBolt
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

        {/* What TextBolt Is / How It Works / Who It Is For */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 sm:p-10 shadow-xs space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-gray-100 m-0">What TextBolt Is</h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed m-0">
            TextBolt is a small set of free text tools that run in your web browser. The main tool is the <Link href="/" className="text-brand font-semibold hover:underline">text repeater</Link>, which repeats a word, sentence or emoji up to 100,000 times for WhatsApp messages, captions and jokes. Around it sit six more tools: a <Link href="/fancy-text-generator" className="text-brand font-semibold hover:underline">fancy text generator</Link> with 54 Unicode styles, a <Link href="/blank-text-generator" className="text-brand font-semibold hover:underline">blank text generator</Link> with 17 invisible characters, a character counter, a duplicate line remover, a line cleanup tool and a text art generator with 39 patterns. Every tool is free, needs no account, and works on phone and desktop.
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-gray-100 m-0 pt-2">How the Tools Work</h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed m-0">
            When you type into a TextBolt tool, the work happens on your device. The repeater uses a Web Worker for large counts so the page stays responsive, and the other tools convert or clean your text with JavaScript in the tab. The text you enter is not sent to or stored on our servers, which is why the tools keep working the same whether your message is a birthday wish or a list you would rather keep to yourself. The site itself is supported by advertising, so pages load ad and analytics scripts described in our <Link href="/cookie-policy" className="text-brand font-semibold hover:underline">cookie policy</Link> and <Link href="/privacy-policy" className="text-brand font-semibold hover:underline">privacy policy</Link>. That is separate from your tool input, which stays in your browser.
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-gray-100 m-0 pt-2">Who TextBolt Is For</h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed m-0">
            Most people arrive with one small job: send a repeated message on WhatsApp, make a stylish gaming name, blank out an Instagram bio, or clean a messy list of lines. The <Link href="/blog" className="text-brand font-semibold hover:underline">TextBolt blog</Link> covers those jobs step by step, including the limits that catch people out, such as WhatsApp cutting long shared messages. If something does not work as described, or you want a tool we do not have yet, the <Link href="/contact" className="text-brand font-semibold hover:underline">contact page</Link> is the place to tell us.
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500 m-0 pt-2">Last updated: December 14, 2026</p>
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
