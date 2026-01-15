"use client";
import React, { useState } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  IconButton,
  Fade,
  Backdrop,
} from "@mui/material";
import { X, ArrowRight, ChefHat } from "lucide-react"; // Using Lucide icons for a modern feel
import Form from "@/shared/adForm";

// Define transition for modal
const Transition = React.forwardRef(function Transition(props: any, ref: any) {
  return <Fade ref={ref} {...props} />;
});

export default function MenuModern({ sections, subHeading }: any) {
  const [open, setOpen] = useState(false);

  return (
    <section className="py-20 md:py-28 bg-gray-50 text-gray-900">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- Header --- */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-800 text-xs font-bold uppercase tracking-widest mb-6">
            <ChefHat size={14} />
            <span>Our Services</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 mb-6 leading-tight">
            Curated Menus for <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-700 to-red-900">
               Unforgettable Moments
            </span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
            {subHeading || "From intimate gatherings to grand celebrations, explore our diverse culinary offerings designed to delight every palate."}
          </p>
        </div>

        {/* --- Grid Layout --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {sections.map((section: any, index: number) => (
            <div
              key={index}
              onClick={() => setOpen(true)}
              className="group bg-white rounded-3xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 flex flex-col h-full"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={section.rightImage.src}
                  alt={section.rightImage.alt}
                  fill
                  className="object-contain transition-transform duration-700 group-hover:scale-110"
                />
                {/* Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-900 shadow-sm">
                  0{index + 1}
                </div>
              </div>

              {/* Content Container */}
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-red-800 transition-colors">
                  {section.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3 flex-grow">
                  {section.description}
                </p>
                
                {/* Link styling */}
                <div className="flex items-center text-sm font-bold text-red-700 mt-auto group/btn">
                  View Menu Options
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* --- Bottom CTA --- */}
        <div className="mt-16 sm:mt-24 text-center">
          <button
            onClick={() => setOpen(true)}
            className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-200 bg-gray-900 rounded-full hover:bg-red-800 hover:shadow-lg hover:shadow-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
          >
            Start Planning Your Menu
            <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
          </button>
          <p className="mt-4 text-sm text-gray-500">
            Consultations are complimentary and commitment-free.
          </p>
        </div>

      </div>

      {/* --- Modern Modal --- */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        TransitionComponent={Transition}
        keepMounted
        maxWidth="md"
        fullWidth
        scroll="body"
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
            style: { backgroundColor: 'rgba(0, 0, 0, 0.6)', backdropFilter: 'blur(4px)' }
          },
          paper: {
            style: { 
              borderRadius: '24px', 
              overflow: 'hidden',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
            }
          }
        }}
      >
        <div className="flex flex-col md:flex-row bg-white">
            {/* Left side styling for modal (Optional visual appeal) */}
            <div className="hidden md:flex md:w-1/3 bg-gray-900 p-8 flex-col justify-between text-white relative overflow-hidden">
                <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-2">Let's Talk Food</h3>
                    <p className="text-gray-400 text-sm">Fill out the details and our catering experts will get back to you shortly.</p>
                </div>
                {/* Abstract decorative circle */}
                <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-red-800 rounded-full opacity-20 blur-3xl"></div>
            </div>

            {/* Right side form */}
            <div className="w-full md:w-2/3 relative">
                <div className="flex justify-between items-center p-6 border-b border-gray-100 md:hidden">
                    <h3 className="font-bold text-lg">Request Consultation</h3>
                    <IconButton onClick={() => setOpen(false)} size="small">
                        <X size={20} />
                    </IconButton>
                </div>
                
                {/* Desktop Close Button */}
                <button 
                    onClick={() => setOpen(false)}
                    className="hidden md:flex absolute top-4 right-4 z-50 w-8 h-8 items-center justify-center rounded-full bg-gray-100 hover:bg-red-50 text-gray-500 hover:text-red-600 transition-colors"
                >
                    <X size={18} />
                </button>

                <DialogContent sx={{ p: { xs: 3, md: 5 } }}>
                    <Form />
                </DialogContent>
            </div>
        </div>
      </Dialog>
    </section>
  );
}