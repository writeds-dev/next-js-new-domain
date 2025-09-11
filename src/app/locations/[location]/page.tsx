import AccordionList from "@/_components/accordionList";
import Carousel from "@/_components/carousel";
import Layout from "@/components/shared/layout";
import Image from "next/image";
import { TiTick } from "react-icons/ti";
import data from "@/data/locationDetails.json"; // import JSON

export default function InnerLocationDetails() {
  const { hero, sections, whyChooseUs, carousel, accordion } = data;

  return (
    <Layout>
      {/* Hero Banner */}
      <div className="relative w-full h-[150px] md:h-[250px] lg:h-[400px] overflow-hidden">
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
            key={i}
            className={`relative ${i % 2 === 1 ? "bg-gray-50 dark:bg-[#141414]" : ""}`}
          >
            <div className="flex flex-col lg:flex-row items-center justify-center md:gap-6 gap-6 pt-14 pb-14 max-w-6xl mx-auto px-6">
              <div
                className={`about-left flex flex-col sm:flex-row w-full lg:w-1/2 items-center justify-center ${
                  sec.reverse ? "order-2 lg:order-1" : ""
                }`}
              >
                <Image
                  className="object-cover rounded-lg"
                  src={sec.image}
                  width={500}
                  height={500}
                  priority
                  alt={sec.title}
                />
              </div>
              <div
                className={`about-right w-full lg:w-1/2 ${
                  sec.reverse ? "order-1 lg:order-2" : ""
                }`}
              >
                <h2 className="text-3xl md:text-4xl text-red-800 font-semibold">{sec.title}</h2>
                <div className="w-16 h-1 bg-red-900 mb-6 mt-2"></div>
                {sec.text.map((p, idx) => (
                  <p key={idx} className="text-gray-700 mt-4 dark:text-white">{p}</p>
                ))}
                <div className="mt-6">
                  <button className="relative flex h-[45px] cursor-pointer w-40 items-center justify-center rounded overflow-hidden bg-red-800 text-white transition-all">
                    <span className="relative z-10">Catering Menu</span>
                  </button>
                </div>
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
              className="w-full h-50 object-cover rounded-lg mb-4 md:mb-0"
              src={whyChooseUs.image}
              width={800}
              height={600}
              alt="Why Choose Us"
            />
          </div>
          <div className="location-choose-text md:w-1/2 md:pl-10">
            <h3 className="text-red-800 text-2xl font-bold mb-2">Why Choose Tabla Food Catering?</h3>
            <div className="w-16 h-1 bg-red-800 mb-4"></div>
            {whyChooseUs.points.map((point, i) => (
              <p key={i} className="text-gray-600 mb-2 flex items-start gap-2">
                <TiTick className="w-8 h-5 text-red-800 mt-1" />
                {point}
              </p>
            ))}
            <div className="mt-6">
              <a href="#" className="px-5 py-3 bg-red-800 text-white rounded hover:bg-red-900 transition">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Carousel Section */}
      <section className="wedding-area">
        <div className="flex flex-col md:flex-row w-full wedding-inner">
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
