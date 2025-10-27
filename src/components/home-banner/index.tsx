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

  const [open, setOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLButtonElement | null>(null);
  const closeRef = React.useRef<HTMLButtonElement | null>(null);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(true);
    }, 10000)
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

    </section>
  );
}
