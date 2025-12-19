"use client";

import React, { useState } from "react";
import { ArrowRight, X } from "lucide-react";
import Form from "@/shared/appForm";
export default function EventCTA() {
    const [isFormOpen, setIsFormOpen] = useState(false);

    const handleOpenForm = () => setIsFormOpen(true);
    const handleCloseForm = () => setIsFormOpen(false);

    return (
        <section className="relative overflow-hidden py-8 sm:py-10 md:py-12 px-4 sm:px-6">
            <div 
                className="absolute inset-0 opacity-10" 
            />
            <div className="absolute" />

            <div className="relative max-w-5xl mx-auto text-center">
                <span className="inline-block mb-4 sm:mb-5 md:mb-6 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-white/10 text-black dark:text-white text-xs sm:text-sm font-semibold border border-yellow-300/50 uppercase tracking-wider">
                    Exclusive Service
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-gray dark:text-white mb-3 sm:mb-4 leading-tight px-2 sm:px-0">
                    Make Your Event <span className="text-red-800 drop-shadow-lg">Effortless</span>
                    <br className="hidden sm:block" /> and Truly Exceptional
                </h2>
                
                <button
                    onClick={handleOpenForm}
                    className="inline-flex items-center justify-center gap-2 sm:gap-3 
                                bg-red-800 text-white mb-8 sm:mb-10 
                                px-8 sm:px-12 md:px-16 lg:px-20 py-3.5 sm:py-4 md:py-5 text-sm sm:text-base md:text-lg lg:text-xl font-bold
                                rounded-full cursor-pointer
                                transition-all duration-300 
                                hover:bg-red-700 hover:shadow-yellow-500/60 hover:scale-[1.05]
                                w-full sm:w-auto max-w-md sm:max-w-none mx-auto"
                >
                    <span className="text-center">Request Your Catering Quote</span>
                    <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" />
                </button>
            </div>
            {isFormOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm transition-opacity duration-300 p-3 sm:p-4"
                    onClick={handleCloseForm}
                >
                    <div
                        className="relative bg-white rounded-xl sm:rounded-2xl shadow-2xl shadow-red-900/50 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 md:p-10 transition-transform duration-300 transform scale-100"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={handleCloseForm}
                            className="absolute top-3 right-3 sm:top-4 sm:right-4 text-white hover:text-white cursor-pointer bg-red-800 hover:bg-red-700 transition-colors rounded-full p-1.5 sm:p-2"
                            aria-label="Close form"
                        >
                            <X className="w-6 h-6 sm:w-7 sm:h-7" />
                        </button>

                        <div className="text-center text-gray-500 py-4">
                            <Form/>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}