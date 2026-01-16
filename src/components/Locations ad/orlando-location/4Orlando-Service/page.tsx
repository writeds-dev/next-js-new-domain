"use client"
import React, { useState } from 'react';
import { Award, ArrowRight, X, UtensilsCrossed } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Form from '@/shared/adForm';

const AboutSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const points = [
    "Slow-cooked curries with heritage spices",
    "Aromatic saffron rice & hand-pulled biryanis",
    "Live Tandoor-grilled artisanal specialties",
    "Freshly stone-baked traditional breads",
    "Robust & vibrant vegetarian selections"
  ];

  const toggleModal = () => setIsModalOpen(!isModalOpen);

  return (
    <section className="relative py-12 sm:py-16 md:py-24 lg:py-24 xl:py-32 bg-[#050505] overflow-hidden">
      {/* Decorative Background Texture */}
      <div className="absolute inset-0 opacity-20 pointer-events-none"
        style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/dark-matter.png')` }} />

      {/* Dynamic Glows */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] bg-red-900/10 blur-[100px] sm:blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] bg-zinc-800/20 blur-[80px] sm:blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-16 lg:gap-16 xl:gap-24 items-center">

          {/* Left Side: The Creative Composition */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0 order-2 lg:order-1 px-4 sm:px-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative z-20 rounded-t-[5rem] sm:rounded-t-[8rem] lg:rounded-t-[10rem] rounded-b-2xl overflow-hidden border border-white/10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] max-w-[500px] mx-auto lg:mx-0"
            >
              <img
                src="/shared/wedding/reception-area.webp"
                alt="Tabla Culinary Arts"
                className="w-full aspect-[4/6] object-cover hover:scale-105 transition-transform duration-1000"
              />
            </motion.div>

            {/* Floating Stats Card */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-6 -right-2 sm:-bottom-8 sm:-right-4 lg:-bottom-10 lg:-right-6 xl:-right-12 z-30 bg-zinc-900/90 backdrop-blur-xl border border-white/10 p-4 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl shadow-2xl max-w-[200px] sm:max-w-none transform scale-90 sm:scale-100"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="p-2 sm:p-3 bg-red-800 rounded-full">
                  <Award className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
                </div>
                <div>
                  <p className="text-white font-serif text-lg sm:text-2xl leading-none">17+</p>
                  <p className="text-zinc-400 text-[10px] sm:text-xs uppercase tracking-widest mt-1">Years of Legacy</p>
                </div>
              </div>
            </motion.div>

            {/* Decorative Frame */}
            <div className="absolute top-6 sm:top-10 -left-2 sm:-left-6 w-full h-full border border-red-800/20 rounded-t-[5rem] sm:rounded-t-[8rem] lg:rounded-t-[10rem] rounded-b-2xl -z-10 max-w-[500px] lg:max-w-none mx-auto lg:mx-0 hidden sm:block" />
          </div>

          {/* Right Side: Editorial Content */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 lg:space-y-10 order-1 lg:order-2">
            <div className="space-y-4 sm:space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3"
              >
                <UtensilsCrossed className="w-4 h-4 sm:w-5 sm:h-5 text-red-700" />
                <span className="text-red-700 font-bold tracking-[0.2em] sm:tracking-[0.3em] uppercase text-[10px] sm:text-xs">The Art of Catering</span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-white text-3xl sm:text-4xl lg:text-5xl font-serif font-medium leading-[1.1] sm:leading-[1.1]"
              >
                A Catering Menu Guests Remember  <br />

              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-zinc-400 text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl"
              >
                Tabla’s catering menu features Indian dishes that balance <span className="text-white border-b border-red-800">comfort, flavor,</span> and presentation.
              </motion.p>
            </div>

            <div className="space-y-3 sm:space-y-4">
              {points.map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + (index * 0.1) }}
                  className="flex items-center gap-3 sm:gap-4 group"
                >
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-red-800 group-hover:scale-150 transition-transform duration-300" />
                  <span className="text-zinc-300 text-sm sm:text-base lg:text-lg font-sans group-hover:text-white transition-colors">{point}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="pt-4 sm:pt-6"
            >
              <button
                onClick={toggleModal}
                className="group relative inline-flex items-center gap-3 sm:gap-4 bg-transparent border border-white/20 text-white px-8 sm:px-12 py-4 sm:py-5 rounded-full hover:bg-white hover:text-black transition-all duration-500 overflow-hidden w-full sm:w-auto justify-center sm:justify-start"
              >
                <span className="relative z-10 font-bold tracking-wider text-sm sm:text-base">Discover the Full Menu</span>
                <ArrowRight className="relative z-10 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-2 transition-transform" />
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleModal}
              className="absolute inset-0 bg-black/90 backdrop-blur-xl"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative bg-white w-full max-w-2xl rounded-[1.5rem] sm:rounded-[2.5rem] shadow-2xl overflow-hidden z-[110] my-4 max-h-[90vh] flex flex-col"
            >
              <div className="p-4 flex justify-end shrink-0">
                <button
                  onClick={toggleModal}
                  className="p-2 sm:p-3 bg-zinc-100 hover:bg-red-800 hover:text-white text-zinc-500 rounded-full transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="px-6 sm:px-8 lg:px-12 pb-8 sm:pb-12 overflow-y-auto">
                <div className="text-center mb-6 sm:mb-8">
                  <h3 className="text-2xl sm:text-3xl font-serif text-black">Catering Inquiry</h3>
                  <p className="text-zinc-500 mt-2 text-sm sm:text-base">Let&apos;s make your next event legendary.</p>
                </div>
                <Form />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default AboutSection;