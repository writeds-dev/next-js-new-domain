"use client";
import React, {useState, TouchEvent } from 'react'; 
import { ChevronLeft, ChevronRight, X, Menu } from 'lucide-react';
import Form from '@/shared/appForm';

interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

const InquiryModal = ({ open, handleClose }: { open: boolean, handleClose: () => void }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-8">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={handleClose}
      ></div>
      
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm sm:max-w-md md:max-w-lg max-h-[90vh] overflow-hidden z-10 flex flex-col mx-3 sm:mx-8">
        <div className="bg-red-800 text-white px-4 sm:px-5 md:px-6 py-3 sm:py-4 flex items-center gap-2 sm:gap-3 min-h-[56px] sm:min-h-[64px] flex-shrink-0">
          <Menu className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" />
          <h2 className="text-sm sm:text-base md:text-lg font-bold leading-tight flex-1 pr-8 line-clamp-2">
            Inquiry for: Tabla Catering
          </h2>
          <button 
            onClick={handleClose}
            className="absolute right-2 top-2 sm:right-3 sm:top-3 p-1.5 sm:p-2 hover:bg-white/10 rounded-full transition-colors bg-white/10"
            aria-label="close"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        <div className="p-4 sm:p-6 md:p-8 bg-white overflow-y-auto flex-1 max-h-[80vh]">
          <div className="text-center text-gray-500 py-4"><Form/></div>
        </div>
      </div>
    </div>
  );
};

const TestimonialSection: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // -- NEW: Swipe State Variables --
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const minSwipeDistance = 50; // Itna pixel move hone par hi swipe maana jayega

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const testimonials: Testimonial[] = [
    {
      quote: "We partnered with Tabla Indian Catering for a large community event with over 400 guests, and the experience exceeded expectations at every level. The professionalism, organization, and attention to detail were outstanding. Every dish — from appetizers to desserts — delivered authentic Indian flavors. The goat biryani, Rogan Josh, pav bhaji, and pani puri live stations were a huge hit. Exceptional food, great pricing, and phenomenal service.",
      name: "Shaila Singh",
      role: "Community Organizer",
    },
    {
      quote: "We hired Tabla Catering for our wedding in Orlando, and the experience was seamless from start to finish. The food was phenomenal — guests are still talking about the Butter Chicken, Paneer Tikka, and beautifully presented appetizers. What truly stood out was the personalized service and attention to detail. For anyone seeking elevated wedding catering with flawless execution, Tabla is the clear choice",
      name: "Mike Jones",
      role: "Groom",
    },
    {
      quote: "Tabla catered our wedding and absolutely impressed every single guest. The quality, variety, and presentation were outstanding. Even our other vendors commented on how exceptional the food was. The chaat food station was a showstopper, and they handled halal, vegetarian, and gluten-free needs effortlessly. Professional, responsive, and a joy to work with — we wouldn't hesitate to choose Tabla again",
      name: "Katherine Quintero",
      role: "Bride",
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // -- NEW: Touch Handlers --
  const onTouchStart = (e: TouchEvent) => {
    setTouchEnd(null); // Reset
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextSlide(); // Left swipe kiya matlab next slide dikhao
    }
    if (isRightSwipe) {
      prevSlide(); // Right swipe kiya matlab pichli slide dikhao
    }
  };

  return (
    <section className="py-12 sm:py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 sm:mb-10 md:mb-12 border-b border-gray-100 pb-6 sm:pb-8 md:pb-10 gap-6 md:gap-0">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <span className="flex gap-1">
                {[1, 2, 3].map((i) => (
                  <span key={i} className="w-1.5 h-1.5 rounded-full bg-red-800"></span>
                ))}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-gray-400 leading-tight">
              What Guests Say About <span className="text-red-800">Tabla</span>
            </h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-gray-400 max-w-lg">
              Over 10,000+ guests serving and counting. Tabla Catering is the go-to choice for authentic Indian cuisine catering nationwide — and our calendar fills quickly. Lock in your date before it&apo;s gone. 
            </p>
          </div>

          <div className="hidden md:flex gap-3 lg:gap-4 mb-2 flex-shrink-0">
            <button 
              onClick={prevSlide}
              className="w-12 h-12 lg:w-14 lg:h-14 rounded-full border border-gray-200 flex items-center justify-center hover:bg-red-800 hover:text-white transition-all text-gray-400 disabled:opacity-30 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={nextSlide}
              className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-red-800 text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all disabled:opacity-30 cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="relative">
          {/* KEY CHANGE: Added onTouch handlers here.
            Ab jab user is div ke andar touch karega, events fire honge.
          */}
          <div 
            className="overflow-hidden touch-pan-y" 
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            <div 
              className="flex w-full transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((item, index) => (
                <div key={index} className="w-full min-w-full flex-shrink-0 px-2 sm:px-4 box-border">
                  <div className="flex flex-col gap-4 sm:gap-5 md:gap-6 items-start py-4 select-none"> {/* select-none added to prevent text selection while swiping */}
                    <div className="w-9 h-9 sm:w-10 sm:h-10 bg-[#FF6B35] rounded-full flex items-center justify-center text-white shadow-lg flex-shrink-0">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.154c-2.433.914-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                      </svg>
                    </div>

                    <div className="flex flex-col">
                      <p className="text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed mb-4 sm:mb-5 md:mb-6 italic">
                        {item.quote}
                      </p>
                      <div className="w-10 sm:w-12 h-1 bg-[#FF6B35] mb-3 sm:mb-4"></div>
                      <div>
                        <h4 className="text-lg sm:text-xl font-bold text-gray-400">{item.name}</h4>
                        <p className="text-xs sm:text-sm font-semibold text-gray-400 uppercase tracking-tighter">
                          {item.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Navigation Dots */}
          <div className="flex md:hidden justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentSlide === index ? 'bg-red-800 w-6' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-10 sm:mt-12 md:mt-16 text-center px-4">
          <button 
            onClick={handleOpenModal}
            className="bg-red-800 text-white px-6 sm:px-8 md:px-10 py-3 sm:py-3.5 md:py-4 rounded-full font-bold text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl shadow-xl hover:bg-red-900 hover:-translate-y-1 transition-all flex cursor-pointer items-center justify-center gap-2 sm:gap-3 mx-auto w-full sm:w-auto max-w-md sm:max-w-none"
          >
            <span className="text-center leading-tight">Check Availability & Get Pricing Now</span>
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" />
          </button>
          <p className="mt-3 sm:mt-4 text-xs sm:text-sm font-bold text-red-700 animate-pulse">
            Lock in your date before it&apos;s gone!
          </p>
        </div>
      </div>

      <InquiryModal open={isModalOpen} handleClose={handleCloseModal} />
    </section>
  );
};

export default TestimonialSection;