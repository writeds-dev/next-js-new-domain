"use client";

import { useState, useEffect } from "react";
import { ArrowRight, UtensilsCrossed, X } from "lucide-react";
// Shared form import
import Form from "@/shared/appForm";

export default function EdenPrairieCTA() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Background scroll prevent karne ke liye
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [isModalOpen]);

  return (
    <section className="py-20 px-6 bg-white relative">
      <div className="max-w-4xl mx-auto text-center">
        {/* Icon Section */}
        <div className="flex justify-center mb-6">
          <div className="p-3 bg-gray-100 rounded-full">
            <UtensilsCrossed className="w-8 h-8 text-red-800" />
          </div>
        </div>

        {/* Heading Section */}
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
          Order Indian Food Tray Catering in <span className="text-red-800">Eden Prairie Today</span>
        </h2>

        {/* Text Section */}
        <p className="text-gray-700 text-lg md:text-xl max-w-2xl mx-auto mb-4">
          Skip the stress. Serve something everyone loves.
        </p>

        <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto mb-10">
          Tabla&apos;s <span className="text-gray-900 font-medium">Indian food tray order in Eden Prairie</span> brings
          restaurant-quality flavor straight to your table — fast, fresh, and hassle-free.
        </p>

        {/* CTA Button triggers the Pop-up */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="group bg-red-800 cursor-pointer hover:bg-red-900 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 inline-flex items-center gap-2 shadow-lg"
        >
          Request the Tray Order Menu & Availability Now
          <ArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={20} />
        </button>
      </div>

      {/* --- FORM POP-UP MODAL --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop/Overlay */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
            onClick={() => setIsModalOpen(false)}
          ></div>
          
          {/* Modal Container */}
          <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto z-10 animate-in fade-in zoom-in duration-300">
            {/* Close Button */}
            <button 
              onClick={() => setIsModalOpen(false)} 
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full z-20"
            >
              <X className="w-8 h-8 text-red-600" />
            </button>

            {/* Rendered Shared Form */}
            <div className="p-8">
              <Form />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}