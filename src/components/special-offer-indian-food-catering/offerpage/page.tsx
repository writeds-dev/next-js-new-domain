"use client"
import React, { useState } from 'react';
import Form from '@/shared/adForm';

const RoyalOfferPageWithImage = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const cateringImageUrl = "/shared/ballroom/perfects-ocassions.webp";

  return (
    <section className="w-full min-h-screen bg-black flex items-center justify-center p-6 md:p-12 font-sans relative">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Image Section */}
        <div className="relative flex justify-center items-center my-10 md:my-0">
          <div className="w-full max-w-md aspect-[4/5] bg-[#FDE047] border-2 border-black rounded-tl-[80px] rounded-br-[80px] rounded-tr-none rounded-bl-none relative z-0 overflow-hidden">
             <img 
                src={cateringImageUrl}
                alt="Royal Jashan Catering Spread"
                className="w-full h-full object-cover"
             />
          </div>
          <div className="absolute bottom-10 right-4 md:-right-6 bg-white border-2 border-black rounded-2xl p-6 shadow-[4px_4px_0px_rgba(0,0,0,1)] z-10 w-52 flex flex-col items-center justify-center text-center">
            <span className="text-5xl font-black text-black">$500</span>
            <span className="text-sm font-bold text-gray-700 uppercase tracking-wider mt-1">
              Discount
            </span>
          </div>
        </div>

        {/* Right Content Section */}
        <div className="flex flex-col space-y-6">
          
          {/* Top Label */}
          <span className="text-red-800 font-bold tracking-widest text-sm uppercase">
            Exclusive Offer
          </span>

          {/* Heading with Doodle */}
          <div className="relative">
            <h2 className="text-2xl md:text-4xl font-black text-white leading-tight z-10 relative">
              "The Royal Jashan" Offer.
            </h2>
            <svg 
              className="absolute -top-6 right-10 md:right-20 w-12 h-12 text-gray-800 z-0"
              viewBox="0 0 100 100" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="3"
            >
              <path d="M50 0 Q60 40 100 50 Q60 60 50 100 Q40 60 0 50 Q40 40 50 0" />
            </svg>
          </div>

          {/* Main Paragraphs */}
          <div>
            <p className="text-white text-xl font-bold leading-relaxed max-w-lg">
                Bring our signature flavors to your event and save big.
            </p>
            <p className="text-white text-lg font-medium leading-relaxed max-w-lg mt-2">
                To redeem, mention <span className="font-bold">"Royal Jashan"</span> to our Catering Manager.
            </p>
          </div>

          {/* List Items */}
          <div className="space-y-4 w-full max-w-xl pr-4">
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 bg-red-800 border-2 border-black rounded-xl p-4 shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] transition-all">
              <span className="text-white font-black text-lg uppercase tracking-wider whitespace-nowrap">$500 DISCOUNT</span>
              <span className="text-white font-medium text-lg leading-tight">On a minimum bill of $5,000.</span>
            </div>

            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 bg-white border-2 border-black rounded-xl p-4 shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] transition-all">
              <span className="text-black font-black text-lg uppercase tracking-wider whitespace-nowrap">Validity:</span>
              <span className="text-black font-medium text-lg leading-tight">For full-service, off-site events only.</span>
            </div>
          </div>
            
           {/* Disclaimer Note */}
           <p className="text-gray-500 text-xs font-medium italic">
            (Note: Not valid for tray orders or ballroom bookings)
          </p>

          {/* Bottom Button with onClick handler */}
          <div className="pt-2">
            <button 
              onClick={() => setIsFormOpen(true)}
              className="px-8 py-4 bg-black border-2 border-black rounded-full font-bold text-white text-sm uppercase tracking-wider shadow-[4px_4px_0px_#FF7A50] hover:bg-[#FF7A50] hover:text-black hover:shadow-[4px_4px_0px_rgba(0,0,0,1)] transition-all duration-300"
            >
              Get Offer Now
            </button>
          </div>

        </div>
      </div>

      {/* POPUP MODAL LOGIC */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsFormOpen(false)}
          ></div>

          {/* Modal Content */}
          <div className="relative z-10 w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
            {/* Close Button */}
            <button 
              onClick={() => setIsFormOpen(false)}
              className="absolute top-4 right-4 z-20 p-2 text-gray-500 hover:text-red-500 bg-white rounded-full hover:bg-gray-100 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            {/* Render the Imported Form */}
            <div className="p-1">
               <Form />
            </div>
          </div>
        </div>
      )}

    </section>
  );
};

export default RoyalOfferPageWithImage;