import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Calendar, Star, Sparkles, Smile } from 'lucide-react';

// Counter component that increments
const Counter = ({ value, duration = 2 }) => {
  const [count, setCount] = React.useState(0);
  const numericValue = parseInt(value, 10);
  const suffix = value.replace(numericValue.toString(), '');

  React.useEffect(() => {
    let start = 0;
    const end = numericValue;
    if (start === end) return;

    const totalSteps = duration * 50;
    const increment = Math.ceil(end / totalSteps);
    const intervalTime = 20;

    let timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        setCount(start);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [numericValue, duration]);

  return <span>{count}{suffix}</span>;
};

const Hero = ({ currentLang, onOpenEnroll, onOpenTour }) => {
  const t = {
    en: {
      headline: "Where Little Minds Grow",
      headlineSpan: "Big Dreams",
      subheadline: "Nurturing creativity, confidence, and curiosity through joyful early learning.",
      enroll: "Enroll Now",
      tour: "Book a School Tour",
      students: "Happy Students",
      teachers: "Qualified Teachers",
      experience: "Years Experience"
    },
    es: {
      headline: "Donde Mentes Pequeñas Cultivan",
      headlineSpan: "Grandes Sueños",
      subheadline: "Nutriendo la creatividad, la confianza y la curiosidad a través de un aprendizaje alegre.",
      enroll: "Inscríbete Ahora",
      tour: "Reservar Visita",
      students: "Estudiantes Felices",
      teachers: "Maestros Calificados",
      experience: "Años de Experiencia"
    }
  };

  const currentT = t[currentLang];

  // Animation variants
  const floatAnimation = (delay) => ({
    animate: {
      y: [0, -15, 0],
      rotate: [0, 2, -2, 0],
      transition: {
        duration: 5,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
        delay: delay
      }
    }
  });

  return (
    <section id="home" className="relative bg-gradient-to-b from-sky-light via-white to-honey-light/20 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900/50 pt-8 pb-24 overflow-hidden">
      {/* Background Decorative Floating Elements */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        {/* Floating Sun */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
          className="absolute top-10 left-10 md:left-24 text-honey opacity-30 dark:opacity-20"
        >
          <svg className="w-16 h-16 md:w-24 md:h-24" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 6.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zm0-4.5c.41 0 .75.34.75.75v1.5a.75.75 0 0 1-1.5 0v-1.5c0-.41.34-.75.75-.75zm0 15.5c.41 0 .75.34.75.75v1.5a.75.75 0 0 1-1.5 0v-1.5c0-.41.34-.75.75-.75zm-9-8a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 0 1.5h-1.5a.75.75 0 0 1-.75-.75zm15.5 0c.41 0 .75.34.75.75v1.5a.75.75 0 0 1-1.5 0v-1.5c0-.41.34-.75.75-.75zM4.93 4.93a.75.75 0 0 1 1.06 0l1.06 1.06a.75.75 0 1 1-1.06 1.06L4.93 5.99a.75.75 0 0 1 0-1.06zm12.02 12.02a.75.75 0 0 1 1.06 0l1.06 1.06a.75.75 0 1 1-1.06 1.06l-1.06-1.06a.75.75 0 0 1 0-1.06zM5.99 19.07a.75.75 0 0 1 0-1.06l1.06-1.06a.75.75 0 1 1 1.06 1.06l-1.06 1.06a.75.75 0 0 1-1.06 0zm12.02-12.02a.75.75 0 0 1 0-1.06l1.06-1.06a.75.75 0 1 1 1.06 1.06l-1.06 1.06a.75.75 0 0 1-1.06 0z" />
          </svg>
        </motion.div>

        {/* Floating Clouds */}
        <motion.div 
          animate={{ x: [-20, 20, -20] }}
          transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
          className="absolute top-20 right-10 md:right-32 text-sky-dark/10 dark:text-sky-light/5 w-24 md:w-36"
        >
          <svg fill="currentColor" viewBox="0 0 100 100">
            <path d="M78 50h-3c-1.3-8.8-9-15.5-18.1-15.5-5.9 0-11.2 2.9-14.4 7.6-2-1.7-4.6-2.7-7.5-2.7-5.5 0-10.1 4-10.9 9.3-4.8 1.1-8.4 5.4-8.4 10.6 0 6 4.9 10.8 10.9 10.8h54.6c6 0 10.9-4.8 10.9-10.8-.1-5.3-3.8-9.6-8.7-10.8z" />
          </svg>
        </motion.div>

        <motion.div 
          animate={{ x: [10, -10, 10] }}
          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
          className="absolute top-1/2 left-8 text-pinky-dark/5 dark:text-pinky-light/5 w-20"
        >
          <svg fill="currentColor" viewBox="0 0 100 100">
            <path d="M78 50h-3c-1.3-8.8-9-15.5-18.1-15.5-5.9 0-11.2 2.9-14.4 7.6-2-1.7-4.6-2.7-7.5-2.7-5.5 0-10.1 4-10.9 9.3-4.8 1.1-8.4 5.4-8.4 10.6 0 6 4.9 10.8 10.9 10.8h54.6c6 0 10.9-4.8 10.9-10.8-.1-5.3-3.8-9.6-8.7-10.8z" />
          </svg>
        </motion.div>

        {/* Floating Balloons */}
        <motion.div 
          variants={floatAnimation(0)}
          animate="animate"
          className="absolute top-1/3 right-12 md:right-24 text-pinky opacity-40 dark:opacity-25 w-12 md:w-16"
        >
          {/* Balloon SVG */}
          <svg fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2a6 6 0 0 0-6 6c0 3.61 2.46 6.22 6 7.42 3.54-1.2 6-3.81 6-7.42a6 6 0 0 0-6-6zm0 13c-.27 0-.54-.08-.77-.24-.26-.18-.32-.54-.14-.8.18-.26.54-.32.8-.14.28.19.66.18.91-.02.26-.21.63-.17.84.09.21.26.17.63-.09.84-.52.42-1.12.27-1.55-.73zm-.5 1.5h1l.3 1.2c.07.28-.1.57-.38.64-.04.01-.09.01-.13.01h-.58c-.29 0-.53-.24-.53-.53 0-.05 0-.1.02-.15l.3-1.17zM12 20c-.55 0-1 .45-1 1v1c0 .55.45 1 1 1s1-.45 1-1v-1c0-.55-.45-1-1-1z" />
          </svg>
        </motion.div>

        <motion.div 
          variants={floatAnimation(2.5)}
          animate="animate"
          className="absolute bottom-1/4 left-1/4 text-sky opacity-40 dark:opacity-25 w-10 md:w-14"
        >
          <svg fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2a6 6 0 0 0-6 6c0 3.61 2.46 6.22 6 7.42 3.54-1.2 6-3.81 6-7.42a6 6 0 0 0-6-6zm0 13c-.27 0-.54-.08-.77-.24-.26-.18-.32-.54-.14-.8.18-.26.54-.32.8-.14.28.19.66.18.91-.02.26-.21.63-.17.84.09.21.26.17.63-.09.84-.52.42-1.12.27-1.55-.73zm-.5 1.5h1l.3 1.2c.07.28-.1.57-.38.64-.04.01-.09.01-.13.01h-.58c-.29 0-.53-.24-.53-.53 0-.05 0-.1.02-.15l.3-1.17zM12 20c-.55 0-1 .45-1 1v1c0 .55.45 1 1 1s1-.45 1-1v-1c0-.55-.45-1-1-1z" />
          </svg>
        </motion.div>

        {/* Floating Stars */}
        <motion.div 
          animate={{ scale: [1, 1.3, 1], rotate: [0, 45, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/3 text-mint opacity-40 dark:opacity-25"
        >
          <Star className="w-6 h-6 fill-mint" />
        </motion.div>

        <motion.div 
          animate={{ scale: [1, 1.5, 1], rotate: [0, -30, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 1 }}
          className="absolute top-1/2 right-1/4 text-honey opacity-40 dark:opacity-25"
        >
          <Star className="w-5 h-5 fill-honey" />
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-1.5 bg-honey-light dark:bg-slate-800 text-honey-dark dark:text-honey border border-honey/20 px-4 py-1.5 rounded-full text-sm font-extrabold mb-6"
            >
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span>HoneyKidz Preschool & Activity Center</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-slate-800 dark:text-white leading-tight"
            >
              {currentT.headline} <br className="hidden sm:inline" />
              <span className="text-[#B57C00] dark:text-honey relative inline-block">
                {currentT.headlineSpan}
                <svg className="absolute left-0 -bottom-2 w-full h-3 text-pinky opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0,5 Q25,10 50,5 T100,5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-6 text-lg md:text-xl text-slate-600 dark:text-slate-300 font-medium max-w-2xl mx-auto lg:mx-0"
            >
              {currentT.subheadline}
            </motion.p>

            {/* CTAs */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={onOpenEnroll}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-pinky text-white font-extrabold rounded-full shadow-lg shadow-pinky/20 hover:shadow-xl hover:shadow-pinky/30 hover:scale-105 transition-all text-lg"
              >
                <Heart className="w-5 h-5 fill-white" />
                <span>{currentT.enroll}</span>
              </button>

              <button
                onClick={onOpenTour}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-white dark:bg-slate-800 text-slate-800 dark:text-white border-2 border-slate-200 dark:border-slate-700 font-extrabold rounded-full shadow-md hover:bg-slate-50 dark:hover:bg-slate-750 hover:scale-105 transition-all text-lg"
              >
                <Calendar className="w-5 h-5 text-sky" />
                <span>{currentT.tour}</span>
              </button>
            </motion.div>
          </div>

          {/* Hero Illustration */}
          <div className="lg:col-span-5 flex justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative w-72 h-72 sm:w-96 sm:h-96"
            >
              {/* Playful blob background */}
              <div className="absolute inset-0 bg-gradient-to-tr from-honey to-pinky blob-shape opacity-20 dark:opacity-10 animate-float" />
              <div className="absolute inset-4 bg-gradient-to-bl from-sky to-mint blob-shape-alt opacity-20 dark:opacity-10 animate-float-delayed" />
              
              {/* Core Mascot Drawing / Interactive Mascot */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="w-48 h-48 sm:w-64 sm:h-64 bg-white dark:bg-slate-800 rounded-3xl shadow-2xl border-4 border-honey p-6 flex flex-col justify-between items-center relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-16 h-16 bg-pinky-light dark:bg-slate-700 rounded-bl-full flex items-center justify-center text-pinky text-xl font-bold">
                    🎨
                  </div>
                  
                  {/* Styled Bee/Sun Mascot Illustration using SVG */}
                  <div className="w-40 h-40 relative flex items-center justify-center">
                    <svg viewBox="0 0 100 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                      {/* Sun Rays */}
                      <g className="animate-spin-slow origin-center">
                        <path d="M50 5 L53 20 L47 20 Z" fill="#FFC107" />
                        <path d="M50 95 L53 80 L47 80 Z" fill="#FFC107" />
                        <path d="M5 50 L20 53 L20 47 Z" fill="#FFC107" />
                        <path d="M95 50 L80 53 L80 47 Z" fill="#FFC107" />
                        <path d="M18 18 L30 28 L27 31 Z" fill="#FFC107" />
                        <path d="M82 82 L70 72 L73 69 Z" fill="#FFC107" />
                        <path d="M82 18 L70 28 L73 31 Z" fill="#FFC107" />
                        <path d="M18 82 L30 72 L27 69 Z" fill="#FFC107" />
                      </g>
                      
                      {/* Sun Background */}
                      <circle cx="50" cy="50" r="28" fill="#FFF8E1" stroke="#FFC107" strokeWidth="3" />
                      
                      {/* Bee Wings */}
                      <ellipse cx="38" cy="38" rx="8" ry="14" fill="#E1F5FE" stroke="#4FC3F7" strokeWidth="2" transform="rotate(-30 38 38)" />
                      <ellipse cx="62" cy="38" rx="8" ry="14" fill="#E1F5FE" stroke="#4FC3F7" strokeWidth="2" transform="rotate(30 62 38)" />
                      
                      {/* Bee Body */}
                      <rect x="34" y="44" width="32" height="26" rx="13" fill="#FFC107" stroke="#E0A800" strokeWidth="2" />
                      
                      {/* Stripes */}
                      <path d="M42 45v24M50 44v26M58 45v24" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
                      
                      {/* Eyes */}
                      <circle cx="44" cy="54" r="2.5" fill="#334155" />
                      <circle cx="56" cy="54" r="2.5" fill="#334155" />
                      
                      {/* Cheeks */}
                      <circle cx="40" cy="58" r="2" fill="#FF80AB" />
                      <circle cx="60" cy="58" r="2" fill="#FF80AB" />
                      
                      {/* Smile */}
                      <path d="M47 60c2 2 4 2 6 0" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>

                  <div className="text-center font-display font-extrabold text-slate-800 dark:text-slate-100 text-lg sm:text-xl flex items-center gap-1">
                    <Smile className="w-5 h-5 text-honey fill-honey" />
                    <span>Joyful Learning!</span>
                  </div>
                </motion.div>
              </div>

              {/* Extra Floating Mascot badges */}
              <motion.div 
                variants={floatAnimation(1)}
                animate="animate"
                className="absolute -top-4 -left-4 bg-white dark:bg-slate-800 p-3 rounded-3xl shadow-lg border border-slate-100 dark:border-slate-700 flex items-center gap-2"
              >
                <span className="text-2xl">🧸</span>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Playful</span>
              </motion.div>

              <motion.div 
                variants={floatAnimation(3.5)}
                animate="animate"
                className="absolute -bottom-4 -right-4 bg-white dark:bg-slate-800 p-3 rounded-3xl shadow-lg border border-slate-100 dark:border-slate-700 flex items-center gap-2"
              >
                <span className="text-2xl">📚</span>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Trustworthy</span>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Animated Statistics Section */}
        <div className="mt-20 border-t border-slate-200 dark:border-slate-800 pt-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {/* Stat 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md p-6 rounded-3xl border border-white/20 dark:border-slate-700/30 shadow-lg flex flex-col items-center group hover:-translate-y-1 transition-transform"
            >
              <div className="w-12 h-12 rounded-3xl bg-honey-light text-honey flex items-center justify-center text-xl font-bold mb-4">
                👶
              </div>
              <h3 className="font-display text-4xl font-extrabold text-slate-800 dark:text-white">
                <Counter value="500+" />
              </h3>
              <p className="mt-2 text-slate-500 dark:text-slate-400 font-semibold">{currentT.students}</p>
            </motion.div>

            {/* Stat 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md p-6 rounded-3xl border border-white/20 dark:border-slate-700/30 shadow-lg flex flex-col items-center group hover:-translate-y-1 transition-transform"
            >
              <div className="w-12 h-12 rounded-3xl bg-sky-light text-sky flex items-center justify-center text-xl font-bold mb-4">
                👩‍🏫
              </div>
              <h3 className="font-display text-4xl font-extrabold text-slate-800 dark:text-white">
                <Counter value="50+" />
              </h3>
              <p className="mt-2 text-slate-500 dark:text-slate-400 font-semibold">{currentT.teachers}</p>
            </motion.div>

            {/* Stat 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md p-6 rounded-3xl border border-white/20 dark:border-slate-700/30 shadow-lg flex flex-col items-center group hover:-translate-y-1 transition-transform"
            >
              <div className="w-12 h-12 rounded-3xl bg-pinky-light text-pinky flex items-center justify-center text-xl font-bold mb-4">
                🎓
              </div>
              <h3 className="font-display text-4xl font-extrabold text-slate-800 dark:text-white">
                <Counter value="10+" />
              </h3>
              <p className="mt-2 text-slate-500 dark:text-slate-400 font-semibold">{currentT.experience}</p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Wave bottom separator */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-10 pointer-events-none">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] text-white dark:text-slate-900 fill-current">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.7,143,125.86,220.93,115.41c38.74-5.2,74.59-17.7,100.46-58.97Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
