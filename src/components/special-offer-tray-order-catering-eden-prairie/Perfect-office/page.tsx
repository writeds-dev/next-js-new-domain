"use client"
import React, { useState, useEffect } from 'react';
import { ArrowRight, CheckCircle2, Briefcase, Clock, UtensilsCrossed } from 'lucide-react';
import DownloadMenuModal from "../Tray-Order-Download-Menu/Page";

const OfficeCateringSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Background scroll prevent karne ke liye (Same as your working component)
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isModalOpen]);

  const stats = [
    { title: "Easy to Share", desc: "Convenient catering trays", icon: <UtensilsCrossed className="w-8 h-8 text-blue-500" /> },
    { title: "Minimal Setup", desc: "Ready for your team to enjoy", icon: <Briefcase className="w-8 h-8 text-blue-500" /> },
    { title: "Hot & On-Time", desc: "Strict adherence to schedule", icon: <Clock className="w-8 h-8 text-blue-500" /> },
  ];

  return (
    <section className="relative py-20 overflow-hidden bg-black">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all flex items-center gap-6 border border-gray-100">
              <div className="bg-blue-50 p-4 rounded-full flex-shrink-0">
                {stat.icon}
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-900">{stat.title}</h4>
                <p className="text-gray-500 text-sm">{stat.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2">
            <div className="relative mb-8">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-[2px] w-8 bg-blue-500"></div>
                <span className="font-bold uppercase tracking-widest text-sm text-white">Corporate Excellence</span>
                <div className="h-[2px] w-8 bg-blue-500"></div>
              </div>

              <h2 className="text-4xl md:text-6xl font-black text-black leading-[1.1] mb-6">
                Perfect for <br />
                <span className="text-red-700">Office Catering</span>
              </h2>

              <p className="text-white text-lg leading-relaxed mb-8">
                Planning a work lunch or meeting? Our office catering tray order in Eden Prairie is a favorite among teams who want something flavorful, filling, and professional. 
              </p>

              <div className="space-y-4 mb-10">
                {["Flavorful & Professional", "Loved by diverse teams", "Delivered hot and on time"].map((text, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="text-red-800 w-5 h-5" />
                    <span className="text-white font-medium">{text}</span>
                  </div>
                ))}
              </div>

              <p className='mb-5 text-white'>From small meetings to company-wide lunches, Tabla’s tray order catering keeps everyone happy.</p>
              
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-red-800 cursor-pointer text-white px-10 py-4 rounded-lg font-bold text-lg transition-all uppercase flex items-center gap-3 hover:bg-red-900"
              >
                Browse Office Catering Tray Menu 
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Visual Side */}
          <div className="relative w-full lg:w-1/2 min-h-[500px]">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-orange-100 rounded-full blur-3xl opacity-50"></div>
            <div className="relative z-10 flex justify-center">
              <img
                src="/shared/tray/tailored.webp"
                alt="Main Catering"
                className="w-80 h-[450px] object-cover rounded-[60px] border-8 border-white shadow-2xl rotate-[-3deg]"
              />
              <img
                src="/shared/tray/why-choose1.webp"
                alt="Food detail"
                className="absolute bottom-0 left-0 w-48 h-48 object-cover rounded-[40px] border-8 border-white shadow-xl rotate-[6deg]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* --- SAME MODAL IMPLEMENTATION --- */}
      {isModalOpen && (
        <DownloadMenuModal 
          open={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
        />
      )}
    </section>
  );
};

export default OfficeCateringSection;