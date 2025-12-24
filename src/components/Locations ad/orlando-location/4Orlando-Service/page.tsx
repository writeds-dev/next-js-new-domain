"use client"
import React, { useState } from 'react';
import { ChefHat, Flame, UtensilsCrossed, Leaf, Wheat, X } from 'lucide-react';
import Form from '@/shared/appForm';


const Orlandoservice = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleModal = () => setIsOpen(!isOpen);

    const steps = [
        {
            id: "01.",
            title: "Slow-cooked curries",
            icon: <ChefHat className="w-8 h-8 md:w-10 md:h-10 text-red-800" />,
        },
        {
            id: "02.",
            title: "Tandoor specialties",
            icon: <Flame className="w-8 h-8 md:w-10 md:h-10 text-red-800" />,
        },
        {
            id: "03.",
            title: "Aromatic Biryanis",
            icon: <UtensilsCrossed className="w-8 h-8 md:w-10 md:h-10 text-red-800" />,
        },
        {
            id: "04.",
            title: "Freshly prepared breads",
            icon: <Wheat className="w-8 h-8 md:w-10 md:h-10 text-red-800" />,
        },
        {
            id: "05.",
            title: "Robust Veg Options",
            icon: <Leaf className="w-8 h-8 md:w-10 md:h-10 text-red-800" />,
        },
    ];

    return (
        <section className="bg-black py-16 px-4 sm:px-6 font-sans overflow-hidden relative">
            <div className="max-w-[1400px] mx-auto text-center">

                {/* Header Section */}
                <div className="flex flex-col items-center mb-16 md:mb-24">
                    <div className="flex items-center gap-3 text-red-800 font-bold tracking-[0.2em] text-xs sm:text-sm uppercase mb-4">
                        <span className="w-6 sm:w-10 h-[2px] bg-red-800"></span>
                        HOW WE CRAFT IT
                        <span className="w-6 sm:w-10 h-[2px] bg-red-800"></span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white mb-6 leading-tight">
                        A Catering Menu <br className="hidden sm:block" /> Guests Remember
                    </h2>
                    <p className="text-white/80 max-w-2xl text-base sm:text-lg leading-relaxed px-4">
                        Tabla’s catering menu features Indian dishes that balance comfort, flavor, and presentation.
                    </p>
                </div>

                {/* Fixed Horizontal Grid */}
                <div className="relative grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-y-20 lg:gap-x-2">
                    {steps.map((step, index) => (
                        <div key={index} className="flex flex-col items-center group relative w-full">

                            {/* Hexagon Wrapper */}
                            <div className="relative mb-10">
                                <div className="w-28 h-32 sm:w-32 sm:h-36 bg-white shadow-[0_15px_50px_rgba(255,255,255,0.05)] clip-hex flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
                                    {step.icon}
                                </div>

                                <div className="absolute -top-1 -right-1 w-10 h-10 bg-red-800 rounded-full flex items-center justify-center text-white font-bold text-sm border-4 border-black shadow-md">
                                    {step.id}
                                </div>
                            </div>

                            {/* Text Content */}
                            <div className="text-center px-4 w-full">
                                <h3 className="text-lg sm:text-xl text-white mb-3 group-hover:text-red-800 transition-colors font-medium">
                                    {step.title}
                                </h3>
                            </div>

                            {/* Connector Arrows */}
                            {index !== steps.length - 1 && (
                                <div className="hidden lg:block absolute top-[15%] -right-1/2 w-full translate-x-[10%] z-0 pointer-events-none opacity-30">
                                    <svg width="100%" height="20" viewBox="0 0 100 20" fill="none">
                                        <path d="M0 10H100" stroke="#ffffff" strokeWidth="1" strokeDasharray="6 4" />
                                        <path d="M95 5L100 10L95 15" stroke="#ffffff" strokeWidth="1" />
                                    </svg>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* CTA Button */}
                <div className="mt-20">
                    <button
                        onClick={toggleModal}
                        className="bg-red-800 text-white font-bold px-12 py-5 rounded-full transition-all shadow-[0_10px_30px_rgba(153,27,27,0.4)] hover:bg-red-900 hover:-translate-y-1 active:scale-95 cursor-pointer"
                    >
                        View the Indian Catering Menu
                    </button>
                </div>
            </div>

            {/* --- POPUP MODAL --- */}
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    {/* Dark Overlay with Blur */}
                    <div
                        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity"
                        onClick={toggleModal}
                    ></div>

                    {/* Modal Content */}
                    <div className="relative bg-white rounded-[40px] shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto z-10 animate-in fade-in zoom-in duration-300">
                        {/* Close Button */}
                        <button
                            onClick={toggleModal}
                            className="absolute top-6 right-6 p-2 bg-gray-800 cursor-pointer hover:bg-red-800 hover:text-white rounded-full transition-all z-20"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        {/* Form Wrap */}
                        <div className="p-8 sm:p-12">
                            <div className="text-center mb-8">
                            </div>
                            <Form />
                        </div>
                    </div>
                </div>
            )}

            <style jsx>{`
        .clip-hex {
          clip-path: polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%);
        }
      `}</style>
        </section>
    );
};

export default Orlandoservice;