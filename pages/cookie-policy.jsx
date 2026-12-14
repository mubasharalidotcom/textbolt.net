import SEOHead from '../components/SEOHead';
import Link from 'next/link';
import { FaCookieBite, FaLock, FaFileContract, FaCircleExclamation, FaShieldHalved } from 'react-icons/fa6';

export default function CookiePolicy() {
  return (
    <>
      <SEOHead 
        title="Cookie Policy | TextBolt Cookies and Local Storage" 
        description="Which cookies and local storage TextBolt uses: dark-mode preference, Google Analytics, and Google AdSense advertising cookies, plus how to disable them." 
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
            <span><strong>Last Updated:</strong> December 14, 2026</span>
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
                <h3 className="font-bold text-gray-900 dark:text-gray-100 text-sm m-0">Essential Preference Storage (localStorage, no cookies)</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 m-0">
                  TextBolt itself sets no first-party cookies. We use your browser's <code>localStorage</code> to remember your dark-mode preference (<code>textbolt-dark</code>) and recent items in some tools. This data stays on your device, is never sent to our servers, and cannot track you across websites. Clearing your browser's site data removes it.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700">
                <h3 className="font-bold text-gray-900 dark:text-gray-100 text-sm m-0">Analytics Cookies: Google Analytics</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 m-0">
                  We use Google Analytics 4 to measure traffic in aggregate: pages viewed, approximate region, device and browser type. Google Analytics sets cookies such as <code>_ga</code> and <code>_ga_*</code> (typically up to 2 years) to distinguish visitors. The text you type into our tools is never sent to Google Analytics.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700">
                <h3 className="font-bold text-gray-900 dark:text-gray-100 text-sm m-0">Advertising Cookies: Google AdSense</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 m-0">
                  TextBolt shows ads through Google AdSense. Google, as a third-party vendor, and its partners use cookies including the DoubleClick (DART) cookie (for example <code>IDE</code> and <code>DSID</code> on google.com/doubleclick.net domains), <code>NID</code>, and AdSense cookies such as <code>__gads</code> and <code>__gpi</code>, to serve personalized ads based on your prior visits to this and other websites, limit how often you see an ad, and measure ad performance. In the EEA, UK, and Switzerland, Google may first ask for your consent and store your choice in a cookie. See <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline font-bold">how Google uses cookies in advertising</a>.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
              <span className="text-brand">3.</span> Managing & Disabling Cookies
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              You are in control of cookies on your device:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-400 text-sm">
              <li><strong>Personalized ads off:</strong> visit <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline font-bold">Google Ads Settings</a> or <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline font-bold">aboutads.info/choices</a> to opt out of personalized advertising. Ads may still appear, but they will not be based on your browsing history.</li>
              <li><strong>Browser controls:</strong> every modern browser lets you block or delete cookies and site data in its privacy settings (Chrome: Settings, Privacy and security, Third-party cookies; Safari: Settings, Privacy; Firefox: Settings, Privacy &amp; Security).</li>
              <li><strong>Analytics opt-out:</strong> install the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline font-bold">Google Analytics opt-out add-on</a>.</li>
            </ul>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Because TextBolt's core text tools process everything client-side in JavaScript, <strong>all tools keep working even if you block every cookie</strong>; only your dark-mode preference and recent history will not be remembered.
            </p>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
              <span className="text-brand">4.</span> Contact Us
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Have questions about our Cookie Policy? Feel free to <Link href="/contact" className="text-brand hover:underline font-bold">Contact Us</Link>, read our <Link href="/privacy-policy" className="text-brand hover:underline font-bold">Privacy Policy</Link>, or go back to the <Link href="/" className="text-brand hover:underline font-bold">free text tools</Link>.
            </p>
          </div>

        </div>
      </section>
    </>
  );
}
