"use client"
import React, { useState } from 'react';
import { Building2, Key, ShieldCheck, Warehouse, Dumbbell, MapPin, X } from 'lucide-react';
import Form from '@/shared/appForm';

const Servingarea = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleModal = () => setIsOpen(!isOpen);

  const items = [
    { title: "Downtown Orlando", icon: <Building2 className="w-12 h-12" />, dark: true },
    { title: "Lake Nona", icon: <Key className="w-12 h-12" />, dark: false },
    { title: "Winter Park", icon: <ShieldCheck className="w-12 h-12" />, dark: false },
    { title: "Oviedo", icon: <Warehouse className="w-12 h-12" />, dark: true },
    { title: "Surrounding metro areas", icon: <Dumbbell className="w-12 h-12" />, dark: false },
    { title: "Good Location", icon: <MapPin className="w-12 h-12" />, dark: true },
  ];

  return (
    <section className="bg-white py-24 px-6 font-serif relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          
          {/* Main Title Card */}
          <div className="lg:col-span-2 flex flex-col justify-center pr-10 mb-10 lg:mb-0">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-[1px] bg-[#A66E5A]"></span>
              <span className="text-red-800 text-xs font-bold uppercase tracking-widest">orlando Services</span>
            </div>
            <h2 className="text-5xl lg:text-6xl text-slate-900 leading-tight mb-4">
              Serving Orlando & 
            </h2>
            <p className="text-red-800 text-5xl italic font-light">
              Nearby Areas
            </p>
          </div>

          {/* Amenities Grid Items */}
          {items.map((item, idx) => (
            <div 
              key={idx}
              className={`p-10 min-h-[300px] flex flex-col justify-between transition-transform hover:-translate-y-2 duration-300 border shadow-sm rounded-sm group
                ${item.dark ? 'bg-red-800 text-white border-red-800' : 'bg-white text-slate-900 border-gray-100'}`}
            >
              <div>
                <h4 className="text-2xl mb-4 leading-tight">{item.title}</h4>
                <p className={`text-md leading-relaxed opacity-80 font-sans`}>
                  Searching for the best Indian catering near me? Tabla proudly serves
                </p>
              </div>
              <div className={`flex justify-end transition-opacity duration-300 ${item.dark ? 'opacity-40' : 'opacity-20'} group-hover:opacity-100`}>
                {item.icon}
              </div>
            </div>
          ))}
        </div>

        {/* Action Button */}
        <div className='flex justify-center'>
          <button 
            onClick={toggleModal}
            className='bg-red-800 text-white px-8 py-4 font-bold  tracking-wider hover:bg-red-900 transition-all shadow-lg active:scale-95 cursor-pointer'
          >
            Find Indian Catering Near Your Location  
          </button>
        </div>
      </div>

      {/* --- POPUP MODAL --- */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
            onClick={toggleModal}
          ></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto z-10 animate-in fade-in zoom-in duration-300">
            <button 
              onClick={toggleModal}
              className="absolute top-5 right-5 p-2 bg-red-800 cursor-pointer hover:bg-red-800 hover:text-white rounded-full transition-all z-20"
            >
              <X className="w-5 h-5" />
            </button>
            
            {/* Form Content */}
            <div className="p-8 sm:p-12 font-sans">
              <Form />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Servingarea;