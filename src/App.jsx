import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnnouncementsTicker from './components/AnnouncementsTicker';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import Facilities from './components/Facilities';
import EventCalendar from './components/EventCalendar';
import Timeline from './components/Timeline';
import Gallery from './components/Gallery';
import VirtualTour from './components/VirtualTour';
import Testimonials from './components/Testimonials';
import Achievements from './components/Achievements';
import AdmissionProcess from './components/AdmissionProcess';
import FAQ from './components/FAQ';
import EnquiryForm from './components/EnquiryForm';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ExtraFeatures from './components/ExtraFeatures';

function App() {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [currentLang, setCurrentLang] = useState('en');
  const [preselectedProgram, setPreselectedProgram] = useState('');

  // Manage dark mode classes on root html element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Simulate site loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleOpenEnroll = () => {
    // Scroll to enquiry form section
    const element = document.getElementById('enquiry');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenTour = () => {
    // Scroll to contact/enquiry form and auto pre-fill or prompt
    const element = document.getElementById('enquiry');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      alert(currentLang === 'en' 
        ? "📅 Please choose a Preferred Visit Date in the Enquiry Form below to book your school tour!" 
        : "📅 ¡Elija una fecha de visita preferida en el formulario a continuación para reservar su tour!");
    }
  };

  const handleSelectProgram = (programName) => {
    setPreselectedProgram(programName);
  };

  return (
    <>
      {/* Playful Loading Screen */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-50 bg-[#FAFAFA] dark:bg-slate-950 flex flex-col items-center justify-center"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.15, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="relative w-32 h-32 bg-[#FFC107] rounded-full flex items-center justify-center shadow-xl border-4 border-slate-900"
            >
              <span className="text-6xl select-none">🐝</span>
              <motion.span 
                animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}
                className="absolute top-2 right-2 text-2xl"
              >
                ✨
              </motion.span>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-display text-3xl font-extrabold text-slate-800 dark:text-slate-100 mt-6 tracking-tight"
            >
              Honey<span className="text-[#FFC107]">Kidz</span>
            </motion.h1>
            <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest mt-2">
              Nurturing Dreams...
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main App Layout */}
      {!loading && (
        <div className="min-h-screen bg-[#FAFAFA] dark:bg-slate-950 text-slate-800 dark:text-slate-150 transition-colors duration-300">
          
          {/* Header Announcement Banner */}
          <AnnouncementsTicker />

          {/* Sticky Header Navigation */}
          <Navbar 
            darkMode={darkMode} 
            setDarkMode={setDarkMode}
            currentLang={currentLang}
            setCurrentLang={setCurrentLang}
            onOpenEnroll={handleOpenEnroll}
          />

          {/* Core Sections */}
          <main>
            <Hero 
              currentLang={currentLang} 
              onOpenEnroll={handleOpenEnroll}
              onOpenTour={handleOpenTour}
            />
            
            <About currentLang={currentLang} />
            
            <Programs 
              currentLang={currentLang} 
              onSelectProgram={handleSelectProgram}
            />
            
            <Facilities currentLang={currentLang} />
            
            <EventCalendar currentLang={currentLang} />
            
            <Timeline currentLang={currentLang} />
            
            <Gallery currentLang={currentLang} />
            
            <VirtualTour currentLang={currentLang} />
            
            <Testimonials currentLang={currentLang} />
            
            <Achievements currentLang={currentLang} />
            
            <AdmissionProcess currentLang={currentLang} />
            
            <FAQ currentLang={currentLang} />
            
            <EnquiryForm 
              currentLang={currentLang} 
              preselectedProgram={preselectedProgram}
            />
            
            <Contact currentLang={currentLang} />
          </main>

          {/* Multi-column Footer */}
          <Footer currentLang={currentLang} onOpenEnroll={handleOpenEnroll} />

          {/* Floating Widgets */}
          <ExtraFeatures currentLang={currentLang} />

        </div>
      )}
    </>
  );
}

export default App;
