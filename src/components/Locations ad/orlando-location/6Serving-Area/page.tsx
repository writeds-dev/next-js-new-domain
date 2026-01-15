"use client"
import React, { useState } from 'react';
import { Building2, Key, ShieldCheck, Warehouse, Dumbbell, MapPin, X, ArrowRight } from 'lucide-react';
import Form from '@/shared/adForm';

const ServingAreaModern = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleModal = () => setIsOpen(!isOpen);

  const items = [
    {
      title: "Downtown Orlando",
      icon: <Building2 className="w-10 h-10" />,
      dark: true,
      desc: "Perfect for corporate events and upscale gatherings. Delivering polished Indian catering for Orlando’s fast-paced business scene."
    },
    {
      title: "Lake Nona",
      icon: <Key className="w-10 h-10" />,
      dark: false,
      desc: "Ideal for modern communities and medical campuses. Focusing on fresh flavors, clean presentation, and seamless execution."
    },
    {
      title: "Winter Park",
      icon: <ShieldCheck className="w-10 h-10" />,
      dark: false,
      desc: "A favorite for elegant parties and cultural events. Complementing Winter Park’s refined vibe with thoughtfully crafted cuisine."
    },
    {
      title: "Oviedo",
      icon: <Warehouse className="w-10 h-10" />,
      dark: true,
      desc: "Great for family celebrations and community events. Bringing comforting, crowd-pleasing Indian catering Oviedo trusts."
    },
    {
      title: "Metro Areas",
      icon: <Dumbbell className="w-10 h-10" />,
      dark: false,
      desc: "From Kissimmee to Altamonte, we bring premium Indian catering to every corner of the Greater Orlando area."
    },
    {
      title: "Your Location",
      icon: <MapPin className="w-10 h-10" />,
      dark: true,
      desc: "We love to travel. We bring our signature tandoors and spices directly to your specific venue or doorstep."
    },
  ];

  return (
    <section className="bg-slate-50 py-20 px-6 font-sans relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-12 md:flex justify-between items-end">
          <div className="max-w-2xl">
            <span className="text-red-800 font-bold tracking-widest text-sm uppercase block mb-3">
               — Local Catering Experts
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-slate-900 leading-[1.1]">
              Serving Orlando & <br/> <span className=" text-slate-500">Surrounding Areas</span>
            </h2>
          </div>
          <div className="hidden md:block">
             <button onClick={toggleModal} className="flex items-center bg-red-800 p-4 gap-2 text-white rounded-full font-bold hover:gap-4 transition-all">
                Check Availability <ArrowRight size={20}/>
             </button>
          </div>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {items.map((item, idx) => (
            <div
              key={idx}
              className={`group relative p-8 rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between min-h-[280px] overflow-hidden
                ${item.dark 
                  ? 'bg-gradient-to-br from-red-900 to-red-800 text-white shadow-lg shadow-red-900/20' 
                  : 'bg-white text-slate-900 border border-slate-100 shadow-sm'
                }`}
            >
              {/* Background Decor for Dark Cards */}
              {item.dark && (
                 <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-700"></div>
              )}

              <div className="relative z-10">
                <div className={`mb-6 inline-flex p-3 rounded-2xl ${item.dark ? 'bg-white/10 text-white' : 'bg-red-50 text-red-800'}`}>
                    {item.icon}
                </div>
                <h4 className="text-2xl font-bold mb-3">{item.title}</h4>
                <p className={`text-base leading-relaxed ${item.dark ? 'text-red-100' : 'text-slate-500'}`}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Button */}
        <div className="md:hidden mt-8 text-center">
            <button
                onClick={toggleModal}
                className="w-full bg-red-800 text-white py-4 rounded-xl font-bold shadow-lg"
            >
                Find Catering Near You
            </button>
        </div>

      </div>

      {/* Modal Logic (Same as before) */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in duration-300">
            <button onClick={toggleModal} className="absolute top-4 right-4 p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-all">
              <X className="w-5 h-5 text-slate-800" />
            </button>
            <div className="p-8"><Form /></div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ServingAreaModern;