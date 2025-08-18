import Link from "next/link";
import "./index.scss";
import Image from "next/image";
import React from "react";

interface CateringData {
  image: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  };
  link: {
    href: string;
    label: string;
  };
}

interface CateringProps {
  data: CateringData;
}

export default function Catering({ data }: CateringProps) {
  const {
    image: { src, alt, width = 950, height = 300 },
    link: { href, label },
  } = data;

  return (
    <section id="order" className="catering-area pb-10 md:pb-16 pt-6">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-end relative">
          <Link
            href={href}
            className="catering-order text-white bg-red-800 hover:bg-red-900 font-semibold rounded-lg text-[14px] md:text-md  px-4 md:px-5 py-4 me-2 inline-flex items-center justify-center text-center"
          >
            {label}
            <svg
              className="rtl:rotate-180 w-3.5 h-3.5 ms-2"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 14 10"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M1 5h12m0 0L9 1m4 4L9 9"
              />
            </svg>
          </Link>

          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            className=""
          />
        </div>
      </div>
    </section>
  );
}
