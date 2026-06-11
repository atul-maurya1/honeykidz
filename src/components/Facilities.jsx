import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Shield, ShieldAlert, Sparkles, Monitor, Tv, Music, Palette, Trees, Smile } from 'lucide-react';

const Facilities = ({ currentLang }) => {
  const t = {
    en: {
      title: "Premium Facilities",
      subtitle: "Every corner of HoneyKidz is designed to inspire play, spark creativity, and ensure safety.",
    },
    es: {
      title: "Instalaciones de Primer Nivel",
      subtitle: "Cada rincón de HoneyKidz está diseñado para inspirar el juego, despertar la creatividad y garantizar la seguridad.",
    }
  };

  const currentT = t[currentLang];

  const facilityList = [
    {
      icon: <Tv className="w-8 h-8 text-[#FFC107]" />,
      bgClass: "bg-[#FFF8E1]",
      borderClass: "border-[#FFC107]/30",
      title: { en: "Smart Classrooms", es: "Aulas Inteligentes" },
      description: {
        en: "Equipped with interactive touch boards, air purifiers, child-friendly audio-visual setups, and ergonomic tables.",
        es: "Equipado con pantallas táctiles interactivas, purificadores de aire, sistemas audiovisuales y mesas ergonómicas."
      }
    },
    {
      icon: <Smile className="w-8 h-8 text-[#FF80AB]" />,
      bgClass: "bg-[#FCE4EC]",
      borderClass: "border-[#FF80AB]/30",
      title: { en: "Indoor Play Area", es: "Área de Juegos Interior" },
      description: {
        en: "Soft-padded playroom featuring ball pools, sensory slides, building blocks, and climbing zones for toddlers.",
        es: "Sala de juegos acolchada con piscinas de pelotas, toboganes sensoriales, bloques de construcción y zonas de escalada."
      }
    },
    {
      icon: <Trees className="w-8 h-8 text-[#81C784]" />,
      bgClass: "bg-[#E8F5E9]",
      borderClass: "border-[#81C784]/30",
      title: { en: "Outdoor Playground", es: "Patio de Recreo Exterior" },
      description: {
        en: "Spacious green garden with safe modern swings, cycling tracks, sandpits, and splash zones for active physical fun.",
        es: "Espacioso jardín verde con columpios modernos y seguros, pistas de ciclismo, cajones de arena y zonas de agua."
      }
    },
    {
      icon: <Palette className="w-8 h-8 text-[#4FC3F7]" />,
      bgClass: "bg-[#E1F5FE]",
      borderClass: "border-[#4FC3F7]/30",
      title: { en: "Art & Craft Room", es: "Salón de Arte y Pintura" },
      description: {
        en: "Color-splashed studio with non-toxic paints, easel boards, clay setups, and recycling project areas to support imagination.",
        es: "Estudio colorido con pinturas no tóxicas, caballetes, arcilla y áreas de proyectos de reciclaje para la imaginación."
      }
    },
    {
      icon: <Music className="w-8 h-8 text-[#C51162]" />,
      bgClass: "bg-[#FCE4EC]/50",
      borderClass: "border-[#C51162]/30",
      title: { en: "Music & Dance Studio", es: "Estudio de Música y Danza" },
      description: {
        en: "Wood-floored audio room equipped with kids instruments, mirrors, and speakers to develop rhythm and motor skills.",
        es: "Sala de audio con piso de madera equipada con instrumentos infantiles, espejos y parlantes para el ritmo."
      }
    },
    {
      icon: <BookOpen className="w-8 h-8 text-[#0288D1]" />,
      bgClass: "bg-[#E1F5FE]/50",
      borderClass: "border-[#0288D1]/30",
      title: { en: "Library & Story Zone", es: "Biblioteca y Zona de Cuentos" },
      description: {
        en: "Cozy reading library filled with hundreds of pop-up books, touch-and-feel comics, and custom bean bags.",
        es: "Acogedora biblioteca llena de cientos de libros desplegables, cómics interactivos y pufs personalizados."
      }
    },
    {
      icon: <Shield className="w-8 h-8 text-[#81C784]" />,
      bgClass: "bg-[#E8F5E9]/50",
      borderClass: "border-[#81C784]/30",
      title: { en: "Safety & CCTV", es: "Seguridad y CCTV" },
      description: {
        en: "Continuous 24/7 CCTV surveillance, fire-retardant rooms, guarded gates, and strict parent ID verification.",
        es: "Vigilancia continua de CCTV las 24 horas, salas ignífugas, portones vigilados y verificación de identificación de padres."
      }
    },
    {
      icon: <ShieldAlert className="w-8 h-8 text-[#FFC107]" />,
      bgClass: "bg-[#FFF8E1]/50",
      borderClass: "border-[#FFC107]/30",
      title: { en: "Medical Assistance", es: "Asistencia Médica" },
      description: {
        en: "On-campus pediatric nurse, fully stocked first-aid room, regular wellness checkups, and swift emergency tie-ups.",
        es: "Enfermera pediátrica en el campus, sala de primeros auxilios completa, chequeos regulares y respuesta de emergencia."
      }
    }
  ];

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        bounce: 0.2,
        duration: 0.6
      }
    }
  };

  return (
    <section id="facilities" className="py-20 bg-mint-light/20 dark:bg-slate-900 overflow-hidden">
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

        {/* Facilities Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {facilityList.map((facility, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ scale: 1.03 }}
              className={`bg-white dark:bg-slate-800 p-6 rounded-3xl border-2 ${facility.borderClass} shadow-md flex flex-col items-start hover:shadow-xl transition-all`}
            >
              <div className={`w-14 h-14 ${facility.bgClass} rounded-3xl flex items-center justify-center mb-6`}>
                {facility.icon}
              </div>
              <h3 className="font-display text-xl font-bold text-slate-800 dark:text-white mb-3">
                {facility.title[currentLang]}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">
                {facility.description[currentLang]}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Facilities;
