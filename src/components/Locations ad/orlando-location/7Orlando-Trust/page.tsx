"use client"
import React, { useState, useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react'; // X icon for close button
import { motion, AnimatePresence } from 'framer-motion'; 
import Form from '@/shared/appForm';

const Trust = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false); 

  const images = [
    "/shared/location/lets-make-small2.webp",
    "/shared/location/lets-make-large2.webp", 
    "/shared/miami/lets-make-large3.webp"  
  ];

  const specs = [
    { label: "Dedicated catering coordination ", value: "01" },
    { label: "Reliable delivery & professional setup ", value: "02" },
    { label: "Flexible menus for mixed preferences ", value: "03" },
    { label: "Experience with events of all sizes ", value: "04" },
    { label: "A nationally trusted brand ", value: "05" },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 4000); 
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section className="relative min-h-screen flex flex-col lg:flex-row bg-[#FDF9F3]">
      {/* Left Content */}
      <div className="w-full lg:w-[45%] p-10 lg:p-24 flex flex-col justify-center">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-[1.5px] bg-[#A66E5A]"></span>
          <span className="text-black text-sm font-bold tracking-widest uppercase">
            This isn’t a last-minute food.
          </span>
        </div>
        
        <h1 className="text-5xl lg:text-6xl text-slate-900 font-serif leading-tight mb-12">
          Why Clients Trust Tabla Catering Orlando 
        </h1>

        <div className="space-y-6 mb-12">
          {specs.map((item, idx) => (
            <div key={idx} className="flex justify-between items-center border-b border-[#A66E5A]/20 pb-4">
              <span className="text-slate-500 text-sm tracking-widest font-medium uppercase">{item.label}</span>
              <span className="text-slate-800 font-serif text-lg">{item.value}</span>
            </div>
          ))}
        </div>

        {/* Button to Open Modal */}
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-red-800 cursor-pointer text-white px-8 py-4 w-fit hover:bg-slate-800 transition-colors"
        >
          Speak With a Catering Specialist <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Right Image Slider Container */}
      <div className="w-full lg:w-[55%] relative h-[500px] lg:h-auto overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentSlide}
            src={images[currentSlide]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 w-full h-full object-cover"
            alt={`Slide ${currentSlide}`}
          />
        </AnimatePresence>

        <div className="absolute bottom-10 left-10 flex gap-2">
          {images.map((_, idx) => (
            <div 
              key={idx}
              className={`h-1 w-8 transition-all duration-300 ${idx === currentSlide ? 'bg-white' : 'bg-white/40'}`}
            />
          ))}
        </div>
      </div>

      {/* --- POPUP MODAL --- */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop Overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Content */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg shadow-2xl p-6 lg:p-10"
            >
              {/* Close Button */}
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 cursor-pointer right-4 p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500"
              >
                <X className="w-6 h-6" />
              </button>
              <Form />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Trust;