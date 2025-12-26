"use client"
import { Star } from "lucide-react"
import "./index.scss"
export function MarqueeBanner() {
  return (
    <div className="relative w-full overflow-hidden bg-red-800 py-3 pb-10 md:py-4 shadow-lg border-y border-red-700/50">
      {/* Subtle overlay for depth */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-10 pointer-events-none"></div>
      
      <div className="flex animate-marquee whitespace-nowrap">
        {/* We use a helper component for cleaner code */}
        <MarqueeGroup />
        <MarqueeGroup />
        <MarqueeGroup />
      </div>
    </div>
  )
}

function MarqueeGroup() {
  return (
    <div className="flex shrink-0 items-center gap-12 px-6">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex items-center gap-8">
          <span className="text-sm font-bold text-white md:text-base lg:text-lg tracking-wider uppercase flex items-center gap-3">
            <span className="text-red-300/60">Tabla</span> 
            Catering in Orlando is Available
          </span>
          {/* Elegant Separator */}
          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 opacity-80" />
        </div>
      ))}
    </div>
  )
}