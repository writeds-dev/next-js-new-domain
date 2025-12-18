"use client";
import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { HiArrowLeft, HiArrowRight } from "react-icons/hi2";
import { Dialog, DialogContent, DialogTitle, Box, IconButton, Zoom } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { MdOutlineMenuBook } from "react-icons/md";
import Form from "@/shared/appForm";
import 'swiper/css';
import 'swiper/css/navigation';

interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

const InquiryModal = ({ open, handleClose }: { open: boolean, handleClose: () => void }) => (
  <Dialog 
    open={open} 
    onClose={handleClose} 
    maxWidth="sm" 
    fullWidth
    TransitionComponent={Zoom}
    PaperProps={{
      style: { borderRadius: 16, overflow: 'hidden' }
    }}
  >
    <Box>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        className="bg-red-800 text-white"
        px={3}
        py={2}
      >
        <DialogTitle sx={{ p: 0, fontSize: '1.25rem', fontWeight: 600 }} className="flex gap-2 items-center">
          <MdOutlineMenuBook /> Inquiry for: Tabla Catering
        </DialogTitle>
        <IconButton onClick={handleClose} size="small">
          <CloseIcon className="text-white" />
        </IconButton>
      </Box>
      <DialogContent sx={{ py: 4, px: 3 }}>
        <Form />
      </DialogContent>
    </Box>
  </Dialog>
);

const TestimonialSection: React.FC = () => {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const testimonials: Testimonial[] = [
    {
      quote: "We partnered with Tabla Indian Catering for a large community event with over 400 guests, and the experience exceeded expectations at every level. The professionalism, organization, and attention to detail were outstanding.",
      name: "Shaila Singh",
      role: "Community Organizer",
    },
    {
      quote: "We hired Tabla Catering for our wedding in Orlando, and the experience was seamless from start to finish. The food was phenomenal — guests are still talking about the Butter Chicken and Paneer Tikka.",
      name: "Mike Jones",
      role: "Groom",
    },
    {
      quote: "Tabla catered our wedding and absolutely impressed every single guest. The quality, variety, and presentation were outstanding. Even our other vendors commented on how exceptional the food was.",
      name: "Katherine Quintero",
      role: "Bride",
    }
  ];

  return (
    <section className="py-20 ">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-gray-100 pb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="flex gap-1">
                {[1, 2, 3].map((i) => (
                  <span key={i} className="w-1.5 h-1.5 rounded-full bg-red-800"></span>
                ))}
              </span>
            </div>
            <h2 className="text-5xl font-black text-gray-400 dark:text-white leading-tight">
              What Guests Say About <span className="text-red-800">Tabla</span>
            </h2>
            <p className="mt-4 text-gray-400 dark:text-white max-w-lg">
              Over 10,000+ guests served. We are the go-to choice for authentic Indian cuisine nationwide.
            </p>
          </div>

          <div className="hidden md:flex gap-4 mb-2">
            <button 
              ref={prevRef}
              className="w-14 h-14 rounded-full border border-gray-200 flex items-center justify-center hover:bg-red-800 hover:text-white transition-all text-gray-400 disabled:opacity-30 cursor-pointer"
            >
              <HiArrowLeft size={24} />
            </button>
            <button 
              ref={nextRef}
              className="w-14 h-14 rounded-full bg-red-800 text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all disabled:opacity-30 cursor-pointer"
            >
              <HiArrowRight size={24} />
            </button>
          </div>
        </div>

        <div className="relative">
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={50}
            slidesPerView={1}
            autoplay={{ delay: 5000 }}
            breakpoints={{
              1024: { slidesPerView: 2, spaceBetween: 80 }
            }}
            onInit={(swiper) => {
              if (swiper.params.navigation && typeof swiper.params.navigation !== 'boolean') {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
                swiper.navigation.init();
                swiper.navigation.update();
              }
            }}
            className="testimonial-swiper"
          >
            {testimonials.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="flex flex-col gap-6 items-start py-4">
                  {/* Quote Icon Only */}
                  <div className="w-10 h-10 bg-[#FF6B35] rounded-full flex items-center justify-center text-white shadow-lg">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.154c-2.433.914-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                  </div>

                  <div className="flex flex-col">
                    <p className="text-gray-400 dark:text-white text-lg leading-relaxed mb-6 italic">
                      {item.quote}
                    </p>
                    <div className="w-12 h-1 bg-[#FF6B35] mb-4"></div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-400 dark:text-white">{item.name}</h4>
                      <p className="text-sm font-semibold text-gray-400 uppercase tracking-tighter">
                        {item.role}
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gray-100 z-0"></div>
        </div>

        {/* --- CTA Section --- */}
        <div className="mt-16 text-center">
            <button 
              onClick={handleOpenModal}
              className="bg-red-800 text-white px-10 py-4 rounded-full font-bold text-md md:text-lg lg:text-xl shadow-xl hover:bg-red-900 hover:-translate-y-1 transition-all flex cursor-pointer items-center gap-3 mx-auto"
            >
              Check Availability & Get Pricing Now
              <HiArrowRight />
            </button>
            <p className="mt-4 text-sm font-bold text-red-700 animate-pulse">
              Lock in your date before it&apos;s gone!
            </p>
        </div>
      </div>

      {/* --- The Modal --- */}
      <InquiryModal open={isModalOpen} handleClose={handleCloseModal} />
    </section>
  );
};

export default TestimonialSection;