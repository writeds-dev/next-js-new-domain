import React from "react";

export default function CustomizableCatering() {
  const options = [
    {
      title: "Spice-Level Personalization",
      desc: "From mild to bold, every dish can be customized to match your guests’ spice preferences.",
    },
    {
      title: "Regional Indian Menus",
      desc: "Choose from North Indian, South Indian, Gujarati, Fusion, or a curated regional blend.",
    },
    {
      title: "Dietary Accommodations",
      desc: "Vegan, gluten-free, Jain, and Halal options prepared with the same authentic flavors.",
    },
    {
      title: "Live Stations & Experiences",
      desc: "Interactive chaat stations, dessert counters, and live tandoor grills elevate your event.",
    },
    {
      title: "Service Style Flexibility",
      desc: "Buffet, plated, or hybrid service styles designed to suit your event flow.",
    },
  ];

  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start mb-16">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold text-red-800 uppercase tracking-wide">
             Customizable Catering
            </span>

            <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold text-black leading-tight">
              Fully Customizable Catering  Packages for Every Event
            </h2>

            <p className="mt-6 text-lg text-gray-700 leading-relaxed">
              Every event is different — and your menu should be too. Tabla offers
              fully flexible Indian restaurant catering prices tailored to your
              guest count, event style, and cuisine preferences.
            </p>
          </div>

          {/* CTA */}
          <button className="mt-10 lg:mt-0 inline-flex items-center gap-2 rounded-full bg-red-800 px-7 py-4 text-white font-semibold hover:bg-red-900 transition">
            Build Your Catering Package →
          </button>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1    lg:grid-cols-2 gap-16 items-start">
          {/* Image Section */}
           <div className="space-y-6">
  {options.map((item, i) => (
    <div
      key={i}
      className="flex items-start gap-6 p-6 rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-100 hover:bg-red-50"
    >
      {/* Icon */}
      <div className="flex-shrink-0 w-14 h-14 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-bold text-2xl">
        ⬢
      </div>

      {/* Text */}
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-900 mb-1">
          {item.title}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
      </div>

      {/* Arrow */}
      <div className="text-red-600 text-2xl font-bold transition-transform duration-300 group-hover:translate-x-2">
        →
      </div>
    </div>
  ))}
</div>
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-xl">
              <img
                src="/shared/wedding/lets-make-slide1.webp"
                alt="Indian catering spread"
                className="w-full h-[420px] object-cover"
              />
            </div>

            <div className="absolute bottom-[-60px] right-[-40px] w-64 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img
                src="/shared/wedding/lets-make-slide2.webp"
                alt="Live food station"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
