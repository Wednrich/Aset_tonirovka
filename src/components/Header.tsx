import React, { useState, useEffect } from 'react';
import { useTranslation } from './LanguageContext';
import { useAppTheme } from './ThemeContext';
import { Menu, X, Sun, Moon, Phone, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Header: React.FC = () => {
  const { language, setLanguage, t } = useTranslation();
  const { theme, toggleTheme } = useAppTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll detection to add stronger backdrop support on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: t.nav.home, id: '#home' },
    { label: t.nav.services, id: '#services' },
    { label: t.nav.gallery, id: '#gallery' },
    { label: t.nav.prices, id: '#prices' },
    { label: t.nav.reviews, id: '#reviews' },
    { label: t.nav.contacts, id: '#contacts' },
  ];

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    const element = document.querySelector(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header
        id="navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-neutral-900/90 dark:bg-[#0D0D0D]/90 border-b border-white/5 shadow-2xl backdrop-blur-md py-4'
            : 'bg-transparent border-b border-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2.5 group focus:outline-none"
              id="app-logo"
            >
              <div className="w-10 h-10 bg-[#F5C542] rounded-lg flex items-center justify-center text-black shadow-lg group-hover:scale-105 transition-transform duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xl font-black tracking-tighter leading-none italic text-black dark:text-white group-hover:text-[#F5C542] transition-colors duration-300">ASET</span>
                <span className="text-[9px] tracking-[0.25em] uppercase text-[#F5C542] font-semibold leading-none mt-1">Тонировка</span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8" id="desktop-nav">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.id}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className="text-sm font-medium tracking-wide text-neutral-400 hover:text-[#F5C542] dark:text-neutral-300 dark:hover:text-[#F5C542] transition-colors duration-200 uppercase"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Desktop Controls */}
            <div className="hidden lg:flex items-center space-x-6" id="desktop-controls">
              {/* Language Switcher */}
              <div className="flex items-center space-x-1 border border-neutral-300 dark:border-neutral-800 rounded-lg p-0.5 bg-neutral-100 dark:bg-[#1A1A1A]">
                <button
                  onClick={() => setLanguage('ru')}
                  className={`text-xs font-bold px-2 py-1 rounded transition-all duration-200 ${
                    language === 'ru'
                      ? 'bg-[#F5C542] text-black shadow-md'
                      : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white'
                  }`}
                  id="lang-ru"
                >
                  RU
                </button>
                <button
                  onClick={() => setLanguage('kz')}
                  className={`text-xs font-bold px-2 py-1 rounded transition-all duration-200 ${
                    language === 'kz'
                      ? 'bg-[#F5C542] text-black shadow-md'
                      : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white'
                  }`}
                  id="lang-kz"
                >
                  KZ
                </button>
              </div>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="w-10 h-10 rounded-lg flex items-center justify-center border border-neutral-300 dark:border-neutral-800 bg-neutral-100 dark:bg-[#1A1A1A] text-neutral-600 dark:text-neutral-400 hover:text-[#F5C542] dark:hover:text-[#F5C542] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#F5C542]/50"
                aria-label="Toggle theme"
                id="theme-toggler"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* WhatsApp Button */}
              <a
                href="https://wa.me/77073316782"
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-2 bg-[#25D366] hover:bg-[#20ba5a] text-white px-4 py-2.5 rounded-lg text-sm font-semibold shadow-lg hover:shadow-[#25D366]/20 hover:scale-105 transition-all duration-300"
                id="whatsapp-button"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Mobile Actions Container (Buttons & Menu toggle) */}
            <div className="flex lg:hidden items-center space-x-3">
              {/* Theme toggle mobile button directly in header bar */}
              <button
                onClick={toggleTheme}
                className="w-9 h-9 rounded-lg flex items-center justify-center border border-neutral-300 dark:border-neutral-800 bg-neutral-100 dark:bg-[#1A1A1A] text-neutral-600 dark:text-neutral-400 focus:outline-none"
                aria-label="Toggle theme"
                id="mobile-theme-toggler"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Hamburger Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-10 h-10 rounded-lg flex items-center justify-center border border-neutral-300 dark:border-neutral-800 bg-neutral-100/80 dark:bg-[#1A1A1A]/80 text-black dark:text-white hover:text-[#F5C542] dark:hover:text-[#F5C542] focus:outline-none focus:ring-2 focus:ring-[#F5C542]/50"
                aria-label="Open menu"
                id="mobile-menu-toggle"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation (Frosted Glass) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed top-[72px] left-0 w-full z-40 bg-white/95 dark:bg-[#0D0D0D]/95 border-b border-neutral-200 dark:border-neutral-800 backdrop-blur-xl shadow-2xl py-6 px-4 lg:hidden max-h-[calc(100vh-80px)] overflow-y-auto"
            id="mobile-menu-drawer"
          >
            <div className="flex flex-col space-y-5">
              <div className="flex flex-col space-y-3">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className="text-left py-2 px-3 rounded-lg text-base font-semibold tracking-wide text-neutral-800 focus:outline-none hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-900/50 hover:text-[#F5C542] dark:hover:text-[#F5C542] transition-all"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Mobile Separator split line */}
              <div className="h-px bg-neutral-200 dark:bg-neutral-800 my-1" />

              <div className="flex items-center justify-between px-3">
                <span className="text-sm font-semibold text-neutral-500 dark:text-neutral-400">
                  Язык / Тіл:
                </span>
                <div className="flex items-center space-x-1 border border-neutral-300 dark:border-neutral-800 rounded-lg p-0.5 bg-neutral-100 dark:bg-[#1A1A1A]">
                  <button
                    onClick={() => {
                      setLanguage('ru');
                      setIsOpen(false);
                    }}
                    className={`text-xs font-bold px-3 py-1.5 rounded transition-all duration-200 ${
                      language === 'ru'
                        ? 'bg-[#F5C542] text-black shadow-sm'
                        : 'text-neutral-500'
                    }`}
                  >
                    RU
                  </button>
                  <button
                    onClick={() => {
                      setLanguage('kz');
                      setIsOpen(false);
                    }}
                    className={`text-xs font-bold px-3 py-1.5 rounded transition-all duration-200 ${
                      language === 'kz'
                        ? 'bg-[#F5C542] text-black shadow-sm'
                        : 'text-neutral-500'
                    }`}
                  >
                    KZ
                  </button>
                </div>
              </div>

              <div className="flex flex-col space-y-3 px-3">
                {/* Mobile WhatsApp Button */}
                <a
                  href="https://wa.me/77073316782"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center space-x-2 bg-[#25D366] text-white py-3 rounded-lg text-sm font-bold shadow-lg shadow-[#25D366]/10"
                >
                  <MessageSquare className="w-5 h-5 fill-current" />
                  <span>WhatsApp</span>
                </a>

                {/* Mobile Phone Call Button */}
                <a
                  href="tel:+77073316782"
                  className="flex items-center justify-center space-x-2 border border-[#F5C542] text-black dark:text-white py-3 rounded-lg text-sm font-bold hover:bg-[#F5C542]/10 transition-all duration-200"
                >
                  <Phone className="w-4 h-4" />
                  <span>{t.common.callPhone}: {t.common.phone}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
