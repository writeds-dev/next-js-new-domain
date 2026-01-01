"use client"
import { useState } from "react"
import { ArrowRight, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import Form from "@/shared/appForm";

// --- Sub-component: Animated Clock ---
const AnimatedClock = () => {
  return (
    <div className="relative w-20 h-20 md:w-24 md:h-24 flex items-center justify-center">
      {/* Outer Pulse Rings */}
      <div className="absolute inset-0 bg-red-800 rounded-full animate-ping opacity-20" />
      <div className="absolute inset-0 bg-red-800 rounded-full animate-pulse opacity-10" />

      {/* Clock Face */}
      <div className="relative w-16 h-16 md:w-20 md:h-20 bg-white rounded-full border-4 border-red-800 shadow-xl flex items-center justify-center">
        {/* Clock Hands */}
        <div className="absolute w-[2px] h-7 bg-red-800 origin-bottom bottom-1/2 rounded-full animate-[spin_3s_linear_infinite]" />
        <div className="absolute w-[2px] h-5 bg-zinc-400 origin-bottom bottom-1/2 rounded-full animate-[spin_12s_linear_infinite]" />
        {/* Center Point */}
        <div className="w-2 h-2 bg-red-900 rounded-full z-10" />
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-[2px] bg-zinc-200"
            style={{ transform: `rotate(${i * 90}deg) translateX(30px)` }}
          />
        ))}
      </div>
    </div>
  )
}

export function BookingCta() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleModal = () => setIsOpen(!isOpen);

  return (
    <section className="bg-white py-20 px-4 overflow-hidden relative">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-red-100 rounded-full blur-[100px] opacity-60" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-orange-50 rounded-full blur-[100px] opacity-60" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <div className="bg-white rounded-[2.5rem] p-8 md:p-16 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)] border border-zinc-100 relative overflow-hidden">

          <div className="flex flex-col items-center text-center space-y-8">
            <div className="mb-2">
              <AnimatedClock />
            </div>

            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 text-red-800 text-sm font-bold tracking-wide uppercase">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
                </span>
                High Demand Period
              </span>

              <h2 className="text-4xl md:text-4xl lg:text-5xl font-serif text-zinc-900 tracking-tight leading-[1.1]">
                Limited Availability <br />
                <span className="text-red-800 font-light">Book Your Date Early</span>
              </h2>
            </div>

            <div className="max-w-xl">
              <p className="text-lg md:text-xl text-zinc-500 leading-relaxed font-sans">
                To maintain our signature quality, we limit catering to a select number of events daily. <span className="text-zinc-900 font-medium">Secure your spot today.</span>
              </p>
            </div>

            {/* Premium CTA Button */}
            <button
              onClick={toggleModal}
              className="group relative flex items-center gap-3 bg-zinc-900 text-white px-12 py-5 rounded-full text-lg font-bold overflow-hidden transition-all hover:bg-red-800 active:scale-95 shadow-2xl"
            >
              <span className="relative z-10">Check Availability</span>
              <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </button>

            {/* Trust Badges */}
            <div className="pt-4 flex flex-wrap justify-center gap-6 text-zinc-400 text-sm font-medium uppercase tracking-widest">
              <span className="flex items-center gap-2">● Fast Response</span>
              <span className="flex items-center gap-2">● Flexible Menu</span>
              <span className="flex items-center gap-2">● Expert Setup</span>
            </div>
          </div>
        </div>
      </div>

      {/* --- MODAL POPUP WITH FRAMER MOTION --- */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-zinc-900/80 backdrop-blur-md"
              onClick={toggleModal}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white w-full max-w-2xl rounded-[2rem] shadow-2xl overflow-hidden z-10"
            >
              <div className="flex items-center justify-between p-8 border-b border-zinc-100">
                <div>
                  <h3 className="text-2xl font-serif text-zinc-900">Reserve Your Spot</h3>
                  <p className="text-sm text-zinc-500">Quick response guaranteed within 24 hours.</p>
                </div>
                <button
                  onClick={toggleModal}
                  className="p-3 bg-zinc-50 hover:bg-red-50 text-zinc-400 hover:text-red-800 rounded-full transition-all"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-8 max-h-[75vh] overflow-y-auto">
                <Form />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}