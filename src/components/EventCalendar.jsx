import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, MapPin, Clock, Sparkles } from 'lucide-react';

const EventCalendar = ({ currentLang }) => {
  const [selectedEvent, setSelectedEvent] = useState(0);

  const t = {
    en: {
      title: "Announcements & Event Calendar",
      subtitle: "Never miss a milestone! Stay synchronized with our upcoming activities, workshops, and parents meetings.",
      detailsTitle: "Event Details",
      joinBtn: "Add to Calendar",
      joinedMsg: "Added to your Google Calendar! 📅",
      location: "Campus Venue",
      time: "Timings"
    },
    es: {
      title: "Calendario de Eventos",
      subtitle: "¡No se pierda ningún hito! Manténgase sincronizado con nuestras próximas actividades, talleres y reuniones.",
      detailsTitle: "Detalles del Evento",
      joinBtn: "Añadir al Calendario",
      joinedMsg: "¡Añadido a su Calendario! 📅",
      location: "Lugar del Campus",
      time: "Horarios"
    }
  };

  const currentT = t[currentLang];

  const events = [
    {
      id: 1,
      date: "13",
      month: { en: "JUN", es: "JUN" },
      dayName: { en: "Saturday", es: "Sábado" },
      title: { en: "HoneyKidz Open House & School Tour", es: "Casa Abierta y Tour Escolar" },
      time: "10:00 AM - 02:00 PM",
      location: { en: "Main Campus Reception", es: "Recepción del Campus Principal" },
      color: "border-[#FFC107] bg-[#FFF8E1] text-[#FFC107]",
      desc: {
        en: "Walk through our smart classrooms, let your toddlers test the playground, and meet our teachers directly. Free enrollment consultation provided.",
        es: "Recorra nuestras aulas inteligentes, deje que sus hijos prueben el patio de recreo y conozca a los maestros. Consulta gratuita."
      }
    },
    {
      id: 2,
      date: "15",
      month: { en: "JUN", es: "JUN" },
      dayName: { en: "Monday", es: "Lunes" },
      title: { en: "Active Summer Camp Kickoff", es: "Inicio de Campamento de Verano" },
      time: "09:00 AM - 01:00 PM",
      location: { en: "Outdoor Playground & Sports Hall", es: "Patio de Recreo y Salón de Deportes" },
      color: "border-[#4FC3F7] bg-[#E1F5FE] text-[#4FC3F7]",
      desc: {
        en: "First day of our 4-week thematic summer camp. Featuring splash pools, clay molding, robotics basics, and puppet shows.",
        es: "Primer día de campamento de verano temático de 4 semanas. Con piscinas, modelado de arcilla, robótica y títeres."
      }
    },
    {
      id: 3,
      date: "21",
      month: { en: "JUN", es: "JUN" },
      dayName: { en: "Sunday", es: "Domingo" },
      title: { en: "Father's Day Painting Workshop", es: "Taller de Pintura del Día del Padre" },
      time: "11:00 AM - 01:00 PM",
      location: { en: "Art & Craft Studio", es: "Estudio de Arte y Manualidades" },
      color: "border-[#FF80AB] bg-[#FCE4EC] text-[#FF80AB]",
      desc: {
        en: "A lovely bonding session. Dads and toddlers team up to paint custom canvas murals. All non-toxic canvas colors provided.",
        es: "Una sesión de unión. Papás y niños se unen para pintar murales. Se proporcionan todos los colores no tóxicos."
      }
    },
    {
      id: 4,
      date: "26",
      month: { en: "JUN", es: "JUN" },
      dayName: { en: "Friday", es: "Viernes" },
      title: { en: "KG Graduation & Music Show", es: "Graduación y Espectáculo de Música" },
      time: "02:00 PM - 05:00 PM",
      location: { en: "Grand Theatre Hall", es: "Gran Salón de Teatro" },
      color: "border-[#81C784] bg-[#E8F5E9] text-[#81C784]",
      desc: {
        en: "Celebrating our Senior KG students graduating to primary schools. Followed by a cute music and choir dance recital.",
        es: "Celebrando la graduación de los alumnos de Kínder Senior. Seguido de un recital de música y coro."
      }
    }
  ];

  const handleAddToCalendar = (title) => {
    alert(currentLang === 'en' 
      ? `📅 Mock Event: "${title}" added to your Calendar!` 
      : `📅 Evento Simulado: ¡"${title}" añadido a su Calendario!`);
  };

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

        {/* Calendar Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Events Lists */}
          <div className="lg:col-span-7 space-y-4">
            {events.map((evt, idx) => {
              const isSelected = selectedEvent === idx;
              return (
                <div
                  key={evt.id}
                  onClick={() => setSelectedEvent(idx)}
                  className={`p-6 rounded-3xl border-2 cursor-pointer transition-all flex items-center gap-6 ${
                    isSelected 
                      ? `${evt.color} shadow-md` 
                      : 'border-slate-100 bg-slate-50 dark:border-slate-850 dark:bg-slate-800/40 hover:border-slate-200'
                  }`}
                >
                  {/* Date Badge */}
                  <div className="flex flex-col items-center justify-center shrink-0 w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700">
                    <span className="text-2xl font-black font-display text-slate-800 dark:text-white leading-none">
                      {evt.date}
                    </span>
                    <span className="text-[10px] font-black tracking-widest text-slate-400 dark:text-slate-500 uppercase mt-1">
                      {evt.month[currentLang]}
                    </span>
                  </div>

                  {/* Title & Info */}
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                      {evt.dayName[currentLang]} • {evt.time}
                    </span>
                    <h3 className="font-display text-lg font-bold text-slate-800 dark:text-white mt-1">
                      {evt.title[currentLang]}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Event Details Panel */}
          <div className="lg:col-span-5">
            <motion.div
              key={selectedEvent}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-slate-50 dark:bg-slate-800/40 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-850 h-full flex flex-col justify-between"
            >
              <div>
                <span className="text-xs bg-honey/10 dark:bg-honey/20 text-honey-dark dark:text-honey font-black px-4 py-1.5 rounded-full uppercase tracking-wider">
                  {currentT.detailsTitle}
                </span>

                <h3 className="font-display text-2xl font-black text-slate-800 dark:text-white mt-6 mb-4 leading-tight">
                  {events[selectedEvent].title[currentLang]}
                </h3>

                <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold leading-relaxed mb-6">
                  {events[selectedEvent].desc[currentLang]}
                </p>

                {/* Event meta detail items */}
                <div className="space-y-4 border-t border-slate-200/50 dark:border-slate-700/50 pt-6">
                  <div className="flex items-center gap-3 text-sm font-semibold text-slate-650 dark:text-slate-350">
                    <Clock className="w-5 h-5 text-sky shrink-0" />
                    <div>
                      <span className="block text-xs text-slate-450 uppercase">{currentT.time}</span>
                      <span>{events[selectedEvent].time}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm font-semibold text-slate-650 dark:text-slate-350">
                    <MapPin className="w-5 h-5 text-pinky shrink-0" />
                    <div>
                      <span className="block text-xs text-slate-450 uppercase">{currentT.location}</span>
                      <span>{events[selectedEvent].location[currentLang]}</span>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleAddToCalendar(events[selectedEvent].title[currentLang])}
                className="w-full mt-8 py-3.5 bg-slate-900 dark:bg-slate-700 hover:bg-honey dark:hover:bg-honey text-white hover:text-slate-900 dark:hover:text-slate-900 font-extrabold text-sm rounded-2xl shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <CalendarIcon className="w-4 h-4" />
                <span>{currentT.joinBtn}</span>
              </button>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default EventCalendar;
