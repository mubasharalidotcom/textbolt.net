import SEOHead from '../components/SEOHead';
import Link from 'next/link';
import { FaCookieBite, FaLock, FaFileContract, FaCircleExclamation, FaShieldHalved } from 'react-icons/fa6';

export default function CookiePolicy() {
  return (
    <>
      <SEOHead 
        title="Cookie Policy - TextBolt | Cookie & LocalStorage Information" 
        description="TextBolt Cookie Policy. Understand how we use browser LocalStorage for preferences and minimal privacy-friendly analytics cookies." 
        canonical="/cookie-policy" 
      />

      {/* Hero Header */}
      <section className="bg-gradient-to-br from-emerald-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-950 dark:to-emerald-950/20 py-8 sm:py-12 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold text-xs mb-4 border border-emerald-200 dark:border-emerald-800">
            <FaCookieBite className="text-brand text-sm" /> Transparent Cookie Usage
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-gray-100 leading-tight mb-3">
            Cookie Policy
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Learn about how TextBolt utilizes browser cookies and local storage to deliver a fast, seamless experience.
          </p>
        </div>
      </section>

      {/* Legal Navigation Bar */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-16 z-30 shadow-xs">
        <div className="max-w-4xl mx-auto px-4 flex items-center justify-center gap-2 sm:gap-4 overflow-x-auto py-2.5 scrollbar-none">
          <Link href="/privacy-policy" className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-gray-600 dark:text-gray-400 hover:text-brand hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center gap-1.5 whitespace-nowrap">
            <FaLock className="text-xs" /> Privacy Policy
          </Link>
          <Link href="/terms-and-conditions" className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-gray-600 dark:text-gray-400 hover:text-brand hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center gap-1.5 whitespace-nowrap">
            <FaFileContract className="text-xs" /> Terms & Conditions
          </Link>
          <Link href="/cookie-policy" className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-brand text-white shadow-xs flex items-center gap-1.5 whitespace-nowrap">
            <FaCookieBite className="text-xs" /> Cookie Policy
          </Link>
          <Link href="/disclaimer" className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-gray-600 dark:text-gray-400 hover:text-brand hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center gap-1.5 whitespace-nowrap">
            <FaCircleExclamation className="text-xs" /> Disclaimer
          </Link>
        </div>
      </div>

      {/* Content Container */}
      <section className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 sm:p-10 shadow-sm space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
          
          <div className="flex items-center justify-between pb-6 border-b border-gray-200 dark:border-gray-800 text-xs text-gray-500">
            <span><strong>Effective Date:</strong> January 1, 2026</span>
            <span><strong>Last Updated:</strong> August 8, 2026</span>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
              <span className="text-brand">1.</span> What Are Cookies & Local Storage?
            </h2>
            <p>
              Cookies are small data files placed on your computer or mobile device when you visit a website. Local Storage (Web Storage) is an HTML5 technology that allows websites to store key-value data directly in your browser without sending it over the network with every request.
            </p>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
              <span className="text-brand">2.</span> How TextBolt Uses Storage
            </h2>
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700">
                <h3 className="font-bold text-gray-900 dark:text-gray-100 text-sm m-0">Essential Local Preference Storage</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 m-0">
                  We use your browser's <code>localStorage</code> to store your Dark Mode preference (e.g. <code>textbolt-dark = true</code>) and recent client-side history items. This data stays on your device and cannot track you across websites.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700">
                <h3 className="font-bold text-gray-900 dark:text-gray-100 text-sm m-0">Third-Party Analytics & Advertising Cookies</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 m-0">
                  Third-party partners (such as Google Analytics or AdSense) may set cookies to measure traffic patterns and deliver relevant advertisements.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
              <span className="text-brand">3.</span> Managing & Disabling Cookies
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              You can instruct your web browser to refuse all cookies or notify you when a cookie is sent. Because TextBolt's core text tools process everything client-side in JavaScript, <strong>all tools will function perfectly even if cookies are disabled</strong>.
            </p>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
              <span className="text-brand">4.</span> Contact Us
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Have questions about our Cookie Policy? Feel free to <Link href="/contact" className="text-brand hover:underline font-bold">Contact Us</Link>.
            </p>
          </div>

        </div>
      </section>
    </>
  );
}
