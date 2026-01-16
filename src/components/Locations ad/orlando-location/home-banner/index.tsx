"use client";

import { useState, useEffect } from "react"; 
import Form from "@/shared/adForm";
import "./index.scss";
import Image from "next/image";
import Link from "next/link";
import PopupForm from "@/shared/PopupForm/Popup";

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
  const [showModal, setShowModal] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowModal(true);
    }, 30000)
    return () => clearTimeout(timer);
  }, []);

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <section
      id="home"
      className="hero-area relative min-h-[100vh] flex items-center justify-center text-white"
    >
      <div className="hero-bgimg absolute inset-0 -z-10">
        <Image
          className="object-cover"
          src={backgroundImage}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="banner-content-area grid lg:grid-cols-2 gap-20 items-center max-w-6xl mx-auto px-6 z-10">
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
            {subheading}
          </h2>

          <ul className="banner-list">
            {bulletPoints &&
              bulletPoints.map((point, index) => (
                <li
                  key={index}
                  className="mb-2"
                  dangerouslySetInnerHTML={{ __html: point }}
                />
              ))}
          </ul>

          {plan && (
            <Link
              href="/"
              className="text-white bg-red-800 hover:bg-red-900 font-medium rounded-lg text-[16px] inline-block px-5 py-4 mt-4"
            >
              {plan}
            </Link>
          )}
        </div>

        {/* Existing Form Area */}
        <div className="lg:max-h-[720px] form-area min text-white text-center text-5xl lg:mt-35 mb-15">
          <Form />
        </div>
      </div>
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div 
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={closeModal}
          ></div>
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-md p-6 animate-fadeIn">
            <button
              onClick={closeModal}
              className="absolute top-6 right-3 bg-red-800 p-2 rounded-full  text-white-500 hover:text-gray-800 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            {/* Popup Form Component */}
            <div className="mt-2">
               <PopupForm /> 
            </div>
          </div>
        </div>
      )}
    </section>
  );
}