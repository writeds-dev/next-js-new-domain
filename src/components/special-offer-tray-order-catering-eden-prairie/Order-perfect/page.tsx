"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
// Import main component as it is
import DownloadMenuModal from "@/components/special-offer-tray-order-catering-eden-prairie/Tray-Order-Download-Menu/Page";

export default function TrayOrderHero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Hydration fix
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const benefits = [
    "Office lunches & corporate meetings",
    "Family gatherings & birthdays",
    "Small events & celebrations",
    "Weekend get-togethers",
    "Anyone craving Indian food without cooking",
  ];

  return (
    <section className="bg-white mx-auto px-6 py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* LEFT CONTENT */}
        <div className="order-2 lg:order-1">
          <span className="inline-block bg-red-50 text-red-800 px-4 py-1.5 rounded-full
           text-sm font-bold uppercase tracking-wider mb-4">
            Eden Prairie Catering
          </span>
          
          <h1 className="text-4xl md:text-4xl font-bold text-gray-900 leading-tight">
            Authentic Indian Tray Orders, <br />
            <span className="text-red-800">Delivered with Excellence</span>
          </h1>

          <button
            onClick={() => setIsModalOpen(true)}
            className="mt-8 bg-red-800 hover:bg-red-900 text-white font-bold py-4 px-10 rounded-xl transition-all shadow-xl active:scale-95 cursor-pointer"
          >
     Choose Your Date & Tray Selection 
          </button>

          <div className="mt-12 pt-8 border-t border-gray-100">
            <h3 className="text-gray-900 font-bold text-lg mb-5">Perfect For:</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-red-800 shrink-0" />
                  <span className="text-md">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="order-1 lg:order-2 relative h-[450px] md:h-[600px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl">
          <Image
            src="/shared/tray/why-choose-slide3.webp"
            alt="Indian Food"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
      <DownloadMenuModal 
        open={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </section>
  );
}