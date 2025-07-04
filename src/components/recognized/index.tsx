import "./index.scss";
import Image from "next/image";
import React from "react";

interface AwardImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

interface RecognizedProps {
  title: string;
  images: AwardImage[];
}

export default function Recognized({ title, images }: RecognizedProps) {
  return (
    <section id="recognized-by" className="recognized-area text-center py-16">
      <h2 className="text-3xl font-bold text-white text-center uppercase tracking-[.08em]">
        {title}
      </h2>
      <div className="w-16 h-1 bg-white mx-auto my-4"></div>

      <div className="max-w-6xl mx-auto px-6 mt-16 flex flex-wrap items-center justify-center gap-10">
        {images.map((img, index) => (
          <div
            key={index}
            className="lg:w-1/6 md:w-1/4 awards-img flex items-center justify-center"
          >
            <Image
              src={img.src}
              alt={img.alt}
              width={img.width || 150}
              height={img.height || 100}
              className="object-contain"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
