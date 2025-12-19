"use client";

import { useState } from "react";
import { MapPin, Globe, Rocket, X } from "lucide-react";
import Form from "@/shared/appForm";

export default function NationwideCateringAlt() {
  const [openForm, setOpenForm] = useState(false);

  return (
    <section className="relative py-12 sm:py-16 md:py-20 bg-[#f9fafb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header Section */}
        <div className="max-w-3xl mb-10 sm:mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight leading-tight sm:leading-[1.1]">
            Nationwide <span className="text-red-700">Indian</span> <br />
            Catering <span className="text-gray-900 text-2xl sm:text-3xl md:text-5xl lg:text-6xl">USA-Wide</span>
          </h2>
          <p className="mt-4 sm:mt-5 md:mt-6 text-base sm:text-lg md:text-xl text-gray-600 font-medium leading-relaxed">
            From Florida to major U.S. cities, Tabla Catering delivers authentic 
            restaurant-quality Indian cuisine to premium events.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-16 items-center">
          
          {/* Content side (Cards) */}
          <div className="space-y-4 sm:space-y-5 md:space-y-6">
            {[
              {
                icon: <MapPin className="text-red-700 w-5 h-5 sm:w-6 sm:h-6" />,
                title: "Florida Coverage",
                desc: "Orlando, Tampa, Miami, Jacksonville, Gainesville, Daytona, Kissimmee, & Fort Lauderdale."
              },
              {
                icon: <Globe className="text-red-700 w-5 h-5 sm:w-6 sm:h-6" />,
                title: "Major Cities",
                desc: "Dallas, Chicago, and other major metropolitan areas across the U.S."
              },
              {
                icon: <Rocket className="text-red-700 w-5 h-5 sm:w-6 sm:h-6" />,
                title: "Logistics Excellence",
                desc: "We manage travel and setup to deliver seamless catering anywhere in the country."
              }
            ].map((item, i) => (
              <div 
                key={i} 
                onClick={() => setOpenForm(true)}
                className="group flex gap-3 sm:gap-4 md:gap-5 p-4 sm:p-5 rounded-xl sm:rounded-2xl border border-transparent transition-all duration-300 cursor-pointer hover:bg-white hover:shadow-xl hover:shadow-gray-200/50 hover:border-gray-100 active:scale-[0.98]"
              >
                <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-red-50 flex items-center justify-center transition group-hover:text-white text-red-700">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-base sm:text-lg md:text-xl text-gray-900 mb-1 group-hover:text-red-700 transition-colors leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}

            {/* CTA Button */}
            <div className="pt-2 sm:pt-3 md:pt-4">
              <button
                onClick={() => setOpenForm(true)}
                className="group relative inline-flex items-center justify-center gap-2 sm:gap-3 bg-red-700 px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 rounded-lg cursor-pointer text-white transition-all active:scale-95 shadow-lg shadow-red-200 w-full sm:w-auto text-sm sm:text-base font-medium"
              >
                Check availability in your city
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </button>
            </div>
          </div>

          {/* Image side */}
          <div className="relative mt-8 lg:mt-0">
            <div className="absolute -top-6 sm:-top-8 md:-top-10 -right-6 sm:-right-8 md:-right-10 w-40 h-40 sm:w-52 sm:h-52 md:w-64 md:h-64 bg-red-100 rounded-full blur-3xl opacity-50 -z-10" />
            <div className="relative rounded-3xl sm:rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl transition-transform duration-500 hover:scale-[1.01]">
              <img
                src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=700&fit=crop"
                alt="Indian catering spread"
                className="object-cover w-full h-[350px] sm:h-[400px] md:h-[500px] lg:h-[600px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
          </div>

        </div>
      </div>

      {/* Modal / Form Overlay */}
      {openForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4">
          <div 
            className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
            onClick={() => setOpenForm(false)}
          />
          <div className="relative w-full max-w-xl rounded-2xl sm:rounded-3xl bg-white p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in duration-300">
            <button
              onClick={() => setOpenForm(false)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 p-1.5 sm:p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-red-700 transition cursor-pointer"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <div className="mb-4 sm:mb-6">
              <div className="text-center text-gray-500 py-4"><Form/></div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}