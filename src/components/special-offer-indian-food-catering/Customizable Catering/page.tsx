"use client"
import React, { useState } from "react";
import { 
  Flame, 
  Map, 
  Heart, 
  Users, 
  Sparkles, 
  ClipboardCheck,
  X 
} from "lucide-react";
import Form from "@/shared/appForm";

export default function CustomizableCatering() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const options = [
    {
      title: "Spice-Level Personalization",
      icon: <Flame className="w-5 h-5 sm:w-6 sm:h-6" />,
    },
    {
      title: "Regional Indian Menus",
      icon: <Map className="w-5 h-5 sm:w-6 sm:h-6" />,
    },
    {
      title: "Dietary Accommodations",
      icon: <Heart className="w-5 h-5 sm:w-6 sm:h-6" />,
    },
    {
      title: "Live Stations & Experiences",
      icon: <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />,
    },
    {
      title: "Service Style Flexibility",
      icon: <Users className="w-5 h-5 sm:w-6 sm:h-6" />,
    },
    {
      title: "Customized Portions",
      icon: <ClipboardCheck className="w-5 h-5 sm:w-6 sm:h-6" />,
    },
  ];

  return (
    <section className="bg-white py-12 sm:py-16 md:py-20 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-10 sm:mb-12 md:mb-16 gap-6 sm:gap-8">
          <div className="max-w-3xl text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 sm:gap-3 mb-3 sm:mb-4">
              <span className="w-6 sm:w-8 h-[2px] bg-red-600"></span>
              <span className="text-xs sm:text-sm md:text-base font-bold text-red-700 uppercase tracking-wider sm:tracking-widest">
                Customizable Catering
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 leading-tight sm:leading-[1.1] px-2 sm:px-0">
              Fully Customizable Catering Packages for Every Event
            </h2>
            <p className="mt-4 sm:mt-5 md:mt-6 text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed px-2 sm:px-0">
              Every event is different — and your menu should be too. Tabla offers fully flexible Indian restaurant catering prices tailored to your guest count, event style, and cuisine preferences. 
            </p>
          </div>
          <div className="flex-shrink-0 w-full sm:w-auto">
            <button 
              onClick={() => setIsFormOpen(true)}
              className="bg-red-800 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-sm sm:text-base flex items-center justify-center gap-2 hover:bg-red-950 transition-all shadow-lg hover:shadow-red-900/20 cursor-pointer whitespace-nowrap w-full sm:w-auto"
            >
              Build Your Catering Package
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 md:gap-12 items-center">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {options.map((item, i) => (
              <div
                key={i}
                onClick={() => setIsFormOpen(true)}
                className="group flex items-start gap-3 sm:gap-4 p-4 sm:p-5 bg-white rounded-xl sm:rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-red-100 transition-all duration-300 cursor-pointer"
              >
                <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-red-800 flex items-center justify-center text-white transition-transform group-hover:scale-110 duration-300">
                  {item.icon}
                </div>
                <div className="flex-1 ">
                  <h3 className="font-bold text-sm sm:text-base text-gray-900 group-hover:text-[#8b1d22] transition-colors text-center leading-tight">
                    {item.title}
                  </h3>
                </div>
                <div className="text-gray-300 group-hover:text-[#8b1d22] transition-transform group-hover:translate-x-1 text-lg sm:text-xl flex-shrink-0">
                  →
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 relative h-[400px] sm:h-[450px] md:h-[500px] mt-8 sm:mt-10 lg:mt-0">
            <div className="absolute top-0 right-0 sm:right-4 md:right-0 w-[85%] h-[250px] sm:h-[280px] md:h-[320px] rounded-3xl sm:rounded-[40px] overflow-hidden shadow-2xl z-0 border-4 sm:border-6 md:border-8 border-white">
              <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=600&fit=crop" alt="Food spread" className="w-full h-full object-cover" />
            </div>
            <div className="absolute bottom-0 sm:bottom-4 left-0 sm:left-4 md:left-0 w-[90%] h-[230px] sm:h-[270px] md:h-[300px] rounded-3xl sm:rounded-[40px] overflow-hidden shadow-2xl z-10 border-4 sm:border-6 md:border-8 border-white">
              <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop" alt="Chef serving" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>

      {/* Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsFormOpen(false)}
          ></div>
          
          <div className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 z-10">
            <button 
              onClick={() => setIsFormOpen(false)}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 text-white bg-red-800 hover:bg-red-700 cursor-pointer transition-colors p-2 rounded-full z-20"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <div className="text-center text-gray-500 py-8"><Form/></div>
          </div>
        </div>
      )}
    </section>
  );
}