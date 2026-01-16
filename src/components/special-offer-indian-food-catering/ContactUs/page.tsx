"use client";

import { useState } from "react";
import { MapPin, Globe, X, ArrowRight } from "lucide-react";
import Form from "@/shared/adForm";

export default function NationwideCateringSimple() {
  const [openForm, setOpenForm] = useState(false);

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* --- Video Section (Left) - NOW SQUARE --- */}
          <div className="relative order-2 lg:order-1 flex items-center justify-center">
            <div className="relative w-full max-w-[550px] aspect-square overflow-hidden rounded-3xl shadow-2xl bg-black border-4 border-white ring-1 ring-gray-200">
              <iframe
                src="https://player.cloudinary.com/embed/?cloud_name=dwknkshdi&public_id=Catering_ad_01_1_uyai5o&autoplay=true&muted=true&loop=true"
                width="100%"
                height="100%"
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
                frameBorder="0"
                className="block object-cover"
              ></iframe>
            </div>

            {/* Decorative Element behind video (Optional aesthetic touch) */}
            <div className="absolute -z-10 top-10 -left-10 w-full h-full bg-red-100/50 rounded-full blur-3xl opacity-60"></div>
          </div>

          {/* --- Content Section (Right) --- */}
          <div className="flex flex-col order-1 lg:order-2">
            
            {/* Heading */}
            <div className="mb-8">
              <div className="inline-block px-4 py-1.5 mb-4 rounded-full bg-red-100 text-red-700 font-semibold text-sm tracking-wide">
                PREMIUM CATERING SERVICES
              </div>
              <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-[1.15] mb-6">
                Authentic Indian Cuisine <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-700 to-red-900">
                  Delivered Nationwide.
                </span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                Whether it's a beachside wedding in Florida or a corporate gala in Chicago, 
                Tabla Catering brings the rich, authentic taste of India directly to your venue.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              {/* Item 1 */}
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-700 mb-3">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">Florida Coverage</h3>
                <p className="text-sm text-gray-600">
                  Orlando, Tampa, Miami, Jacksonville & more.
                </p>
              </div>

              {/* Item 2 */}
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-700 mb-3">
                  <Globe className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">Nationwide Events</h3>
                <p className="text-sm text-gray-600">
                  Available for large events in all major US cities.
                </p>
              </div>
            </div>

            {/* Action Button */}
            <div>
              <button
                onClick={() => setOpenForm(true)}
                className="group inline-flex items-center justify-center gap-3 bg-red-700 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-red-700/30 transition-all hover:bg-red-800 hover:scale-[1.02] active:scale-95"
              >
                Check Availability
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* --- Popup Modal --- */}
      {openForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
            onClick={() => setOpenForm(false)}
          />
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-2 animate-in fade-in zoom-in duration-200">
            <div className="bg-white rounded-2xl p-6 md:p-8 max-h-[85vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-900">Request A Quote</h3>
                <button
                    onClick={() => setOpenForm(false)}
                    className="p-2 rounded-full hover:bg-gray-100 text-gray-500 hover:text-red-700 transition"
                >
                    <X className="w-5 h-5" />
                </button>
                </div>
                
                <Form />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}