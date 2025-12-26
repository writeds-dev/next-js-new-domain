"use client"
import React, { useState } from "react";
import { HiOutlineArrowNarrowRight } from "react-icons/hi";
import DownloadMenuModal from "../Tray-Order-Download-Menu/Page";

export default function TrayMenuAbout() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const stats = [
    { label: "North Indian Curries", value: "Rich" },
    { label: "Vegetarian Specialties", value: "Fresh" },
    { label: "Aromatic Rice Dishes", value: "Hot" },
    { label: "Freshly Baked Breads", value: "Daily" },
  ];

  return (
    <section className="bg-white py-14 px-6 font-sans relative">
      <div className="max-w-7xl mx-auto">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-20 gap-8">
          <div className="max-w-4xl">
            {/* Main Heading */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium text-[#1a1a1a] leading-tight tracking-tight mb-8">
              A Tray Order Menu <br className="hidden md:block" />
              Guests Actually <span className="text-red-800">Remember</span>.
            </h2>

            {/* Description Text */}
            <div className="max-w-2xl space-y-4 text-slate-500 text-lg leading-relaxed">
              <p>
                Our trays are inspired by the most loved dishes from our Indian restaurant kitchen —
                bold, comforting, and crowd-pleasing.
              </p>
              <p>
                Creamy classics like Butter Chicken, Paneer Butter Masala & Dal Makhani
                Bold regional curries including Andhra Chicken Curry & Gongura specialties
                Aromatic biryanis like Chicken Dum Biryani, Veg Dum Biryani & Egg Biryani
                Flavor-packed vegetarian favorites such as Chana Masala, Paneer dishes & mixed veg curries
                Freshly baked naan & breads that complete every tray perfectly.
              </p>
              <p className="text-black items-center flex flex-col justify-center">Available across Eden Prairie, Chanhassen, Chaska, Shakopee, and Edina for convenient tray order catering. </p>
            </div>
          </div>

          {/* Outlined Button - Trigger for Modal */}
          <div className="pb-2">
            <button
              onClick={() => setIsModalOpen(true)}
              className="group flex items-center bg-red-800 cursor-pointer gap-3 border border-slate-300 px-6 py-4 hover:bg-red-800 transition-all duration-300"
            >
              <span className="text-sm font-bold uppercase bg-red-800 text-white tracking-wider text-black group-hover:text-white transition-colors">
                Open the Tray Order Menu
              </span>
              <HiOutlineArrowNarrowRight className="text-lg transition-transform group-hover:translate-x-1 group-hover:text-white" />
            </button>
          </div>
        </div>

        {/* Stats/Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col">
              <div className="w-full h-[1px] bg-slate-200 mb-8"></div>
              <div className="text-5xl font-semibold text-[#1a1a1a] mb-4">
                {stat.value}
              </div>
              <div className="text-slate-500 text-lg">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pop-up Modal Integration */}
      {isModalOpen && (
        <DownloadMenuModal
          open={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </section>
  );
}