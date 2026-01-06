"use client"
import "./index.scss";
import Image from "next/image";
import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Box,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { ArrowForward } from "@mui/icons-material";
import MainForm from "@/shared/appForm";

export default function Menu({ sections, subHeading }: any) {
  const [mainFormModalOpen, setMainFormModalOpen] = useState(false);

  const handleOpenForm = () => {
    setMainFormModalOpen(true);
  };

  return (
    // Background pure white and text black
    <section id="menu" className="py-24 bg-white text-black overflow-hidden">
      
      {/* Header Section - Centered Headline */}
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-gray-900 leading-tight">
            A World of Flavors, <span className="text-red-800">Crafted</span> for Every Event
          </h2>
          <p className="text-gray-500 mt-4 text-lg md:text-xl font-medium">
            {subHeading || "Exquisite flavors for your special occasions"}
          </p>
        </div>
      </div>

      {/* Horizontal Slider */}
      <div className="relative">
        <div className="flex overflow-x-auto pb-10 pt-4 px-6 md:px-[5%] gap-6 no-scrollbar scroll-smooth">
          {sections.map((section: any, index: number) => (
            <div
              key={index}
              onClick={handleOpenForm}
              className="flex-shrink-0 w-[280px] md:w-[380px] group cursor-pointer"
            >
              {/* Image Box */}
              <div className="relative h-[400px] md:h-[480px] rounded-2xl overflow-hidden border border-gray-100 shadow-sm group-hover:shadow-xl transition-shadow duration-500">
                <Image
                  src={section.rightImage.src}
                  alt={section.rightImage.alt}
                  fill
                  className="object-contain transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                {/* Content on Card */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-red-800 bg-white p-2 font-bold text-[10px] tracking-widest uppercase">
                      Service 0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold uppercase mb-2 tracking-tight">
                    {section.title}
                  </h3>
                  
                  <p className="text-gray-200 text-sm line-clamp-4 mb-4">
                     {section.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
          
          <div className="flex-shrink-0 w-10"></div>
        </div>
      </div>

      {/* --- CENTER BUTTON AFTER IMAGES --- */}
      <div className="flex justify-center mt-12 px-6">
        <button 
          onClick={handleOpenForm}
          className="w-full md:w-auto bg-red-800 hover:bg-black text-white px-12 py-5 rounded-full font-black uppercase tracking-[0.2em] transition-all duration-300 shadow-xl flex items-center justify-center gap-3 hover:scale-105 active:scale-95"
        >
          Book Your Catering <ArrowForward />
        </button>
      </div>

      {/* Modal */}
      <MainFormModal open={mainFormModalOpen} handleClose={() => setMainFormModalOpen(false)} />
    </section>
  );
}

const MainFormModal = ({ open, handleClose }: any) => (
  <Dialog 
    open={open} 
    onClose={handleClose} 
    maxWidth="sm" 
    fullWidth
    PaperProps={{
      style: { borderRadius: '1.5rem', overflow: 'hidden' }
    }}
  >
     <Box className="bg-red-800 text-white p-5 flex justify-between items-center">
        <DialogTitle sx={{ p: 0, fontSize: '1.1rem', fontWeight: 'bold', textTransform: 'uppercase' }}>
          Consultation Request
        </DialogTitle>
        <IconButton onClick={handleClose} size="small"><CloseIcon className="text-white" /></IconButton>
     </Box>
     <DialogContent sx={{ py: 4, backgroundColor: '#fff' }}>
        <MainForm />
     </DialogContent>
  </Dialog>
);