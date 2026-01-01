"use client";

import React, { useState } from 'react';
import { ShoppingCart, Truck, Utensils, Smile } from 'lucide-react';
// Modal component import
import DownloadMenuModal from '../Tray-Order-Download-Menu/Page';

const SimpleOrdering = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const steps = [
        { icon: <Utensils className="w-6 h-6" />, text: "Choose your trays from our tray order menu" },
        { icon: <Truck className="w-6 h-6" />, text: "Select pickup or delivery in Eden Prairie" },
        { icon: <ShoppingCart className="w-6 h-6" />, text: "We prepare everything fresh" },
        { icon: <Smile className="w-6 h-6" />, text: "You enjoy stress-free hosting" },
    ];

    return (
        <section className="relative bg-[#1a1a1a] text-white py-16 px-6 md:px-12 flex justify-center min-h-screen">
            <div className="max-w-4xl w-full">
                {/* Header Section */}
                <div className="mb-10">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
                        Simple Ordering. <span className="text-gray-400">Reliable Results.</span>
                    </h2>
                    <p className="text-lg md:text-xl text-gray-300 font-light">
                        We’ve made tray ordering easy — even for last-minute plans.
                    </p>
                </div>

                {/* How It Works List */}
                <div className="space-y-8 mb-12">
                    <h3 className="text-xl font-semibold uppercase tracking-widest text-red-800">How it works:</h3>
                    <ul className="space-y-6">
                        {steps.map((step, index) => (
                            <li key={index} className="flex items-start gap-4 group">
                                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm font-bold group-hover:bg-red-800 transition-colors duration-300">
                                    {index + 1}
                                </div>
                                <p className="text-lg md:text-xl text-gray-200">
                                    {step.text.split('tray order menu').map((part, i, arr) => (
                                        <React.Fragment key={i}>
                                            {part}
                                            {i < arr.length - 1 && (
                                                <span 
                                                    onClick={() => setIsModalOpen(true)}
                                                    className="font-bold border-b border-red-800 cursor-pointer hover:text-red-800 transition-colors"
                                                >
                                                    tray order menu
                                                </span>
                                            )}
                                        </React.Fragment>
                                    ))}
                                </p>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Warning Section */}
                <div className="bg-white/5 border-l-4 border-red-800 p-6 mb-10">
                    <p className="text-lg font-medium">Limited same-day and next-day tray slots available.</p>
                    <p className="text-gray-400">Advance orders are strongly recommended.</p>
                </div>

                {/* Main CTA Button */}
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-red-800 cursor-pointer hover:text-white transition-all duration-300 shadow-lg"
                >
                    Select Trays & Start Your Order 
                </button>

                {/* --- MODAL INTEGRATION --- */}
                {/* Manual backdrop aur X button hata diya hai, ab modal component handle karega */}
                <DownloadMenuModal 
                    open={isModalOpen} 
                    onClose={() => setIsModalOpen(false)} 
                />
            </div>
        </section>
    );
};

export default SimpleOrdering;