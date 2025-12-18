"use client"
import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, MapPin, Users, X } from 'lucide-react';
import Form from '@/shared/appForm';

const WhyChooseTabla = () => {
  const [showForm, setShowForm] = useState(false); 

  const highlights = [
    "USA-wide Indian catering services",
    "Custom menus for all dietary needs",
    "Transparent catering cost & flexible packages",
    "Vegetarian, Vegan, Jain, Halal & Fusion",
    "Buffet, Plated, & Live Stations",
    "Trusted by 10,000+ guests nationwide"
  ];

  return (
    <section className="relative py-10 overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-black text-gray-800 dark:text-white leading-[1.1] mb-6">
            Why Choose Tabla’s 
            <span className="text-red-800"> Indian Catering?</span>
          </h2>
          <p className="text-gray-800 dark:text-white text-xl leading-relaxed">
            Trusted nationwide by families, wedding planners, and corporate teams, 
            <span className="font-bold text-gray-800 dark:text-white"> Tabla </span> 
            is known for delivering authentic Indian catering services at scale — from intimate dinners to 1,000+ guest events.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="relative w-full lg:w-1/2">
            <div className="absolute top-10 right-0 w-72 h-80 border-2 border-orange-500 rounded-3xl hidden md:block"></div>
            <div className="relative z-10 w-11/12">
              <img 
                src="/shared/cateringNationWide.jpg" 
                alt="Indian Wedding Catering" 
                className="rounded-3xl shadow-2xl w-full h-[600px] object-cover"
              />
              <div className="absolute top-1/2 -right-10 transform -translate-y-1/2 z-30">
              </div>
              <div className="absolute bottom-10 -left-6 bg-white p-5 rounded-2xl shadow-2xl flex items-center gap-4 border border-gray-100 z-30">
                <div className="bg-orange-100 p-3 rounded-xl">
                  <Users className="text-orange-600 w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-2xl font-extrabold text-gray-900">10,000+</h4>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Guests Served</p>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/2">
            <div className="mb-10 p-5 bg-white rounded-2xl border-l-4 border-blue-600 flex gap-4 items-center">
                <MapPin className="text-blue-600 flex-shrink-0" />
                <p className="text-gray-800 dark:text-black font-medium text-lg">
                    Serving <span className="text-red-800 font-bold">Orlando, Tampa, Miami, Dallas, Chicago,</span> or anywhere in the USA.
                </p>
            </div>

            <div className="grid sm:grid-cols-1 gap-y-5 mb-10">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-center gap-4 group">
                  <div className="bg-green-500 rounded-full p-1.5 flex-shrink-0 transition-transform group-hover:scale-110">
                    <CheckCircle2 className="text-white w-5 h-5" />
                  </div>
                  <span className="text-gray-800 dark:text-white text-lg">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-gray-100">
              <button 
                onClick={() => setShowForm(true)}
                className="bg-red-800 hover:bg-red-900 cursor-pointer text-white px-12 py-4 rounded-full font-bold text-md md:text-3xl lg:text-xl flex items-center gap-4 transition-all duration-300 shadow-2xl hover:-translate-y-1 group "
              >
                Get Pricing Now
                <div className="bg-white/20 p-1 rounded-full group-hover:rotate-45 transition-transform">
                   <ArrowRight className="w-6 h-6" />
                </div>
              </button>
            </div>
          </div>
        </div>
        {showForm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div 
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowForm(false)}
            ></div>
            <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto z-10">
              <button 
                onClick={() => setShowForm(false)}
                className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors z-20"
              >
                <X className="w-10 h-10 text-white bg-red-800 rounded-full cursor-pointer" />
              </button>
              
              <div className="p-8">
                <Form /> 
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default WhyChooseTabla;