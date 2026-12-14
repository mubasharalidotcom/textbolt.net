import SEOHead from '../components/SEOHead';
import Link from 'next/link';
import { FaFileContract, FaLock, FaCookieBite, FaCircleExclamation, FaCheck, FaBan, FaShieldHalved } from 'react-icons/fa6';

export default function Terms() {
  return (
    <>
      <SEOHead 
        title="Terms and Conditions | TextBolt Website Usage Terms" 
        description="The terms for using TextBolt's free text tools: acceptable use, intellectual property, advertising, liability limits, and how these terms may change." 
        canonical="/terms-and-conditions" 
      />

      {/* Hero Header */}
      <section className="bg-gradient-to-br from-emerald-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-950 dark:to-emerald-950/20 py-8 sm:py-12 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold text-xs mb-4 border border-emerald-200 dark:border-emerald-800">
            <FaFileContract className="text-brand text-sm" /> Official Terms of Service
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-gray-100 leading-tight mb-3">
            Terms and Conditions
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Please read these terms carefully before using TextBolt tools and services.
          </p>
        </div>
      </section>

      {/* Legal Navigation Bar */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-16 z-30 shadow-xs">
        <div className="max-w-4xl mx-auto px-4 flex items-center justify-center gap-2 sm:gap-4 overflow-x-auto py-2.5 scrollbar-none">
          <Link href="/privacy-policy" className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-gray-600 dark:text-gray-400 hover:text-brand hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center gap-1.5 whitespace-nowrap">
            <FaLock className="text-xs" /> Privacy Policy
          </Link>
          <Link href="/terms-and-conditions" className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-brand text-white shadow-xs flex items-center gap-1.5 whitespace-nowrap">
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

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
              <span className="text-brand">1.</span> Acceptance of Terms
            </h2>
            <p>
              By accessing and using TextBolt.net ("Website", "Service"), you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you must not use our website.
            </p>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
              <span className="text-brand">2.</span> Description of Service
            </h2>
            <p>
              TextBolt provides web-based text utilities including Text Repeater, Fancy Text Generator, Blank Text Generator, Character Counter, Duplicate Line Remover, Line Cleanup, and related tools. All tools run entirely in your browser and are offered free of charge for personal and commercial use. The site is supported by advertising served by Google AdSense, as described in our <Link href="/privacy-policy" className="text-brand hover:underline font-bold">Privacy Policy</Link>. We may add, change, or remove tools and features at any time without notice.
            </p>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
              <span className="text-brand">3.</span> Acceptable Use Policy
            </h2>
            <p className="mb-3">
              You agree to use TextBolt responsibly and strictly for lawful purposes. You must NOT:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/60 flex items-start gap-2.5">
                <FaBan className="text-red-500 text-sm mt-0.5 flex-shrink-0" />
                <span className="text-xs text-red-900 dark:text-red-300 font-medium">Use tools for malicious spam, automated harassment, or flooding messaging channels.</span>
              </div>
              <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/60 flex items-start gap-2.5">
                <FaBan className="text-red-500 text-sm mt-0.5 flex-shrink-0" />
                <span className="text-xs text-red-900 dark:text-red-300 font-medium">Attempt to bypass rate limits or reverse-engineer client code for malicious bots.</span>
              </div>
              <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/60 flex items-start gap-2.5">
                <FaBan className="text-red-500 text-sm mt-0.5 flex-shrink-0" />
                <span className="text-xs text-red-900 dark:text-red-300 font-medium">Send repeated messages to people who have not consented, or use generated text to impersonate others or evade platform filters and bans.</span>
              </div>
              <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/60 flex items-start gap-2.5">
                <FaBan className="text-red-500 text-sm mt-0.5 flex-shrink-0" />
                <span className="text-xs text-red-900 dark:text-red-300 font-medium">Use the tools for anything unlawful, deceptive, or harmful, including fraud, phishing, or distributing malware.</span>
              </div>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              You are solely responsible for the text you generate and how and where you send it, including complying with the terms of WhatsApp, Instagram, Discord, games, and any other platform where you paste it. A fun message between friends is the intended use; flooding, spamming, or harassing people is not, and it can get your accounts restricted by those platforms.
            </p>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
              <span className="text-brand">4.</span> Intellectual Property & Content Ownership
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-400 text-sm">
              <li><strong>Your Content:</strong> You retain 100% ownership of any text inputs and generated outputs produced using TextBolt. We claim no ownership over user-generated text.</li>
              <li><strong>TextBolt Assets:</strong> The website code, logo, brand assets, UI designs, and layout remain the exclusive intellectual property of TextBolt.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
              <span className="text-brand">5.</span> Disclaimer & Limitation of Liability
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
              TextBolt is provided on an "AS IS" and "AS AVAILABLE" basis without warranties of any kind. In no event shall TextBolt be liable for any indirect, incidental, or consequential damages resulting from your use of or inability to use the Service.
            </p>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
              <span className="text-brand">6.</span> Advertising
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              TextBolt displays advertisements served by Google AdSense. Ads are selected by Google, not by TextBolt, and their appearance on this site is not an endorsement of the advertised products or services. Your interactions with advertisers are solely between you and them. How advertising cookies work and how to opt out of personalized ads is explained in our <Link href="/cookie-policy" className="text-brand hover:underline font-bold">Cookie Policy</Link>.
            </p>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
              <span className="text-brand">7.</span> Changes to These Terms
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              We may update these Terms and Conditions from time to time, for example when tools or advertising arrangements change. The "Last Updated" date at the top shows the latest revision. Continuing to use TextBolt after an update means you accept the revised terms, so please check this page occasionally.
            </p>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
              <span className="text-brand">8.</span> Contact Us
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              For any questions regarding these Terms, please reach out through our <Link href="/contact" className="text-brand hover:underline font-bold">Contact Page</Link>, learn more <Link href="/about" className="text-brand hover:underline font-bold">about TextBolt</Link>, or return to the <Link href="/" className="text-brand hover:underline font-bold">homepage</Link>.
            </p>
          </div>

        </div>
      </section>
    </>
  );
}
