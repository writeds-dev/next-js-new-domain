"use client";

import Form from "@/shared/form";
import "./index.scss";
import Image from "next/image";
import React from "react";
import Link from "next/link";

interface HeroBannerData {
  backgroundImage: string;
  logoImage: string;
  heading: string;
  description: string;
  subheading?: string;
  bulletPoints?: ReadonlyArray<string>;
  imageAlt?: string;
  logoAlt?: string;
  plan?: string;
}

interface HeroBannerProps {
  data: HeroBannerData;
}

export default function HeroBanner({ data }: HeroBannerProps) {
  const {
    backgroundImage,
    logoImage,
    heading,
    description,
    subheading,
    bulletPoints,
    plan,
    imageAlt = "Hero background",
    logoAlt = "Logo icon",
  } = data;

  // REMOVED: Unused state (open, setOpen) and refs (triggerRef, closeRef).

  return (
    <section
      id="home"
      className="hero-area relative min-h-[100vh] flex items-center justify-center text-white"
    >
      <div className="hero-bgimg absolute inset-0 -z-10"> {/* Added z-index for clarity */}
        <Image
          className="object-cover"
          src={backgroundImage}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
        />
        {/* Optional: Add a subtle overlay for better text contrast */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="banner-content-area grid lg:grid-cols-2 gap-20 items-center max-w-6xl mx-auto px-6 z-10"> {/* Improved centering */}
        <div className="hero-content lg:py-10 pt-10 pb-0 rounded-lg mt-20 w-full">
          <div className="flex items-center justify-start">
            <Image
              width={40}
              height={40}
              className="mb-6"
              src={logoImage}
              alt={logoAlt}
            />
          </div>

          <h1 className="text-green text-4xl font-bold leading-12">{heading}</h1>

          <p className="text-[17px] mt-2">{description}</p>

          <h2 className="my-4 text-[22px] font-bold text-green">
            {subheading} {/* Conditional check is not needed here as it's handled by prop destructuring default value or type */}
          </h2>

          <ul className="banner-list">
            {bulletPoints &&
              bulletPoints.map((point, index) => (
                <li
                  key={index}
                  className="mb-2"
                  // Using dangerouslySetInnerHTML is acceptable for trusted content sources, 
                  // but be aware of XSS risks if data comes from user input.
                  dangerouslySetInnerHTML={{ __html: point }} 
                />
              ))}
          </ul>

          {plan && (
            <Link
              href="/" // Review this path: is '/' correct, or should it be a dynamic route?
              className="text-white bg-red-800 hover:bg-red-900 font-medium rounded-lg text-[16px] inline-block px-5 py-4 mt-4"
            >
              {plan}
            </Link>
          )}
        </div>

        {/* The form area is on the right/bottom */}
        <div className="lg:max-h-[720px] form-area min text-white py-10 text-center text-5xl lg:mt-35 mb-15 px-5">
          <Form />
        </div>
      </div>
    </section>
  );
}