import AccordionList from "@/_components/accordionList";
import Carousel from "@/_components/carousel";
import Layout from "@/components/shared/layout";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { TiTick } from "react-icons/ti";
import FormModal from "../FormModal";
import DownloadMenu from "../downloadMenu";

type HeroType = {
  images: {
    mobile: string;
    tablet: string;
    desktop: string;
  };
  title: string;
  breadcrumb: string;
};

type SectionType = {
  image: string;
  sectionId: any;
  title: string;
  text: object;
  cta: {
    templateType?: any;
    text: string;
    downloadMenu?: string;
    showFormModal?: boolean;
    url?: string;
    subject?: string;
  };
};

type WhyChooseUsType = any; // Replace with actual type if available
type WeddingCtaType = any; // Replace with actual type if available
type CarouselType = any; // Replace with actual type if available
type AccordionType = any; // Replace with actual type if available
type MetaDataType = any; // Replace with actual type if available

interface InnerLocationDetailsProps {
  hero: HeroType;
  sections: SectionType[];
  whyChooseUs: WhyChooseUsType;
  weddingCta: WeddingCtaType;
  carousel: CarouselType;
  accordion: AccordionType;
  metaData?: MetaDataType;
}

export default async function InnerLocationDetails({
  hero,
  sections,
  whyChooseUs,
  weddingCta,
  carousel,
  accordion
}: InnerLocationDetailsProps) {

  return (
    <Layout>
      {/* Hero Banner */}
      <div className="relative w-full h-[190px] md:h-[250px] lg:h-[400px] overflow-hidden">
        <Image
          className="w-full h-full object-cover block md:hidden"
          src={hero.images.mobile}
          fill
          priority
          alt={hero.title}
        />
        <Image
          className="w-full h-full object-cover hidden md:block lg:hidden"
          src={hero.images.tablet}
          fill
          priority
          alt={hero.title}
        />
        <Image
          className="w-full h-full object-cover hidden lg:block"
          src={hero.images.desktop}
          fill
          priority
          alt={hero.title}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent flex items-end lg:pb-20 pb-10 px-4 md:px-20">
          <div className="max-w-6xl mx-auto text-white text-center">
            <h1 className="text-2xl md:text-4xl font-bold mb-2">{hero.title}</h1>
            <p className="text-gray-300 text-sm md:text-base">{hero.breadcrumb}</p>
          </div>
        </div>
      </div>

      {/* Dynamic Sections */}
      <section className="about-area mb-14">
        {sections.map((sec, i) => (
          <div
            id={sec.sectionId}
            key={sec.sectionId || i}
            className={`about-inner-area relative ${i % 2 === 1 ? "bg-gray-50 dark:bg-[#141414]" : ""}`}
          >
            <div className="flex flex-col lg:flex-row items-center justify-center md:gap-6 gap-6 pt-14 pb-14 max-w-6xl mx-auto px-6">
              <div className="about-left flex flex-col sm:flex-row w-full lg:w-1/2 items-center justify-center">
                <div className="loc-image-box">
                  <Image
                    className="object-cover rounded-lg"
                    src={sec.image}
                    width={500}
                    height={500}
                    priority
                    alt={sec.title}
                  />
                  <div className="line-left"></div>
                  <div className="line-right"></div>
                </div>
              </div>
              <div className="about-right w-full lg:w-1/2">
                <h2 className="text-3xl md:text-4xl text-red-800 font-semibold">{sec.title}</h2>
                <div className="w-16 h-1 bg-red-900 mb-6 mt-2"></div>
                {Array.isArray(sec.text) && (sec.text as string[]).map((p, idx) => (
                  <p key={idx} className="text-gray-700 mt-4 dark:text-gray-200" dangerouslySetInnerHTML={{ __html: p }}></p>
                ))}
{sec.cta && sec.cta.text && (
  <div className="mt-6">
    {/* --- Case 1: Normal Link CTA --- */}
    {sec.cta.url && !sec.cta.showFormModal && !sec.cta.downloadMenu && (
      
      <Link
        href={sec.cta.url}
        className="relative px-4 py-3 cursor-pointer items-center justify-center rounded overflow-hidden bg-red-800 text-white transition-all hover:opacity-90"
      >
        <span className="relative z-10">{sec.cta.text}</span>
      </Link>
    )}

    {/* --- Case 2: Form Modal CTA --- */}
    {sec.cta.showFormModal && (
      <div>
        <FormModal hideTitle={true} buttonLabel={sec.cta.text} />
      </div>
    )}

    {/* --- Case 3: Download Menu Modal CTA --- */}
    {sec.cta.downloadMenu && (
      <div>
        <DownloadMenu
          pdfUrl={
            sec.cta.downloadMenu
             ||
            "https://www.tablacatering.com/shared/Tabla-Wedding-and-Private-Events-Packages.pdf"
          }
          buttonLabel={sec.cta.text || "Download Menu"}
          templateName= {sec.cta.templateType}
            subject= {sec.cta.subject}
        />
      </div>
    )}
  </div>
)}

              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-location mb-14 px-6">
        <div className="max-w-6xl mx-auto bg-[#fffeef] dark:bg-[#1e1e1e] shadow-lg rounded-2xl overflow-hidden flex flex-col md:flex-row items-center p-6 md:p-10 relative">
          <div className="location-choose-img md:w-1/2 flex flex-col items-center text-center md:text-left">
            <Image
              className="w-full  object-contain rounded-lg mb-4 md:mb-0"
              src={whyChooseUs.image}
              width={800}
              height={600}
              alt="Why Choose Us"
            />
          </div>
          <div className="location-choose-text md:w-1/2 md:pl-10">
            <h3 className="text-red-800 text-2xl font-bold mb-2">Why Choose Tabla Food Catering?</h3>
            <div className="w-16 h-1 bg-red-800 mb-4"></div>
            {whyChooseUs.points.map((point: string, i: number) => (
              <p key={i} className="text-gray-600 dark:text-gray-200 mb-2 flex items-start gap-2">
                <TiTick className="w-8 h-5 text-red-800 mt-1" />
                {point}
              </p>
            ))}
            <div className="mt-6">
              <div className="">
                      <FormModal hideTitle={true} buttonLabel="Contact Us" />
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Carousel Section */}
      <section className="wedding-area">
        <div className="flex flex-col md:flex-row w-full wedding-inner">
          <div className="relative w-full md:w-1/2 wedding-list">
            <Image
              className="w-full h-auto object-cover small-height"
              src={weddingCta.images.left}
              width={400}
              height={250}
              priority
              alt={"lets-make-for-wedding"}
            />
            <div className="overlay-img text-white">
              <Image
                className="w-full h-auto object-cover small-height"
                src={weddingCta.images.overlay}
                width={400}
                height={250}
                priority
                alt={"catering services for wedding"}
              />
              <div className="overlay-text">
                <h2 className="text-xl md:text-2xl font-bold mb-2">
                  {weddingCta.overlayTitle}
                </h2>
                <div className="border-t border-yellow-300 w-10 my-2"></div>
                <p className="text-sm md:text-base mb-4" dangerouslySetInnerHTML={{ __html: weddingCta.overlayText }}>

                </p>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2 swiper-area">
            <Carousel slides={carousel.slides} />
          </div>
        </div>
      </section>

      {/* Accordion */}
      <AccordionList accordionData={accordion} />



    </Layout>
  );
}
