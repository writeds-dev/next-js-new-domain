"use client" 
import { useState } from "react"
import { CalendarCheck, ArrowRight, X } from "lucide-react"
import Form from "@/shared/appForm";

export function BookingCta() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleModal = () => setIsOpen(!isOpen);

  return (
    <section className="bg-white py-16 md:py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="relative overflow-hidden bg-white rounded-3xl shadow-2xl border border-stone-200">
          <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-red-50 rounded-full blur-3xl opacity-50" />
          
          <div className="relative p-8 md:p-12 lg:p-16 flex flex-col items-center text-center">
            <div className="mb-8 relative">
              <div className="absolute inset-0 bg-red-800 blur-xl opacity-20 rounded-full"></div>
              <div className="relative bg-gradient-to-br from-red-700 to-red-900 text-white rounded-2xl p-4 shadow-lg">
                <CalendarCheck className="w-8 h-8 md:w-10 md:h-10" />
              </div>
            </div>

            <h2 className="text-3xl md:text-3xl lg:text-4xl font-extrabold text-stone-900 tracking-tight mb-6">
              Limited Availability — <span className="text-red-800">Book Early</span>
            </h2>

            <div className="max-w-2xl space-y-4 mb-10">
              <p className="text-md md:text-xl text-stone-600 font-medium">
                To maintain quality, we accept a limited number of catering events per day.
              </p>
              <p className="text-base md:text-lg text-stone-500">
                Peak dates book quickly — especially holidays and weekends in Orlando.
              </p>
            </div>

            {/* Click to Open Modal */}
            <button 
              onClick={toggleModal}
              className="group relative bg-red-800 text-white px-10 py-5 rounded-full text-lg font-bold hover:bg-red-900 transition-all duration-300 shadow-[0_10px_20px_-10px_rgba(153,27,27,0.5)] hover:-translate-y-1 flex items-center gap-2"
            >
              Secure Your Catering Date
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>    
          </div>
        </div>
      </div>

      {/* --- MODAL POPUP --- */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop (Background Blur) */}
          <div 
            className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm transition-opacity"
            onClick={toggleModal} 
          />

          {/* Modal Content Card */}
          <div className="relative bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
            {/* Header with Close Button */}
            <div className="flex items-center justify-between p-6 border-b border-stone-100">
              <h3 className="text-xl font-bold text-stone-900">Book Your Catering</h3>
              <button 
                onClick={toggleModal}
                className="p-2 hover:bg-stone-100 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-stone-500" />
              </button>
            </div>

            {/* Form Container */}
            <div className="p-6 max-h-[80vh] overflow-y-auto">
              <Form /> {/* Aapka shared form component yahan render hoga */}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}