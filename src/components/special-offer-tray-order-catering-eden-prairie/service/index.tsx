"use client"
import Image from "next/image";
import Form from "@/shared/appForm";
import React, { useState } from "react";
import { Dialog, DialogTitle, DialogContent, Box, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { MdOutlineMenuBook } from "react-icons/md";
import { LuArrowUpRight } from "react-icons/lu";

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
  data: ServiceData[];
}

const MainFormModal = ({ open, handleClose, serviceTitle }: { open: boolean, handleClose: () => void, serviceTitle: string }) => (
  <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
    <Box sx={{ bgcolor: 'white' }}>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        className="bg-[#a50d12] text-white"
        gap={3}
        px={2}
        pt={1.2}
        pb={1}
      >
        <DialogTitle sx={{ p: 0 }} className="flex gap-1 items-center font-bold">
          <MdOutlineMenuBook className="me-1" /> Inquiry for: {serviceTitle}
        </DialogTitle>
        <IconButton onClick={handleClose}>
          <CloseIcon className="text-white" />
        </IconButton>
      </Box>
      <DialogContent sx={{ py: 3, bgcolor: 'white' }}>
        <Form />
      </DialogContent>
    </Box>
  </Dialog>
);

export default function Service({ data }: ServiceSectionProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");

  const handleCloseModal = () => setIsModalOpen(false);

  const openForm = (title: string) => {
    setModalTitle(title);
    setIsModalOpen(true);
  };

  return (
    <>
      <section id="service" className="service-area pt-20 pb-20 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Section Heading */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white">
              Our Best <span className="text-red-700">Services</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.map((item, index) => (
              <div 
                key={index} 
                onClick={() => openForm(item.title || "Service")}
                className="group relative flex flex-col items-start p-8 rounded-2xl transition-all duration-500 
                           bg-white/[0.04] border border-white/10 backdrop-blur-sm
                           hover:bg-white/[0.08] hover:border-red-800/40 hover:-translate-y-2 
                           cursor-pointer"
              >
                {/* Icon with subtle red tint */}
                <div className="mb-6 p-4 bg-red-800/10 rounded-xl group-hover:bg-red-800/20 transition-colors">
                  <Image 
                    width={55} 
                    height={55} 
                    src={item.serviceImage} 
                    alt={item.logoAlt} 
                    className="object-contain filter brightness-110" 
                  />
                </div>

                <div className="w-full">
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-red-600 transition-colors uppercase tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 group-hover:text-gray-300 text-[15px] leading-relaxed mb-8 ">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center gap-3 mt-auto w-full">
                  <div
                    className="flex-grow px-6 py-3 bg-red-800 rounded-full text-xs font-bold text-white uppercase tracking-widest
                               group-hover:bg-red-700 group-hover:shadow-[0_0_20px_rgba(153,27,27,0.3)] 
                               transition-all duration-300 text-center"
                  >
                    {item.link.label || "Enquire Now"}
                  </div>
                  
                  <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center 
                                  text-white group-hover:bg-red-800 group-hover:border-red-800 
                                  transition-all duration-300">
                    <LuArrowUpRight size={20} />
                  </div>
                </div>
              </div>
            ))}

            {/* "Want to Know More" Special Card */}
            <div 
              onClick={() => openForm("General Inquiry")}
              className="relative h-full min-h-[380px] rounded-2xl overflow-hidden group shadow-2xl cursor-pointer"
            >
              <img 
                src="/shared/buyout/lets-make-slide2.webp" 
                alt="Contact Us" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>

              <div className="absolute inset-0 p-8 flex flex-col justify-end items-start text-white">
                <h3 className="text-3xl font-black mb-2 leading-tight">
                  Want to <br /> Know More?
                </h3>
                <p className="text-gray-300 text-sm mb-6 max-w-[220px]">
                  Let us help you design the perfect menu for your event.
                </p>
                
                <div 
                  className="bg-white text-black px-8 py-3 rounded-full font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-red-800 hover:text-white transition-all duration-300 shadow-lg"
                >
                  Contact Us
                  <LuArrowUpRight size={18} />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <MainFormModal
        open={isModalOpen}
        handleClose={handleCloseModal}
        serviceTitle={modalTitle}
      />
    </>
  );
}