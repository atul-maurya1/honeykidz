import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQ = ({ currentLang }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const t = {
    en: {
      title: "Frequently Asked Questions",
      subtitle: "Got questions? We've compiled quick answers to the most common queries from parents.",
    },
    es: {
      title: "Preguntas Frecuentes",
      subtitle: "¿Tiene preguntas? Hemos recopilado respuestas rápidas a las consultas más comunes de los padres.",
    }
  };

  const currentT = t[currentLang];

  const faqList = [
    {
      question: {
        en: "What age groups do you accept?",
        es: "¿Qué grupos de edad aceptan?"
      },
      answer: {
        en: "We welcome children from 1.5 years to 6 years old. Our programs are carefully structured into Play Group (1.5 - 2.5y), Nursery (2.5 - 3.5y), Junior KG (3.5 - 4.5y), and Senior KG (4.5 - 5.5y). We also offer evening hobby activities for children up to 10 years.",
        es: "Aceptamos niños desde 1.5 hasta 6 años. Nuestros programas están estructurados en Grupo de Juego (1.5 - 2.5 años), Nido (2.5 - 3.5 años), Kínder Junior (3.5 - 4.5 años) y Kínder Senior (4.5 - 5.5 años). También ofrecemos clases por las tardes para niños de hasta 10 años."
      }
    },
    {
      question: {
        en: "What are the school timings?",
        es: "¿Cuáles son los horarios escolares?"
      },
      answer: {
        en: "Morning academic sessions run from 08:30 AM to 12:30 PM (or 01:30 PM depending on the age group). Afternoon activity clubs and hobby classes are held from 03:00 PM to 06:00 PM. Daycare support is available from 08:00 AM to 06:30 PM.",
        es: "Las sesiones académicas de la mañana son de 08:30 AM a 12:30 PM (o 01:30 PM según el grupo). Las clases de actividades por la tarde son de 03:00 PM a 06:00 PM. El servicio de guardería está disponible de 08:00 AM a 06:30 PM."
      }
    },
    {
      question: {
        en: "How can I apply for admission?",
        es: "¿Cómo puedo solicitar la admisión?"
      },
      answer: {
        en: "You can apply by filling out the online Enquiry Form on our website. Once submitted, our counselor will contact you within 24 hours to schedule a school tour, verify eligibility documents, and guide you through confirming registration.",
        es: "Puede solicitarla completando el Formulario de Consulta en línea. Una vez enviado, nuestro asesor lo contactará dentro de las 24 horas para programar una visita, verificar documentos e iniciar la inscripción."
      }
    },
    {
      question: {
        en: "Is safe transportation available?",
        es: "¿Hay transporte seguro disponible?"
      },
      answer: {
        en: "Yes! HoneyKidz offers temperature-controlled school shuttle vans covering a 10km radius from the campus. Every vehicle is GPS-tracked, features speed limits, and is accompanied by a female helper and trained supervisor.",
        es: "¡Sí! HoneyKidz ofrece camionetas escolares con aire acondicionado que cubren un radio de 10 km. Cada vehículo tiene rastreo por GPS, límites de velocidad y cuenta con una asistente y supervisor capacitado."
      }
    },
    {
      question: {
        en: "What is the teacher-to-child ratio?",
        es: "¿Cuál es la proporción de maestros por niño?"
      },
      answer: {
        en: "We maintain highly personalized attention: 1:8 ratio for Play Group classes and 1:12 ratio for Nursery and KG classes. Every classroom has an additional certified nanny/helper to assist with toilet training and feeding.",
        es: "Mantenemos una atención altamente personalizada: proporción de 1:8 para el Grupo de Juego y de 1:12 para Nido y Kínder. Cada aula tiene una niñera/asistente certificada adicional para ayudar con el baño y alimentación."
      }
    },
    {
      question: {
        en: "Are meals provided on campus?",
        es: "¿Se proporcionan comidas en la escuela?"
      },
      answer: {
        en: "Yes! We serve nutritious meals planned by a pediatric nutritionist. All meals are prepared fresh daily in our hygienic school kitchen using organic ingredients. We accommodate specific dietary restrictions and food allergies.",
        es: "¡Sí! Servimos comidas nutritivas planificadas por un nutricionista pediátrico. Todas las comidas se preparan frescas diariamente en nuestra cocina escolar. Nos adaptamos a restricciones alimentarias y alergias."
      }
    }
  ];

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-slate-50 dark:bg-slate-900/50 overflow-hidden">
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

        {/* FAQ list */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqList.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-slate-800 rounded-2xl border-2 border-slate-100 dark:border-slate-850 shadow-sm overflow-hidden"
              >
                {/* Question Header */}
                <button
                  onClick={() => handleToggle(idx)}
                  className="w-full py-5 px-6 flex items-center justify-between text-left font-display font-extrabold text-slate-800 dark:text-white hover:text-honey-dark dark:hover:text-honey transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3 pr-4">
                    <HelpCircle className="w-5 h-5 text-sky shrink-0" />
                    <span>{faq.question[currentLang]}</span>
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-slate-450 dark:text-slate-500"
                  >
                    <ChevronDown className="w-5 h-5 stroke-[3]" />
                  </motion.div>
                </button>

                {/* Answer details */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-slate-50 dark:border-slate-850 text-sm text-slate-550 dark:text-slate-400 font-semibold leading-relaxed">
                        {faq.answer[currentLang]}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQ;
