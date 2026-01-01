import React from "react";
import Image from "next/image";
import SangeetForm from "./sangeetForm";

export default function Sangeet() {
  return (
    <section className="sangeet-area mt-10">
      <div className="relative flex max-w-6xl mx-auto px-6 overflow-hidden">
        <div className="relative w-full">
          <Image
            src="/shared/wedding/sangeet-area.webp"
            width={1200}
            height={700}
            alt="Sangeet"
            className="w-full h-[500px] sm:h-[500px] md:h-[550px] rounded-xl object-cover"
          />
          <div
            className="
              absolute 
              top-1/2 right-3 md:right-5 left-auto 
              -translate-y-1/2 
              rounded-xl border border-white 
              bg-white py-6 px-6 
              shadow-lg shadow-black/5 
              saturate-200 backdrop-blur-sm 
              max-w-lg
              sm:max-w-md
              md:max-w-lg
              w-[92%] sm:w-auto
            "
          >
            <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-black mb-4">
              Sangeet Night
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-800 mb-6">
              A Sangeet is more than just an event — it’s an auspicious night
              where your loved ones find joy, music, and endless dancing. We
              tune in with your favourite cuisine and make this festive vibe
              even more special. As they say, the way to the heart is through
              the stomach. We ensure to present the best — from starters to main
              courses — where every dish serves your guests with energy and
              leaves them with a lasting smile.
            </p>
            <SangeetForm />
            
          </div>
        </div>
      </div>
    </section>
  );
}