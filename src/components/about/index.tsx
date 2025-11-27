"use client"
import "./index.scss";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface AboutSectionData {
  leftImage: {
    src: string;
    alt: string;
    text: string;
    highlight: string;
  };
  centerImage: {
    src: string;
    alt: string;
  };
  rightContent: {
    heading: string;
    initialParagraphs: string[];
    expandableParagraphs?: string[];
    reception?: string;
  };
}

interface AboutProps {
  data: AboutSectionData;
}

export default function About({ data }: AboutProps) {
  const [isExpanded, toggleExpanded] = React.useReducer((prev) => !prev, false);

  const {
    leftImage,
    centerImage,
    rightContent: {
      heading,
      initialParagraphs,
      expandableParagraphs,
      reception,
    },
  } = data;

  return (
    <section id="about" className="about-area py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="about-inner flex gap-14 items-center">
          <div className="w-1/3">
            <div className="flex items-center justify-center">
              <Image
                width={250}
                height={200}
                src={leftImage.src}
                alt={leftImage.alt}
              />
            </div>
            <p className="mt-4 mb-6 text-center text-[17px] leading-6">
              {leftImage.text}{" "}
              <span className="font-semibold">{leftImage.highlight}</span>
            </p>
          </div>
          <div className="w-1/3">
            <div className="relative center-img mb-6">
              <Image
                width={400}
                height={600}
                className="rounded-lg shadow-lg max-w-md"
                src={centerImage.src}
                alt={centerImage.alt}
              />
            </div>
          </div>
          <div className="w-1/3 tabla-about-catering">
            <h2 className="text-red-800 text-2xl font-bold leading-8">
              {heading}
            </h2>

            <div className="mt-3 text-[14px] leading-6 text-gray-700 dark:text-gray-300">
              {initialParagraphs.map((para, index) => (
                <p key={index} className="mt-3" dangerouslySetInnerHTML={{ __html: para }}>
                  {/* {para} */}
                </p>
              ))}

              {isExpanded &&
                expandableParagraphs?.map((para, index) => (
                  <p key={`exp-${index}`} className="mt-3" dangerouslySetInnerHTML={{ __html: para }}>
                    {/* {para} */}
                  </p>
                ))}

              {expandableParagraphs && (
                <button
                  onClick={toggleExpanded}
                  className="text-red-800 font-medium mt-2 cursor-pointer focus:outline-none"
                >
                  {isExpanded ? "Show less" : "Read more..."}
                </button>
              )}

              {reception && (
                <Link
                  href="/"
                  className="text-white bg-red-800 hover:bg-red-900 font-medium rounded-lg text-[16px] inline-block px-5 py-4 mt-4"
                >
                  {reception}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
