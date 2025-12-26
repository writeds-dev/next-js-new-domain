"use client"
import { Sparkles } from "lucide-react"
import { motion } from "framer-motion"

export function MarqueeBanner() {
  return (
    <div className="relative w-full overflow-hidden bg-red-900 py-4 md:py-6 border-y border-red-800 shadow-[0_10px_30px_rgba(153,27,27,0.2)]">
      
      {/* Subtle Mesh Gradient Overlay */}
      <div className="absolute inset-0 opacity-30 pointer-events-none bg-[radial-gradient(circle_at_50%_-20%,#ffedd5,transparent)]"></div>

      {/* Main Marquee Wrapper */}
      <div className="flex whitespace-nowrap overflow-hidden">
        {/* Continuous Loop using Framer Motion for smoother performance */}
        <motion.div 
          initial={{ x: 0 }}
          animate={{ x: "-100%" }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex items-center shrink-0"
        >
          <MarqueeContent />
          <MarqueeContent />
        </motion.div>

        <motion.div 
          initial={{ x: 0 }}
          animate={{ x: "-100%" }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex items-center shrink-0"
        >
          <MarqueeContent />
          <MarqueeContent />
        </motion.div>
      </div>
    </div>
  )
}

function MarqueeContent() {
  return (
    <div className="flex items-center gap-16 px-8">
      {[1, 2, 3].map((i) => (
        <div key={i} className="flex items-center gap-16">
          <div className="flex items-center gap-4">
            <span className="text-xl md:text-2xl font-serif italic text-red-200/90 tracking-tight">
              Tabla
            </span>
            <span className="text-lg md:text-xl font-bold text-white uppercase tracking-[0.2em] font-sans">
              Indian Catering <span className="text-red-300/50 mx-2">•</span> Orlando
            </span>
          </div>
          
          {/* Unique Elegant Icon */}
          <div className="flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full backdrop-blur-sm border border-white/10">
            <Sparkles className="w-4 h-4 text-amber-400 fill-amber-400" />

          </div>
        </div>
      ))}
    </div>
  )
}