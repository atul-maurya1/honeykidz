import React, { useState } from 'react';
import { Send, Heart, Shield, Award, HelpCircle } from 'lucide-react';

const Footer = ({ currentLang, onOpenEnroll }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const t = {
    en: {
      tagline: "Nurturing creativity, confidence, and curiosity through joyful learning.",
      quickTitle: "Quick Links",
      progTitle: "Our Programs",
      resTitle: "Resources",
      contactTitle: "Admissions Office",
      newsTitle: "Newsletter",
      newsPlaceholder: "Enter your email",
      newsSuccess: "Subscribed! 🎉",
      newsSub: "Stay updated on event calendars and parenting workshops.",
      reserved: "All Rights Reserved.",
      by: "Designed with love by HoneyKidz Dev Team."
    },
    es: {
      tagline: "Nutriendo la creatividad, la confianza y la curiosidad a través de un aprendizaje alegre.",
      quickTitle: "Enlaces Rápidos",
      progTitle: "Programas",
      resTitle: "Recursos",
      contactTitle: "Oficina de Admisión",
      newsTitle: "Boletín",
      newsPlaceholder: "Ingrese su correo",
      newsSuccess: "¡Suscrito! 🎉",
      newsSub: "Manténgase al día sobre calendarios y talleres para padres.",
      reserved: "Todos los derechos reservados.",
      by: "Diseñado con amor por el equipo de HoneyKidz."
    }
  };

  const currentT = t[currentLang];

  const quickLinks = [
    { name: { en: "Home", es: "Inicio" }, href: "#home" },
    { name: { en: "About Us", es: "Nosotros" }, href: "#about" },
    { name: { en: "Facilities", es: "Instalaciones" }, href: "#facilities" },
    { name: { en: "Gallery", es: "Galería" }, href: "#gallery" },
    { name: { en: "Virtual Tour", es: "Tour Virtual" }, href: "#tour" },
    { name: { en: "Testimonials", es: "Opiniones" }, href: "#testimonials" },
    { name: { en: "FAQ", es: "Preguntas" }, href: "#faq" },
    { name: { en: "Contact", es: "Contacto" }, href: "#contact" }
  ];

  const programLinks = [
    { name: { en: "Play Group", es: "Grupo de Juego" }, href: "#programs" },
    { name: { en: "Nursery Class", es: "Clase Nido / Nursery" }, href: "#programs" },
    { name: { en: "Junior KG", es: "Kínder Junior" }, href: "#programs" },
    { name: { en: "Senior KG", es: "Kínder Senior" }, href: "#programs" },
    { name: { en: "Activity Classes", es: "Clases de Actividades" }, href: "#programs" },
    { name: { en: "Summer Camp", es: "Campamento de Verano" }, href: "#programs" }
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Logo & Intro */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <a href="#home" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-honey rounded-full flex items-center justify-center shadow-md">
                <span className="text-2xl">🐝</span>
              </div>
              <span className="font-display text-2xl font-extrabold tracking-tight text-white">
                Honey<span className="text-honey">Kidz</span>
              </span>
            </a>
            <p className="text-sm font-semibold leading-relaxed mb-6">
              {currentT.tagline}
            </p>
            <button
              onClick={onOpenEnroll}
              className="py-2.5 px-6 rounded-full bg-pinky hover:bg-pinky-dark text-white font-black text-sm shadow-md transition-colors flex items-center gap-1.5"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>{currentLang === 'en' ? 'Online Admission' : 'Admisión en Línea'}</span>
            </button>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-extrabold text-white uppercase tracking-wider mb-6">
              {currentT.quickTitle}
            </h3>
            <ul className="space-y-3 text-sm font-bold">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="hover:text-honey transition-colors">
                    {link.name[currentLang]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-extrabold text-white uppercase tracking-wider mb-6">
              {currentT.progTitle}
            </h3>
            <ul className="space-y-3 text-sm font-bold">
              {programLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="hover:text-honey transition-colors">
                    {link.name[currentLang]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter subscription */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-base font-extrabold text-white uppercase tracking-wider mb-6">
              {currentT.newsTitle}
            </h3>
            <p className="text-sm font-semibold mb-4 leading-relaxed">
              {currentT.newsSub}
            </p>

            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={currentT.newsPlaceholder}
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-honey font-medium"
              />
              <button
                type="submit"
                className="px-4.5 py-2.5 bg-honey hover:bg-[#FFC107] text-slate-950 rounded-xl font-bold transition-colors"
              >
                {subscribed ? currentT.newsSuccess : <Send className="w-4 h-4" />}
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-semibold text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} HoneyKidz. {currentT.reserved}
          </div>
          <div className="flex items-center gap-1.5 text-center">
            <span>{currentT.by}</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
