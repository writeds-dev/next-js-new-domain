"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, Contact } from "lucide-react";
import DownloadMenuModal from "../Tray-Order-Download-Menu/Page"; 

export default function EdenPrairieCatering() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const checkmarks = [
    "Authentic Indian recipes cooked fresh daily",
    "Generous tray sizes perfect for groups of all sizes",
    "Ideal for office catering tray orders in Eden Prairie",
    "Clear pricing with flexible portion options",
    "Vegetarian & non-vegetarian choices available",
    "Easy ordering, reliable timing, no surprises"
  ];

  return (
    <section className="relative pt-24 pb-12 bg-white overflow-hidden">
      {/* Decorative Text */}
      <div className="absolute top-20 right-20 text-[12rem] font-bold text-gray-50 select-none pointer-events-none hidden lg:block uppercase tracking-tighter">
        Eden Prairie
      </div>

      {/* Grid Pattern */}
      <div className="absolute bottom-40 right-0 w-48 h-48 opacity-20 pointer-events-none hidden lg:block">
        <div className="grid grid-cols-4 gap-4">
          {[...Array(16)].map((_, i) => (
            <div key={i} className="w-px h-12 bg-gray-400 mx-auto" />
          ))}
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* IMAGE SECTION */}
          <div className="relative">
            <div className="relative z-10 w-full max-w-[500px] h-[550px] rounded-[2.5rem] overflow-hidden shadow-xl">
              <Image
                src="/shared/tray/pickup.webp" 
                alt="Catering Team"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-10 right-0 md:-right-4 w-64 h-64 rounded-[2rem] overflow-hidden border-8 border-white shadow-2xl z-20 hidden md:block">
              <Image
                src="/shared/ADpage/2.webp" 
                alt="Food Preparation"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="flex flex-col space-y-8 z-10">
            <div>
              <h2 className="text-4xl md:text-6xl font-bold text-[#1A1D21] leading-tight mb-8">
                Why Eden Prairie Chooses <span className="text-red-800"> Tabla</span> for Tray Order Catering 
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed max-w-xl">
                Tabla isn’t just another Indian restaurant — we’re trusted for bulk food tray order solutions that balance quality, quantity, and consistency.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-2">
              {checkmarks.map((text, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-800" />
                  <span className="text-[#1A1D21] font-semibold text-base">{text}</span>
                </div>
              ))}
            </div>
            <div className="pt-10 border-t border-gray-100">
              <div 
                className="inline-flex items-center gap-4 cursor-pointer group" 
                onClick={() => setIsModalOpen(true)} 
              >
                <div className="w-14 h-14 bg-red-800 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:bg-red-900 transition-colors">
                  <Contact className="w-6 h-6" />
                </div>
                <div className="bg-red-800 px-6 py-4 rounded-xl shadow-lg group-hover:bg-red-900 transition-all">
                  <p className="text-md font-bold  text-white font-bold tracking-wider">
                  View Tray Menu & Available Dates 
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {isModalOpen && (
        <DownloadMenuModal 
          open={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
        />
      )}
    </section>
  );
}