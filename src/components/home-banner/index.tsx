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

  popupGifSrc: string;
  offerImageSrc: string;
  offerImageSrcMobile: string; // Mobile-specific offer image
  popupGifAlt?: string;
  offerImageAlt?: string;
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

    // NEW
    popupGifSrc,
    offerImageSrc,
    offerImageSrcMobile, // Mobile-specific image
    popupGifAlt = "Open offer",
    offerImageAlt = "Diwali offer",
  } = data;

  const [open, setOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLButtonElement | null>(null);
  const closeRef = React.useRef<HTMLButtonElement | null>(null);

  React.useEffect(() => {
    // Automatically open modal after 10 seconds
    const timer = setTimeout(() => {
      setOpen(true);
    }, 10000); // 10000 ms = 10 seconds

    // Cleanup timer on unmount
    return () => clearTimeout(timer);
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  React.useEffect(() => {
    if (open) {
      closeRef.current?.focus();
      document.documentElement.classList.add("overflow-hidden");
    } else {
      triggerRef.current?.focus();
      document.documentElement.classList.remove("overflow-hidden");
    }
  }, [open]);

  return (
    <section
      id="home"
      className="hero-area relative min-h-[100vh] flex items-center justify-center text-white"
    >
      <div className="hero-bgimg">
        <Image
          className="object-cover"
          src={backgroundImage}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
        />
      </div>

      <div className="banner-content-area grid lg:grid-cols-2 gap-20 items-center max-w-6xl ml-0 px-2">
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
            {subheading && subheading}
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
              className="text-white bg-red-800 hover:bg-red-900 font-medium rounded-lg text-[16px] inline-block px-5 py-4"
            >
              {plan}
            </Link>
          )}
        </div>

        <div className="lg:max-h-[720px] form-area min text-white py-10 text-center text-5xl lg:mt-35 mb-15 px-5">
          <Form />
        </div>
      </div>
      
      <button
        ref={triggerRef}
        type="button"
        aria-label="Open offer"
        onClick={() => setOpen(true)}
        className="fixed right-5 bottom-5 md:right-6 md:bottom-6 z-[60] grid place-items-center rounded-full outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/60"
      >
        <span className="relative inline-block cursor-pointer rounded-2xl shadow-xl transition-transform hover:scale-105">
          <Image
            src={popupGifSrc}
            alt={popupGifAlt}
            width={72}
            height={72}
            className="rounded-2xl"
            priority
          />
        </span>
      </button>

      {/* Modal Popup */}
      {open && (
        <div
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false); 
          }}
          className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Offer"
            className="relative w-full max-w-screen-sm md:max-w-screen-lg rounded-2xl overflow-hidden bg-white"
          >
            <button
              ref={closeRef}
              type="button"
              aria-label="Close"
              onClick={() => setOpen(false)}
              className="absolute right-3 top-3 cursor-pointer z-10 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-black shadow hover:bg-white transition"
            >
              ✕
            </button>

            <div className="relative w-full h-[100vh] max-h-[540px]">
              {/* Desktop image */}
              <Link href="https://www.tablacatering.com/services/tray-order-menu">
                <Image
                  src={offerImageSrc}
                  alt={offerImageAlt}
                  fill
                  className="object-fit bg-white hidden lg:block "
                  priority
                />
              </Link>
              
              {/* Mobile image wrapped in Link for redirection */}
              <Link href="https://www.tablacatering.com/services/tray-order-menu">
                <Image
                  src={offerImageSrcMobile} 
                  alt={offerImageAlt}
                  fill
                  className="object-contain bg-white lg:hidden"
                  sizes="(max-width: 768px) 90vw, 512px"
                  priority
                />
              </Link>
            </div>

            <div className="px-5 py-4"></div>
          </div>
        </div>
      )}
    </section>
  );
}
