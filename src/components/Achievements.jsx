import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, ShieldCheck, Heart } from 'lucide-react';

const Counter = ({ value, duration = 2 }) => {
  const [count, setCount] = React.useState(0);
  const numericValue = parseInt(value, 10);
  const suffix = value.replace(numericValue.toString(), '');

  React.useEffect(() => {
    let start = 0;
    const end = numericValue;
    if (start === end) return;

    let totalMiliseconds = duration * 1000;
    let incrementTime = Math.max(Math.floor(totalMiliseconds / end), 20);

    let timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [numericValue, duration]);

  return <span>{count}{suffix}</span>;
};

const Achievements = ({ currentLang }) => {
  const t = {
    en: {
      title: "Our Pride & Achievements",
      subtitle: "Milestones, recognitions, and numbers that reflect our unwavering commitment to child development.",
      awardsTitle: "Prestigious Awards & Certifications",
    },
    es: {
      title: "Nuestros Logros y Orgullo",
      subtitle: "Hitos, reconocimientos y números que reflejan nuestro compromiso inquebrantable con el desarrollo infantil.",
      awardsTitle: "Premios de Prestigio y Certificaciones",
    }
  };

  const currentT = t[currentLang];

  const counters = [
    {
      value: "100%",
      label: { en: "Parent Satisfaction", es: "Satisfacción de los Padres" },
      icon: "❤️"
    },
    {
      value: "15+",
      label: { en: "Creative Labs & Studios", es: "Laboratorios Creativos y Estudios" },
      icon: "🧪"
    },
    {
      value: "1200+",
      label: { en: "Preschool Alumni Kids", es: "Niños Alumnos Egresados" },
      icon: "🎓"
    },
    {
      value: "0",
      label: { en: "Safety Incidents", es: "Incidentes de Seguridad" },
      icon: "🛡️"
    }
  ];

  const awards = [
    {
      year: "2024",
      title: { en: "Early Education Excellence Award", es: "Premio a la Excelencia en Educación Temprana" },
      body: { en: "Awarded by the Global Care Association for interactive play curriculum.", es: "Otorgado por la Asociación Global de Cuidado por el currículo de juego interactivo." },
      icon: <Trophy className="w-8 h-8 text-honey" />
    },
    {
      year: "2025",
      title: { en: "Gold Safety & Hygiene Certification", es: "Certificación de Oro en Seguridad e Higiene" },
      body: { en: "Certified with 5-star ranking for fully children-proof infrastructure.", es: "Certificado con clasificación de 5 estrellas por infraestructura a prueba de niños." },
      icon: <ShieldCheck className="w-8 h-8 text-mint" />
    },
    {
      year: "2026",
      title: { en: "Top 10 International Preschools Rank", es: "Clasificación de los 10 Mejores Preescolares" },
      body: { en: "Recognized as a leading bilingual early preschool by Education Today.", es: "Reconocido como un preescolar bilingüe líder por Education Today." },
      icon: <Star className="w-8 h-8 text-pinky" />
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

        {/* Counter Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20 text-center">
          {counters.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-slate-50 dark:bg-slate-850 p-6 md:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-md group hover:border-honey hover:shadow-lg transition-all"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="font-display text-3xl md:text-4xl font-extrabold text-slate-800 dark:text-white">
                <Counter value={item.value} />
              </h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wide">
                {item.label[currentLang]}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Awards Layout */}
        <div className="max-w-5xl mx-auto">
          <h3 className="font-display text-2xl md:text-3xl font-black text-center text-slate-800 dark:text-white mb-12">
            {currentT.awardsTitle}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {awards.map((award, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-850 p-8 rounded-3xl flex flex-col items-center text-center relative"
              >
                <div className="w-16 h-16 rounded-full bg-white dark:bg-slate-800 shadow-md flex items-center justify-center mb-6">
                  {award.icon}
                </div>
                <span className="bg-honey/10 dark:bg-honey/20 text-honey-dark dark:text-honey text-xs font-black px-3 py-1 rounded-full mb-3">
                  {award.year}
                </span>
                <h4 className="font-display text-lg font-bold text-slate-800 dark:text-white mb-2">
                  {award.title[currentLang]}
                </h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">
                  {award.body[currentLang]}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Achievements;
