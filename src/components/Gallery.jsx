import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

const Gallery = ({ currentLang }) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const t = {
    en: {
      title: "Interactive Gallery",
      subtitle: "Snapshots of joyful moments, creative activities, and active growth at HoneyKidz.",
      filters: {
        all: "All",
        activities: "Activities",
        events: "Events",
        classrooms: "Classrooms",
        celebrations: "Celebrations",
        sports: "Sports"
      }
    },
    es: {
      title: "Galería Interactiva",
      subtitle: "Instantáneas de momentos alegres, actividades creativas y crecimiento activo en HoneyKidz.",
      filters: {
        all: "Todos",
        activities: "Actividades",
        events: "Eventos",
        classrooms: "Aulas",
        celebrations: "Celebraciones",
        sports: "Deportes"
      }
    }
  };

  const currentT = t[currentLang];

  const galleryItems = [
    {
      id: 1,
      category: "classrooms",
      title: { en: "Math Blocks Class", es: "Clase de Bloques Matemáticos" },
      img: "https://images.unsplash.com/photo-1587590227264-0ac64ce63ce8?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      category: "activities",
      title: { en: "Easel Painting Fun", es: "Divertida Pintura de Caballete" },
      img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      category: "sports",
      title: { en: "Soccer Outdoor Training", es: "Entrenamiento de Fútbol al Aire Libre" },
      img: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      category: "celebrations",
      title: { en: "Balloon Party Celebration", es: "Celebración de Fiesta de Globos" },
      img: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 5,
      category: "events",
      title: { en: "Interactive Museum Visit", es: "Visita Interactiva al Museo" },
      img: "https://images.unsplash.com/photo-1540479859555-17af45c78602?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 6,
      category: "classrooms",
      title: { en: "Creative Reading Circles", es: "Círculos de Lectura Creativa" },
      img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 7,
      category: "sports",
      title: { en: "Hula Hoop Gym Class", es: "Clase de Gimnasio con Hula Hoop" },
      img: "https://images.unsplash.com/photo-1579684389782-64d84b5e901f?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 8,
      category: "celebrations",
      title: { en: "Colorful Confetti Celebration", es: "Celebración con Confeti de Colores" },
      img: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 9,
      category: "activities",
      title: { en: "Sensory Learning Toys", es: "Juguetes de Aprendizaje Sensorial" },
      img: "https://images.unsplash.com/photo-1564424224827-cd24b8914874?auto=format&fit=crop&w=800&q=80"
    }
  ];

  const filteredItems = activeFilter === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showNext = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
  };

  const showPrev = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  return (
    <section id="gallery" className="py-20 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-display text-4xl sm:text-5xl font-black text-slate-800 dark:text-white">
            {currentT.title}
          </h2>
          <div className="w-24 h-1.5 bg-[#FFC107] rounded-full mx-auto mt-4" />
          <p className="mt-4 text-lg text-slate-500 dark:text-slate-400 font-semibold">
            {currentT.subtitle}
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {Object.keys(currentT.filters).map((filterKey) => (
            <button
              key={filterKey}
              onClick={() => setActiveFilter(filterKey)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold shadow-sm transition-all ${
                activeFilter === filterKey
                  ? 'bg-honey text-slate-950 scale-105 font-black'
                  : 'bg-slate-100 text-slate-650 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {currentT.filters[filterKey]}
            </button>
          ))}
        </div>

        {/* Masonry-Style Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -5 }}
                onClick={() => openLightbox(index)}
                className="relative aspect-4/3 rounded-3xl overflow-hidden shadow-md group cursor-pointer border border-slate-100 dark:border-slate-800"
              >
                <img
                  src={item.img}
                  alt={item.title[currentLang]}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs bg-honey text-slate-950 font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        {currentT.filters[item.category]}
                      </span>
                      <h4 className="text-white font-display font-extrabold text-lg mt-2">
                        {item.title[currentLang]}
                      </h4>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white text-slate-950 flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
                      <ZoomIn className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4"
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                aria-label="Close Lightbox"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Prev Button */}
              <button
                onClick={showPrev}
                className="absolute left-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                aria-label="Previous Image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Next Button */}
              <button
                onClick={showNext}
                className="absolute right-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                aria-label="Next Image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Lightbox Media Content */}
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-4xl max-h-[85vh] flex flex-col items-center justify-center"
              >
                <img
                  src={filteredItems[lightboxIndex].img}
                  alt={filteredItems[lightboxIndex].title[currentLang]}
                  className="max-w-full max-h-[75vh] object-contain rounded-2xl border-4 border-white/10 shadow-2xl"
                />
                <div className="mt-4 text-center">
                  <span className="text-xs bg-honey text-slate-950 font-black px-3 py-1 rounded-full uppercase tracking-wider">
                    {currentT.filters[filteredItems[lightboxIndex].category]}
                  </span>
                  <h4 className="text-white font-display font-extrabold text-xl mt-2">
                    {filteredItems[lightboxIndex].title[currentLang]}
                  </h4>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Gallery;
