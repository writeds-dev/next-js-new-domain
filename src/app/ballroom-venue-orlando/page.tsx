import Image from "next/image";
import Layout from "@/components/shared/layout";
import { FaCheck } from "react-icons/fa";
import { Metadata } from "next";
import {  BsTelephoneInbound } from "react-icons/bs";
import { AiOutlineFileSearch } from "react-icons/ai";


export default function Ballroom() {
  return (
    <Layout>
      {/* Sub Banner */}
      <div className="relative w-full h-[150px] md:h-[250px] lg:h-[400px] overflow-hidden">
        {/* Mobile Image */}
        <Image
          className="w-full h-full object-cover block md:hidden"
          src="/shared/ballroom/banner-768-by-400.webp" // 768 × 400
          fill
          priority
          alt="Mobile Sub Banner for Catering service for ballroom"
        />

        {/* Tablet Image */}
        <Image
          className="w-full h-full object-cover hidden md:block lg:hidden"
          src="/shared/ballroom/banner-1280-by-500.webp" // 1280 × 500
          fill
          priority
          alt="Tablet Sub Banner for Catering service for ballroom"
        />

        {/* Desktop Image */}
        <Image
          className="w-full h-full object-cover hidden lg:block"
          src="/shared/ballroom/banner-1920-by-800.webp" // 1920 × 800
          fill
          priority
          alt="Desktop Sub Banner for Catering service for ballroom"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent flex items-end lg:pb-20 pb-10 px-4 md:px-40">
          <div className="max-w-6xl mx-auto text-white text-center">
            <h1 className="text-2xl md:text-4xl font-bold mb-2">Ballroom</h1>
            <p className="text-gray-300 text-sm md:text-base">
              <span className="text-white">Home</span> / Ballroom
            </p>
          </div>
        </div>
      </div>

      <section className="ballwoom-aboutarea py-12 relative">
        <div className="w-full max-w-6xl px-4 md:px-5 lg:px-5 mx-auto">
          <div className="w-full justify-start items-center gap-12 grid lg:grid-cols-2 grid-cols-1">
            <div className="w-full justify-center items-start gap-6 grid sm:grid-cols-2 grid-cols-1 lg:order-first order-last">
              <div className="about-ballroom-outer pt-24 lg:justify-center sm:justify-end justify-start items-start gap-2.5 flex">
                <Image
                  className="rounded-xl object-cover"
                  src={"/shared/ballroom/about1.webp"}
                  width={400}
                  height={400}
                  priority
                  alt={"ballroom venue in Orlando"}
                />
              </div>

              <Image
                className="rounded-xl object-cover other-img"
                src={"/shared/ballroom/about2.webp"}
                width={400}
                height={400}
                priority
                alt={"ballroom orlando"}
              />
            </div>

            <div className="w-full flex-col justify-center lg:items-start items-center gap-10 inline-flex">
              <div className="w-full flex-col justify-center items-start gap-8 flex">
                <div className="w-full flex-col justify-start lg:items-start items-center gap-3 flex">
                  <h2 className="text-gray-900 dark:text-white text-2xl lg:text-3xl font-bold font-manrope leading-normal lg:text-start text-center">
                    Tabla Ballroom Wedding & Event Venues in Orlando, FL
                  </h2>
                  <p className="text-gray-500 dark:text-white text-base font-normal leading-relaxed lg:text-start text-center">
                    Tabla Ballroom Orlando is a few trips from Universal Studios, and stands among the top -ranked ball halls in FL. Whether you are planning a wedding, business meeting, birthday celebrations or social gathering, our new renovated location offers ideal surroundings. Designed with a mixture of modern elegance and functional layouts, Tabla is perfect for everything from intimate parties to large banquet halls in Orlando.

                  </p>
                  <p className="text-gray-500 dark:text-white text-base font-normal leading-relaxed lg:text-start text-center">
                    As one of the most reliable wedding places in the center of Florida, Tabla Ballroom offers a complete event experience - from website setup to Catering. Our internal catering services have a diverse menu, including Indian, Indo-Chinese and Thai. This makes us a top option for multicultural weddings and events at Ballroom Orlando.

                  </p>

                  <h2 className="text-gray-700 dark:text-white text-base font-normal leading-relaxed lg:text-start text-center">
                    Modern Alternative to Traditional Banquet Halls in Orlando
                  </h2>

                  <p className="text-gray-500  dark:text-white text-base font-normal leading-relaxed lg:text-start text-center">
                    Unlike traditional places, Tabla combines ballroom beauty attraction with full service functions. As one of the most reliable wedding places in the center of Florida, our location is fully adaptable for every occasion. From seating and lighting to stage layouts and catering, all details are designed to meet the needs of your event.
                  </p>
                  <a target="_blank" href="/shared/Ballroom.pdf" className="text-white btn-bg-dark-pink  font-medium rounded-lg text-lg px-5 py-3   inline-flex items-center flex">
                   <AiOutlineFileSearch className="me-2" /> Explore Packages
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-dark-pink why-choose">
        <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col lg:flex-row items-start gap-10 text-white">
          {/* Text Content */}
          <div className="lg:w-1/2">
            {/* <p className="text-sm text-white font-semibold mb-2">Why Us?</p> */}
            <h2 className="text-2xl lg:text-3xl font-bold mb-3 leading-tight">
              Why Choose <span className="text-white">Tabla Ballroom? </span>
            </h2>
            <div className="w-16 h-1 bg-white me-auto mb-6"></div>
            {/* Plan 1 */}
            <div className="flex items-start gap-4 mb-4 border-b border-dashed border-gray-400 pb-4">
              <div className="w-10 min-w-10 h-10 bg-white text-red-800 rounded-full flex items-center justify-center font-bold text-lg">
                1
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">
                  Inclusive Packages
                </h3>
                <p className="">
                  We simplify your planning by offering complete event
                  solutions, from venue setup to{" "}
                  <span className="font-bold">
                    convention catering services.
                  </span>
                </p>
              </div>
            </div>

            {/* Plan 2 */}
            <div className="flex items-start gap-4 mb-4 border-b border-dashed border-gray-400 pb-4">
              <div className="w-10 min-w-10 h-10 bg-white text-red-800 rounded-full flex items-center justify-center font-bold text-lg">
                2
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">
                  Grand Ballroom Capacity
                </h3>
                <p className="">
                  Comfortably hosts up to 200 guests, with ample room for
                  dining, a buffet, and a dance floor—perfect for large-
                  <span className="font-bold">
                    scale events or conventions.
                  </span>
                </p>
              </div>
            </div>

            {/* Plan 3 */}
            <div className="flex items-start gap-4 mb-4 border-b border-dashed border-gray-400 pb-4">
              <div className="w-10 min-w-10 h-10 bg-white text-red-800 rounded-full flex items-center justify-center font-bold text-lg">
                3
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">Flexible Space</h3>
                <p className="">
                  The banquet area can be sectioned off for smaller events or
                  breakout sessions—ideal for{" "}
                  <span className="font-bold">
                    corporate events and convention center gatherings.
                  </span>
                </p>
              </div>
            </div>

            {/* Plan 4 */}
            <div className="flex items-start gap-4 mb-4 border-b border-dashed border-gray-400 pb-4">
              <div className="w-10 min-w-10 h-10 bg-white text-red-800 rounded-full flex items-center justify-center font-bold text-lg">
                4
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">
                  Convenient Location
                </h3>
                <p className="">
                  Easily accessible from major highways and situated close to
                  Universal Studios, ideal for both locals and out-of-town
                  guests.
                </p>
              </div>
            </div>

            {/* Plan 5 */}
            <div className="flex items-start gap-4">
              <div className="w-10 min-w-10 h-10 bg-white text-red-800 rounded-full flex items-center justify-center font-bold text-lg">
                5
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">
                  Complimentary Parking
                </h3>
                <p className="">
                  Abundant <span className="font-bold">on-site parking</span>{" "}
                  ensures a stress-free arrival for your attendees.
                </p>
              </div>
            </div>
          </div>

          {/* Image Content */}
          <div className="lg:w-1/2 why-choose-img">
            <Image
              className="rounded-xl object-cover"
              src={"/shared/ballroom/why-chooses.webp"}
              width={700}
              height={450}
              priority
              alt={"wedding ballroom"}
            />
          </div>
        </div>
      </section>

      <section className="ballroom-sec max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-12">
        {/* Block 1 - Image Left, Text Right */}
        <div className="ballroom-list">
          <div className="img-part">
            <Image
              className="rounded-xl object-cover"
              src={"/shared/ballroom/perfects.webp"}
              width={700}
              height={400}
              priority
              alt={"Banquet Halls in Orlando"}
            />
          </div>
          <div className="flex flex-col justify-center desc-part">
            <h3 className="text-xl font-semibold my-4">Perfect for Any Occasion</h3>
            <p className="text-gray-700 dark:text-white mb-4">
              Tabla Ballroom is your go-to venue for:
            </p>
            <ul className="space-y-2 text-sm text-gray-700 dark:text-white">
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-white"><FaCheck /></span>
                Weddings & Receptions
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-white"><FaCheck /></span>
                Anniversary Parties          </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-white"><FaCheck /></span>
                Corporate Meetings & Networking Events
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-white"><FaCheck /></span>
                Convention center events
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-white"><FaCheck /></span>
                Graduations & Fundraisers
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-white"><FaCheck /></span>
                Birthday Celebrations
              </li>
            </ul>
            <p className="text-gray-700 mt-4 dark:text-white">
              Our team also specializes in convention catering services and large event catering services, ensuring every event—no matter the size—is executed flawlessly. </p>
          </div>
        </div>
        {/* Block 2 - Text Left, Image Right */}
        <div className="ballroom-list">
          <div className="flex flex-col justify-center order-2 md:order-1 desc-part">
            <h3 className="text-xl font-semibold mb-4">What&apos;s Included with the Ballroom Rental?</h3>
            {/* <p className="text-gray-700 mb-4">
          Deliver great service experiences fast – without the complexity of traditional ITSM solutions.
        </p> */}
            <ul className="space-y-2 text-sm text-gray-700 dark:text-white">
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-white"><FaCheck /></span>
                Full Grand Ballroom Rental
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-white"><FaCheck /></span>
                Up to 20 72” Round Tables
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-white"><FaCheck /></span>
                Seating for up to 200 Guests
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-white"><FaCheck /></span>
                Elegant Chair Covers and Sashes
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-white"><FaCheck /></span>
                Floor-length Tablecloths and Napkins (In-house Linen)
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-white"><FaCheck /></span>
                China, Silverware, and Glassware
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-white"><FaCheck /></span>
                4-Hour Event Duration (+ Setup & Breakdown Time)
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-white"><FaCheck /></span>
                Bridal Suite (Subject to Availability & Party Size)
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-white"><FaCheck /></span>
                Water Station with Disposable Glasses
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-white"><FaCheck /></span>
                Optional LED Votive Candles and Centerpieces
              </li>
            </ul>
          </div>
          <div className="order-1 md:order-2 img-part">
            <Image
              className="rounded-xl w-100 object-cover my-4"
              src={"/shared/ballroom/rentals.webp"}
              width={700}
              height={300}
              priority
              alt={"ballroom rental orlando"}
            />
          </div>
        </div>
        {/* Block 3 - Image Left, Text Right */}
        <div className="ballroom-list">
          <div className="img-part">
            <Image
              className="rounded-xl object-cover"
              src={"/shared/ballroom/packages.webp"}
              width={700}
              height={300}
              priority
              alt={"ballroom for birthday party"}
            />
          </div>
          <div className="flex flex-col justify-center desc-part">
            <h3 className="text-xl font-semibold my-4">Ballroom Packages to Suit Every Need:</h3>

            <ul className="space-y-2 text-sm text-gray-700 dark:text-white">
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-white"><FaCheck /></span>
                Silver
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-white"><FaCheck /></span>
                Gold
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-white"><FaCheck /></span>
                Platinum
              </li>
            </ul>
            <p className="text-gray-700 mt-4 dark:text-white">
              Each package is thoughtfully curated to match your event size, theme, and budget—whether you&apos;re hosting a <span className="font-semibold">corporate lunch, networking dinner, or convention celebration.</span> </p>
          </div>
        </div>
      </section>

      <section className="contact-sec bg-gray-100 dark:bg-zinc-900">
        <div className="py-8 px-4 lg:py-10 lg:px-6 max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-5 items-center justify-center lg:justify-between">
            <div className="w-4/5 contact-left">
              <h2 className="mb-3 text-2xl lg:text-3xl text-center lg:text-left tracking-tight font-extrabold text-gray-900 dark:text-white">
                Let&apos;s Make Your Event Unforgettable
              </h2>
              <p className="font-light text-gray-500 sm:text-xl text-center lg:text-left dark:text-white">
                Ready to book our Ballroom for your next celebration? Contact us today to reserve your date and request a quote!
              </p>
            </div>
            <div className="w-1/5 text-end contact-right">
              <a href="/contactus" className="text-white btn-bg-dark-pink  font-medium rounded-lg text-lg px-5 py-3   inline-flex items-center flex">
              <BsTelephoneInbound  className="me-2" />  Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}


export const metadata: Metadata = {
  title: 'Ballroom in Orlando | Wedding Reception Venue - Tabla Catering',
  description: `Host your dream event at Tabla Catering’s Orlando ballroom. Perfect for wedding receptions, parties, and private events. Elegant space, delicious cuisine, and more!`,
  keywords: ["ballroom in Orlando", "wedding reception venue", "Orlando event venue", "banquet hall Orlando", "ballroom rental Orlando", "wedding venues Orlando", "Tabla Catering", "Indian catering Orlando", "private event space Orlando", "party venue Orlando", "event catering Orlando"],
  authors: [{ name: 'Tabla', url: 'https://www.tablafranchise.com' }],
  // openGraph: {
  //   title: 'Convention Catering Services | Tabla Catering',
  //   description: 'This is a blog post about something awesome.',
  //   url: 'https://example.com/blog/slug',
  //   siteName: 'My Awesome Blog',
  //   images: [
  //     {
  //       url: 'https://example.com/og-image.jpg',
  //       width: 1200,
  //       height: 630,
  //     },
  //   ],
  //   locale: 'en_US',
  //   type: 'article',
  // },
  // twitter: {
  //   card: 'summary_large_image',
  //   title: 'Awesome Blog Post Title',
  //   description: 'This is a blog post about something awesome.',
  //   images: ['https://example.com/og-image.jpg'],
  // },
};