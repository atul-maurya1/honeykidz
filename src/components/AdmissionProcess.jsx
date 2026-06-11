import React from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, Calendar, Users, CheckCircle } from 'lucide-react';

const AdmissionProcess = ({ currentLang }) => {
  const t = {
    en: {
      title: "Admission Process",
      subtitle: "Four simple, stress-free steps to enroll your child into the HoneyKidz family.",
      cta: "Need help? Contact our Admissions Office directly.",
    },
    es: {
      title: "Proceso de Admisión",
      subtitle: "Cuatro pasos sencillos y sin estrés para inscribir a su hijo en la familia HoneyKidz.",
      cta: "¿Necesita ayuda? Contacte directamente a nuestra Oficina de Admisión.",
    }
  };

  const currentT = t[currentLang];

  const steps = [
    {
      num: "01",
      icon: <ClipboardList className="w-8 h-8 text-[#FFC107]" />,
      bgClass: "bg-[#FFF8E1]",
      borderClass: "border-[#FFC107]/45",
      title: { en: "Submit Enquiry", es: "Enviar Consulta" },
      description: {
        en: "Fill out our quick online enquiry form below with your basic contact information and child details.",
        es: "Complete nuestro formulario de consulta en línea a continuación con su contacto y detalles de su hijo."
      }
    },
    {
      num: "02",
      icon: <Calendar className="w-8 h-8 text-[#4FC3F7]" />,
      bgClass: "bg-[#E1F5FE]",
      borderClass: "border-[#4FC3F7]/45",
      title: { en: "Schedule Visit", es: "Programar Visita" },
      description: {
        en: "Book a school tour online or coordinate with our team to explore classrooms and meet teachers.",
        es: "Reserve un recorrido escolar en línea o coordine con nuestro equipo para explorar las aulas y conocer a los maestros."
      }
    },
    {
      num: "03",
      icon: <Users className="w-8 h-8 text-[#FF80AB]" />,
      bgClass: "bg-[#FCE4EC]",
      borderClass: "border-[#FF80AB]/45",
      title: { en: "Meet Our Team", es: "Conocer al Equipo" },
      description: {
        en: "Discuss your child's habits, interests, and developmental milestones with our expert counselors.",
        es: "Hable sobre los hábitos, intereses y hitos del desarrollo de su hijo con nuestros asesores expertos."
      }
    },
    {
      num: "04",
      icon: <CheckCircle className="w-8 h-8 text-[#81C784]" />,
      bgClass: "bg-[#E8F5E9]",
      borderClass: "border-[#81C784]/45",
      title: { en: "Confirm Admission", es: "Confirmar Admisión" },
      description: {
        en: "Submit the registration forms, complete tuition verification, and secure your toddler's slot.",
        es: "Envíe los formularios de registro, complete la verificación de matrícula y asegure el cupo de su hijo."
      }
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-slate-900 overflow-hidden">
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

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting dashed line (Desktop) */}
          <div className="absolute top-[2.75rem] left-[12%] right-[12%] h-0.5 border-t-2 border-dashed border-slate-200 dark:border-slate-800 hidden lg:block z-0" />

          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-slate-800 p-8 rounded-3xl border-2 hover:border-slate-350 dark:hover:border-slate-700 shadow-md hover:shadow-lg transition-all relative z-10 flex flex-col items-center text-center"
            >
              {/* Step number badge */}
              <div className="absolute top-4 right-6 text-3xl font-display font-black text-slate-200 dark:text-slate-700 select-none">
                {step.num}
              </div>

              {/* Icon */}
              <div className={`w-16 h-16 ${step.bgClass} rounded-2xl flex items-center justify-center mb-6`}>
                {step.icon}
              </div>

              {/* Title & Description */}
              <h3 className="font-display text-xl font-bold text-slate-800 dark:text-white mb-3">
                {step.title[currentLang]}
              </h3>
              <p className="text-sm text-slate-550 dark:text-slate-400 font-semibold leading-relaxed">
                {step.description[currentLang]}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Admissions help CTA */}
        <div className="text-center mt-12">
          <p className="text-sm font-bold text-slate-400 dark:text-slate-500">
            {currentT.cta}
          </p>
        </div>

      </div>
    </section>
  );
};

export default AdmissionProcess;
