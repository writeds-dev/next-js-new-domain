"use client"
import { useState } from "react"
import { ArrowRight, X, Calendar, CheckCircle2 } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import Form from "@/shared/adForm"

// --- Component: Modern Clock Status ---
const StatusCard = () => {
  return (
    <div className="relative bg-white p-6 rounded-3xl shadow-xl border border-red-100 flex items-center gap-6 max-w-sm">
       {/* Animated Clock Icon */}
       <div className="relative w-16 h-16 flex-shrink-0">
          <div className="absolute inset-0 bg-red-100 rounded-full animate-ping opacity-75"></div>
          <div className="relative w-full h-full bg-white border-2 border-red-600 rounded-full flex items-center justify-center shadow-sm">
             <div className="w-[2px] h-6 bg-zinc-800 origin-bottom bottom-1/2 absolute rounded-full animate-[spin_4s_linear_infinite]"></div>
             <div className="w-[2px] h-4 bg-red-500 origin-bottom bottom-1/2 absolute rounded-full animate-[spin_12s_linear_infinite]"></div>
             <div className="w-2 h-2 bg-red-700 rounded-full z-10"></div>
          </div>
       </div>
       
       {/* Text Info */}
       <div>
          <p className="text-xs font-bold text-red-600 uppercase tracking-wider mb-1">Live Status</p>
          <p className="text-zinc-900 font-bold leading-tight">Dates filling up fast for this season.</p>
       </div>
    </div>
  )
}

export default function BookingCtaModern() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="bg-zinc-50 py-24 px-4 relative overflow-hidden">
      
      {/* Background Blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-100/50 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            {/* Left Content */}
            <div className="space-y-8 relative z-10">
              

                <h2 className="text-2xl md:text-4xl font-serif text-zinc-900 leading-[1.1]">
                    Secure Your 
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-700 to-red-500">Event Date.</span>
                </h2>

                <p className="text-lg text-zinc-600 leading-relaxed max-w-lg">
                    To maintain our signature quality, we strictly limit catering to <strong>2 premium events per day</strong>. Don't let your preferred date slip away.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                        onClick={() => setIsOpen(true)}
                        className="bg-zinc-900 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-red-800 transition-all shadow-lg hover:shadow-red-900/20 flex items-center justify-center gap-2 group"
                    >
                        Check Availability <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform"/>
                    </button>
                </div>
                
                {/* Micro Social Proof */}
                <div className="flex gap-6 text-sm text-zinc-500 font-medium">
                    <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-red-600"/> No Hidden Fees</span>
                    <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-red-600"/> 48hr Response</span>
                </div>
            </div>

            {/* Right Visuals */}
            <div className="relative lg:h-[500px] flex items-center justify-center">
                <div className="relative z-10 transform lg:rotate-[-5deg] hover:rotate-0 transition-transform duration-500">
                    <StatusCard />
                    {/* Decorative Image Card behind status */}
                    <div className="absolute top-12 left-8 -z-10 w-full h-full bg-zinc-200 rounded-3xl border border-zinc-300"></div>
                </div>
                
                {/* Floating Elements */}
                <div className="absolute top-1/4 right-0 md:right-10 bg-white p-4 rounded-2xl shadow-lg border border-zinc-100 animate-bounce duration-[3000ms]">
                    <Calendar className="w-8 h-8 text-red-600" />
                </div>
            </div>

        </div>
      </div>

      {/* --- MODAL --- */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm"
                onClick={() => setIsOpen(false)}
            />
            <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 30 }}
                className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden z-10"
            >
              <div className="flex items-center justify-between p-6 border-b border-zinc-100 bg-zinc-50">
                <h3 className="font-bold text-xl text-zinc-800">Check Availability</h3>
                <button onClick={() => setIsOpen(false)} className="p-2 bg-white text-zinc-400 hover:text-red-600 rounded-full shadow-sm transition-all"><X size={20}/></button>
              </div>
              <div className="p-6 max-h-[80vh] overflow-y-auto"><Form /></div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}