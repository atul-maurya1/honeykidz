import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, AlertCircle, Calendar, Sparkles } from 'lucide-react';

const EnquiryForm = ({ currentLang, preselectedProgram }) => {
  const [formData, setFormData] = useState({
    parentName: '',
    childName: '',
    childAge: '',
    phone: '',
    email: '',
    program: '',
    visitDate: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (preselectedProgram) {
      setFormData(prev => ({ ...prev, program: preselectedProgram }));
      // Scroll to enquiry form smoothly
      const element = document.getElementById('enquiry');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [preselectedProgram]);

  const t = {
    en: {
      title: "Admission Enquiry",
      subtitle: "Have questions about enrollments, tuition, or campus tours? Fill out the form and our admissions team will get back to you within 24 hours.",
      parentLabel: "Parent's Full Name",
      childLabel: "Child's Name",
      ageLabel: "Child's Age (Years)",
      phoneLabel: "Phone Number",
      emailLabel: "Email Address",
      programLabel: "Program Interested In",
      selectProgram: "Select a Program",
      dateLabel: "Preferred Visit Date",
      messageLabel: "Your Message (Optional)",
      submitBtn: "Submit Enquiry",
      submitting: "Submitting...",
      successTitle: "Enquiry Submitted!",
      successBody: "Thank you for reaching out! A HoneyKidz admissions officer will contact you shortly via email/phone to coordinate details.",
      closeBtn: "Close",
      validation: {
        parentName: "Parent name is required.",
        childName: "Child name is required.",
        childAge: "Please enter a valid age (1 to 12).",
        phone: "Please enter a valid 10-digit phone number.",
        email: "Please enter a valid email address.",
        program: "Please select an interest program.",
        visitDate: "Please choose a future visit date."
      }
    },
    es: {
      title: "Consulta de Admisión",
      subtitle: "¿Tiene preguntas sobre inscripciones, pensiones o visitas al campus? Complete el formulario y nuestro equipo le responderá dentro de las 24 horas.",
      parentLabel: "Nombre Completo del Padre/Madre",
      childLabel: "Nombre del Niño",
      ageLabel: "Edad del Niño (Años)",
      phoneLabel: "Número de Teléfono",
      emailLabel: "Dirección de Correo",
      programLabel: "Programa de Interés",
      selectProgram: "Seleccione un Programa",
      dateLabel: "Fecha Preferida de Visita",
      messageLabel: "Su Mensaje (Opcional)",
      submitBtn: "Enviar Consulta",
      submitting: "Enviando...",
      successTitle: "¡Consulta Enviada!",
      successBody: "¡Gracias por contactarnos! Un oficial de admisiones de HoneyKidz se comunicará con usted en breve para coordinar detalles.",
      closeBtn: "Cerrar",
      validation: {
        parentName: "El nombre es obligatorio.",
        childName: "El nombre del niño es obligatorio.",
        childAge: "Ingrese una edad válida (1 a 12).",
        phone: "Ingrese un número telefónico de 10 dígitos.",
        email: "Ingrese un correo electrónico válido.",
        program: "Seleccione un programa de interés.",
        visitDate: "Elija una fecha de visita futura."
      }
    }
  };

  const currentT = t[currentLang];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.parentName.trim()) newErrors.parentName = currentT.validation.parentName;
    if (!formData.childName.trim()) newErrors.childName = currentT.validation.childName;
    
    const age = parseInt(formData.childAge, 10);
    if (isNaN(age) || age < 1 || age > 12) newErrors.childAge = currentT.validation.childAge;
    
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(formData.phone.replace(/[- ]/g, ''))) newErrors.phone = currentT.validation.phone;
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) newErrors.email = currentT.validation.email;
    
    if (!formData.program) newErrors.program = currentT.validation.program;
    
    if (!formData.visitDate) {
      newErrors.visitDate = currentT.validation.visitDate;
    } else {
      const today = new Date();
      const year = today.getFullYear();
      const month = String(today.getMonth() + 1).padStart(2, '0');
      const day = String(today.getDate()).padStart(2, '0');
      const todayString = `${year}-${month}-${day}`;
      if (formData.visitDate < todayString) {
        newErrors.visitDate = currentT.validation.visitDate;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setFormData({
        parentName: '',
        childName: '',
        childAge: '',
        phone: '',
        email: '',
        program: '',
        visitDate: '',
        message: ''
      });
    }, 1500);
  };

  return (
    <section id="enquiry" className="py-20 bg-slate-50 dark:bg-slate-900/50 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Form Info Panel */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <span className="inline-flex items-center gap-1 bg-honey-light dark:bg-slate-800 text-honey-dark dark:text-honey border border-honey/20 px-4 py-1.5 rounded-full text-xs font-black mb-6 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{currentLang === 'en' ? 'Admission is open' : 'Admisión abierta'}</span>
            </span>

            <h2 className="font-display text-4xl sm:text-5xl font-black text-slate-800 dark:text-white">
              {currentT.title}
            </h2>
            <div className="w-24 h-1.5 bg-honey rounded-full mx-auto lg:mx-0 mt-4" />
            <p className="mt-6 text-slate-600 dark:text-slate-350 text-base md:text-lg font-semibold leading-relaxed">
              {currentT.subtitle}
            </p>

            {/* Quick school contact info */}
            <div className="mt-8 space-y-4 text-sm font-semibold text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-3 justify-center lg:justify-start">
                <span className="text-xl">📞</span>
                <span>Admissions: +1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 justify-center lg:justify-start">
                <span className="text-xl">📧</span>
                <span>admissions@honeykidz.edu</span>
              </div>
              <div className="flex items-center gap-3 justify-center lg:justify-start">
                <span className="text-xl">🕒</span>
                <span>Mon - Sat: 08:00 AM - 04:00 PM</span>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-slate-800 p-8 md:p-12 rounded-[2.5rem] shadow-xl border-2 border-slate-100 dark:border-slate-850">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Parent & Child Names */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-extrabold text-slate-700 dark:text-slate-300 mb-2">
                      {currentT.parentLabel} *
                    </label>
                    <input
                      type="text"
                      name="parentName"
                      value={formData.parentName}
                      onChange={handleInputChange}
                      className={`w-full px-4.5 py-3 rounded-3xl border-2 bg-slate-50 dark:bg-slate-750 text-slate-800 dark:text-white focus:outline-none focus:bg-white dark:focus:bg-slate-850 transition-colors font-medium ${
                        errors.parentName ? 'border-pinky' : 'border-slate-200 dark:border-slate-700 focus:border-honey'
                      }`}
                    />
                    {errors.parentName && (
                      <p className="mt-1.5 text-xs text-pinky font-bold flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.parentName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-extrabold text-slate-700 dark:text-slate-300 mb-2">
                      {currentT.childLabel} *
                    </label>
                    <input
                      type="text"
                      name="childName"
                      value={formData.childName}
                      onChange={handleInputChange}
                      className={`w-full px-4.5 py-3 rounded-3xl border-2 bg-slate-50 dark:bg-slate-750 text-slate-800 dark:text-white focus:outline-none focus:bg-white dark:focus:bg-slate-850 transition-colors font-medium ${
                        errors.childName ? 'border-pinky' : 'border-slate-200 dark:border-slate-700 focus:border-honey'
                      }`}
                    />
                    {errors.childName && (
                      <p className="mt-1.5 text-xs text-pinky font-bold flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.childName}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Age & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-extrabold text-slate-700 dark:text-slate-300 mb-2">
                      {currentT.ageLabel} *
                    </label>
                    <input
                      type="number"
                      name="childAge"
                      value={formData.childAge}
                      onChange={handleInputChange}
                      min="1"
                      max="12"
                      className={`w-full px-4.5 py-3 rounded-3xl border-2 bg-slate-50 dark:bg-slate-750 text-slate-800 dark:text-white focus:outline-none focus:bg-white dark:focus:bg-slate-850 transition-colors font-medium ${
                        errors.childAge ? 'border-pinky' : 'border-slate-200 dark:border-slate-700 focus:border-honey'
                      }`}
                    />
                    {errors.childAge && (
                      <p className="mt-1.5 text-xs text-pinky font-bold flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.childAge}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-extrabold text-slate-700 dark:text-slate-300 mb-2">
                      {currentT.phoneLabel} *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. 5551234567"
                      className={`w-full px-4.5 py-3 rounded-3xl border-2 bg-slate-50 dark:bg-slate-750 text-slate-800 dark:text-white focus:outline-none focus:bg-white dark:focus:bg-slate-850 transition-colors font-medium ${
                        errors.phone ? 'border-pinky' : 'border-slate-200 dark:border-slate-700 focus:border-honey'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-pinky font-bold flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-extrabold text-slate-700 dark:text-slate-300 mb-2">
                    {currentT.emailLabel} *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-4.5 py-3 rounded-3xl border-2 bg-slate-50 dark:bg-slate-750 text-slate-800 dark:text-white focus:outline-none focus:bg-white dark:focus:bg-slate-850 transition-colors font-medium ${
                      errors.email ? 'border-pinky' : 'border-slate-200 dark:border-slate-700 focus:border-honey'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-pinky font-bold flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Program & Visit Date */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-extrabold text-slate-700 dark:text-slate-300 mb-2">
                      {currentT.programLabel} *
                    </label>
                    <select
                      name="program"
                      value={formData.program}
                      onChange={handleInputChange}
                      className={`w-full px-4.5 py-3 rounded-3xl border-2 bg-slate-50 dark:bg-slate-750 text-slate-800 dark:text-white focus:outline-none focus:bg-white dark:focus:bg-slate-850 transition-colors font-medium ${
                        errors.program ? 'border-pinky' : 'border-slate-200 dark:border-slate-700 focus:border-honey'
                      }`}
                    >
                      <option value="">{currentT.selectProgram}</option>
                      <option value="Play Group">{currentLang === 'en' ? 'Play Group' : 'Grupo de Juego'}</option>
                      <option value="Nursery">{currentLang === 'en' ? 'Nursery' : 'Nido'}</option>
                      <option value="Junior KG">{currentLang === 'en' ? 'Junior KG' : 'Kínder Junior'}</option>
                      <option value="Senior KG">{currentLang === 'en' ? 'Senior KG' : 'Kínder Senior'}</option>
                      <option value="Activity Classes">{currentLang === 'en' ? 'Activity Classes' : 'Clases de Actividades'}</option>
                      <option value="Summer Camp">{currentLang === 'en' ? 'Summer Camp' : 'Campamento de Verano'}</option>
                    </select>
                    {errors.program && (
                      <p className="mt-1.5 text-xs text-pinky font-bold flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.program}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-extrabold text-slate-700 dark:text-slate-300 mb-2">
                      {currentT.dateLabel} *
                    </label>
                    <input
                      type="date"
                      name="visitDate"
                      value={formData.visitDate}
                      onChange={handleInputChange}
                      className={`w-full px-4.5 py-3 rounded-3xl border-2 bg-slate-50 dark:bg-slate-750 text-slate-800 dark:text-white focus:outline-none focus:bg-white dark:focus:bg-slate-850 transition-colors font-medium ${
                        errors.visitDate ? 'border-pinky' : 'border-slate-200 dark:border-slate-700 focus:border-honey'
                      }`}
                    />
                    {errors.visitDate && (
                      <p className="mt-1.5 text-xs text-pinky font-bold flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.visitDate}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-extrabold text-slate-700 dark:text-slate-300 mb-2">
                    {currentT.messageLabel}
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full px-4.5 py-3 rounded-3xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-750 text-slate-800 dark:text-white focus:outline-none focus:bg-white dark:focus:bg-slate-850 focus:border-honey transition-colors font-medium"
                  ></textarea>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-pinky hover:bg-pinky-dark text-white font-black text-base md:text-lg rounded-3xl shadow-md transition-colors disabled:opacity-75 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>{currentT.submitting}</span>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>{currentT.submitBtn}</span>
                    </>
                  )}
                </button>

              </form>
            </div>
          </div>
        </div>

      </div>

      {/* Success Modal Overlay */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white dark:bg-slate-800 p-8 md:p-12 rounded-[2rem] shadow-2xl max-w-md w-full border-4 border-mint flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 rounded-full bg-mint-light text-mint flex items-center justify-center mb-6">
                <CheckCircle className="w-12 h-12 stroke-[2.5]" />
              </div>
              
              <h3 className="font-display text-2xl font-black text-slate-800 dark:text-white mb-3">
                {currentT.successTitle}
              </h3>
              
              <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold leading-relaxed mb-8">
                {currentT.successBody}
              </p>

              <button
                onClick={() => setShowSuccess(false)}
                className="w-full py-3 bg-mint hover:bg-mint-dark text-white font-extrabold rounded-3xl shadow-md transition-colors cursor-pointer"
              >
                {currentT.closeBtn}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default EnquiryForm;
