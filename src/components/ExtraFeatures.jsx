import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, MessageSquare } from 'lucide-react';

const ExtraFeatures = ({ currentLang }) => {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScroll(true);
      } else {
        setShowScroll(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const openWhatsApp = () => {
    const message = currentLang === 'en' 
      ? "Hello HoneyKidz! I am interested in enrolling my child. Please share more details."
      : "¡Hola HoneyKidz! Estoy interesado en inscribir a mi hijo. Por favor comparta más detalles.";
    const encodedText = encodeURIComponent(message);
    window.open(`https://wa.me/15551234567?text=${encodedText}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      {/* WhatsApp Floating Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={openWhatsApp}
        className="w-14 h-14 bg-[#25D366] hover:bg-[#20BA56] text-white rounded-full flex items-center justify-center shadow-lg cursor-pointer relative group"
        aria-label="Contact us on WhatsApp"
      >
        <span className="absolute -left-36 bg-slate-900 text-white text-xs font-black py-1 px-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hidden md:inline select-none pointer-events-none border border-slate-750">
          {currentLang === 'en' ? 'Chat with us! 💬' : '¡Escríbenos! 💬'}
        </span>
        {/* Pulsing ring */}
        <span className="absolute inset-0 rounded-full border-4 border-[#25D366] animate-ping opacity-60 pointer-events-none" />
        <MessageSquare className="w-7 h-7 fill-white stroke-[1.5]" />
      </motion.button>

      {/* Back-To-Top Button */}
      <AnimatePresence>
        {showScroll && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 15 }}
            onClick={scrollToTop}
            className="w-14 h-14 bg-honey hover:bg-[#E0A800] text-slate-950 rounded-full flex items-center justify-center shadow-lg cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-6 h-6 stroke-[3]" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ExtraFeatures;
