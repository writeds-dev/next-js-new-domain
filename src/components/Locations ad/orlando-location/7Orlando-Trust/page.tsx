"use client"
import React, { useState, useEffect } from 'react';
import { ArrowRight, X, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion'; 
import Form from '@/shared/appForm';

const Trust = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false); 

  const images = [
    "/shared/locations/orlando/lets-make-small2.webp",
    "/shared/locations/orlando/lets-make-large2.webp", 
    "/shared/locations/miami/lets-make-large3.webp",  
    "/shared/locations/orlando/Wedding-Food-Catering.webp" , 
    "/shared/locations/miami/Why-Miami-Chooses-Tabla-Catering.webp"  
  ];

  const specs = [
    { label: "Dedicated catering coordination", value: "01" },
    { label: "Reliable delivery & professional setup", value: "02" },
    { label: "Flexible menus for mixed preferences", value: "03" },
    { label: "Experience with events of all sizes", value: "04" },
    { label: "A nationally trusted brand", value: "05" },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 5000); 
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section className="relative min-h-screen flex flex-col lg:flex-row bg-[#FAF9F6] overflow-hidden">
      
      {/* Left Content Side */}
      <div className="w-full lg:w-[45%] p-8 md:p-16 lg:p-24 flex flex-col justify-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="w-12 h-[1px] bg-red-800"></span>
            <span className="text-red-800 text-sm font-bold tracking-[0.2em] uppercase">The Tabla Difference</span>
          </div>
          
          <h2 className="text-5xl lg:text-7xl text-zinc-900 font-serif leading-[1.1] mb-12">
            Why Clients Trust <br /> 
            <span className="italic text-zinc-500">Tabla Orlando</span>
          </h2>

          <div className="space-y-0 mb-12">
            {specs.map((item, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex justify-between items-center border-b border-zinc-200 py-6 group hover:border-red-800 transition-colors"
              >
                <span className="text-zinc-600 text-base md:text-lg font-sans transition-colors group-hover:text-zinc-900">
                  {item.label}
                </span>
                <span className="text-red-800/20 font-serif text-3xl transition-colors group-hover:text-red-800">
                  {item.value}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="group flex items-center gap-4 bg-zinc-900 text-white px-10 py-5 rounded-full hover:bg-red-800 transition-all duration-300 shadow-xl hover:-translate-y-1"
            >
              <span className="font-bold tracking-wide">Speak With a Catering Specialist </span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </button>
            <p className="text-zinc-500 text-sm max-w-[200px] leading-relaxed">
              Indian catering in Orlando done with precision.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Right Slider Side */}
      <div className="w-full lg:w-[55%] relative h-[600px] lg:h-screen sticky top-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.05, opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-black/20 z-10" /> {/* Soft Overlay */}
            <img
              src={images[currentSlide]}
              className="w-full h-full object-cover"
              alt="Catering Excellence"
            />
          </motion.div>
        </AnimatePresence>

        {/* Floating Trust Badge */}
        <div className="absolute top-10 right-10 z-20 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-2xl hidden md:block border border-white/20">
          <div className="flex items-center gap-4 text-zinc-900">
            <div className="bg-red-800 p-3 rounded-xl text-white">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-sm uppercase tracking-tighter">Verified Excellence</p>
              <p className="text-xs text-zinc-500">Top-Rated Orlando Caterer</p>
            </div>
          </div>
        </div>

        {/* Custom Pagination Navigation */}
        <div className="absolute bottom-12 right-12 z-20 flex flex-col gap-6 items-center">
            <span className="text-white text-xs font-bold tracking-widest vertical-text uppercase rotate-90 mb-4">Gallery</span>
            <div className="flex flex-col gap-3">
                {images.map((_, idx) => (
                    <button 
                        key={idx}
                        onClick={() => setCurrentSlide(idx)}
                        className={`w-1 transition-all duration-500 rounded-full ${idx === currentSlide ? 'h-12 bg-white' : 'h-4 bg-white/30'}`}
                    />
                ))}
            </div>
        </div>
      </div>

      {/* --- REFINED MODAL --- */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-zinc-900/90 backdrop-blur-xl"
            />

            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 30 }}
              className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] shadow-2xl z-10"
            >
              <div className="sticky top-0 bg-white p-6 border-b border-zinc-100 flex justify-between items-center z-20">
                <h3 className="text-2xl font-serif text-zinc-900">Let&apso;s Plan Your Event</h3>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="p-3 bg-zinc-50 hover:bg-red-50 text-zinc-400 hover:text-red-800 rounded-full transition-all"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="p-8 lg:p-12">
                <Form />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Trust;