import SEOHead from '../components/SEOHead';
import Link from 'next/link';
import { FaBolt, FaWandMagicSparkles, FaGhost, FaHashtag, FaHouse } from 'react-icons/fa6';

export default function Custom404() {
  return (
    <>
      <SEOHead title="404 - Page Not Found | TextBolt" description="Page not found." canonical="/404" />
      <section className="flex flex-col items-center justify-center py-24 px-4 text-center">
        <FaBolt className="text-brand text-7xl mb-6" />
        <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-800 dark:text-gray-200 mb-4">404</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-2">Page Not Found</p>
        <p className="text-gray-500 dark:text-gray-500 mb-8 max-w-md">The page you're looking for doesn't exist. Let's get you back!</p>
        <Link href="/" className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-brand hover:bg-brand-dark text-white font-bold text-base shadow-md hover:shadow-lg transition-all">
          <FaHouse className="w-5 h-5" />
          Go to Text Repeater
        </Link>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-lg">
          {[
            { href: '/fancy-text-generator', icon: <FaWandMagicSparkles className="text-amber-500 text-2xl mx-auto" />, label: 'Fancy Text' },
            { href: '/blank-text-generator', icon: <FaGhost className="text-purple-500 text-2xl mx-auto" />, label: 'Blank Text' },
            { href: '/character-counter', icon: <FaHashtag className="text-blue-500 text-2xl mx-auto" />, label: 'Char Counter' },
          ].map(tool => (
            <Link key={tool.href} href={tool.href} className="p-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-brand transition-all text-center">
              <div className="mb-1">{tool.icon}</div>
              <p className="text-xs font-medium text-gray-700 dark:text-gray-300">{tool.label}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
