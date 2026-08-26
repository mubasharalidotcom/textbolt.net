import SEOHead from '../components/SEOHead';
import Link from 'next/link';
import { FaShieldHalved, FaLock, FaUserSecret, FaCookieBite, FaEnvelope, FaBook, FaFileContract, FaCircleExclamation } from 'react-icons/fa6';

export default function PrivacyPolicy() {
  return (
    <>
      <SEOHead 
        title="Privacy Policy - TextBolt | 100% Client-Side Private Text Repeater" 
        description="TextBolt Privacy Policy. Learn how we protect your privacy with 100% client-side text processing. No text data is ever stored, logged, or sent to servers." 
        canonical="/privacy-policy" 
      />

      {/* Hero Header */}
      <section className="bg-gradient-to-br from-emerald-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-950 dark:to-emerald-950/20 py-8 sm:py-12 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold text-xs mb-4 border border-emerald-200 dark:border-emerald-800">
            <FaShieldHalved className="text-brand text-sm" /> 100% Browser-Based & Private
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-gray-100 leading-tight mb-3">
            Privacy Policy
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Your privacy is our top priority. Learn how TextBolt protects your data with zero-server text processing.
          </p>
        </div>
      </section>

      {/* Legal Navigation Bar */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-16 z-30 shadow-xs">
        <div className="max-w-4xl mx-auto px-4 flex items-center justify-center gap-2 sm:gap-4 overflow-x-auto py-2.5 scrollbar-none">
          <Link href="/privacy-policy" className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-brand text-white shadow-xs flex items-center gap-1.5 whitespace-nowrap">
            <FaLock className="text-xs" /> Privacy Policy
          </Link>
          <Link href="/terms-and-conditions" className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-gray-600 dark:text-gray-400 hover:text-brand hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center gap-1.5 whitespace-nowrap">
            <FaFileContract className="text-xs" /> Terms & Conditions
          </Link>
          <Link href="/cookie-policy" className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-gray-600 dark:text-gray-400 hover:text-brand hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center gap-1.5 whitespace-nowrap">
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

          {/* Highlight Privacy Guarantee Banner */}
          <div className="p-4 sm:p-5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-start gap-3">
            <div className="p-2 rounded-lg bg-emerald-500 text-white text-base flex-shrink-0 mt-0.5">
              <FaLock />
            </div>
            <div>
              <h3 className="font-extrabold text-gray-900 dark:text-gray-100 text-sm sm:text-base m-0">
                Core Guarantee: Zero Text Data Storage
              </h3>
              <p className="text-xs sm:text-sm text-emerald-800 dark:text-emerald-300 mt-1 m-0">
                All text inputs, repetitions, fancy fonts, and invisible characters are processed <strong>100% inside your device's web browser</strong> using JavaScript. Your text is never transmitted, stored, logged, or monitored by TextBolt.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
              <span className="text-brand">1.</span> Information We Do Not Collect
            </h2>
            <p className="mb-3">
              Because TextBolt operates as a client-side web application, we do not require user accounts, logins, or personal details to use our core tools.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-400 text-sm">
              <li><strong>No Input Text Recording:</strong> We cannot see, read, or save the messages, names, passwords, or emojis you enter into our tools.</li>
              <li><strong>No Account Registration:</strong> You do not need to provide an email address, phone number, or name.</li>
              <li><strong>No Personal Databases:</strong> We maintain zero user profile databases.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
              <span className="text-brand">2.</span> Technical Data & Local Storage
            </h2>
            <p className="mb-3">
              To provide a seamless user experience, TextBolt utilizes standard browser storage technologies:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-400 text-sm">
              <li><strong>Dark Mode Preference:</strong> Stored locally in your browser's <code>localStorage</code> so your theme preference persists.</li>
              <li><strong>Recent History:</strong> Your recent repeated text items are stored strictly in your local browser storage and can be cleared by you at any time.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
              <span className="text-brand">3.</span> Analytics & Advertising
            </h2>
            <p className="mb-3">
              We may utilize privacy-respecting analytics tools (such as Google Analytics or Google AdSense) to measure website traffic, page views, and performance.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-400 text-sm">
              <li>Analytics services collect non-personally identifiable technical information (e.g., browser type, general region, device type).</li>
              <li>Third-party vendors, including Google, use cookies to serve ads based on prior visits to our website.</li>
              <li>You may opt out of personalized advertising by visiting Google's Ads Settings.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
              <span className="text-brand">4.</span> Children's Online Privacy (COPPA)
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              TextBolt is a general audience utility tool. We do not knowingly collect personal information from children under the age of 13. If you believe a child has provided us with personal information, please contact us to have it deleted.
            </p>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
              <span className="text-brand">5.</span> Security & Contact Information
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
              We employ HTTPS encryption across all web traffic to safeguard data in transit. If you have questions regarding this Privacy Policy, please reach out through our <Link href="/contact" className="text-brand hover:underline font-bold">Contact Form</Link>.
            </p>
          </div>

        </div>
      </section>
    </>
  );
}
