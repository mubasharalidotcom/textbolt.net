import SEOHead from '../components/SEOHead';
import Link from 'next/link';
import { FaShieldHalved, FaLock, FaUserSecret, FaCookieBite, FaEnvelope, FaBook, FaFileContract, FaCircleExclamation } from 'react-icons/fa6';

export default function PrivacyPolicy() {
  return (
    <>
      <SEOHead 
        title="Privacy Policy | TextBolt Client-Side Text Tools" 
        description="How TextBolt handles your data: text tools run 100% in your browser, plus Google Analytics and AdSense cookies, and how to opt out of personalized ads." 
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
            <span><strong>Last Updated:</strong> December 14, 2026</span>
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
              <span className="text-brand">3.</span> Google Analytics
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              TextBolt uses Google Analytics 4 to understand how visitors use the site: which pages and tools are popular, roughly where visitors come from (country and region level), and what devices and browsers they use. Google Analytics sets cookies (such as <code>_ga</code>) and processes technical data including your IP address, which Google truncates for analytics reporting. We use these statistics only in aggregate to improve the tools. We never send the text you type into our tools to Google Analytics, and analytics data cannot show us what you wrote. You can block Google Analytics with the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline font-bold">Google Analytics opt-out browser add-on</a> or by disabling cookies in your browser.
            </p>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
              <span className="text-brand">4.</span> Advertising: Google AdSense
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm" >
              TextBolt is free to use and is supported by advertising served through <strong>Google AdSense</strong>. This means:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-400 text-sm">
              <li><strong>Google is a third-party vendor.</strong> Google and its partners use cookies, including the DoubleClick (DART) cookie, to serve ads on TextBolt based on your prior visits to this and other websites.</li>
              <li><strong>Personalized advertising.</strong> These cookies let Google show ads that may be more relevant to your interests, and measure how ads perform. AdSense may also use local storage and similar technologies on your device.</li>
              <li><strong>We do not control Google's cookies.</strong> The data Google collects through ad serving is governed by <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline font-bold">Google's advertising privacy policy</a>. TextBolt does not receive your personal ad profile, and the text you enter into our tools is never shared with Google or any advertiser.</li>
              <li><strong>Consent in some regions.</strong> If you visit from the European Economic Area, the United Kingdom, or Switzerland, Google may show you a consent message before personalized ads are served, and your choice is stored in a cookie.</li>
            </ul>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              <strong>How to opt out:</strong> You can turn off personalized advertising at any time in <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline font-bold">Google Ads Settings</a>, or opt out of personalized ads from many ad networks at <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline font-bold">aboutads.info/choices</a>. You can also block or delete cookies in your browser settings; our <Link href="/cookie-policy" className="text-brand hover:underline font-bold">Cookie Policy</Link> explains how. Opting out does not remove ads entirely, but the ads you see will no longer be personalized based on your browsing history.
            </p>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
              <span className="text-brand">5.</span> Children's Online Privacy (COPPA)
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              TextBolt is a general audience utility tool. We do not knowingly collect personal information from children under the age of 13. If you believe a child has provided us with personal information, please contact us to have it deleted.
            </p>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
              <span className="text-brand">6.</span> Security & Contact Information
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
              We employ HTTPS encryption across all web traffic to safeguard data in transit. If you have questions regarding this Privacy Policy, please reach out through our <Link href="/contact" className="text-brand hover:underline font-bold">Contact Form</Link> or email <a href="mailto:privacy@textbolt.net" className="text-brand hover:underline font-bold">privacy@textbolt.net</a>. See also our <Link href="/about" className="text-brand hover:underline font-bold">About page</Link> and <Link href="/" className="text-brand hover:underline font-bold">free text tools</Link>.
            </p>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
              <span className="text-brand">7.</span> Changes to This Policy
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              We may update this Privacy Policy when our tools, analytics, or advertising setup changes. The "Last Updated" date at the top of this page shows when the most recent changes were made. Significant changes, such as adding a new advertising or analytics provider, will be reflected here before or when they take effect.
            </p>
          </div>

        </div>
      </section>
    </>
  );
}
