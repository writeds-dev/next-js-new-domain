"use client";

import React, { useState, useEffect } from "react";
import { ArrowRight, X, Star } from "lucide-react";
import Form from "@/shared/adForm";

export default function EventCTA() {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    // Simple fade-in effect on mount
    useEffect(() => {
        setIsVisible(true);
    }, []);

    const handleOpenForm = () => {
        setIsFormOpen(true);
        // Prevent background scrolling when modal is open
        document.body.style.overflow = 'hidden';
    };

    const handleCloseForm = () => {
        setIsFormOpen(false);
        document.body.style.overflow = 'unset';
    };

    return (
        <section className="relative overflow-hidden py-20 px-4 sm:px-6 bg-stone-50">
            {/* --- Background Decorative Elements --- */}
            <div className="absolute inset-0 z-0">
                {/* Subtle Radial Gradient */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-50/50 via-stone-50 to-stone-50" />

                {/* Dot Pattern Overlay */}
                <div className="absolute inset-0 opacity-[0.03]"
                    style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}
                />
            </div>

            {/* decorative floating blur blobs */}
            <div className="absolute top-10 left-10 w-64 h-64 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
            <div className="absolute bottom-10 right-10 w-72 h-72 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000" />

            {/* --- Main Content --- */}
            <div className={`relative z-10 max-w-4xl mx-auto text-center transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>

                {/* Badge */}
                <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-white border border-stone-200 shadow-sm text-stone-600 text-xs sm:text-sm font-medium uppercase tracking-widest">
                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                    <span>Premium Catering Service</span>
                </div>

                {/* Headline */}
                <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-stone-900 mb-6 leading-[1.1] tracking-tight">
                    Make Your Event <br className="hidden sm:block" />
                    <span className="font-serif  font-light text-red-800">Effortless</span> & Exceptional
                </h2>

                <p className="max-w-2xl mx-auto text-stone-500 text-lg mb-10 leading-relaxed">
                    Experience culinary excellence tailored to your unique taste. From intimate gatherings to grand celebrations, we handle the details so you can enjoy the moment.
                </p>

                {/* CTA Button */}
                <button
                    onClick={handleOpenForm}
                    className="group relative inline-flex items-center justify-center gap-3 
                               bg-red-900 text-white 
                               px-10 py-5 text-lg font-semibold tracking-wide
                               rounded-full cursor-pointer
                               transition-all duration-300 
                               hover:bg-red-800 hover:shadow-xl hover:shadow-red-900/20 hover:-translate-y-1"
                >
                    <span>Request Your Quote</span>
                    <span className="bg-white/20 rounded-full p-1 transition-transform duration-300 group-hover:translate-x-1">
                        <ArrowRight className="w-4 h-4" />
                    </span>
                </button>

                {/* Trust Text */}
                <p className="mt-6 text-sm text-stone-400 font-medium">
                    No obligation • Custom Menus • 24hr Response
                </p>
            </div>

            {/* --- Modal Form --- */}
            {isFormOpen && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
                >
                    {/* Backdrop with Blur */}
                    <div
                        className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm transition-opacity"
                        onClick={handleCloseForm}
                    />

                    {/* Modal Card */}
                    <div
                        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden transform transition-all animate-in fade-in zoom-in-95 duration-300 flex flex-col max-h-[90vh]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Modal Header */}
                        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100 bg-stone-50/50">
                            <h3 className="text-lg font-bold text-stone-800">
                                Get Your Custom Quote
                            </h3>
                            <button
                                onClick={handleCloseForm}
                                className="p-2 text-stone-400 hover:text-red-700 hover:bg-red-50 rounded-full transition-all duration-200"
                                aria-label="Close form"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Form Container (Scrollable) */}
                        <div className="p-6 sm:p-8 overflow-y-auto">
                            <Form />
                        </div>

                        {/* Modal Footer (Optional decoration) */}
                        <div className="h-1.5 w-full bg-gradient-to-r from-red-800 via-red-600 to-red-800" />
                    </div>
                </div>
            )}
        </section>
    );
}