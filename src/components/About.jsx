import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Target, Star, Shield, Award, Users, GraduationCap } from 'lucide-react';

const About = ({ currentLang }) => {
  const t = {
    en: {
      title: "About HoneyKidz",
      subtitle: "Where learning meets laughter and kids grow in a loving, warm, and secure environment.",
      introTitle: "Welcome to HoneyKidz Preschool",
      introText1: "At HoneyKidz, we believe that early childhood is a magical time of discovery. Our mission is to provide a nurturing, play-based learning environment that sparks curiosity, fosters creativity, and builds a solid foundation for lifelong learning.",
      introText2: "With over a decade of experience in early education, we combine premium facilities, qualified caregivers, and a world-class curriculum to help your child thrive emotionally, socially, and intellectually.",
      mission: "Our Mission",
      missionText: "To inspire young minds through joyful learning, ensuring every child feels valued, safe, and empowered to explore their unique talents.",
      vision: "Our Vision",
      visionText: "To be a global leader in early childhood education, nurturing confident, compassionate, and creative learners who will shape a brighter tomorrow.",
      whyChoose: "Why Choose HoneyKidz?",
      whyChooseSub: "We offer more than just daycare. We provide a launchpad for your child's future.",
      founderTitle: "Message from the Founder",
      founderText: "Welcome to our family. We founded HoneyKidz with a simple dream: to create a school that I would trust for my own children. A place overflowing with love, safe structure, and boundless opportunities to explore. Seeing our kids smile as they learn is our daily inspiration.",
      founderName: "Dr. Clara Honey",
      founderRole: "Founder & Executive Director, Ph.D. in Child Development"
    },
    es: {
      title: "Acerca de HoneyKidz",
      subtitle: "Donde el aprendizaje se une a la risa y los niños crecen en un ambiente amoroso, cálido y seguro.",
      introTitle: "Bienvenidos a HoneyKidz",
      introText1: "En HoneyKidz, creemos que la primera infancia es un momento mágico de descubrimiento. Nuestra misión es brindar un entorno de aprendizaje enriquecedor basado en el juego que despierte la curiosidad, fomente la creatividad y construya una base sólida para el aprendizaje de por vida.",
      introText2: "Con más de una década de experiencia en educación temprana, combinamos instalaciones premium, cuidadores calificados y un plan de estudios de primer nivel para ayudar a su hijo a prosperar emocional, social e intelectualmente.",
      mission: "Nuestra Misión",
      missionText: "Inspirar a las mentes jóvenes a través de un aprendizaje alegre, asegurando que cada niño se sienta valorado, seguro y capacitado para explorar sus talentos únicos.",
      vision: "Nuestra Visión",
      visionText: "Ser un líder mundial en educación infantil, formando estudiantes seguros, compasivos y creativos que darán forma a un mañana mejor.",
      whyChoose: "¿Por qué elegir HoneyKidz?",
      whyChooseSub: "Ofrecemos más que solo cuidado infantil. Proporcionamos una plataforma de lanzamiento para el futuro de su hijo.",
      founderTitle: "Mensaje del Fundador",
      founderText: "Bienvenidos a nuestra familia. Fundamos HoneyKidz con un sueño simple: crear una escuela en la que yo confiaría para mis propios hijos. Un lugar rebosante de amor, una estructura segura y oportunidades ilimitadas para explorar. Ver sonreír a nuestros niños mientras aprenden es nuestra inspiración diaria.",
      founderName: "Dra. Clara Honey",
      founderRole: "Fundadora y Directora Ejecutiva, Doctora en Desarrollo Infantil"
    }
  };

  const currentT = t[currentLang];

  const benefits = [
    {
      icon: <Shield className="w-8 h-8 text-[#FF80AB]" />,
      color: "bg-[#FCE4EC]",
      title: { en: "100% Safe & Secure", es: "100% Seguro y Protegido" },
      description: { 
        en: "CCTV-monitored classrooms, childproof facilities, and trained medical support.",
        es: "Aulas monitoreadas por CCTV, instalaciones a prueba de niños y soporte médico capacitado." 
      }
    },
    {
      icon: <GraduationCap className="w-8 h-8 text-[#4FC3F7]" />,
      color: "bg-[#E1F5FE]",
      title: { en: "Play-Based Curriculum", es: "Plan Educativo Basado en Juego" },
      description: { 
        en: "Inquiry-led international teaching methods blending STEM with arts and active play.",
        es: "Métodos de enseñanza internacionales basados en la indagación que combinan STEM con artes y juego activo." 
      }
    },
    {
      icon: <Users className="w-8 h-8 text-[#81C784]" />,
      color: "bg-[#E8F5E9]",
      title: { en: "Certified Educators", es: "Educadores Certificados" },
      description: { 
        en: "Highly qualified, warm-hearted, and CPR-certified child care specialists.",
        es: "Especialistas en cuidado infantil altamente calificados, afectuosos y con certificación de RCP." 
      }
    },
    {
      icon: <Award className="w-8 h-8 text-[#FFC107]" />,
      color: "bg-[#FFF8E1]",
      title: { en: "Holistic Development", es: "Desarrollo Integral" },
      description: { 
        en: "Equal focus on social skills, emotional intelligence, cognitive power, and active physical play.",
        es: "Igual enfoque en habilidades sociales, inteligencia emocional, poder cognitivo y juego físico activo." 
      }
    }
  ];

  const cardVariants = {
    offscreen: { y: 50, opacity: 0 },
    onscreen: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", bounce: 0.4, duration: 0.8 }
    }
  };

  return (
    <section id="about" className="py-20 bg-sky-light/20 dark:bg-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-4xl sm:text-5xl font-black text-slate-800 dark:text-white">
            {currentT.title}
          </h2>
          <div className="w-24 h-1.5 bg-honey rounded-full mx-auto mt-4" />
          <p className="mt-4 text-lg text-slate-500 dark:text-slate-400 font-semibold">
            {currentT.subtitle}
          </p>
        </div>

        {/* Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-6">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-slate-100 mb-6">
              {currentT.introTitle}
            </h3>
            <p className="text-slate-600 dark:text-slate-355 text-lg leading-relaxed mb-4">
              {currentT.introText1}
            </p>
            <p className="text-slate-600 dark:text-slate-355 text-lg leading-relaxed mb-8">
              {currentT.introText2}
            </p>

            {/* Mission & Vision cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <motion.div 
                whileHover={{ scale: 1.03 }}
                className="p-6 bg-pinky-light dark:bg-slate-800/50 rounded-3xl border border-pinky/20 relative"
              >
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-pinky text-white flex items-center justify-center">
                  <Heart className="w-5 h-5 fill-white" />
                </div>
                <h4 className="font-display text-xl font-bold text-slate-800 dark:text-white mb-2">
                  {currentT.mission}
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 font-medium">
                  {currentT.missionText}
                </p>
              </motion.div>

              <motion.div 
                whileHover={{ scale: 1.03 }}
                className="p-6 bg-sky-light dark:bg-slate-800/50 rounded-3xl border border-sky/20 relative"
              >
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-sky text-sky-dark flex items-center justify-center">
                  <Target className="w-5 h-5" />
                </div>
                <h4 className="font-display text-xl font-bold text-slate-800 dark:text-white mb-2">
                  {currentT.vision}
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 font-medium">
                  {currentT.visionText}
                </p>
              </motion.div>
            </div>
          </div>

          <div className="lg:col-span-6 relative flex justify-center">
            {/* Visual element representing a warm school environment */}
            <div className="relative w-80 h-80 sm:w-96 sm:h-96">
              <div className="absolute inset-0 bg-gradient-to-tr from-mint to-sky rounded-3xl blob-shape opacity-20" />
              <div className="absolute inset-4 bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-4 flex flex-col justify-between border-2 border-mint">
                
                {/* Visual mockup of child activity */}
                <div className="w-full h-3/4 rounded-3xl bg-gradient-to-br from-mint-light to-sky-light dark:from-slate-700 dark:to-slate-900 flex items-center justify-center relative overflow-hidden group">
                  <span className="text-6xl group-hover:scale-110 transition-transform cursor-pointer">🎨🧩🧸</span>
                  <div className="absolute bottom-2 left-2 bg-white/90 dark:bg-slate-800/90 py-1 px-3 rounded-full text-xs font-extrabold text-slate-700 dark:text-slate-200">
                    Active Toddler Class
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-mint text-white flex items-center justify-center font-bold">
                    100%
                  </div>
                  <div>
                    <h5 className="font-extrabold text-slate-800 dark:text-white text-sm">
                      {currentLang === 'en' ? 'Child Development Centered' : 'Centrado en el Desarrollo Infantil'}
                    </h5>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
                      {currentLang === 'en' ? 'Inquiry-led play style' : 'Estilo de juego basado en la indagación'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose HoneyKidz Section */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h3 className="font-display text-3xl font-black text-slate-800 dark:text-white">
              {currentT.whyChoose}
            </h3>
            <p className="mt-3 text-slate-500 dark:text-slate-400 font-semibold">
              {currentT.whyChooseSub}
            </p>
          </div>

          <motion.div 
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {benefits.map((benefit, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-lg border border-slate-100 dark:border-slate-750 flex flex-col items-center text-center group"
              >
                <div className={`w-16 h-16 ${benefit.color} rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  {benefit.icon}
                </div>
                <h4 className="font-display text-xl font-bold text-slate-800 dark:text-white mb-3">
                  {benefit.title[currentLang]}
                </h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">
                  {benefit.description[currentLang]}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Founder Message Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-honey-light/40 to-pinky-light/40 dark:from-slate-800 dark:to-slate-800/80 p-8 md:p-12 rounded-[2rem] border border-white dark:border-slate-700/30 shadow-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Founder Image */}
            <div className="lg:col-span-3 flex justify-center">
              <div className="relative w-36 h-36 md:w-48 md:h-48 rounded-full border-4 border-white dark:border-slate-700 shadow-lg overflow-hidden bg-white">
                {/* SVG representation of the Founder */}
                <svg className="w-full h-full text-slate-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0 1 12.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 1 1-8 0 4 4 0 0 1 8 0z" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center font-display text-5xl">
                  👩‍💼
                </div>
              </div>
            </div>

            {/* Founder Message Content */}
            <div className="lg:col-span-9 text-center lg:text-left">
              <h3 className="font-display text-2xl font-black text-slate-800 dark:text-white mb-4">
                {currentT.founderTitle}
              </h3>
              <blockquote className="text-slate-600 dark:text-slate-300 text-lg italic leading-relaxed mb-6">
                "{currentT.founderText}"
              </blockquote>
              <div>
                <h4 className="font-display text-xl font-bold text-slate-800 dark:text-white">
                  {currentT.founderName}
                </h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold mt-1">
                  {currentT.founderRole}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
