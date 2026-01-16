"use client"
import React, { useState, useEffect } from 'react';
import { ArrowRight, X, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Form from '@/shared/adForm';

const Trust = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const images = [
    "/shared/locations/orlando/lets-make-small2.webp",
    "/shared/locations/orlando/lets-make-large2.webp",
    "/shared/locations/miami/lets-make-large3.webp",
    "/shared/locations/orlando/Wedding-Food-Catering.webp",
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
      <div className="w-full lg:w-[45%] p-6 sm:p-8 md:p-12 lg:p-10 xl:p-16 2xl:p-24 flex flex-col justify-center relative z-10 transition-all duration-300">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-4 mb-4 sm:mb-6">
            <span className="w-8 sm:w-10 md:w-12 h-[1px] bg-red-800"></span>
            <span className="text-red-800 text-[10px] sm:text-xs md:text-sm font-bold tracking-[0.2em] uppercase">The Tabla Difference</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-3xl xl:text-4xl 2xl:text-5xl text-zinc-900 font-serif leading-[1.1] mb-8 md:mb-12">
            Why Clients Trust
            <span className=" text-zinc-500"> Tabla Orlando</span>
          </h2>

          <div className="space-y-0 mb-8 md:mb-12">
            {specs.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex justify-between items-center border-b border-zinc-200 py-4 lg:py-5 xl:py-6 group hover:border-red-800 transition-colors"
              >
                <span className="text-zinc-600 text-sm sm:text-base lg:text-base xl:text-lg font-sans transition-colors group-hover:text-zinc-900">
                  {item.label}
                </span>
                <span className="text-red-800/20 font-serif text-xl sm:text-2xl lg:text-2xl xl:text-3xl transition-colors group-hover:text-red-800">
                  {item.value}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 md:gap-8">
            <button
              onClick={() => setIsModalOpen(true)}
              className="group flex items-center gap-3 md:gap-4 bg-zinc-900 text-white px-6 sm:px-8 md:px-10 py-4 md:py-5 rounded-full hover:bg-red-800 transition-all duration-300 shadow-xl hover:-translate-y-1"
            >
              <span className="font-bold tracking-wide text-xs sm:text-sm md:text-base whitespace-nowrap">Speak With a Specialist </span>
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-2 transition-transform" />
            </button>
            <p className="text-zinc-500 text-xs md:text-sm max-w-[200px] leading-relaxed hidden sm:block">
              Indian catering in Orlando done with precision.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Right Slider Side */}
      <div className="w-full lg:w-[55%] relative h-[45vh] sm:h-[50vh] lg:h-screen lg:sticky lg:top-0">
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
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6 md:top-10 md:right-10 z-20 bg-white/90 backdrop-blur-md p-3 sm:p-4 md:p-6 rounded-xl sm:rounded-2xl shadow-2xl hidden xs:flex sm:block border border-white/20 scale-90 sm:scale-100">
          <div className="flex items-center gap-3 md:gap-4 text-zinc-900">
            <div className="bg-red-800 p-2 md:p-3 rounded-xl text-white">
              <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
            </div>
            <div>
              <p className="font-bold text-[10px] sm:text-xs md:text-sm uppercase tracking-tighter">Verified Excellence</p>
              <p className="text-[9px] sm:text-[10px] md:text-xs text-zinc-500">Top-Rated Orlando Caterer</p>
            </div>
          </div>
        </div>

        {/* Custom Pagination Navigation */}
        <div className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 md:bottom-12 md:right-12 z-20 flex flex-col gap-4 md:gap-6 items-center">
          <span className="text-white text-[10px] md:text-xs font-bold tracking-widest vertical-text uppercase rotate-90 mb-2 md:mb-4">Gallery</span>
          <div className="flex flex-col gap-2 md:gap-3">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-1 transition-all duration-500 rounded-full ${idx === currentSlide ? 'h-8 sm:h-10 md:h-12 bg-white' : 'h-3 sm:h-4 bg-white/30'}`}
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
              className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[20px] sm:rounded-[2rem] md:rounded-[2.5rem] shadow-2xl z-10"
            >
              <div className="sticky top-0 bg-white p-4 md:p-6 border-b border-zinc-100 flex justify-between items-center z-20">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 md:p-3 bg-zinc-50 hover:bg-red-50 text-zinc-400 hover:text-red-800 rounded-full transition-all"
                >
                  <X className="w-5 h-5 md:w-6 md:h-6" />
                </button>
              </div>
              <div className="p-4 sm:p-6 md:p-8 lg:p-12">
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