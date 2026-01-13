"use client"
import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, MapPin, Users, X } from 'lucide-react';
import Form from '@/shared/appForm';
const WhyChooseTabla = () => {
  const [showForm, setShowForm] = useState(false);

  const highlights = [
    "USA-wide Indian catering services",
    "Custom menus for all dietary needs",
    "Transparent Indian food catering cost & flexible packages",
    "Vegetarian, vegan, Jain, Halal, Indo-Chinese & fusion menus",
    "Buffet, plated, live stations & full-service catering",
    "Trusted by 10,000+ guests nationwide"
  ];

  return (
    <section className="relative py-8 sm:py-12 lg:py-16 overflow-hidden bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header Section */}
        <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black text-gray-800 leading-tight mb-4 sm:mb-6 px-2">
            Why Choose Tabla&apos;s{' '}
            <span className="text-red-800 block sm:inline mt-1 sm:mt-0">Indian Catering?</span>
          </h2>
          <p className="text-gray-700 text-base sm:text-lg lg:text-xl leading-relaxed px-2 sm:px-4">
            Trusted nationwide by families, wedding planners, and corporate teams,{' '}
            <span className="font-bold text-gray-900">Tabla</span> is known for delivering authentic Indian catering services at scale — from intimate dinners to 1,000+ guest events. Whether you&apos;re hosting in Orlando, Miami, Tampa, Gainesville, Jacksonville, Daytona Beach, Fort Lauderdale, Oviedo, Winter Park, Lake Nona, Clermont, Kissimmee, or anywhere in the USA, our catering team brings restaurant-quality Indian cuisine directly to your venue.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="flex flex-col lg:flex-row items-center gap-8 sm:gap-12 lg:gap-16">
          {/* Image Section */}
          <div className="relative w-full lg:w-1/2 px-4 sm:px-0">
            {/* Decorative Border - Hidden on mobile, visible on md+ */}
            <div className="absolute top-6 sm:top-8 lg:top-10 right-4 sm:right-8 lg:right-0 w-48 h-56 sm:w-60 sm:h-72 lg:w-72 lg:h-80 border-2 border-orange-500 rounded-2xl sm:rounded-3xl hidden md:block z-0"></div>
            {/* open */}
            {/* Main Image Container */}
            <div className="relative z-10 w-full">
              <img
                src="/shared/ADpage/2.webp"
                alt="Indian Wedding Catering"
                className="rounded-2xl sm:rounded-3xl shadow-2xl w-full h-64 sm:h-96 lg:h-[500px] xl:h-[600px] object-cover"
              />

              {/* Stats Badge - Repositioned for mobile */}
              <div className="absolute bottom-4 left-4 sm:bottom-6 sm:-left-4 lg:bottom-10 lg:-left-6 bg-white p-3 sm:p-4 lg:p-5 rounded-xl sm:rounded-2xl shadow-2xl flex items-center gap-3 sm:gap-4 border border-gray-100 z-30 max-w-[calc(100%-2rem)] sm:max-w-none">
                <div className="bg-orange-100 p-2 sm:p-3 rounded-lg sm:rounded-xl flex-shrink-0">
                  <Users className="text-orange-600 w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" />
                </div>
                <div>
                  <h4 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-gray-900">10,000+</h4>
                  <p className="text-xs sm:text-sm text-gray-500 font-bold uppercase tracking-wider">Guests Served</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="w-full lg:w-1/2 px-4 sm:px-0">
            {/* Location Banner */}
            <div className="mb-6 sm:mb-8 lg:mb-10 p-4 sm:p-5 bg-white rounded-xl sm:rounded-2xl border-l-4 border-blue-600 flex gap-3 sm:gap-4 items-start sm:items-center shadow-md">
              <MapPin className="text-blue-600 flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 mt-0.5 sm:mt-0" />
              <p className="text-gray-800 font-medium text-sm sm:text-base lg:text-md leading-snug">
                Serving <span className="text-red-800 font-bold">Orlando, Miami, Tampa, Gainesville, Jacksonville, Daytona Beach, Fort Lauderdale, Oviedo, Winter Park, Lake Nona, Clermont, Kissimmee</span> or anywhere in the USA. Our catering team brings restaurant-quality Indian cuisine directly to your venue.
              </p>
            </div>

            {/* Highlights List */}
            <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:gap-5 mb-6 sm:mb-8 lg:mb-10">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-start sm:items-center gap-3 sm:gap-4 group">
                  <div className="bg-green-500 rounded-full p-1.5 flex-shrink-0 transition-transform group-hover:scale-110 mt-0.5 sm:mt-0">
                    <CheckCircle2 className="text-white w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <span className="text-gray-800 text-sm sm:text-base lg:text-lg leading-snug">{item}</span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="pt-6 sm:pt-8 border-t border-gray-200">
              <button
                onClick={() => setShowForm(true)}
                className="w-full sm:w-auto bg-red-800 hover:bg-red-900 text-white px-6 sm:px-8 lg:px-12 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg lg:text-xl flex items-center justify-center gap-3 sm:gap-4 transition-all duration-300 cursor-pointer shadow-xl hover:shadow-2xl hover:-translate-y-1 group mx-auto"
              >
                Get Pricing Now
                <div className="bg-white/20 p-1 rounded-full group-hover:rotate-45 transition-transform">
                  <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Modal Placeholder */}
        {showForm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowForm(false)}
            ></div>

            {/* Modal Content */}
            <div className="relative bg-white rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto z-10">
              {/* Close Button */}
              <button
                onClick={() => setShowForm(false)}
                className="absolute top-1 right-2 sm:top-6 sm:right-6 p-2 hover:bg-gray-100 rounded-full transition-colors z-20 bg-white shadow-md"
                aria-label="Close form"
              >
                <X className="w-6 h-6 sm:w-8 sm:h-8 text-red-800" />
              </button>
              <div className='p-5'>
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