import "./index.scss";
import Image from "next/image";
import React from 'react';

export default function About() {
  const [isExpanded, toggleExpanded] = React.useReducer(prev => !prev, false);

  return (
    <>
      {/* About Section */}
      <section id="about" className="about-area py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="about-inner flex gap-14 items-center">
            <div className="w-1/3">
              <div className="flex items-center justify-center">
                <Image
                  width={250}
                  height={200}
                  className=""
                  src="/shared/cateringNationwideLogo.jpg"
                  alt="Tray orders Image"
                />
              </div>
              <p className="mt-4 mb-6 text-center text-[17px] leading-6">
                Provide catering with the rich flavors of India for every
                occasion. Specializes in
                <span className="font-semibold">
                  Tray orders, Private events & large group gatherings.
                </span>
              </p>
            </div>
            <div className="w-1/3 flex justify-center">
              <div className="relative center-img mb-6">
                <Image
                  width={400}
                  height={600}
                  className="pt-5 rounded-lg shadow-lg max-w-md"
                  src="/shared/cateringNationWide.jpg"
                  alt="indian catering services"
                />
              </div>
            </div>
              <div className="w-1/3 tabla-about-catering">
      <h2 className="text-red-800 text-2xl font-bold leading-8">
        Indian Catering Services for All Events & Occasions
      </h2>

      <div className="mt-3 text-[14px] leading-6 text-gray-700">
        <p>
          Tabla Cuisine offers one of the best Indian catering services in the USA, transforming your celebrations into unforgettable life experiences. Whether you need Indian catering near you for a wedding, anniversary, birthday party, or corporate event, we cater to all occasions with customizable menus—including Indian cuisine, Indo-Chinese, Thai, and Asian Fusion.
        </p>

            <p className="mt-3">
              Choose Tabla for affordable catering services in Orlando, Miami, Jacksonville, Gainesville, Daytona Beach, Kissimmee, Winter Park, Lake Nona, Oviedo, Clearwater Beach, Fort Lauderdale, and across the USA.
            </p>
        {isExpanded && (
          <>
            <p className="mt-3">
              From breakfast catering to elaborate dinners, our passionate multicultural team ensures every detail is perfected for catering for small & large events. At Tabla Catering, our curated menu features regional Indian delicacies, bringing authentic flavors to your occasions and events.
            </p>
            <p className="mt-3">
              Looking for top-tier event catering services? Contact us today to make your next gathering a culinary success—we’d love to share our delicious food with your guests!
            </p>
          </>
        )}

        <button
          onClick={toggleExpanded}
          className="text-red-800 font-medium mt-2 cursor-pointer focus:outline-none"
        >
          {isExpanded ? 'Show less' : 'Read more...'}
        </button>
      </div>
    </div>

            {/* <div className="w-1/3 tabla-about-catering">
              <h2 className="text-red-800 text-2xl font-bold leading-8">
              Indian Catering Services for All Events & Occasions
              </h2>
              <p className="mt-3 text-[14px] leading-6">
            Tabla Cuisine offers one of the best Indian catering services in the USA, transforming your celebrations into unforgettable life experiences. Whether you need Indian catering near you for a wedding, anniversary, birthday party, or corporate event, we cater to all occasions with customizable menus—including Indian cuisine, Indo-Chinese, Thai, and Asian Fusion.
              </p>
                 <p className="mt-3 text-[14px] leading-6">Choose Tabla for affordable catering services in Orlando, Miami, Jacksonville, Gainesville, Daytona Beach, Kissimmee, Winter Park, Lake Nona, Oviedo, Clearwater Beach, Fort Lauderdale, and across the USA.</p>
              <p className="mt-3 text-[14px] leading-6">
              From breakfast catering to elaborate dinners, our passionate multicultural team ensures every detail is perfected for catering for small & large events. At Tabla Catering, our curated menu features regional Indian delicacies, bringing authentic flavors to your occasions and events.
              </p>
              <p className="mt-3 text-[14px] leading-6">Looking for top-tier event catering services? Contact us today to make your next gathering a culinary success—we’d love to share our delicious food with your guests!</p>
            </div> */}
          </div>
        </div>
      </section>

    </>
  )
}