"use client"
import React, { useState } from "react";
import { Calendar, Users, Heart, Church, Building2, ChevronRight } from "lucide-react";

export function CateringMenu() {
  const [activeTab, setActiveTab] = useState(0);

  const occasions = [
    {
      icon: Building2,
      title: "Corporate & Office",
      description: "Impress clients and energize teams with authentic flavors and professional service.",
    },
    {
      icon: Heart,
      title: "Weddings & Pre-Wedding",
      description: "Create memorable culinary experiences for your special day with elegant setups.",
    },
    {
      icon: Users,
      title: "Private Parties",
      description: "Celebrate with delicious Indian cuisine for intimate gatherings and birthdays.",
    },
    {
      icon: Church,
      title: "Religious & Cultural",
      description: "Honor traditions with authentic, respectful food service tailored to your needs.",
    },
    {
      icon: Calendar,
      title: "Community & large-scale events",
      description: "Serve massive crowds with quality, consistency, and style without compromise.",
    },
  ];

  return (
    <section className="bg-white py-16 px-6 sm:py-24">
      <div className="max-w-7xl mx-auto">
        {/* Simple & Strong Header */}
        <div className="mb-16 border-b border-gray-100 pb-10">
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
            Catering <span className="text-red-800">For Every Occasion.</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
          Whether you need Indian food catering near me for a corporate lunch or a private celebration, Tabla is ready. 
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Left Side: Interactive List */}
          <div className="w-full lg:w-3/5 space-y-2">
            {occasions.map((occasion, index) => {
              const Icon = occasion.icon;
              const isActive = activeTab === index;
              return (
                <div
                  key={index}
                  onMouseEnter={() => setActiveTab(index)}
                  className={`group p-6 rounded-2xl transition-all cursor-pointer border-l-4 ${
                    isActive 
                    ? "bg-slate-50 border-red-800 shadow-sm" 
                    : "bg-transparent border-transparent hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-start gap-6">
                    <div className={`p-3 rounded-xl transition-colors ${
                      isActive ? "bg-red-800 text-white" : "bg-gray-100 text-slate-600"
                    }`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className={`text-xl font-bold transition-colors ${
                          isActive ? "text-red-800" : "text-slate-800"
                        }`}>
                          {occasion.title}
                        </h4>
                        <ChevronRight className={`w-5 h-5 transition-transform ${
                          isActive ? "translate-x-1 text-red-800" : "opacity-0"
                        }`} />
                      </div>
                      <p className={`mt-2 leading-relaxed transition-all ${
                        isActive ? "text-slate-700" : "text-slate-500"
                      }`}>
                        {occasion.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Side: Visual CTA Card (Sticky) */}
          <div className="w-full lg:w-2/5 lg:sticky lg:top-10">
            <div className="bg-slate-700 rounded-[32px] p-8 md:p-12 text-white overflow-hidden relative">
              {/* Decorative Circle */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-red-800/20 rounded-full blur-3xl"></div>
              
              <div className="relative z-10">
                <h3 className="text-3xl font-bold mb-6 leading-tight">
                  Need something specific for your event?
                </h3>
                <p className="text-slate-400 mb-10 text-lg leading-relaxed">
                Our Indian food catering services in Orlando are designed to impress diverse guest lists. 
                </p>
                <button className="w-full bg-red-800 hover:bg-red-900 text-white cursor-pointer font-bold py-4 rounded-xl transition-all shadow-lg active:scale-[0.98]">
                Request Event Catering in Orlando 
                </button>
    
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}