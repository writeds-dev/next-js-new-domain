"use client";

import { useState } from "react";
import { MapPin, Globe, X, ArrowRight } from "lucide-react";
import Form from "@/shared/adForm";

export default function NationwideCateringSimple() {
  const [openForm, setOpenForm] = useState(false);

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* --- Image Section (Left) --- */}
          <div className="relative order-2 lg:order-1 h-full min-h-[300px] lg:min-h-[500px]">
            <div className="relative h-full w-full overflow-hidden rounded-2xl bg-gray-100">
              <img
                src="/shared/locations/jacksonville/lets-make-large2.webp"
                alt="Nationwide Indian Catering"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              {/* Subtle Overlay */}
              <div className="absolute inset-0 bg-black/10" />
            </div>
          </div>

          {/* --- Content Section (Right) --- */}
          <div className="flex flex-col order-1 lg:order-2">
            
            {/* Heading */}
            <div className="mb-8">
              <h2 className="text-3xl md:text-4xl lg:text-4xl font-bold text-gray-900 tracking-tight leading-tight mb-4">
                Authentic Indian Catering <br />
                <span className="text-red-700">Available Nationwide.</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                From intimate gatherings in Florida to grand weddings in major U.S. cities, 
                Tabla Catering brings restaurant-quality cuisine to your doorstep.
              </p>
            </div>

            {/* Simple List Layout */}
            <div className="space-y-8 mb-10">
              {/* Item 1 */}
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-700">
                    <MapPin className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Florida Coverage</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Serving all major regions including Orlando, Tampa, Miami, Jacksonville, 
                    Gainesville, Daytona, and Fort Lauderdale.
                  </p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-700">
                    <Globe className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Major US Cities</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Available for large events in Fort Worth, Schaumburg, Richmond, 
                    Eden Prairie, The Colony, and other metropolitan hubs.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div>
              <button
                onClick={() => setOpenForm(true)}
                className="inline-flex items-center justify-center gap-2 bg-red-700 text-white px-8 py-4 rounded-lg font-semibold text-base transition-all hover:bg-red-800 hover:gap-3 active:transform active:scale-95"
              >
                Check Availability
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* --- Simple Modal --- */}
      {openForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setOpenForm(false)}
          />
          <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl p-6 md:p-8 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-900">Check Availability</h3>
              <button
                onClick={() => setOpenForm(false)}
                className="p-2 rounded-full hover:bg-gray-100 text-gray-500 hover:text-red-700 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="max-h-[70vh] overflow-y-auto">
                <Form />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}