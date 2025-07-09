import "./index.scss";
import Image from "next/image";
import React from "react";

interface MenuSection {
  title: string;
  description: string[];
  bgClass: string; // e.g. "pink-area", "green-area"
  bgBoxClass: string;  // e.g. "box-pink-area", "box-green-area"
  pdfUrl: string;
  ariaLabel: string;
  leftImage: {
    src: string;
    alt: string;
  };
  rightImage: {
    src: string;
    alt: string;
  };
}

interface MenuProps {
  sections: MenuSection[];
  subHeading?: string;
     conventionPlan?: {
    href: string;
    label?: string;
    innerText?: string;
  };
}

export default function Menu({ sections, subHeading, conventionPlan }: MenuProps) {
  return (
    <section id="menu" className="catering-menu-wrapper py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-red-900 uppercase">
          MENU
        </h2>
        <div className="w-16 h-1 bg-red-900 mx-auto mb-12 mt-2"></div>
      { subHeading &&  <h3 className="text-lg text-center max-w-4xl mx-auto mb-12 mt-[-20]">{subHeading}</h3>}
      </div>

      {sections.map((section, index) => (
        <article key={index} className={`${section.bgClass} mb-20`}>
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-wrap items-center justify-center relative">
              {/* Alternate layout by index */}
              {index % 2 === 1 && (
                <div className="image-area-width">
                  <div className="cat-left-onlyimg">
                    <Image
                      src={section.rightImage.src}
                      alt={section.rightImage.alt}
                      width={400}
                      height={370}
                    />
                  </div>
                </div>
              )}

              <div className="text-area-width">
                <div className={`${section.bgBoxClass} bg-red flex text-white`}>
                  <Image
                    src={section.leftImage.src}
                    alt={section.leftImage.alt}
                    width={200}
                    height={100}
                  />
                  <div className="catering-menu_decs">
                    <h2 className="catering-menu_heading text-[28px] font-bold mb-2">
                      {section.title}
                    </h2>
                    <ul className="mb-5 menu-list">
                      {section.description.map((point, idx) => (
                        <li key={idx} className="mb-2">
                          {point}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={section.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="catering-menu_start-button bg-white rounded py-2 px-3 text-red-900"
                      aria-label={section.ariaLabel}
                    >
                      View menu
                    </a>
                  </div>
                </div>
              </div>

              {index % 2 === 0 && (
                <div className="image-area-width">
                  <div className="cat-right-onlyimg">
                    <Image
                      src={section.rightImage.src}
                      alt={section.rightImage.alt}
                      width={400}
                      height={370}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </article>
      ))}

    { conventionPlan && <div className="text-white p-4 rounded-xl dark:text-white max-w-5xl mx-auto bg-red-800 flex items-center justify-between gap-4 mt-0"><span className="text-2xl">{conventionPlan.innerText}</span>  <a className="bg-white rounded py-3 px-6 text-red-900 inline-block text-center" href={conventionPlan.href}>{conventionPlan.label}</a></div> }
    </section>
  );
}
