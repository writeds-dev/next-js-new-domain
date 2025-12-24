"use client";

import { useState, useEffect, useCallback } from "react";
import { ArrowRight } from "lucide-react";
import DownloadMenuModal from "../Tray-Order-Download-Menu/Page";

export default function CTA() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleKeyDown = useCallback((e:any) => {
    if (e.key === "Escape") setIsModalOpen(false);
  }, []);

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen, handleKeyDown]);

  return (
    <section className="bg-black py-24 px-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
          Don&apos;t Wait — Eden Prairie <br />
          <span className="text-red-800">Tray Orders Book Fast</span>
        </h2>
        <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Lunch hours, weekends, and holidays fill quickly. Our most popular trays often sell out early due to limited
          kitchen capacity.
        </p>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="group bg-white cursor-pointer hover:bg-red-800 text-black hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 inline-flex items-center gap-2 shadow-xl hover:shadow-red-800/20"
        >
          Request Menu & Pricing
          <ArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={20} />
        </button>
      </div>

      {/* --- Popup Modal Logic --- */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-[999] flex items-center justify-center p-4"
          aria-modal="true"
          role="dialog"
        >
          <div 
            className="absolute inset-0 bg-black/85 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)} 
          />
          
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200 overflow-hidden">
            
            {/* Scrollable Content */}
            <div className="p-0 overflow-y-auto flex-1 bg-white">
              <DownloadMenuModal 
                open={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
              />
            </div>
          </div>
        </div>
      )}

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-red-900/10 to-transparent pointer-events-none" />
    </section>
  );
}