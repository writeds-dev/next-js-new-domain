import "./index.scss";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function AboutSpecialWeddingIndian() {
  return (
    <section id="about" className="about-area pt-16 pb-10 md:py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="about-inner flex gap-14 items-center">
          <div className="w-1/2">
            <div className="about-img">
              <div className="relative center-img mb-6">
                <Image
                  width={400}
                  height={400}
                  className="rounded-lg shadow-lg max-w-md"
                  src="/shared/indian/about.webp"
                  alt="About Wedding Indian"
                />
              </div>
            </div>
          </div>

          <div className="w-1/2 tabla-about-catering">
            <h2 className="text-red-800 dark:text-red-600 text-3xl lg:text-4xl font-bold">
              Live Food Stations = Dinner and a Show
            </h2>
            <div className="mt-3 text-[14px] leading-6 text-gray-700 dark:text-white">
              <p className="mt-3 text-[16px]">
                We can prepare the food right in front of your guests, so they
                can see, smell, and taste the food at its best.
              </p>
              <ul className="my-4 menu-list">
                <li className="mb-2 text-[16px]">Tandoori Grill</li>
                <li className="mb-2 text-[16px]">Chaat and Dosa Station</li>
                <li className="mb-2 text-[16px]">Kulfi and Indian Desserts</li>
                <li className="mb-2 text-[16px]">Indo‑Chinese Stir‑Fry</li>
              </ul>
              <p className="mt-3 text-[16px]">
                Live stations will provide a fun filled party and keep the food
                hot and fresh.
              </p>
              <p className="mt-3 text-xl">
                Want to discuss ideas for your sangeet or reception?
              </p>
              <Link
                href="#home"
                className="text-white bg-red-800 hover:bg-red-900 font-semibold rounded-lg text-[16px] inline-block px-5 py-4 mt-4"
              >
                Speak To A Professional For Custom Catering Ideas!
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
