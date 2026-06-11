import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X } from 'lucide-react';

const VirtualTour = ({ currentLang }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const t = {
    en: {
      title: "Virtual School Tour",
      subtitle: "Can't visit in person just yet? Step inside our bright, cheerful campus from the comfort of your home.",
      playText: "Play Virtual Tour",
      videoAlt: "HoneyKidz Preschool Virtual Tour Walkthrough Video Preview"
    },
    es: {
      title: "Tour Virtual de la Escuela",
      subtitle: "¿No puedes visitarnos en persona todavía? Entra a nuestro campus alegre desde la comodidad de tu hogar.",
      playText: "Reproducir Tour Virtual",
      videoAlt: "Video del Tour Virtual de la Escuela HoneyKidz"
    }
  };

  const currentT = t[currentLang];

  return (
    <section id="tour" className="py-20 bg-slate-50 dark:bg-slate-900/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-display text-4xl sm:text-5xl font-black text-slate-800 dark:text-white">
            {currentT.title}
          </h2>
          <div className="w-24 h-1.5 bg-[#FFC107] rounded-full mx-auto mt-4" />
          <p className="mt-4 text-lg text-slate-500 dark:text-slate-400 font-semibold">
            {currentT.subtitle}
          </p>
        </div>

        {/* Video Walkthrough Player Mockup */}
        <div className="max-w-4xl mx-auto relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 aspect-video group bg-slate-900">
          {/* Background image mockup of preschool */}
          <img
            src="https://images.unsplash.com/photo-1587590227264-0ac64ce63ce8?auto=format&fit=crop&w=1200&q=80"
            alt={currentT.videoAlt}
            className="w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-700"
          />

          {/* Interactive Play Button overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/20 group-hover:bg-slate-950/30 transition-colors">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsPlaying(true)}
              className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-honey hover:bg-[#FFC107] text-slate-950 flex items-center justify-center shadow-lg relative cursor-pointer"
              aria-label={currentT.playText}
            >
              {/* Outer pulsing ring */}
              <span className="absolute inset-0 rounded-full border-4 border-honey animate-ping opacity-75" />
              <Play className="w-8 h-8 md:w-10 md:h-10 fill-slate-950 stroke-none ml-1" />
            </motion.button>
            
            <span className="mt-4 text-white font-display font-extrabold text-sm md:text-base drop-shadow-md tracking-wider uppercase bg-slate-900/60 py-2 px-6 rounded-full border border-white/20">
              {currentT.playText}
            </span>
          </div>
        </div>



        {/* YouTube Video IFrame Modal */}
        <AnimatePresence>
          {isPlaying && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPlaying(false)}
              className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsPlaying(false)}
                className="absolute top-4 right-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                aria-label="Close video player"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Video Player Modal Content */}
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-4xl aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 bg-black"
              >
                {/* Embed YouTube tour video */}
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/8yAcaF0rS7o?autoplay=1"
                  title="HoneyKidz Virtual School Tour Video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default VirtualTour;
