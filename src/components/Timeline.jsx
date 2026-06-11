import React from 'react';
import { motion } from 'framer-motion';
import { Sun, BookOpen, Coffee, Play, Music, Heart, Sparkles } from 'lucide-react';

const Timeline = ({ currentLang }) => {
  const t = {
    en: {
      title: "Daily Activities Timeline",
      subtitle: "A balanced day filled with active play, focused learning, nutritional breaks, and creative expression.",
    },
    es: {
      title: "Línea de Tiempo de Actividades Diarias",
      subtitle: "Un día equilibrado lleno de juego activo, aprendizaje enfocado, descansos nutricionales y expresión creativa.",
    }
  };

  const currentT = t[currentLang];

  const activities = [
    {
      time: "08:30 AM - 09:00 AM",
      title: { en: "Morning Welcome & Assembly", es: "Bienvenida y Asamblea de la Mañana" },
      description: {
        en: "Greeting teachers, singing positive morning rhymes, and warm-up stretching routines.",
        es: "Saludo a los maestros, cantando rimas matutinas positivas y rutinas de calentamiento físico."
      },
      icon: "👋",
      color: "bg-[#FFF8E1]",
      border: "border-[#FFC107]"
    },
    {
      time: "09:00 AM - 10:30 AM",
      title: { en: "Cognitive Learning Sessions", es: "Sesiones de Aprendizaje Cognitivo" },
      description: {
        en: "Hands-on math puzzles, phonics, writing practice, and inquiry science experiments.",
        es: "Rompecabezas matemáticos prácticos, fonética, práctica de escritura y experimentos científicos."
      },
      icon: "🧠",
      color: "bg-[#E1F5FE]",
      border: "border-[#4FC3F7]"
    },
    {
      time: "10:30 AM - 11:00 AM",
      title: { en: "Story Telling & Vocabulary", es: "Cuentacuentos y Vocabulario" },
      description: {
        en: "Interactive puppet storytelling and role-play sessions that build social vocabulary.",
        es: "Narración interactiva de cuentos con títeres y juegos de rol para construir vocabulario."
      },
      icon: "📚",
      color: "bg-[#E8F5E9]",
      border: "border-[#81C784]"
    },
    {
      time: "11:00 AM - 11:30 AM",
      title: { en: "Nutritional Lunch Break", es: "Pausa Nutricional para el Almuerzo" },
      description: {
        en: "Healthy meals prepared in-house. Teaching table manners and self-feeding habits.",
        es: "Comidas saludables preparadas en la escuela. Enseñanza de modales en la mesa."
      },
      icon: "🍎",
      color: "bg-[#FCE4EC]",
      border: "border-[#FF80AB]"
    },
    {
      time: "11:30 AM - 12:30 PM",
      title: { en: "Creative Arts & Music", es: "Artes Creativas y Música" },
      description: {
        en: "Messy clay crafting, easel painting, playing instruments, and free-flow dancing.",
        es: "Manualidades con arcilla, pintura de caballete, instrumentos musicales y baile libre."
      },
      icon: "🎨",
      color: "bg-[#FCE4EC]/50",
      border: "border-[#C51162]"
    },
    {
      time: "12:30 PM - 01:30 PM",
      title: { en: "Outdoor Sandbox & Playground", es: "Juego en el Patio de Recreo" },
      description: {
        en: "Active cycling, sensory play in sandboxes, water splash play, and slides.",
        es: "Ciclismo activo, juego sensorial en areneros, juego con salpicaduras de agua y toboganes."
      },
      icon: "🏃‍♂️",
      color: "bg-[#E8F5E9]/50",
      border: "border-[#388E3C]"
    },
    {
      time: "01:30 PM - 02:00 PM",
      title: { en: "Reflection & Goodbye", es: "Reflexión y Despedida" },
      description: {
        en: "Recapping the day's creations, calming circle discussions, packing bags, and warm goodbyes.",
        es: "Resumen de las creaciones del día, discusiones en círculo, empacar mochilas y despedidas."
      },
      icon: "✨",
      color: "bg-[#FFF8E1]/50",
      border: "border-[#E0A800]"
    }
  ];

  return (
    <section id="timeline" className="py-20 bg-sky-light/20 dark:bg-slate-900/50 overflow-hidden">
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

        {/* Timeline body */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical middle line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-slate-200 dark:bg-slate-800 hidden md:block" />

          <div className="space-y-12">
            {activities.map((act, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={idx} className="relative flex flex-col md:flex-row items-center">
                  
                  {/* Timeline marker */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-white dark:bg-slate-800 border-4 border-honey z-10 hidden md:flex items-center justify-center font-bold text-xs shadow-md">
                    {idx + 1}
                  </div>

                  {/* Left Side Content (Desktop) */}
                  <div className={`hidden md:flex w-full md:w-1/2 justify-end pr-0 md:pr-12 ${isEven ? 'md:order-1' : 'md:order-2 md:opacity-0 md:pointer-events-none md:h-0 md:overflow-hidden md:py-0'}`}>
                    {isEven && (
                      <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, type: "spring" }}
                        className={`w-full bg-white dark:bg-slate-800 p-6 rounded-3xl border-2 ${act.border} shadow-lg relative`}
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <span className={`w-10 h-10 ${act.color} rounded-3xl flex items-center justify-center text-xl`}>
                            {act.icon}
                          </span>
                          <span className="text-xs font-black tracking-wider text-slate-400 dark:text-slate-500 uppercase">
                            {act.time}
                          </span>
                        </div>
                        <h3 className="font-display text-xl font-bold text-slate-800 dark:text-white mb-2">
                          {act.title[currentLang]}
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">
                          {act.description[currentLang]}
                        </p>
                      </motion.div>
                    )}
                  </div>

                  {/* Right Side Content (Desktop) */}
                  <div className={`hidden md:flex w-full md:w-1/2 justify-start pl-0 md:pl-12 ${!isEven ? 'md:order-2' : 'md:order-1 md:opacity-0 md:pointer-events-none md:h-0 md:overflow-hidden md:py-0'}`}>
                    {!isEven && (
                      <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, type: "spring" }}
                        className={`w-full bg-white dark:bg-slate-800 p-6 rounded-3xl border-2 ${act.border} shadow-lg relative`}
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <span className={`w-10 h-10 ${act.color} rounded-3xl flex items-center justify-center text-xl`}>
                            {act.icon}
                          </span>
                          <span className="text-xs font-black tracking-wider text-slate-400 dark:text-slate-500 uppercase">
                            {act.time}
                          </span>
                        </div>
                        <h3 className="font-display text-xl font-bold text-slate-800 dark:text-white mb-2">
                          {act.title[currentLang]}
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">
                          {act.description[currentLang]}
                        </p>
                      </motion.div>
                    )}
                  </div>

                  {/* Mobile Fallback Card (Since the above hide elements based on index) */}
                  <div className="w-full md:hidden">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5 }}
                      className={`bg-white dark:bg-slate-800 p-6 rounded-3xl border-2 ${act.border} shadow-md`}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <span className={`w-10 h-10 ${act.color} rounded-3xl flex items-center justify-center text-xl`}>
                          {act.icon}
                        </span>
                        <span className="text-xs font-bold text-slate-400 dark:text-slate-500">
                          {act.time}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-slate-800 dark:text-white mb-2">
                        {act.title[currentLang]}
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold">
                        {act.description[currentLang]}
                      </p>
                    </motion.div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Timeline;
