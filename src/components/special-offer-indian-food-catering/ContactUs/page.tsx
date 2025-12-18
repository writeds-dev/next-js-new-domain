"use client";

import { useState } from "react";
import Image from "next/image";
import Form from "@/shared/appForm";

export default function NationwideCateringAlt() {
  const [openForm, setOpenForm] = useState(false);

  return (
    <section className="relative py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Top Header */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
            Nationwide <span className="text-red-700">Indian</span> Catering (USA-Wide)
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            From Florida to major U.S. cities, Tabla Catering delivers authentic
            restaurant-quality Indian cuisine to events nationwide.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          {/* Left Content */}
          <div className="lg:col-span-1 space-y-6">
            {[
              {
                title: "Florida Coverage",
                desc: "Orlando, Tampa, Miami, Jacksonville, Gainesville, Daytona Beach, Kissimmee, Winter Park, Lake Nona, Oviedo, Clearwater Beach & Fort Lauderdale."
              },
              {
                title: "Major Cities",
                desc: "Dallas, Chicago, and other major metropolitan areas across the U.S."
              },
              {
                title: "Travel Nationwide",
                desc: "We manage logistics and travel to deliver seamless catering anywhere in the country."
              }
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-1.5 bg-red-700 rounded-full mt-2" />
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-md text-gray-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}

            {/* CTA Button */}
            <button
              onClick={() => setOpenForm(true)}
              className="inline-flex mt-6 bg-red-800 px-12 py-4 rounded-xl 
                         font-semibold text-white transition 
                         hover:bg-red-900 cursor-pointer text-xl md:text-2xl lg:text-xl"
            >
              Check availability in your city 
            </button>
          </div>

          {/* Center Image */}
          <div className="lg:col-span-1 flex justify-center">
            <div className="rounded-[2rem] overflow-hidden shadow-2xl">
              <Image
                src="/shared/tray/tailored.webp"
                alt="Indian catering spread"
                width={420}
                height={520}
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-1 grid grid-cols-2 gap-6">
            {[
              { value: "50+", label: "Cities Served" },
              { value: "10,000+", label: "Guests Catered" },
              { value: "500+", label: "Events Completed" },
              { value: "Nationwide", label: "Travel Coverage" }
            ].map((stat, i) => (
              <div
                key={i}
                className="rounded-2xl border border-gray-200 px-0 p-8 text-center"
              >
                <p className="text-3xl font-extrabold  text-red-700">
                  {stat.value}
                </p>
                <p className="text-sm  text-gray-600 mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
      {openForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
          <div className="relative w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setOpenForm(false)}
              className="absolute top-4 cursor-pointer right-4 text-gray-500 hover:text-red-800 text-xl"
              aria-label="Close form"
            >
              ✕
            </button>
            <Form />
          </div>
        </div>
      )}
    </section>
  );
}
