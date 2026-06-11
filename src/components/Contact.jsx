import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Contact = ({ currentLang }) => {
  const t = {
    en: {
      title: "Contact HoneyKidz",
      subtitle: "Plan a visit, drop a message, or connect with our campus managers directly.",
      address: "Our Campus Address",
      phone: "Phone Contacts",
      email: "Email Enquiries",
      hours: "Operating Hours",
      mapTitle: "Google Maps Campus Location"
    },
    es: {
      title: "Contacto HoneyKidz",
      subtitle: "Planifique una visita, deje un mensaje o conéctese directamente con los administradores de nuestro campus.",
      address: "Dirección de Campus",
      phone: "Contactos Telefónicos",
      email: "Consultas por Correo",
      hours: "Horarios de Atención",
      mapTitle: "Ubicación del Campus en Google Maps"
    }
  };

  const currentT = t[currentLang];

  const contactDetails = [
    {
      icon: <MapPin className="w-6 h-6 text-honey" />,
      title: currentT.address,
      lines: ["123 Joyful Lane, Honey Valley", "San Francisco, CA 94102"]
    },
    {
      icon: <Phone className="w-6 h-6 text-sky" />,
      title: currentT.phone,
      lines: ["Office: +1 (555) 123-4567", "Direct: +1 (555) 987-6543"]
    },
    {
      icon: <Mail className="w-6 h-6 text-pinky" />,
      title: currentT.email,
      lines: ["hello@honeykidz.edu", "admissions@honeykidz.edu"]
    },
    {
      icon: <Clock className="w-6 h-6 text-mint" />,
      title: currentT.hours,
      lines: ["Mon - Fri: 08:00 AM - 04:00 PM", "Saturday: 09:00 AM - 01:00 PM"]
    }
  ];

  return (
    <section id="contact" className="py-20 bg-white dark:bg-slate-900 overflow-hidden">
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

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {contactDetails.map((detail, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-slate-50 dark:bg-slate-850 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col items-center text-center"
            >
              <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 shadow-md flex items-center justify-center mb-6">
                {detail.icon}
              </div>
              <h3 className="font-display text-lg font-bold text-slate-800 dark:text-white mb-3">
                {detail.title}
              </h3>
              {detail.lines.map((line, i) => (
                <p key={i} className="text-sm text-slate-500 dark:text-slate-400 font-semibold">
                  {line}
                </p>
              ))}
            </motion.div>
          ))}
        </div>

        {/* Maps and Social Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Map Frame */}
          <div className="lg:col-span-8 h-96 rounded-[2rem] overflow-hidden shadow-lg border-2 border-slate-150 dark:border-slate-800">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0138335431804!2d-122.4194155!3d37.7749295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085807bedc517bb%3A0x8673752e2e92c10b!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              className="w-full h-full border-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={currentT.mapTitle}
            ></iframe>
          </div>

          {/* Social Links Panel */}
          <div className="lg:col-span-4 bg-gradient-to-br from-honey-light/30 to-pinky-light/30 dark:from-slate-850 dark:to-slate-800 p-8 rounded-[2rem] border border-white dark:border-slate-700/35 shadow-md flex flex-col justify-between items-center text-center">
            <div>
              <h3 className="font-display text-2xl font-black text-slate-800 dark:text-white mb-3">
                {currentLang === 'en' ? 'Join Our Community' : 'Únete a la Comunidad'}
              </h3>
              <p className="text-sm text-slate-550 dark:text-slate-400 font-semibold leading-relaxed">
                {currentLang === 'en' 
                  ? 'We share daily learning snapshots, campus newsletters, and parent guidance posts on our social channels.'
                  : 'Compartimos fotos diarias, boletines y guías para padres en nuestras redes sociales.'}
              </p>
            </div>

            {/* Social media icons grid */}
            <div className="flex gap-4 my-8">
              <motion.a
                whileHover={{ scale: 1.15 }}
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-700 text-[#1877F2] shadow-md flex items-center justify-center hover:bg-[#1877F2] hover:text-white transition-colors"
                aria-label="Facebook Link"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                </svg>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.15 }}
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-700 text-[#E4405F] shadow-md flex items-center justify-center hover:bg-[#E4405F] hover:text-white transition-colors"
                aria-label="Instagram Link"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.15 }}
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-700 text-[#1DA1F2] shadow-md flex items-center justify-center hover:bg-[#1DA1F2] hover:text-white transition-colors"
                aria-label="Twitter Link"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.15 }}
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-700 text-[#FF0000] shadow-md flex items-center justify-center hover:bg-[#FF0000] hover:text-white transition-colors"
                aria-label="Youtube Link"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.108C19.53 3.5 12 3.5 12 3.5s-7.53 0-9.388.555A3.003 3.003 0 0 0 .502 6.163C0 8.07 0 12 0 12s0 3.93.502 5.837a3.003 3.003 0 0 0 2.11 2.108C4.47 20.5 12 20.5 12 20.5s7.53 0 9.388-.555a3.003 3.003 0 0 0 2.11-2.108C24 15.93 24 12 24 12s0-3.93-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </motion.a>
            </div>

            <div className="text-xs font-black tracking-wider text-slate-400 dark:text-slate-500 uppercase">
              #HoneyKidzMoments
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
