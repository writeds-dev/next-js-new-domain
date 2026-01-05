"use client";
import React, { useState } from 'react';
import Form from '@/shared/appForm';

const TablaCatering = () => {
    const [isFormOpen, setIsFormOpen] = useState(false);

    // Function to toggle modal
    const toggleForm = () => setIsFormOpen(!isFormOpen);

    const FEATURES = [
        { text: "Authentic Indian recipes prepared fresh by expert chefs", icon: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" },
        { text: "Scalable catering for small to large events", icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" },
        { text: "Consistent quality, every order", icon: "M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0 M12 6v6l4 2" },
        { text: "On-time delivery with clear communication", icon: "M5 12h14M12 5l7 7-7 7" },
        { text: "Vegetarian & non-vegetarian options", icon: "M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z M7 7h.01" }
    ];

    return (
        <div className="bg-white min-h-screen py-12 px-4 sm:py-16 md:py-20 lg:py-24 font-sans relative">
            <div className="max-w-7xl mx-auto">

                {/* Header Section */}
                <div className="flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-12 mb-12 sm:mb-16 md:mb-20">
                    <div className="w-full lg:w-1/2">
                        <p className="text-red-800 font-semibold text-sm sm:text-base md:text-lg mb-3 tracking-wide uppercase">
                            Why Orlando Chooses Tabla
                        </p>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold text-black leading-tight">
                        Why Orlando Chooses  <br className="hidden sm:block" />
                        Tabla for Indian Catering <span className="text-red-800">.</span>
                        </h1>
                    </div>
                    <div className="w-full lg:w-[45%]">
                        <p className="text-black/70 text-sm sm:text-base md:text-lg leading-relaxed mb-6">
                            Tabla is trusted for Indian catering services in Orlando because we do more than presenting food — we
                            present confidence. From business lunches to milestone celebrations, our team makes hosting effortless.
                        </p>
                        {/* Click Event added here */}
                        <button
                            onClick={toggleForm}
                            className="w-full sm:w-auto bg-red-800 cursor-pointer text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:bg-red-900 transition-all active:scale-95 shadow-lg text-sm sm:text-base"
                        >
                            Get a Custom Indian Catering Quote
                        </button>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-16">
                    {/* Images Section */}
                    <div className="relative w-full lg:w-1/2 h-[400px] sm:h-[500px] md:h-[550px] lg:h-[600px]">
                        <div className="absolute top-0 left-0 w-[90%] sm:w-[85%] h-[85%] sm:h-[90%] border border-black/10 rounded-[40px] sm:rounded-[60px] -z-0 -translate-x-2 -translate-y-2"></div>

                        <div className="absolute top-0 left-0 w-[85%] sm:w-[80%] h-[70%] sm:h-[75%] md:h-[80%] z-10 rounded-[30px] sm:rounded-[50px] overflow-hidden border-[6px] sm:border-[10px] border-white shadow-xl">
                            <img src="/shared/locations/orlando/lets-make-small1.webp" alt="Catering" className="w-full h-full object-cover" />
                        </div>

                        <div className="absolute top-[8%] right-0 w-[48%] sm:w-[45%] h-[40%] sm:h-[45%] z-20 rounded-[25px] sm:rounded-[40px] overflow-hidden border-[6px] sm:border-[10px]  shadow-2xl">
                            <img src="/shared/locations/orlando/lets-make-small2.webp" alt="Chef" className="w-full h-full object-cover" />
                        </div>

                        <div className="absolute bottom-0 left-[15%] sm:left-[20%] w-[60%] sm:w-[55%] h-[40%] sm:h-[45%] z-30 rounded-[30px] sm:rounded-[50px] overflow-hidden border-[6px] sm:border-[10px] border-white shadow-2xl">
                            <img src="/shared/locations/orlando/lets-make-large1.webp" alt="Setup" className="w-full h-full object-cover" />
                        </div>
                    </div>

                    {/* Features List with Map for cleaner code */}
                    <div className="w-full lg:w-1/2 space-y-6 sm:space-y-8">
                        {FEATURES.map((item, idx) => (
                            <div key={idx} className="flex items-center gap-4 sm:gap-6 group">
                                <div className="flex-shrink-0">
                                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-red-50 rounded-2xl flex items-center justify-center group-hover:bg-red-100 transition-colors">
                                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#991b1b" strokeWidth="1.5" className="sm:w-8 sm:h-8">
                                            <path d={item.icon} strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                </div>
                                <h3 className="text-lg sm:text-xl font-medium text-black leading-tight">{item.text}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* --- POPUP MODAL --- */}
            {isFormOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    {/* Overlay - Click to close */}
                    <div
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={toggleForm}
                    ></div>

                    {/* Form Container */}
                    <div className="relative bg-white rounded-[30px] shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto z-10 animate-in fade-in zoom-in duration-300">
                        {/* Close Button */}
                        <button
                            onClick={toggleForm}
                            className="absolute top-4 right-4 p-2 bg-red-800 hover:bg-gray-200 rounded-full transition-colors z-20"
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M18 6L6 18M6 6l12 12" />
                            </svg>
                        </button>

                        {/* The Imported Form */}
                        <div className="p-6 sm:p-10">
                            <Form />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TablaCatering;