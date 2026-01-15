"use client"
import React, { useState } from 'react';
import { Send, Utensils, Sparkles, CheckCircle2, Calendar, X } from 'lucide-react';
import Form from '@/shared/adForm';

const Professionalcatering = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const steps = [
    {
      title: "Share your event details ",
      desc: "Tell us about your event type and guest count.",
      icon: <Send className="w-6 h-6 text-red-800" />,
    },
    {
      title: "Select your catering style & menu",
      desc: "Choose your favorite menu and catering style.",
      icon: <Utensils className="w-6 h-6 text-red-800" />,
    },
    {
      title: "We prepare everything fresh",
      desc: "Our expert chefs prepare everything from scratch.",
      icon: <Sparkles className="w-6 h-6 text-red-800" />,
    },
    {
      title: "Your event runs smoothly ",
      desc: "Relax and enjoy while we handle the service.",
      icon: <CheckCircle2 className="w-6 h-6 text-red-800" />,
    },
  ];

  return (
    <section className="bg-slate-50 py-24 px-6 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-20">
          <h2 className="text-xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            Professional Indian Catering Near You <br className="hidden md:block" /> 
            <span className="text-red-800">Without the Hassle.</span>
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">
          We’ve simplified booking Indian catering services near me so you can focus on your event.
          </p>
        </div>

        {/* Simplified Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {steps.map((step, index) => (
            <div key={index} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow relative">
              <div className="bg-red-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
                {step.icon}
              </div>
              <h3 className="text-md font-bold text-slate-900 mb-2">{step.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
              
              {/* Connector for desktop */}
              {index !== steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-[1px] bg-slate-200 z-10"></div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Card */}
        <div className="bg-white  p-8 md:p-12 border border-red-100 shadow-xl shadow-red-900/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6 text-left">
            <div className="bg-red-800 p-4 rounded-2xl hidden sm:block">
              <Calendar className="w-8 h-8 text-white" />
            </div>
            <div>
              <h4 className="text-2xl font-bold text-slate-900 mb-2">Check Date Availability Now</h4>
              <p className="text-slate-500">Popular Orlando dates fill fast — especially weekends.</p>
            </div>
          </div>
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="w-full md:w-auto bg-red-800 text-sm sm:text-xl md:text-xl lg:text-sm text-white font-bold px-10 py-5 rounded-2xl hover:bg-red-900 transition-all transform hover:-translate-y-1 active:scale-95 shadow-lg shadow-red-900/20"
          >
         Check Date Availability Now 
          </button>
        </div>
      </div>

      {/* --- POPUP MODAL --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" 
            onClick={() => setIsModalOpen(false)}
          ></div>
          
          <div className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto z-10 animate-in fade-in zoom-in duration-300">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 p-2 bg-red-800 cursor-pointer hover:bg-red-800 hover:text-white rounded-full transition-all"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="p-8 md:p-12">
              <Form />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Professionalcatering;