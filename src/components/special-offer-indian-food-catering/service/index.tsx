"use client"
import React, { useState } from "react";
import { X, Menu, ArrowUpRight } from "lucide-react";
import Form from "@/shared/appForm";

export interface ServiceData {
  title?: string;
  description?: string;
  serviceImage: string;
  logoAlt: string;
  link: {
    href: string;
    label?: string;
  };
}

interface ServiceSectionProps {
  data?: ServiceData[];
}

const MainFormModal = ({ open, handleClose, serviceTitle }: { open: boolean, handleClose: () => void, serviceTitle: string }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4">
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={handleClose}
      ></div>
      
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm sm:max-w-md md:max-w-lg max-h-[90vh] overflow-hidden z-10 flex flex-col">
        <div className="bg-[#a50d12] text-white px-4 sm:px-5 py-3 sm:py-4 flex items-center gap-2 sm:gap-3 min-h-[56px] sm:min-h-[64px] flex-shrink-0">
          <Menu className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
          <h2 className="text-sm sm:text-base md:text-lg font-bold leading-tight flex-1 pr-8">
            Inquiry for: {serviceTitle}
          </h2>
          <button 
            onClick={handleClose}
            className="absolute right-2 top-2 sm:right-3 sm:top-3 p-1.5 sm:p-2 hover:bg-white/10 rounded-full transition-colors"
            aria-label="close"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        <div className="p-4 sm:p-6 md:p-8 bg-white overflow-y-auto flex-1">
          <div className="text-center text-gray-500 py-8">
           <Form/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Service({ data }: ServiceSectionProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");

  const handleCloseModal = () => setIsModalOpen(false);

  const openForm = (title: string) => {
    setModalTitle(title);
    setIsModalOpen(true);
  };

  const sampleData = data || [
    {
      title: "Wedding Catering",
      description: "Elevate your special day with our exquisite wedding catering services featuring authentic Indian cuisine.",
      serviceImage: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=100&h=100&fit=crop",
      logoAlt: "Wedding Catering",
      link: { href: "#", label: "Enquire Now" }
    },
    {
      title: "Corporate Events",
      description: "Professional catering solutions for corporate meetings, conferences, and business gatherings.",
      serviceImage: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=100&h=100&fit=crop",
      logoAlt: "Corporate Events",
      link: { href: "#", label: "Enquire Now" }
    },
    {
      title: "Private Parties",
      description: "Make your celebrations memorable with our customized menu options for intimate gatherings.",
      serviceImage: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=100&h=100&fit=crop",
      logoAlt: "Private Parties",
      link: { href: "#", label: "Enquire Now" }
    }
  ];

  return (
    <>
      <section id="service" className="service-area pt-12 sm:pt-16 md:pt-20 pb-12 sm:pb-16 md:pb-20 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white px-2">
              Our Catering <span className="text-red-700">Services</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
            {sampleData.map((item, index) => (
              <div 
                key={index} 
                onClick={() => openForm(item.title || "Service")}
                className="group relative flex flex-col items-start p-5 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl transition-all duration-500 
                           bg-white/[0.04] border border-white/10 backdrop-blur-sm
                           hover:bg-white/[0.08] hover:border-red-800/40 hover:-translate-y-2 
                           cursor-pointer min-h-[340px] sm:min-h-[360px] md:min-h-[380px]"
              >
                <div className="mb-4 sm:mb-5 md:mb-6 p-3 sm:p-3.5 md:p-4 bg-red-800/10 rounded-lg sm:rounded-xl group-hover:bg-red-800/20 transition-colors flex-shrink-0">
                  <img 
                    width={45}
                    height={45}
                    src={item.serviceImage} 
                    alt={item.logoAlt} 
                    className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 object-contain filter brightness-110" 
                  />
                </div>

                <div className="w-full flex-1 flex flex-col">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-3 sm:mb-4 group-hover:text-red-600 transition-colors uppercase tracking-tight leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 group-hover:text-gray-300 text-sm sm:text-[15px] leading-relaxed mb-6 sm:mb-8 flex-1">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 sm:gap-3 mt-auto w-full">
                  <div
                    className="flex-grow px-4 sm:px-5 md:px-6 py-2.5 sm:py-3 bg-red-800 rounded-full text-xs sm:text-sm font-bold text-white uppercase tracking-widest
                               group-hover:bg-red-700 group-hover:shadow-[0_0_20px_rgba(153,27,27,0.3)] 
                               transition-all duration-300 text-center whitespace-nowrap"
                  >
                    {item.link.label || "Enquire Now"}
                  </div>
                  
                  <div className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 border border-white/20 rounded-full flex items-center justify-center flex-shrink-0
                                  text-white group-hover:bg-red-800 group-hover:border-red-800 
                                  transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                </div>
              </div>
            ))}

            <div 
              onClick={() => openForm("General Inquiry")}
              className="relative h-full min-h-[340px] sm:min-h-[360px] md:min-h-[380px] rounded-xl sm:rounded-2xl overflow-hidden group shadow-2xl cursor-pointer"
            >
              <img 
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop"
                alt="Contact Us" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>

              <div className="absolute inset-0 p-5 sm:p-6 md:p-8 flex flex-col justify-end items-start text-white">
                <h3 className="text-2xl sm:text-2xl md:text-3xl font-black mb-2 leading-tight">
                  Want to <br /> Know More?
                </h3>
                <p className="text-gray-300 text-xs sm:text-sm mb-4 sm:mb-5 md:mb-6 max-w-[200px] sm:max-w-[220px]">
                  Let us help you design the perfect menu for your event.
                </p>
                
                <div 
                  className="bg-white text-black px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 rounded-full font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-red-800 hover:text-white transition-all duration-300 shadow-lg"
                >
                  Contact Us
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <div className="p-3 sm:p-4 md:p-5">
        <MainFormModal 
          open={isModalOpen}
          handleClose={handleCloseModal}
          serviceTitle={modalTitle}
        />
      </div>
    </>
  );
}