"use client";

import React, { useState } from "react";
import Form from "@/shared/appForm"; 
import { ArrowRight, X } from "lucide-react";

export default function EventCTA() {
    const [isFormOpen, setIsFormOpen] = useState(false);

    const handleOpenForm = () => setIsFormOpen(true);
    const handleCloseForm = () => setIsFormOpen(false);

    return (
        <section className="relative overflow-hidden  py-10 px-6  ">
            <div 
                className="absolute inset-0 opacity-10" 
                style={{
                    backgroundImage: "repeating-linear-gradient(45deg, #a00000 0, #a00000 1px, transparent 0, transparent 50%)",
                    backgroundSize: "10px 10px"
                }}
            />
            <div className="absolute" />

            <div className="relative max-w-5xl mx-auto text-center">
                <span className="inline-block mb-6 px-5 py-2 rounded-full bg-white/10 text-black dark:text-white text-sm font-semibold border border-yellow-300/50 uppercase tracking-wider">
                    Exclusive Service
                </span>
                <h2 className="text-4xl sm:text-6xl font-extrabold text-gray dark:text-white mb-4 leading-tight">
                    Make Your Event <span className="text-red-800 drop-shadow-lg">Effortless</span>
                    <br className="hidden sm:block" /> and Truly Exceptional
                </h2>
                <p className="text-xl  dark:text-red-100  max-w-3xl mx-auto mb-12">
                    Tabla Catering is highly sought after for weddings, corporate events, and grand gatherings. 
                    Secure your preferred date now before our calendar fills up.
                </p>
                <button
                    onClick={handleOpenForm}
                    className="inline-flex items-center gap-3 
                                bg-red-800 text-white 
                                px-14 sm:px-20 py-5 text-md md:text-md lg:text-xl font-bold
                                rounded-full cursor-pointer
                                transition-all duration-300 
                                hover:bg-red-700 hover:shadow-yellow-500/60 hover:scale-[1.05]"
                >
                    Request Your Catering Quote
                    <ArrowRight className="w-6 h-6" />
                </button>
            </div>
            {isFormOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm transition-opacity duration-300 cursor-pointer"
                    onClick={handleCloseForm}
                >
                    <div
                        className="relative bg-white rounded-2xl shadow-2xl shadow-red-900/50 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-8 sm:p-10 transition-transform duration-300 transform scale-100"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={handleCloseForm}
                            className="absolute top-4 right-4 text-white hover:text-white cursor-pointer bg-red-800 transition-colors"
                            aria-label="Close form"
                        >
                            <X className="w-7 h-7" />
                        </button>
                        <h3 className="text-3xl font-extrabold text-gray-900 mb-2 text-center">
                            Get Your Custom Catering Quote
                        </h3>
                        <Form />
                    </div>
                </div>
            )}
        </section>
    );
}