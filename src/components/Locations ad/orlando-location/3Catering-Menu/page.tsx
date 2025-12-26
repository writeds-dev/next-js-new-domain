"use client"
import React, { useState } from "react";
import { Calendar, Users, Heart, Church, Building2, Plus } from "lucide-react";

export function CateringMenu() {
  const [activeTab, setActiveTab] = useState(0);

  const occasions = [
    {
      icon: Building2,
      title: "Corporate & Office",
      description: "Impress clients and energize teams with professional service.",
      image: "/shared/corporate/what-we-do-small1.webp",
    },
    {
      icon: Heart,
      title: "Weddings & Pre-Wedding",
      description: "Create memorable culinary experiences for your special day.",
      image: "/shared/wedding/wedding.webp",
    },
    {
      icon: Users,
      title: "Private Parties",
      description: "Celebrate with delicious Indian cuisine for intimate gatherings.",
      image: "/shared/private/lets-make1.webp",
    },
    {
      icon: Church,
      title: "Religious & Cultural",
      description: "Honor traditions with authentic, respectful food service.",
      image: "/shared/favours/lets-make-large-1.webp",
    },
    {
      icon: Calendar,
      title: "Community & Large-scale",
      description: "Serve massive crowds with quality, consistency, and style.",
      image: "/shared/convention/why-choose-slide1.webp",
    },
  ];

  return (
    <section className="bg-stone-50 py-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Left Side: Modern Typography List */}
          <div className="order-2 lg:order-1">
            <div className="mb-12">
              <h2 className="text-5xl md:text-4xl lg:text-4xl font-light text-stone-900 mb-6 tracking-tight">
                Indian Catering Services in Orlando   <br />
                <span className="font-serif  text-red-900">For Every Occasion</span>
              </h2>
              <div className="w-20 h-1 bg-red-800 mb-8" />
            </div>

            <div className="space-y-0">
              {occasions.map((occasion, index) => {
                const isActive = activeTab === index;
                return (
                  <div
                    key={index}
                    onMouseEnter={() => setActiveTab(index)}
                    className="group py-6 border-b border-stone-200 cursor-pointer transition-all duration-300"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-6">
                        <span className={`text-xs font-mono transition-colors ${isActive ? "text-red-800" : "text-stone-400"}`}>
                          0{index + 1}
                        </span>
                        <h4 className={`text-2xl md:text-3xl transition-all duration-300 ${isActive ? "text-stone-900 translate-x-2" : "text-stone-400 group-hover:text-stone-600"
                          }`}>
                          {occasion.title}
                        </h4>
                      </div>
                      <Plus className={`w-6 h-6 transition-transform duration-500 ${isActive ? "rotate-45 text-red-800" : "text-stone-300"}`} />
                    </div>

                    {/* Expandable Description */}
                    <div className={`grid transition-all duration-500 ease-in-out ${isActive ? "grid-rows-[1fr] opacity-100 pt-4" : "grid-rows-[0fr] opacity-0"
                      }`}>
                      <div className="overflow-hidden pl-10">
                        <p className="text-stone-600 max-w-sm text-lg leading-relaxed">
                          {occasion.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Side: Floating Image Frame */}
          <div className="order-1 lg:order-2 relative flex justify-center items-center">
            {/* Background Decorative Element */}
            <div className="absolute inset-0 bg-red-800/5 rounded-[60px] -rotate-6 scale-95" />

            <div className="relative w-full aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              {occasions.map((occ, idx) => (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-all duration-1000 ease-in-out ${activeTab === idx ? "opacity-100 scale-100 visible" : "opacity-0 scale-110 invisible"
                    }`}
                >
                  <img
                    src={occ.image}
                    alt={occ.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                  {/* Image Badge */}
                  <div className="absolute bottom-10 left-10">
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl">
                      <div className="flex items-center gap-3 text-white mb-2">
                        <occ.icon className="w-5 h-5" />
                        <span className="text-xs uppercase tracking-widest font-bold">In-House Quality</span>
                      </div>
                      <h5 className="text-white text-xl font-bold">Professional Setups</h5>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}