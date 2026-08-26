import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { 
  FaBolt, FaSun, FaMoon, FaBars, FaXmark, 
  FaRepeat, FaWandMagicSparkles, FaGhost, FaHashtag, FaFilter, 
  FaBroom, FaPalette, FaNewspaper, FaCircleInfo, FaEnvelope, FaChevronDown 
} from 'react-icons/fa6';

// URL mapping: English path → Spanish path
const EN_TO_ES = {
  '/': '/es/',
  '/fancy-text-generator': '/es/generador-texto-elegante',
  '/blank-text-generator': '/es/generador-texto-invisible',
  '/character-counter': '/es/contador-de-caracteres',
  '/duplicate-line-remover': '/es/eliminador-lineas-duplicadas',
  '/line-cleanup': '/es/limpieza-de-lineas',
  '/text-art-generator': '/es/generador-arte-texto',
  '/about': '/es/acerca-de',
  '/contact': '/es/contacto',
  '/blog': '/es/blog',
  '/privacy-policy': '/es/politica-privacidad',
  '/terms-and-conditions': '/es/terminos-condiciones',
  '/cookie-policy': '/es/politica-cookies',
  '/disclaimer': '/es/aviso-legal',
  // Blog articles — corrected to match actual page slugs
  '/blog/how-to-send-blank-message-on-whatsapp': '/es/blog/como-enviar-mensaje-en-blanco-whatsapp',
  '/blog/i-love-you-1000-times-copy-paste': '/es/blog/te-quiero-1000-veces-copiar-pegar',
  '/blog/whatsapp-emoji-spam': '/es/blog/spam-emojis-whatsapp',
  '/blog/whatsapp-text-repeater-guide': '/es/blog/guia-repetidor-texto-whatsapp',
  '/blog/best-fancy-text-generator-for-instagram': '/es/blog/texto-elegante-instagram',
  '/blog/bold-text-generator': '/es/blog/texto-en-negrita-generador',
  '/blog/free-fire-stylish-name-generator': '/es/blog/generador-nombres-free-fire',
  '/blog/bgmi-name-style-generator': '/es/blog/nombres-estilo-bgmi',
  '/blog/stylish-name-generator-for-gaming': '/es/blog/generador-nombres-estilosos-juegos',
  '/blog/invisible-text-generator-guide': '/es/blog/generador-texto-invisible-guia',
  '/blog/blank-text-for-discord': '/es/blog/texto-invisible-para-discord',
};

// Reverse mapping: Spanish → English
const ES_TO_EN = Object.fromEntries(Object.entries(EN_TO_ES).map(([en, es]) => [es, en]));

function LanguageSwitcher() {
  const router = useRouter();
  const rawPath = router.asPath ? router.asPath.split('?')[0].split('#')[0] : (router.pathname || '/');
  const isSpanish = rawPath.startsWith('/es');

  const handleSwitch = () => {
    if (isSpanish) {
      const enPath = ES_TO_EN[rawPath] || ES_TO_EN[router.pathname] || '/';
      router.push(enPath);
    } else {
      const esPath = EN_TO_ES[rawPath] || EN_TO_ES[router.pathname] || '/es/';
      router.push(esPath);
    }
  };

  return (
    <button
      onClick={handleSwitch}
      title={isSpanish ? 'Switch to English' : 'Cambiar a Español'}
      aria-label={isSpanish ? 'Switch to English' : 'Cambiar a Español'}
      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-xs font-bold text-gray-600 dark:text-gray-300 hover:border-brand hover:text-brand dark:hover:text-brand transition-all"
    >
      <span className="text-sm">{isSpanish ? '🇺🇸' : '🇪🇸'}</span>
      <span>{isSpanish ? 'EN' : 'ES'}</span>
    </button>
  );
}

function DarkModeToggle() {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('textbolt-dark');
    const isDark = saved === 'true' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    setDark(isDark);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    localStorage.setItem('textbolt-dark', next ? 'true' : 'false');
    if (next) {
      document.documentElement.classList.add('dark');
      document.documentElement.style.backgroundColor = '#030712';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.backgroundColor = '#f9fafb';
    }
  };

  if (!mounted) {
    return <div className="w-9 h-9" aria-hidden="true" />;
  }

  return (
    <button onClick={toggle} className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" aria-label="Toggle dark mode">
      {dark ? <FaSun className="w-5 h-5 text-amber-400" /> : <FaMoon className="w-5 h-5 text-indigo-500" />}
    </button>
  );
}

