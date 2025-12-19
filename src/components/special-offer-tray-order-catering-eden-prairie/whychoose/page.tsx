"use client"
import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Briefcase, X, Clock,UtensilsCrossed } from 'lucide-react';
import Form from '@/shared/appForm';

const OfficeCateringSection = () => {
  const [showForm, setShowForm] = useState(false);

  const stats = [
    { title: "Easy to Share", desc: "Convenient catering trays", icon: <UtensilsCrossed className="w-8 h-8 text-blue-500" /> },
    { title: "Minimal Setup", desc: "Ready for your team to enjoy", icon: <Briefcase className="w-8 h-8 text-blue-500" /> },
    { title: "Hot & On-Time", desc: "Strict adherence to schedule", icon: <Clock className="w-8 h-8 text-blue-500" /> },
  ];

  return (
    <section className="relative py-20  overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow flex items-center gap-6 border border-gray-100">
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
                <span className=" font-bold uppercase tracking-widest text-sm">Corporate Excellence</span>
                <div className="h-[2px] w-8 bg-blue-500"></div>
              </div>

              <h2 className="text-4xl md:text-6xl font-black text-black dark:text-white leading-[1.1] mb-6">
                Perfect for <br />
                <span className="text-red-700">Office Catering</span>
              </h2>

              <p className="text-gray-600 dark:text-white text-lg leading-relaxed mb-8">
                Planning a work lunch or meeting in <span className="font-bold text-gray-900 dark:text-white">Eden Prairie</span>? Tabla’s tray order catering keeps everyone happy — without disrupting your schedule.
              </p>

              <div className="space-y-4 mb-10">
                {["Flavorful & Professional", "Loved by diverse teams", "Delivered hot and on time"].map((text, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="text-red-800 text-white w-5 h-5" />
                    <span className="text-gray-700 dark:text-white font-medium">{text}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setShowForm(true)}
                className="bg-red-800  cursor-pointer text-white px-10 py-4 rounded-lg font-bold text-lg transition-all  uppercase flex items-center gap-3"
              >
                Order Office Catering Trays
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="relative w-full lg:w-1/2 min-h-[500px]">
            {/* Background Shape */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-orange-100 rounded-full blur-3xl opacity-50"></div>

            {/* Main Image */}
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
            <div className="absolute top-10 left-10 w-4 h-4 bg-orange-400 rounded-full"></div>
            <div className="absolute bottom-20 right-20 w-6 h-6 bg-blue-400 rounded-full opacity-50"></div>
          </div>
        </div>
        {showForm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-blue-950/40 backdrop-blur-sm" onClick={() => setShowForm(false)}></div>
            <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto z-10">
              <button onClick={() => setShowForm(false)} className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full">
                <X className="w-8 h-8 text-red-600" />
              </button>
              <div className="p-8"><Form /></div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default OfficeCateringSection;