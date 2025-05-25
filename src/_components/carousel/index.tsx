"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import Image from "next/image";

export default function Carousel({slides}:any) {
  return (
    <Swiper
      slidesPerView={1}
      centeredSlides
      pagination={{ clickable: true }}
      autoplay={{ delay: 5000, disableOnInteraction: false }}
      modules={[Autoplay, Pagination, Navigation]}
    >
      {slides.map((src:any, index:number) => (
        <SwiperSlide key={index}>
          <Image
            className="img-fluid object-cover large-height"
            src={src}
            width={900}
            height={500}
            priority
            alt={`Slide ${index + 1}`}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
