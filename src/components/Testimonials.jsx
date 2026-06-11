import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = ({ currentLang }) => {
  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timeoutRef = useRef(null);

  const t = {
    en: {
      title: "Parent Testimonials",
      subtitle: "Read how families experience the love, learning, and progress at HoneyKidz.",
    },
    es: {
      title: "Opiniones de los Padres",
      subtitle: "Lea cómo las familias experimentan el amor, el aprendizaje y el progreso en HoneyKidz.",
    }
  };

  const currentT = t[currentLang];

  const reviewList = [
    {
      id: 1,
      name: "Sarah Jenkins",
      role: { en: "Mother of Leo (Nursery)", es: "Madre de Leo (Nursery)" },
      avatar: "👩‍🦰",
      rating: 5,
      review: {
        en: "HoneyKidz has been an absolute blessing for Leo. His vocabulary has blossomed, and he rushes to get ready for school every morning! The teachers genuinely care for each toddler's growth.",
        es: "HoneyKidz ha sido una bendición absoluta para Leo. ¡Su vocabulario se ha desarrollado y corre para prepararse para la escuela todas las mañanas! Los maestros se preocupan sinceramente por cada niño."
      }
    },
    {
      id: 2,
      name: "David Miller",
      role: { en: "Father of Emma (Senior KG)", es: "Padre de Emma (Kínder Senior)" },
      avatar: "🧔",
      rating: 5,
      review: {
        en: "We are amazed by the smart classrooms and creative art programs. Emma is not just memorizing; she is learning critical thinking and coding blocks! Highly recommend this premium preschool.",
        es: "Nos encantan las aulas inteligentes y los programas de arte creativo. ¡Emma no está memorizando; está aprendiendo pensamiento crítico y bloques de código! Recomiendo encarecidamente este preescolar."
      }
    },
    {
      id: 3,
      name: "Elena Rodriguez",
      role: { en: "Mother of Mateo (Play Group)", es: "Madre de Mateo (Grupo de Juego)" },
      avatar: "👩",
      rating: 5,
      review: {
        en: "Safety was my primary concern when searching for a preschool. The CCTV security and medical checkups at HoneyKidz gave us complete peace of mind. Mateo loves the soft indoor playground!",
        es: "La seguridad era mi principal preocupación al buscar un preescolar. La seguridad de CCTV y los controles médicos en HoneyKidz nos dieron total tranquilidad. ¡Mateo ama el patio de juegos interior!"
      }
    },
    {
      id: 4,
      name: "Marcus Sterling",
      role: { en: "Father of Lucas (Junior KG)", es: "Padre de Lucas (Kínder Junior)" },
      avatar: "👨",
      rating: 5,
      review: {
        en: "The bilingual program is fantastic! Lucas switches between English and Spanish with confidence. The growth in his social skills and emotional stability is outstanding.",
        es: "¡El programa bilingüe es fantástico! Lucas cambia entre inglés y español con confianza. El crecimiento en sus habilidades sociales y estabilidad emocional es excepcional."
      }
    }
  ];

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    resetTimeout();
    if (!isHovered) {
      timeoutRef.current = setTimeout(
        () => setIndex((prevIndex) => (prevIndex + 1) % reviewList.length),
        5000
      );
    }
    return () => resetTimeout();
  }, [index, isHovered, reviewList.length]);

  const handleNext = () => {
    setIndex((prevIndex) => (prevIndex + 1) % reviewList.length);
  };

  const handlePrev = () => {
    setIndex((prevIndex) => (prevIndex - 1 + reviewList.length) % reviewList.length);
  };

  return (
    <section id="testimonials" className="py-20 bg-slate-50 dark:bg-slate-900/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-4xl sm:text-5xl font-black text-slate-800 dark:text-white">
            {currentT.title}
          </h2>
          <div className="w-24 h-1.5 bg-[#FFC107] rounded-full mx-auto mt-4" />
          <p className="mt-4 text-lg text-slate-500 dark:text-slate-400 font-semibold">
            {currentT.subtitle}
          </p>
        </div>

        {/* Carousel Container */}
        <div 
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative max-w-4xl mx-auto bg-white dark:bg-slate-800 rounded-[2.5rem] shadow-xl border-2 border-honey/20 p-8 md:p-16 flex flex-col items-center"
        >
          {/* Big Quote background Icon */}
          <div className="absolute top-8 left-8 text-honey/10 dark:text-honey/5 pointer-events-none">
            <Quote className="w-24 h-24 stroke-[4]" />
          </div>

          <div className="w-full min-h-[220px] md:min-h-[180px] flex items-center justify-center relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="text-center flex flex-col items-center"
              >
                {/* Rating stars */}
                <div className="flex gap-1 mb-6 text-honey">
                  {[...Array(reviewList[index].rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-honey stroke-none" />
                  ))}
                </div>

                {/* Review Text */}
                <blockquote className="font-sans text-lg md:text-xl text-slate-600 dark:text-slate-200 leading-relaxed font-semibold italic max-w-2xl px-4">
                  "{reviewList[index].review[currentLang]}"
                </blockquote>

                {/* Avatar */}
                <div className="w-16 h-16 rounded-full bg-honey-light dark:bg-slate-700 flex items-center justify-center text-4xl shadow-md mt-8">
                  {reviewList[index].avatar}
                </div>

                {/* Reviewer Details */}
                <div className="mt-3">
                  <h4 className="font-display text-lg font-bold text-slate-800 dark:text-white">
                    {reviewList[index].name}
                  </h4>
                  <p className="text-xs font-black tracking-wider text-slate-400 dark:text-slate-500 uppercase mt-0.5">
                    {reviewList[index].role[currentLang]}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel Slider Controls */}
          <div className="flex items-center justify-between w-full mt-10 md:mt-4">
            {/* Prev Button */}
            <button
              onClick={handlePrev}
              className="p-3.5 rounded-2xl bg-slate-50 hover:bg-honey dark:bg-slate-750 dark:hover:bg-honey text-slate-800 dark:text-white dark:hover:text-slate-900 shadow-md hover:scale-105 transition-all"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
            </button>

            {/* Pagination Dots */}
            <div className="flex gap-2.5">
              {reviewList.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    index === i ? 'w-8 bg-honey' : 'w-3 bg-slate-200 dark:bg-slate-700'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="p-3.5 rounded-2xl bg-slate-50 hover:bg-honey dark:bg-slate-750 dark:hover:bg-honey text-slate-800 dark:text-white dark:hover:text-slate-900 shadow-md hover:scale-105 transition-all"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
