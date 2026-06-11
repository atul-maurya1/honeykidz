import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Check } from 'lucide-react';

const Programs = ({ currentLang, onSelectProgram }) => {
  const t = {
    en: {
      title: "Our Academic Programs",
      subtitle: "Tailored educational pathways that match your child's age, curiosity level, and natural learning pace.",
      age: "Age",
      duration: "Duration",
      learnMore: "Learn More",
      enrollNow: "Enroll Now"
    },
    es: {
      title: "Nuestros Programas Académicos",
      subtitle: "Caminos educativos personalizados que se adaptan a la edad, nivel de curiosidad y ritmo natural de aprendizaje de su hijo.",
      age: "Edad",
      duration: "Duración",
      learnMore: "Más Información",
      enrollNow: "Inscribirse"
    }
  };

  const currentT = t[currentLang];

  const programList = [
    {
      id: "play_group",
      title: { en: "Play Group", es: "Grupo de Juego" },
      age: { en: "1.5 - 2.5 Years", es: "1.5 - 2.5 Años" },
      duration: { en: "3 Hours / Day", es: "3 Horas / Día" },
      colorClass: "border-[#FF80AB] hover:shadow-[#FF80AB]/10",
      bgClass: "bg-[#FCE4EC]",
      badgeColor: "bg-[#FF80AB] text-white",
      icon: (
        <svg viewBox="0 0 64 64" className="w-10 h-10" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="20" r="8" fill="#FF80AB" />
          <circle cx="20" cy="20" r="4" fill="#FCE4EC" />
          <circle cx="44" cy="20" r="8" fill="#FF80AB" />
          <circle cx="44" cy="20" r="4" fill="#FCE4EC" />
          <rect x="14" y="24" width="36" height="30" rx="15" fill="#FF80AB" />
          <circle cx="32" cy="38" r="8" fill="#FCE4EC" />
          <circle cx="30" cy="36" r="1.5" fill="#333" />
          <circle cx="34" cy="36" r="1.5" fill="#333" />
          <path d="M30 42c1 1 3 1 4 0" stroke="#333" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
      features: {
        en: ["Sensory Development", "Basic Socialization", "Storytelling & Rhymes", "Fine Motor Activities"],
        es: ["Desarrollo sensorial", "Socialización básica", "Cuentacuentos y rimas", "Actividades motoras finas"]
      }
    },
    {
      id: "nursery",
      title: { en: "Nursery", es: "Nido / Nursery" },
      age: { en: "2.5 - 3.5 Years", es: "2.5 - 3.5 Años" },
      duration: { en: "3.5 Hours / Day", es: "3.5 Horas / Día" },
      colorClass: "border-[#4FC3F7] hover:shadow-[#4FC3F7]/10",
      bgClass: "bg-[#E1F5FE]",
      badgeColor: "bg-[#4FC3F7] text-slate-900 font-bold",
      icon: (
        <svg viewBox="0 0 64 64" className="w-10 h-10" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 36C12 22.7 21 12 32 12s20 10.7 20 24c0 8-5 14-12 14-3 0-5-2-7-2-2 0-4 2-7 2-8 0-14-6-14-14z" fill="#E1F5FE" stroke="#4FC3F7" strokeWidth="3" />
          <circle cx="24" cy="26" r="4" fill="#FF80AB" />
          <circle cx="34" cy="22" r="4" fill="#FFC107" />
          <circle cx="42" cy="28" r="4" fill="#81C784" />
          <circle cx="40" cy="38" r="4" fill="#4FC3F7" />
          <circle cx="22" cy="40" r="3" fill="#C51162" />
        </svg>
      ),
      features: {
        en: ["Language & Phonics", "Creative Arts & Crafts", "Pre-writing Skills", "Basic Numeracy Intro"],
        es: ["Lenguaje y fonética", "Artes y manualidades creativas", "Habilidades de pre-escritura", "Introducción a números"]
      }
    },
    {
      id: "junior_kg",
      title: { en: "Junior KG", es: "Kínder Junior" },
      age: { en: "3.5 - 4.5 Years", es: "3.5 - 4.5 Años" },
      duration: { en: "4 Hours / Day", es: "4 Horas / Día" },
      colorClass: "border-[#FFC107] hover:shadow-[#FFC107]/10",
      bgClass: "bg-[#FFF8E1]",
      badgeColor: "bg-[#FFC107] text-slate-900 font-bold",
      icon: (
        <svg viewBox="0 0 64 64" className="w-10 h-10" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="26" cy="22" rx="6" ry="12" fill="#E1F5FE" stroke="#4FC3F7" strokeWidth="2" transform="rotate(-30 26 22)" />
          <ellipse cx="38" cy="22" rx="6" ry="12" fill="#E1F5FE" stroke="#4FC3F7" strokeWidth="2" transform="rotate(30 38 22)" />
          <rect x="20" y="28" width="24" height="20" rx="10" fill="#FFC107" stroke="#E0A800" strokeWidth="2" />
          <path d="M26 29v18M32 28v20M38 29v18" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
          <circle cx="28" cy="35" r="1.5" fill="#334155" />
          <circle cx="36" cy="35" r="1.5" fill="#334155" />
          <path d="M30 39c1.5 1 2.5 1 4 0" stroke="#334155" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
      features: {
        en: ["Structured Literacy", "Mathematical Thinking", "EVS / Science Intro", "Bilingual Expression"],
        es: ["Lectoescritura estructurada", "Pensamiento matemático", "Introducción a Ciencias", "Expresión bilingüe"]
      }
    },
    {
      id: "senior_kg",
      title: { en: "Senior KG", es: "Kínder Senior" },
      age: { en: "4.5 - 5.5 Years", es: "4.5 - 5.5 Años" },
      duration: { en: "4 Hours / Day", es: "4 Horas / Día" },
      colorClass: "border-[#81C784] hover:shadow-[#81C784]/10",
      bgClass: "bg-[#E8F5E9]",
      badgeColor: "bg-[#81C784] text-white",
      icon: (
        <svg viewBox="0 0 64 64" className="w-10 h-10" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M18 42l-4 8h12zM46 42l4 8H38z" fill="#C51162" />
          <path d="M32 10c6 10 8 18 8 28H24c0-10 2-18 8-28z" fill="#E8F5E9" stroke="#81C784" strokeWidth="3" />
          <circle cx="32" cy="26" r="4" fill="#E1F5FE" stroke="#4FC3F7" strokeWidth="2" />
          <path d="M32 54c-3-2-4-6-4-8h8c0 2-1 6-4 8z" fill="#FF80AB" />
        </svg>
      ),
      features: {
        en: ["Advanced Phonics", "Problem Solving Labs", "Global Citizenship", "Primary Prep Program"],
        es: ["Fonética avanzada", "Laboratorio de problemas", "Ciudadanía global", "Preparación primaria"]
      }
    },
    {
      id: "activity_classes",
      title: { en: "Activity Classes", es: "Clases de Actividades" },
      age: { en: "3.0 - 10.0 Years", es: "3.0 - 10.0 Años" },
      duration: { en: "Flexible / Evenings", es: "Flexible / Tardes" },
      colorClass: "border-[#C51162] hover:shadow-[#C51162]/10",
      bgClass: "bg-[#FCE4EC]/50",
      badgeColor: "bg-[#C51162] text-white",
      icon: (
        <svg viewBox="0 0 64 64" className="w-10 h-10" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="16" fill="#FCE4EC" stroke="#FF80AB" strokeWidth="3" />
          <path d="M26 28l12-6v16l-12 3V28z" fill="#FF80AB" opacity="0.3" />
          <circle cx="24" cy="38" r="4" fill="#C51162" />
          <circle cx="36" cy="34" r="4" fill="#C51162" />
          <path d="M28 38V25l12-3v13" stroke="#C51162" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      features: {
        en: ["Music, Dance & Rhythm", "Keyboard & Piano Intro", "Speech & Drama", "Robotics & Coding Basics"],
        es: ["Música, danza y ritmo", "Introducción al piano", "Habla y teatro", "Robótica y código básico"]
      }
    },
    {
      id: "summer_camp",
      title: { en: "Summer Camp", es: "Campamento de Verano" },
      age: { en: "2.0 - 12.0 Years", es: "2.0 - 12.0 Años" },
      duration: { en: "4 Weeks / Seasonal", es: "4 Semanas / Por temporada" },
      colorClass: "border-[#0288D1] hover:shadow-[#0288D1]/10",
      bgClass: "bg-[#E1F5FE]/50",
      badgeColor: "bg-[#0288D1] text-white",
      icon: (
        <svg viewBox="0 0 64 64" className="w-10 h-10" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M32 12L12 46h40L32 12z" fill="#E1F5FE" stroke="#0288D1" strokeWidth="3" />
          <path d="M32 12L24 46h16L32 12z" fill="#B3E5FC" />
          <path d="M32 30l-8 16h16l-8-16z" fill="#0288D1" />
        </svg>
      ),
      features: {
        en: ["Outdoor Adventure Labs", "Puppet Making & Arts", "Swimming & Splash Play", "Interactive Science Magic"],
        es: ["Aventura al aire libre", "Títeres y manualidades", "Natación y juegos de agua", "Ciencia interactiva mágica"]
      }
    }
  ];

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    show: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        bounce: 0.35,
        duration: 0.6
      }
    }
  };

  return (
    <section id="programs" className="py-20 bg-honey-light/20 dark:bg-slate-900/50 overflow-hidden">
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

        {/* Programs Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {programList.map((program) => (
            <motion.div
              key={program.id}
              variants={cardVariants}
              whileHover={{ y: -10, transition: { duration: 0.25 } }}
              className={`bg-white dark:bg-slate-800 rounded-[2rem] border-2 ${program.colorClass} shadow-lg hover:shadow-xl transition-all duration-300 p-8 flex flex-col justify-between group overflow-hidden relative`}
            >
              {/* Top background blob design */}
              <div className={`absolute -top-12 -right-12 w-36 h-36 rounded-full opacity-10 group-hover:scale-125 transition-transform duration-500 ${program.badgeColor}`} />

              <div>
                {/* Icon & Title */}
                <div className="flex items-center gap-4 mb-6 relative z-10">
                  <div className={`w-14 h-14 ${program.bgClass} rounded-3xl flex items-center justify-center text-3xl shadow-sm`}>
                    {program.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-slate-800 dark:text-white group-hover:text-honey-dark dark:group-hover:text-honey transition-colors">
                      {program.title[currentLang]}
                    </h3>
                  </div>
                </div>

                {/* Badges (Age & Duration) */}
                <div className="flex flex-wrap gap-2.5 mb-6 relative z-10">
                  <span className={`text-xs font-extrabold px-3.5 py-1.5 rounded-full ${program.badgeColor}`}>
                    {currentT.age}: {program.age[currentLang]}
                  </span>
                  <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-350">
                    {currentT.duration}: {program.duration[currentLang]}
                  </span>
                </div>

                {/* Features List */}
                <ul className="space-y-3 mb-8 relative z-10">
                  {program.features[currentLang].map((feature, index) => (
                    <li key={index} className="flex items-start gap-2.5 text-slate-600 dark:text-slate-300 text-sm font-semibold">
                      <span className={`w-5 h-5 rounded-full ${program.bgClass} flex items-center justify-center shrink-0 mt-0.5`}>
                        <Check className="w-3 h-3 text-slate-800 dark:text-slate-200 stroke-[3]" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTAs */}
              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-slate-100 dark:border-slate-700/50 relative z-10">
                <button
                  onClick={() => onSelectProgram(program.title[currentLang])}
                  className="flex-1 py-3 px-4 bg-slate-900 dark:bg-slate-700 hover:bg-honey dark:hover:bg-honey hover:text-slate-900 dark:hover:text-slate-900 text-white font-extrabold text-sm rounded-3xl shadow-md transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>{currentT.enrollNow}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Programs;
