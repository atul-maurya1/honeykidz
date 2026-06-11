import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ darkMode, setDarkMode, currentLang, setCurrentLang, onOpenEnroll }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { name: { en: 'Home', es: 'Inicio' }, href: '#home' },
    { name: { en: 'About', es: 'Nosotros' }, href: '#about' },
    { name: { en: 'Programs', es: 'Programas' }, href: '#programs' },
    { name: { en: 'Facilities', es: 'Instalaciones' }, href: '#facilities' },
    { name: { en: 'Timeline', es: 'Horario' }, href: '#timeline' },
    { name: { en: 'Gallery', es: 'Galería' }, href: '#gallery' },
    { name: { en: 'Tour', es: 'Tour' }, href: '#tour' },
    { name: { en: 'Testimonials', es: 'Opiniones' }, href: '#testimonials' },
    { name: { en: 'FAQ', es: 'Preguntas' }, href: '#faq' },
    { name: { en: 'Contact', es: 'Contacto' }, href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${
      isScrolled 
        ? 'glass shadow-md py-2 border-b border-white/20 dark:border-slate-800/20' 
        : 'bg-transparent py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className="relative w-10 h-10 bg-honey rounded-full flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <span className="text-2xl">🐝</span>
              <motion.span 
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute -top-1 -right-1 text-xs"
              >
                ✨
              </motion.span>
            </div>
            <span className="font-display text-2xl md:text-3xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100">
              Honey<span className="text-honey">Kidz</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-2.5 py-1.5 rounded-full text-xs font-semibold tracking-tight text-slate-700 hover:text-slate-900 hover:bg-honey-light dark:text-slate-300 dark:hover:text-slate-100 dark:hover:bg-slate-800 transition-all"
              >
                {link.name[currentLang]}
              </a>
            ))}
          </nav>

          {/* Header Controls */}
          <div className="hidden xl:flex items-center gap-3">
            {/* Dark Mode */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              {darkMode ? <Sun className="w-5 h-5 text-honey" /> : <Moon className="w-5 h-5 text-slate-600" />}
            </button>


            {/* Enroll CTA */}
            <button
              onClick={onOpenEnroll}
              className="relative overflow-hidden group px-5 py-2.5 rounded-full bg-pinky text-white text-sm font-bold shadow-md hover:shadow-lg transition-all"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                <Heart className="w-4 h-4 fill-white" />
                {currentLang === 'en' ? 'Enroll Now' : 'Inscríbete'}
              </span>
              <div className="absolute inset-0 bg-pinky-dark translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
          </div>

          {/* Mobile Menu Buttons */}
          <div className="flex xl:hidden items-center gap-2">
            {/* Quick Dark Mode */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
            >
              {darkMode ? <Sun className="w-5 h-5 text-honey" /> : <Moon className="w-5 h-5 text-slate-600" />}
            </button>


            {/* Hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-full text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="xl:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-2 flex flex-col items-stretch">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2.5 rounded-3xl text-base font-semibold text-slate-700 hover:text-slate-900 hover:bg-honey-light dark:text-slate-300 dark:hover:text-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  {link.name[currentLang]}
                </a>
              ))}
              
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-3">

                {/* Enroll Mobile */}
                <button
                  onClick={() => { onOpenEnroll(); setIsOpen(false); }}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-3xl bg-pinky text-white font-bold shadow-md hover:bg-pinky-dark transition-colors"
                >
                  <Heart className="w-4 h-4 fill-white" />
                  <span>{currentLang === 'en' ? 'Enroll Now' : 'Inscríbete Ahora'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
