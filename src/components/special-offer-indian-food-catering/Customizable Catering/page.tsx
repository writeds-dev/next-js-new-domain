"use client"
import React, { useState } from "react";
import Form from "@/shared/form";
import { 
  HiOutlineFire, 
  HiOutlineMap, 
  HiOutlineHeart, 
  HiOutlineUserGroup, 
  HiOutlineSparkles, 
  HiOutlineClipboardCheck,
  HiX 
} from "react-icons/hi";

export default function CustomizableCatering() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const options = [
    {
      title: "Spice-Level Personalization",
      desc: "From mild to bold, every dish can be customized to match your guests’ spice preferences.",
      icon: <HiOutlineFire className="text-2xl" />,
    },
    {
      title: "Regional Indian Menus",
      desc: "Choose from North Indian, South Indian, Gujarati, Fusion, or a curated regional blend.",
      icon: <HiOutlineMap className="text-2xl" />,
    },
    {
      title: "Dietary Accommodations",
      desc: "Vegan, gluten-free, Jain, and Halal options prepared with the same authentic flavors.",
      icon: <HiOutlineHeart className="text-2xl" />,
    },
    {
      title: "Live Stations & Experiences",
      desc: "Interactive chaat stations, dessert counters, and live tandoor grills elevate your event.",
      icon: <HiOutlineSparkles className="text-2xl" />,
    },
    {
      title: "Service Style Flexibility",
      desc: "Buffet, plated, or hybrid service styles designed to suit your event flow.",
      icon: <HiOutlineUserGroup className="text-2xl" />,
    },
    {
      title: "Customized Portions",
      desc: "Tailored serving sizes and quantities based on your specific guest count and needs.",
      icon: <HiOutlineClipboardCheck className="text-2xl" />,
    },
  ];

  return (
    <section className="bg-white py-20 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 gap-8">
          <div className="max-w-3xl text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <span className="w-8 h-[2px] bg-red-600"></span>
              <span className="text-md font-bold text-red-700 uppercase tracking-widest">
                Customizable Catering
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-[1.1]">
              Fully Customizable Catering Packages for Every Event
            </h2>
            <p className="mt-6 text-gray-600 text-lg">
              Every event is different — and your menu should be too. Tabla offers fully flexible 
              Indian restaurant catering prices tailored to your preferences.
            </p>
          </div>
          <div className="flex-shrink-0">
            <button 
              onClick={() => setIsFormOpen(true)}
              className="bg-red-800 text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-red-950 transition-all shadow-lg hover:shadow-red-900/20 cursor-pointer whitespace-nowrap"
            >
              Build Your Catering Package
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
            {options.map((item, i) => (
              <div
                key={i}
                // --- CLICKABLE CARD LOGIC START ---
                onClick={() => setIsFormOpen(true)}
                // --- CLICKABLE CARD LOGIC END ---
                className="group flex items-start gap-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-red-100 transition-all duration-300 cursor-pointer"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-red-800 flex items-center justify-center text-white transition-transform group-hover:scale-110 duration-300">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 group-hover:text-[#8b1d22] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-md mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="text-gray-300 group-hover:text-[#8b1d22] transition-transform group-hover:translate-x-1">
                  →
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 relative h-[500px] mt-12 lg:mt-0">
            <div className="absolute top-0 right-0 w-[85%] h-[320px] rounded-[40px] overflow-hidden shadow-2xl z-0 border-8 border-white">
              <img src="/shared/wedding/lets-make-slide1.webp" alt="Food spread" className="w-full h-full object-cover" />
            </div>
            <div className="absolute bottom-4 left-0 w-[90%] h-[300px] rounded-[40px] overflow-hidden shadow-2xl z-10 border-8 border-white">
              <img src="/shared/wedding/lets-make-slide2.webp" alt="Chef serving" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>

      {/* Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsFormOpen(false)}
          ></div>
          
          <div className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl p-8 z-10">
            <button 
              onClick={() => setIsFormOpen(false)}
              className="absolute top-4 right-4 text-white bg-red-800 hover:bg-red-700 cursor-pointer transition-colors p-2 rounded-full z-20"
            >
              <HiX className="text-xl" />
            </button>
            <Form /> 
          </div>
        </div>
      )}
    </section>
  );
}