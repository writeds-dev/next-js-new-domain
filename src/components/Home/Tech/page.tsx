"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);
const GlobalImpact=()=> {
  const sectionRef = useRef<HTMLDivElement>(null);
  const globeRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      
      gsap.to(globeRef.current, {
        rotation: 360,
        duration: 40,
        repeat: -1,
        ease: "none",
      });

      gsap.fromTo(
        globeRef.current,
        { scale: 0.5, opacity: 0, y: 100 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 1.5,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );

      gsap.from(".reveal-text", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 80%",
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full bg-white pt-30 font-sans overflow-hidden">
      <div className="relative mt-20  pt-40 pb-32 bg-[#0A192F] rounded-t-[100px] lg:rounded-t-[200px] overflow-visible">
        
        <div 
          ref={globeRef}
          className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-80 md:h-80 lg:w-[450px] lg:h-[450px] z-20"
        >
          <div className="absolute inset-0 bg-blue-500 rounded-full blur-[80px] opacity-40 animate-pulse" />
          <Image 
            src="/Home/10.png" 
            alt="3D Globe" 
            fill
            className="object-contain drop-shadow-[0_0_50px_rgba(59,130,246,0.5)]"
          />
        </div>

        <div ref={contentRef} className="max-w-4xl mx-auto text-center px-6 relative z-10 mt-10">
          <h2 className="reveal-text text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-8 tracking-tighter uppercase">
            Grow Beyond <br /> Borders with <span className="text-blue-400">Learning+</span>
          </h2>
          <p className="reveal-text text-gray-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
            Whether you're training a freelancer or a full team overseas, our platform makes it simple, fast, and secure.
          </p>
          <div className="reveal-text">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 border border-gray-500 text-white rounded-full font-bold flex items-center gap-3 mx-auto hover:bg-white hover:text-[#0A192F] transition-all"
            >
              Explore More <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GlobalImpact;