export default function Layout({ children }) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [toolsDropdownOpen, setToolsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const path = router.pathname || '/';
  const isSpanish = path.startsWith('/es');

  const isActive = (targetPath) => (path === targetPath || (targetPath === '/es/' && path === '/es') || (targetPath === '/' && path === ''))
    ? 'text-brand bg-brand-light dark:bg-emerald-900/30'
    : 'text-gray-600 dark:text-gray-300 hover:text-brand hover:bg-gray-100 dark:hover:bg-gray-800';

  useEffect(() => { 
    setMenuOpen(false); 
    setToolsDropdownOpen(false);
  }, [router.pathname]);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setToolsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const otherToolsPaths = isSpanish 
    ? ['/es/contador-de-caracteres', '/es/eliminador-lineas-duplicadas', '/es/limpieza-de-lineas', '/es/generador-arte-texto']
    : ['/character-counter', '/duplicate-line-remover', '/line-cleanup', '/text-art-generator'];
  const isMoreToolsActive = otherToolsPaths.includes(path);

  // Localized URLs
  const urls = {
    home: isSpanish ? '/es/' : '/',
    fancy: isSpanish ? '/es/generador-texto-elegante' : '/fancy-text-generator',
    blank: isSpanish ? '/es/generador-texto-invisible' : '/blank-text-generator',
    counter: isSpanish ? '/es/contador-de-caracteres' : '/character-counter',
    duplicate: isSpanish ? '/es/eliminador-lineas-duplicadas' : '/duplicate-line-remover',
    cleanup: isSpanish ? '/es/limpieza-de-lineas' : '/line-cleanup',
    art: isSpanish ? '/es/generador-arte-texto' : '/text-art-generator',
    blog: isSpanish ? '/es/blog' : '/blog',
    about: isSpanish ? '/es/acerca-de' : '/about',
    contact: isSpanish ? '/es/contacto' : '/contact',
    privacy: isSpanish ? '/es/politica-privacidad' : '/privacy-policy',
    terms: isSpanish ? '/es/terminos-condiciones' : '/terms-and-conditions',
    cookies: isSpanish ? '/es/politica-cookies' : '/cookie-policy',
    disclaimer: isSpanish ? '/es/aviso-legal' : '/disclaimer',
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 min-h-screen flex flex-col transition-colors duration-300">
      <header className="w-full bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" role="navigation" aria-label="Main navigation">
          <div className="flex items-center justify-between h-16">
            <Link href={urls.home} className="flex items-center gap-2 font-extrabold text-xl sm:text-2xl tracking-tight" aria-label="TextBolt Home">
              <FaBolt className="text-brand text-2xl" />
              <span className="bg-gradient-to-r from-brand to-emerald-400 bg-clip-text text-transparent">TextBolt</span>
            </Link>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1.5 sm:gap-2">
              <Link href={urls.home} className={`nav-link px-3 py-2 rounded-lg text-sm font-semibold ${isActive(urls.home)} transition-colors flex items-center gap-1.5`}>
                <FaRepeat className="text-xs text-brand" />
                <span>{isSpanish ? 'Repetidor de Texto' : 'Text Repeater'}</span>
              </Link>
              <Link href={urls.fancy} className={`nav-link px-3 py-2 rounded-lg text-sm font-semibold ${isActive(urls.fancy)} transition-colors flex items-center gap-1.5`}>
                <FaWandMagicSparkles className="text-xs text-amber-500" />
                <span>{isSpanish ? 'Texto Elegante' : 'Fancy Text'}</span>
              </Link>
              <Link href={urls.blank} className={`nav-link px-3 py-2 rounded-lg text-sm font-semibold ${isActive(urls.blank)} transition-colors flex items-center gap-1.5`}>
                <FaGhost className="text-xs text-purple-500" />
                <span>{isSpanish ? 'Texto Invisible' : 'Blank Text'}</span>
              </Link>

              {/* Tools Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button 
                  onClick={() => setToolsDropdownOpen(!toolsDropdownOpen)} 
                  className={`nav-link px-3 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-1.5 ${
                    isMoreToolsActive
                      ? 'text-brand bg-brand-light dark:bg-emerald-900/30'
                      : 'text-gray-600 dark:text-gray-300 hover:text-brand hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <span>{isSpanish ? 'Más Herramientas' : 'More Tools'}</span>
                  <FaChevronDown className={`text-xs transition-transform duration-200 ${toolsDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {toolsDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-60 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-200 dark:border-gray-800 py-2.5 z-50 animate-fadeIn">
                    <Link href={urls.counter} className={`flex items-center gap-2.5 px-4 py-2.5 text-sm font-semibold ${isActive(urls.counter)}`}>
                      <FaHashtag className="text-blue-500" />
                      <span>{isSpanish ? 'Contador de Caracteres' : 'Character Counter'}</span>
                    </Link>
                    <Link href={urls.duplicate} className={`flex items-center gap-2.5 px-4 py-2.5 text-sm font-semibold ${isActive(urls.duplicate)}`}>
                      <FaFilter className="text-emerald-500" />
                      <span>{isSpanish ? 'Eliminar Duplicados' : 'Duplicate Line Remover'}</span>
                    </Link>
                    <Link href={urls.cleanup} className={`flex items-center gap-2.5 px-4 py-2.5 text-sm font-semibold ${isActive(urls.cleanup)}`}>
                      <FaBroom className="text-teal-500" />
                      <span>{isSpanish ? 'Limpieza de Líneas' : 'Line Cleanup'}</span>
                    </Link>
                    <Link href={urls.art} className={`flex items-center gap-2.5 px-4 py-2.5 text-sm font-semibold ${isActive(urls.art)}`}>
                      <FaPalette className="text-purple-500" />
                      <span>{isSpanish ? 'Arte de Texto' : 'Text Art Generator'}</span>
                    </Link>
                  </div>
                )}
              </div>

              <Link href={urls.blog} className={`nav-link px-3 py-2 rounded-lg text-sm font-semibold ${isActive(urls.blog)} transition-colors flex items-center gap-1.5`}>
                <FaNewspaper className="text-xs text-blue-500" />
                <span>{isSpanish ? 'Blog' : 'Blog'}</span>
              </Link>
              <Link href={urls.about} className={`nav-link px-3 py-2 rounded-lg text-sm font-semibold ${isActive(urls.about)} transition-colors flex items-center gap-1.5`}>
                <FaCircleInfo className="text-xs text-gray-500" />
                <span>{isSpanish ? 'Acerca de' : 'About'}</span>
              </Link>
            </div>

            <div className="flex items-center gap-2">
              <LanguageSwitcher />
              <DarkModeToggle />
              <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800" aria-label="Open menu" aria-expanded={menuOpen}>
                {menuOpen ? <FaXmark className="w-6 h-6" /> : <FaBars className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer Menu */}
          {menuOpen && (
            <div className="md:hidden pb-4 border-t border-gray-200 dark:border-gray-800 mt-2 pt-3 animate-fadeIn">
              <div className="flex flex-col gap-1">
                <Link href={urls.home} className={`px-3 py-2.5 rounded-lg text-sm font-medium ${isActive(urls.home)} transition-colors flex items-center gap-2`}>
                  <FaBolt className="text-brand" />
                  <span>{isSpanish ? 'Repetidor de Texto' : 'Text Repeater'}</span>
                </Link>
                <Link href={urls.fancy} className={`px-3 py-2.5 rounded-lg text-sm font-medium ${isActive(urls.fancy)} transition-colors flex items-center gap-2`}>
                  <FaWandMagicSparkles className="text-amber-500" />
                  <span>{isSpanish ? 'Generador de Texto Elegante' : 'Fancy Text Generator'}</span>
                </Link>
                <Link href={urls.blank} className={`px-3 py-2.5 rounded-lg text-sm font-medium ${isActive(urls.blank)} transition-colors flex items-center gap-2`}>
                  <FaGhost className="text-purple-500" />
                  <span>{isSpanish ? 'Generador de Texto Invisible' : 'Blank Text Generator'}</span>
                </Link>
                <Link href={urls.counter} className={`px-3 py-2.5 rounded-lg text-sm font-medium ${isActive(urls.counter)} transition-colors flex items-center gap-2`}>
                  <FaHashtag className="text-blue-500" />
                  <span>{isSpanish ? 'Contador de Caracteres' : 'Character Counter'}</span>
                </Link>
                <Link href={urls.duplicate} className={`px-3 py-2.5 rounded-lg text-sm font-medium ${isActive(urls.duplicate)} transition-colors flex items-center gap-2`}>
                  <FaFilter className="text-emerald-500" />
                  <span>{isSpanish ? 'Eliminar Duplicados' : 'Duplicate Line Remover'}</span>
                </Link>
                <Link href={urls.cleanup} className={`px-3 py-2.5 rounded-lg text-sm font-medium ${isActive(urls.cleanup)} transition-colors flex items-center gap-2`}>
                  <FaBroom className="text-teal-500" />
                  <span>{isSpanish ? 'Limpieza de Líneas' : 'Line Cleanup'}</span>
                </Link>
                <Link href={urls.art} className={`px-3 py-2.5 rounded-lg text-sm font-medium ${isActive(urls.art)} transition-colors flex items-center gap-2`}>
                  <FaPalette className="text-purple-500" />
                  <span>{isSpanish ? 'Generador de Arte de Texto' : 'Text Art Generator'}</span>
                </Link>
                <Link href={urls.blog} className={`px-3 py-2.5 rounded-lg text-sm font-medium ${isActive(urls.blog)} transition-colors flex items-center gap-2`}>
                  <FaNewspaper className="text-blue-500" />
                  <span>{isSpanish ? 'Blog y Guías' : 'Blog & Guides'}</span>
                </Link>
                <Link href={urls.about} className={`px-3 py-2.5 rounded-lg text-sm font-medium ${isActive(urls.about)} transition-colors flex items-center gap-2`}>
                  <FaCircleInfo className="text-gray-500" />
                  <span>{isSpanish ? 'Acerca de Nosotros' : 'About Us'}</span>
                </Link>
                <Link href={urls.contact} className={`px-3 py-2.5 rounded-lg text-sm font-medium ${isActive(urls.contact)} transition-colors flex items-center gap-2`}>
                  <FaEnvelope className="text-gray-500" />
                  <span>{isSpanish ? 'Contacto' : 'Contact'}</span>
                </Link>
              </div>
            </div>
          )}
        </nav>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-gray-100 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-16" role="contentinfo">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-1">
              <Link href={urls.home} className="flex items-center gap-2 font-extrabold text-xl">
                <FaBolt className="text-brand text-2xl" />
                <span className="bg-gradient-to-r from-brand to-emerald-400 bg-clip-text text-transparent">TextBolt</span>
              </Link>
              <p className="mt-3 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                {isSpanish 
                  ? 'La herramienta gratuita líder de repetición de texto, fuentes elegantes y texto invisible. Repite texto hasta 100,000 veces al instante.' 
                  : 'The ultimate free online Text Repeater, Fancy Text Generator, and Blank Text tool. Repeat text up to 100,000 times instantly.'}
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">{isSpanish ? 'Herramientas' : 'Tools'}</h3>
              <ul className="space-y-2">
                <li><Link href={urls.home} className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand transition-colors">{isSpanish ? 'Repetidor de Texto' : 'Text Repeater'}</Link></li>
                <li><Link href={urls.fancy} className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand transition-colors">{isSpanish ? 'Generador de Texto Elegante' : 'Fancy Text Generator'}</Link></li>
                <li><Link href={urls.blank} className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand transition-colors">{isSpanish ? 'Generador de Texto Invisible' : 'Blank Text Generator'}</Link></li>
                <li><Link href={urls.counter} className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand transition-colors">{isSpanish ? 'Contador de Caracteres' : 'Character Counter'}</Link></li>
                <li><Link href={urls.duplicate} className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand transition-colors">{isSpanish ? 'Eliminar Duplicados' : 'Duplicate Line Remover'}</Link></li>
                <li><Link href={urls.cleanup} className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand transition-colors">{isSpanish ? 'Limpieza de Líneas' : 'Line Cleanup'}</Link></li>
                <li><Link href={urls.art} className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand transition-colors">{isSpanish ? 'Generador de Arte de Texto' : 'Text Art Generator'}</Link></li>
                <li><Link href={urls.blog} className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand transition-colors">{isSpanish ? 'Blog' : 'Blog'}</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">{isSpanish ? 'Empresa' : 'Company'}</h3>
              <ul className="space-y-2">
                <li><Link href={urls.about} className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand transition-colors">{isSpanish ? 'Acerca de Nosotros' : 'About Us'}</Link></li>
                <li><Link href={urls.contact} className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand transition-colors">{isSpanish ? 'Contacto' : 'Contact'}</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">{isSpanish ? 'Legal' : 'Legal'}</h3>
              <ul className="space-y-2">
                <li><Link href={urls.privacy} className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand transition-colors">{isSpanish ? 'Política de Privacidad' : 'Privacy Policy'}</Link></li>
                <li><Link href={urls.terms} className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand transition-colors">{isSpanish ? 'Términos y Condiciones' : 'Terms & Conditions'}</Link></li>
                <li><Link href={urls.cookies} className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand transition-colors">{isSpanish ? 'Política de Cookies' : 'Cookie Policy'}</Link></li>
                <li><Link href={urls.disclaimer} className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand transition-colors">{isSpanish ? 'Aviso Legal' : 'Disclaimer'}</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-10 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400 dark:text-gray-500">
              {isSpanish ? '© 2026 TextBolt. Todos los derechos reservados.' : '© 2026 TextBolt. All rights reserved.'}
            </p>
            <span className="text-sm text-gray-400 dark:text-gray-500 flex items-center gap-1.5">
              {isSpanish ? 'Hecho con' : 'Made with'} <FaBolt className="text-brand" /> {isSpanish ? 'para amantes del texto' : 'for text lovers'}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
