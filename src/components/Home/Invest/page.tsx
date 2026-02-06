"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Target, Award, Star, LucideIcon } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface FeatureItemProps {
  icon: LucideIcon;
  title: string;
  desc: string;
}

const FeatureCard = ({ icon: Icon, title, desc }: FeatureItemProps) => (
  <motion.div 
    whileHover={{ y: -8, transition: { duration: 0.2 } }}
    className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all group"
  >
    <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-600 transition-colors duration-300">
      <Icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-4">{title}</h3>
    <p className="text-gray-500 leading-relaxed text-sm font-medium">{desc}</p>
  </motion.div>
);

export default function CareerFeatures() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const xOffset = useTransform(scrollYProgress, [0, 1], ["5%", "-15%"]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headlineRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: headlineRef.current,
          start: "top 90%",
        }
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full bg-white py-24 lg:py-32 overflow-hidden font-sans">
      
      <motion.div 
        style={{ x: xOffset }}
        className="absolute top-10 left-0 w-full whitespace-nowrap select-none pointer-events-none z-0 opacity-[0.03]"
      >
        <span className="text-[22vw] font-black text-slate-900 leading-none tracking-tighter">
          CAREER GROWTH CAREER GROWTH
        </span>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-24 lg:mb-32">
          <FeatureCard 
            icon={Target}
            title="Explore new skills"
            desc="Access 10,000+ courses in AI, business, technology, and more."
          />
          <FeatureCard 
            icon={Award}
            title="Earn valuable credentials"
            desc="Get certificates for every course you finish and boost your career opportunities."
          />
          <FeatureCard 
            icon={Star}
            title="Learn from the best"
            desc="Take your skills to the next level with expert-led courses and AI-powered guides."
          />
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          <div className="lg:w-1/2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 mb-8">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
              <span className="text-[10px] font-bold text-blue-700 uppercase tracking-widest">Outcome Driven</span>
            </div>
            
            <h2 ref={headlineRef} className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] mb-8 tracking-tight">
              Join the 91% of learners who achieved a <span className="text-blue-600">positive career outcome.</span>
            </h2>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-5 bg-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all text-lg"
            >
              Start 7-day Free Trial
            </motion.button>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative"
          >
            <div className="relative p-2">
              <div className="absolute inset-0 bg-blue-600/5 rounded-[3rem] -rotate-3 transform scale-105" />
              <div className="relative bg-white rounded-[2.5rem] overflow-hidden shadow-2xl border border-white">
                <Image 
                  src="/Home/9.png" 
                  alt="Career Growth" 
                  width={600} 
                  height={450} 
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>

              <motion.div 
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -right-6 lg:-right-10 bg-white p-5 rounded-3xl shadow-2xl border border-slate-50 flex items-center gap-4 max-w-[180px]"
              >
                <div className="w-12 h-12 bg-green-500 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-green-100">
                  91%
                </div>
                <div className="text-[11px] font-bold text-slate-800 leading-tight uppercase tracking-wider">
                  Success<br/>Rate
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}