"use client";

import React from 'react';
import Image from 'next/image';
import { motion, Variants } from 'framer-motion';

const Hero = () => {
  const partners = [
    { name: "Illinois", src: "/Home/2.png", w: 130, h: 50 },
    { name: "Duke", src: "/Home/3.png", w: 120, h: 50 },
    { name: "Google", src: "/Home/4.png", w: 130, h: 50 },
    { name: "Michigan", src: "/Home/5.png", w: 130, h: 50 },
    { name: "IBM 1", src: "/Home/6.png", w: 80, h: 50 },
    { name: "IBM 2", src: "/Home/7.png", w: 80, h:50 },
    { name: "IBM 3", src: "/Home/8.png", w: 80, h: 50 },
  ];

  const marqueeVariants: Variants = {
    animate: {
      x: ["0%", "-50%"],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: 30,
          ease: "linear",
        },
      },
    },
  };

  return (
    <div className="bg-white font-sans overflow-hidden">
      <section className="relative bg-[#F5F7FA] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center justify-between gap-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:w-1/2 text-left z-10"
          >
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-md text-sm font-bold mb-6 uppercase">
              <span>Learning</span>
              <span className="bg-blue-600 text-white px-1 rounded text-[10px]">Plus</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
              Achieve your career goals with Expert Courses
            </h1>
            
            <p className="mt-6 text-lg text-gray-600 max-w-lg">
              Subscribe to build job-ready skills from world-class institutions and top industry experts.
            </p>
            
            <p className="mt-4 font-bold text-gray-900 italic">
              ₹2,099/month, cancel anytime
            </p>

            <div className="mt-8">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#0056D2] hover:bg-blue-700 text-white px-10 py-4 rounded-lg font-bold text-lg transition-all shadow-lg"
              >
                Start 7-day Free Trial
              </motion.button>
            </div>
            
            <p className="mt-4 text-sm text-blue-700 font-semibold cursor-pointer hover:underline">
              or ₹13,999/year with 14-day money-back guarantee
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:w-1/2 mt-12 lg:mt-0 relative flex justify-center"
          >
            <div className="absolute -right-20 -bottom-20 w-[400px] h-[400px] bg-blue-600 rounded-full opacity-5 hidden lg:block" />
            <div className="relative z-10">
              <Image 
                src="/Home/1.png" 
                alt="LMS Student" 
                width={520} 
                height={620}
                className=" object-cover"
                priority
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-12">
          <h2 className="text-sm md:text-base font-bold text-gray-600 text-center uppercase tracking-[0.3em]">
            Learn from 350+ top universities and companies
          </h2>
        </div>

        <div className="relative flex overflow-hidden group">
          <motion.div
            variants={marqueeVariants}
            animate="animate"
            className="flex whitespace-nowrap gap-20 items-center py-2 px-5"
          >
            {[...partners, ...partners, ...partners].map((partner, index) => (
              <div 
                key={`${partner.name}-${index}`} 
                className="flex-shrink-0 transition-all duration-500 ease-in-out cursor-pointer"
              >
                <Image 
                  src={partner.src} 
                  alt={partner.name} 
                  width={partner.w} 
                  height={partner.h} 
                  className="object-contain"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Hero;