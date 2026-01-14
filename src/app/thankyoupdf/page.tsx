"use client";

import { useState, useEffect } from "react";
import Layout from "@/components/shared/layout";
import Link from "next/link";
import { 
  IoCheckmarkOutline, 
  IoLogoWhatsapp, 
  IoArrowBackOutline, 
  IoSparkles,
  IoTimeOutline,
  IoShieldCheckmarkOutline,
  IoMailOpenOutline
} from "react-icons/io5";
import { FaQuoteLeft } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Lottie from "lottie-react";

// Lottie animation
import Blob from "../../../public/Animation/Blob.json";

// Testimonials Data
const testimonials = [
  {
    text: "The food was absolutely divine. Every guest complimented the flavors. Truly a royal experience.",
    author: "Sarah & James",
    role: "Wedding Reception"
  },
  {
    text: "Professional service from start to finish. Tabla Catering made our corporate gala unforgettable.",
    author: "Michael Ross",
    role: "Corporate Event"
  },
  {
    text: "Authentic taste, elegant presentation, and flawless execution. Highly recommended!",
    author: "Priya Patel",
    role: "Sangeet Ceremony"
  }
];

export default function ThankYou() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Layout>
      <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 font-sans relative overflow-hidden bg-white">
        
        {/* =========================================================
            LEFT SIDE – Dark, Moody, Premium Brand Side
           ========================================================= */}
        <div className="relative hidden lg:flex flex-col justify-center px-16 xl:px-24 bg-zinc-950 overflow-hidden text-white">
          
          {/* Background Image with Elegant Dark Overlay */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/shared/cateringNationWide.jpg"
              alt="Luxury Catering"
              fill
              className="object-cover opacity-30 grayscale"
            />
            {/* Gradient to fade image into bottom black */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          </div>

          <div className="relative z-10 max-w-xl">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              {/* Premium Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-white/20 rounded-full text-white/80 mb-8 tracking-[0.2em] uppercase text-[10px] backdrop-blur-sm">
                <IoSparkles className="text-yellow-500" />
                <span>Excellence Guaranteed</span>
              </div>

              {/* Hero Heading */}
              <h1 className="text-6xl xl:text-7xl font-light tracking-tight mb-6 leading-none">
                Events <br />
                <span className="font-serif italic text-red-500 font-medium">
                  Redefined.
                </span>
              </h1>
              
              {/* Elegant Divider */}
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: 80 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="h-[1px] bg-white/30 mb-12"
              />
              
              {/* Testimonial Section */}
              <div className="relative h-48 mb-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0"
                  >
                    <FaQuoteLeft className="text-2xl text-red-600 mb-4 opacity-80" />
                    <p className="text-gray-300 text-lg xl:text-xl font-light leading-relaxed mb-6 font-serif">
                      "{testimonials[currentIndex].text}"
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-[1px] bg-red-600" />
                      <div>
                        <h4 className="text-white font-medium text-sm tracking-wide">
                          {testimonials[currentIndex].author}
                        </h4>
                        <p className="text-gray-500 text-xs uppercase tracking-widest mt-0.5">
                          {testimonials[currentIndex].role}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Minimal Indicators */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button 
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-1 transition-all duration-500 rounded-full ${
                      index === currentIndex 
                        ? "w-8 bg-red-600" 
                        : "w-4 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>

            </motion.div>
          </div>
        </div>

        {/* =========================================================
            RIGHT SIDE – Clean, White, Textured Content
           ========================================================= */}
        <div className="relative flex items-center justify-center p-10 lg:p-16 bg-white overflow-hidden">
          
          {/* Subtle Paper Texture Background */}
          <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:16px_16px]" />
          
          {/* Large Abstract Blur for depth */}
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-red-50 rounded-full blur-3xl opacity-60 pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-lg text-center z-10 relative"
          >
            {/* 1. Refined Success Icon */}
            <div className="flex justify-center py-5 mb-10">
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="relative w-24 h-24 rounded-full border border-red-100 flex items-center justify-center bg-red-50/50"
              >
                <div className="absolute inset-0 rounded-full border border-red-200 animate-ping opacity-20" />
                <IoCheckmarkOutline className="text-5xl text-red-800" />
              </motion.div>
            </div>

            {/* 2. Typography - High Contrast */}
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4 tracking-tight">
              Thank You
            </h2>
            <p className="text-gray-500 mb-12 font-light text-lg">
              We have received your details successfully.
            </p>

            {/* 3. Clean Info Card */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white border border-gray-100 shadow-xl shadow-gray-100/50 rounded-xl p-8 mb-10 text-left relative overflow-hidden group hover:border-red-100 transition-colors duration-300"
            >
              {/* Red Left Border Accent */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-800" />

              <div className="flex items-start gap-5">
                <div className="p-3 bg-red-50 rounded-lg text-red-800">
                  <IoMailOpenOutline className="text-2xl" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-base mb-1">
                    Check Your Inbox
                  </h4>
                  {/* Updated Text Content - Removed dynamic email logic */}
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Confirmation has been sent to your email address.
                    <br />Please check your spam folder if not received.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* 4. Secondary Info */}
            <div className="flex justify-center gap-8 mb-10 text-xs font-semibold uppercase tracking-widest text-gray-400">
              <div className="flex items-center gap-2">
                <IoTimeOutline className="text-lg text-red-800" />
                24H Response
              </div>
              <div className="flex items-center gap-2">
                <IoShieldCheckmarkOutline className="text-lg text-red-800" />
                Verified
              </div>
            </div>

            {/* 5. Buttons */}
            <div className="space-y-4">
              <motion.a
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                href="https://wa.me/14077264020"
                target="_blank"
                className="flex items-center justify-center gap-3 w-full py-5 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-xl font-bold shadow-lg shadow-green-100 transition-all"
              >
                <IoLogoWhatsapp className="text-2xl" />
                <span>Chat on WhatsApp</span>
              </motion.a>

              <Link href="/" className="block">
                <motion.button
                  whileHover={{ x: -4 }}
                  className="flex items-center justify-center gap-2 w-full py-4 text-gray-400 hover:text-red-800 text-sm font-bold tracking-wide transition-colors"
                >
                  <IoArrowBackOutline />
                  Return to Home
                </motion.button>
              </Link>
            </div>

            {/* Lottie Animation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 1 }}
              className="absolute -bottom-10 -right-10 w-48 h-48 opacity-30 pointer-events-none"
            >
              <Lottie animationData={Blob} loop autoplay />
            </motion.div>

          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
//wokring fine