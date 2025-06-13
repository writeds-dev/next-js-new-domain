import Image from "next/image";
import Layout from "@/components/shared/layout";
import AccordionList from "../../_components/accordionList";
import Carousel from "../../_components/carousel";
import { FaLayerGroup } from "react-icons/fa";
import { RiPoliceBadgeFill } from "react-icons/ri";
import { BsCartCheck } from "react-icons/bs";
import { MdDeliveryDining } from "react-icons/md";
import { IoGiftOutline } from "react-icons/io5";
import { GiFruitBowl } from "react-icons/gi";
import { FaPeopleCarryBox } from "react-icons/fa6";
import { HiOutlineGiftTop } from "react-icons/hi2";
import { Metadata } from "next";

export default function PartyFavours() {
  const slides = [
    "/shared/favours/lets-make-large1.webp",
    "/shared/favours/lets-make-large2.webp",
    "/shared/favours/lets-make-large3.webp",
  ];

  const accordionData = [
    {
      question:
        "Can we request personalized modifications to our wedding favor boxes?",
      answer:
        "Yes! We provide customized wedding favor boxes which include your names and wedding date, thank-you notes and even a logo.  We will design the box to match your wedding color scheme or theme. ",
    },
    {
      question:
        "Can you explain what the wedding gift boxes at Tabla contain? ",
      answer:
        "The selection of items in our wedding gift boxes includes Indian traditional sweets and snacks and small bite foods which are all prepared as fresh products.  ",
    },
    {
      question:
        "Do you offer multiple dietary options for guests who need special food accommodations? Normal without masala ",
      answer:
        "Yes. We have vegetarian, vegan, gluten-free, and mild spice options available. Let us know about your dietary needs because we have solutions ready. ",
    },
    {
      question:
        "What is the minimum number of wedding party gift boxes that we need to purchase?",
      answer:
        "We ask for at least 25 boxes as our minimum order quantity, but we will help you with smaller wedding orders. Please contact us to discuss a solution to your needs.",
    },
  ];

  return (
    <Layout>
      {/* Sub Banner */}
      <div className="relative w-full h-[150px] md:h-[250px] lg:h-[400px] overflow-hidden">
        {/* Mobile Image */}
        <Image
          className="w-full h-full object-cover block md:hidden"
          src="/shared/favours/banner-768-by-400.webp" // 768 × 400
          fill
          priority
          alt="Mobile Sub Banner for Catering service for wedding"
        />

        {/* Tablet Image */}
        <Image
          className="w-full h-full object-cover hidden md:block lg:hidden"
          src="/shared/favours/banner-1280-by-500.webp" // 1280 × 500
          fill
          priority
          alt="Tablet Sub Banner for Catering service for wedding"
        />

        {/* Desktop Image */}
        <Image
          className="w-full h-full object-cover hidden lg:block"
          src="/shared/favours/banner-1920-by-800.webp" // 1920 × 800
          fill
          priority
          alt="Desktop Sub Banner for Catering service for wedding"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent flex items-end lg:pb-20 pb-10 px-8 md:px-40">
          <div className="max-w-6xl mx-auto text-white text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Wedding Party Favours{" "}
            </h1>
            <p className="text-gray-300 text-sm md:text-base">
              <span className="text-white">Home</span> / Wedding Party Favours
              Service
            </p>
          </div>
        </div>
      </div>

      {/* About Section */}

      <section className="max-w-6xl  mx-auto px-4 pt-12 lg:flex flex-col md:flex-row gap-8 items-center">
        {/* Left Content */}
        <div className="lg:w-1/2">
          <div className="text-sm text-red-800 font-semibold uppercase">
            Best Gifts
          </div>
          <h2 className="text-3xl font-bold mt-2 mb-5">
            Best, Beautiful & Personal Gift& Customizable Gift Boxes for Brides,
            Grooms & Guests
          </h2>

          <p className="text-gray-600 mb-4">
            Are you searching for the best wedding gift box or engagement gift
            box or special bridal gift boxes available? Our company creates
            meticulously arranged gift packages for weddings along with
            engagements and milestones to preserve your special moments.
          </p>

          <div className="mb-4">
            <a
              aria-label="Contact Us To Personalize the Perfect Gift Box, opens in a new tab"
              href="/contactus"
              className="text-center tracking-[.1em] uppercase text-[14px] btn-bg-dark-pink px-5 py-3 text-white inline-block rounded"
            >
              Contact Us To Personalize the Perfect Gift Box
            </a>
          </div>

          <h3 className="font-semibold text-gray-900 mb-2 text-xl">
            Our Available Products :
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
            <li> Assorted bengali sweets.</li>
            <li> Jar with dry fruits (variety)</li>
          </ul>
        </div>

        {/* Right Content */}
        <div className="lg:w-1/2 flex flex-row gap-6">
          {/* Main Image */}
          <div className="relative h-90 w-full">
            <Image
              src="/shared/favours/about-long.webp"
              alt="People working"
              width={600}
              height={400}
              className="w-full h-full object-cover rounded-lg col-span-2"
            />
          </div>

          {/* Small Image */}
          <div className="flex flex-col gap-4 w-full about-two-img">
            <div className="relative w-full h-55">
              <Image
                src="/shared/favours/about-short.webp"
                alt="Laptop with plant"
                width={300}
                height={200}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            {/* Experience Box */}
            <div className="bg-gray-100 text-green-900 flex flex-col justify-center items-center rounded-lg p-6">
              {/* <h4 className="text-4xl font-bold leading-none">09</h4> */}
              <h4 className="text-lg  font-semibold leading-8 text-center">
                Wedding & Engagement Gift Boxes{" "}
              </h4>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose US */}

      <section className="why-chhose-favours max-w-6xl mx-auto px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="relative p-6 md:p-12 bg-white dark:bg-neutral-900 rounded-xl overflow-hidden">
          <div className="grid lg:grid-cols-12 lg:gap-16 lg:items-center relative z-10">
            {/* Image */}
            <div className="lg:col-span-6">
              <div className="relative">
                <Image
                  src="/shared/favours/why-choose.webp"
                  alt="Laptop with plant"
                  width={450}
                  height={560}
                  className="rounded-xl shadow-xl shadow-gray-200 dark:shadow-gray-900/20"
                />

                {/* <img
              src="https://images.unsplash.com/photo-1605629921711-2f6b00c6bbf4?ixlib=rb-4.0.3&auto=format&fit=crop&w=560&h=720&q=80"
              alt="Features"
              className="rounded-xl shadow-xl shadow-gray-200 dark:shadow-gray-900/20"
            /> */}
                <div className="hidden absolute top-0 end-0 translate-x-20 md:block lg:translate-x-20">
                  <svg
                    className="w-16 h-auto text-orange-500"
                    width="121"
                    height="135"
                    viewBox="0 0 121 135"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5 16.4754C11.7688 27.4499 21.2452 57.3224 5 89.0164"
                      stroke="currentColor"
                      stroke-width="10"
                      stroke-linecap="round"
                    ></path>
                    <path
                      d="M33.6761 112.104C44.6984 98.1239 74.2618 57.6776 83.4821 5"
                      stroke="currentColor"
                      stroke-width="10"
                      stroke-linecap="round"
                    ></path>
                    <path
                      d="M50.5525 130C68.2064 127.495 110.731 117.541 116 78.0874"
                      stroke="currentColor"
                      stroke-width="10"
                      stroke-linecap="round"
                    ></path>
                  </svg>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-6 lg:col-start-8 lg:order-2 mt-8 lg:mt-0">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-neutral-200">
                Why Choose Us?
              </h2>

              <div className="grid gap-4 mt-4 md:mt-8">
                {/* Tab 1 */}
                <div className="p-4 md:px-5 md:py-3 rounded-xl bg-white shadow-md dark:bg-neutral-700">
                  <div className="flex gap-x-4">
                    {/* <svg
                    className="shrink-0 size-6 md:size-7 text-red-900 mt-1"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" />
                    <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" />
                    <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z" />
                    <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" />
                    <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" />
                  </svg> */}
                    <FaLayerGroup className="shrink-0 size-6 md:size-7 text-red-900 mt-1" />
                    <div>
                      <p className="text-lg font-semibold text-red-900">
                        {" "}
                        Custom Designs{" "}
                      </p>
                      <p className="text-gray-800 dark:text-gray-200 mt-1">
                        Individualize each box with names, colors, or messages.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Tab 2 */}
                <div className="p-4 md:px-5 md:py-3 rounded-xl hover:bg-gray-100 hover:bg-neutral-200">
                  <div className="flex gap-x-4">
                    {/* <svg
                    className="shrink-0 size-6 md:size-7 text-gray-800 dark:text-neutral-200 mt-1"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path d="m12 14 4-4" />
                    <path d="M3.34 19a10 10 0 1 1 17.32 0" />
                  </svg> */}
                    <RiPoliceBadgeFill className="shrink-0 size-6 md:size-7 text-gray-800 dark:text-neutral-200 mt-1" />
                    <div>
                      <p className="text-lg font-semibold text-gray-800 dark:text-neutral-200">
                        {" "}
                        Premium Quality{" "}
                      </p>
                      <p className="text-gray-700 dark:text-gray-300 mt-1">
                        Carefully selected items and stylish packaging.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Tab 3 */}
                <div className="p-4 md:px-5 md:py-3 rounded-xl hover:bg-gray-100 hover:bg-neutral-200">
                  <div className="flex gap-x-4">
                    {/* <svg
                    className="shrink-0 size-6 md:size-7 text-gray-800 dark:text-neutral-200 mt-1"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
                    <path d="M5 3v4" />
                    <path d="M19 17v4" />
                    <path d="M3 5h4" />
                    <path d="M17 19h4" />
                  </svg> */}
                    <BsCartCheck className="shrink-0 size-6 md:size-7 text-gray-800 dark:text-neutral-200 mt-1" />
                    <div>
                      <p className="text-lg font-semibold text-gray-800 dark:text-neutral-200">
                        {" "}
                        Bulk Orders{" "}
                      </p>
                      <p className="text-gray-700 dark:text-gray-300 mt-1">
                        Perfect for weddings, engagements, and company parties.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Tab 4 */}
                <div className="p-4 md:px-5 md:py-3 rounded-xl hover:bg-gray-100 hover:bg-neutral-200">
                  <div className="flex gap-x-4">
                    {/* <svg
                    className="shrink-0 size-6 md:size-7 text-gray-800 dark:text-neutral-200 mt-1"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
                    <path d="M5 3v4" />
                    <path d="M19 17v4" />
                    <path d="M3 5h4" />
                    <path d="M17 19h4" />
                  </svg> */}
                    <MdDeliveryDining className="shrink-0 size-6 md:size-7 text-gray-800 dark:text-neutral-200 mt-1" />
                    <div>
                      <p className="text-lg font-semibold text-gray-800 dark:text-neutral-200">
                        {" "}
                        Delivery Locations{" "}
                      </p>
                      <p className="text-gray-700 dark:text-gray-300 mt-1">
                        Timely delivery to your doorstep.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative SVG */}
          <div className="hidden absolute top-0 end-0 translate-x-20 md:block lg:translate-x-20 text-orange-500">
            <svg
              className="w-16 h-auto"
              viewBox="0 0 121 135"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 16.4754C11.7688 27.4499 21.2452 57.3224 5 89.0164"
                stroke="currentColor"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <path
                d="M33.6761 112.104C44.6984 98.1239 74.2618 57.6776 83.4821 5"
                stroke="currentColor"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <path
                d="M50.5525 130C68.2064 127.495 110.731 117.541 116 78.0874"
                stroke="currentColor"
                strokeWidth="10"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Background Block */}
          <div className="absolute inset-0 grid grid-cols-12">
            <div className="col-span-full lg:col-span-7 lg:col-start-6 bg-gray-100 dark:bg-neutral-800 w-full h-5/6 rounded-xl sm:h-3/4 lg:h-full choose-bg-image"></div>
          </div>
        </div>
      </section>

      {/* Wedding Section */}
      <section className="wedding-area">
        <div className="flex flex-col md:flex-row w-full wedding-inner">
          <div className="relative w-full md:w-1/2 wedding-list">
            <Image
              className="w-full h-auto object-cover small-height"
              src={"/shared/favours/lets-make-small1.webp"}
              width={400}
              height={250}
              priority
              alt={"lets-make-for-wedding"}
            />
            <div className="overlay-img text-white">
              <Image
                className="w-full h-auto object-cover small-height"
                src={"/shared/favours/lets-make-small2.webp"}
                width={400}
                height={250}
                priority
                alt={"lets-make-for-wedding2"}
              />
              <div className="overlay-text">
                <h2 className="text-2xl font-bold mb-2">
                  Let&apos;s Make Your Celebration Extra Special
                </h2>
                <div className="border-t border-yellow-300 w-10 my-2"></div>
                <p className="text-sm md:text-base mb-4">
                  Get a quote or discuss your gift box needs with our gift
                  stylists. If you need gift boxes for wedding gifts, party
                  favors, or to design a custom bride present box, we&apos;ll
                  help make it happen.
                </p>
                <ul className="text-sm md:text-base lets-list">
                  <li> Get a Free Custom Quote</li>
                  <li> View Sample Gift Boxes Gallery</li>
                  <li> Bulk Order Inquiry</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2 swiper-area">
            <Carousel slides={slides} />
          </div>
        </div>
      </section>

      
      {/* Idea */}
      <section className="bg-gray-100 mb-16">
        <div className="max-w-6xl mx-auto px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="text-center mb-10">
            <div className="text-sm text-red-800 font-semibold uppercase">
              Ideas
            </div>
            <h2 className="text-2xl text-3xl md:text-4xl font-bold mt-2">
              Top Gift Box Ideas
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {/* Block 1 */}
            <div className="flex flex-col justify-center border border-gray-200 bg-white rounded-xl text-center p-4 md:p-5 dark:border-neutral-700">
              <div className="flex justify-center items-center size-12 bg-gradient-to-br  from-red-600 to-red-900 rounded-lg mx-auto">
                {/* <svg className="shrink-0 size-7 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <rect width="18" height="10" x="3" y="11" rx="2"/>
            <circle cx="12" cy="5" r="2"/>
            <path d="M12 7v4"/><line x1="8" x2="8" y1="16" y2="16"/><line x1="16" x2="16" y1="16" y2="16"/>
          </svg> */}
                <IoGiftOutline className="shrink-0 size-7 text-white" />
              </div>
              <div className="mt-3">
                <h3 className="text-sm sm:text-lg font-semibold text-gray-800 dark:text-neutral-200">
                  Sweet Celebration Box
                </h3>
              </div>
            </div>

            {/* Block 2 */}
            <div className="flex flex-col justify-center border border-gray-200 bg-white rounded-xl text-center p-4 md:p-5 dark:border-neutral-700">
              <div className="flex justify-center items-center size-12 bg-gradient-to-br from-red-600 to-red-900 rounded-lg mx-auto">
                {/* <svg className="shrink-0 size-7 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path d="m7.5 4.27 9 5.15"/>
            <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/>
            <path d="m3.3 7 8.7 5 8.7-5"/>
            <path d="M12 22V12"/>
          </svg> */}
                <GiFruitBowl className="shrink-0 size-7 text-white" />
              </div>
              <div className="mt-3">
                <h3 className="text-sm sm:text-lg font-semibold text-gray-800 dark:text-neutral-200">
                  Dry Fruit Elegance Box
                </h3>
              </div>
            </div>

            {/* Block 3 */}
            <div className="flex flex-col justify-center border border-gray-200 bg-white rounded-xl text-center p-4 md:p-5 dark:border-neutral-700">
              <div className="flex justify-center items-center size-12 bg-gradient-to-br  from-red-600 to-red-900 rounded-lg mx-auto">
                {/* <svg className="shrink-0 size-7 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
          </svg> */}
                <FaPeopleCarryBox className="shrink-0 size-7 text-white" />
              </div>
              <div className="mt-3">
                <h3 className="text-sm sm:text-lg font-semibold text-gray-800 dark:text-neutral-200">
                  Bride-To-Be Pamper Box
                </h3>
              </div>
            </div>

            {/* Block 4 */}
            <div className="flex flex-col justify-center border border-gray-200 bg-white rounded-xl text-center p-4 md:p-5 dark:border-neutral-700">
              <div className="flex justify-center items-center size-12 bg-gradient-to-br  from-red-600 to-red-900 rounded-lg mx-auto">
                {/* <svg className="shrink-0 size-7 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
            <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
            <path d="M4 22h16"/>
            <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
            <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
            <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
          </svg> */}
                <HiOutlineGiftTop className="shrink-0 size-7 text-white" />
              </div>
              <div className="mt-3">
                <h3 className="text-sm sm:text-lg font-semibold text-gray-800 dark:text-neutral-200">
                  His & Hers Gift Box
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Area */}

      <section className="service-area max-w-6xl mx-auto px-6 pb-12 space-y-15">
        <div className="max-w-6xl mx-auto flex flex-col justify-center lg:flex-row lg:items-start lg:justify-between gap-8">
          {/* Left Content */}
          <div className="lg:w-1/2">
            <div className="text-sm text-red-800 font-semibold uppercase">
              Gifts
            </div>
            <h2 className="text-2xl text-3xl lg:text-4xl font-bold mt-2">
              Engagement Gift Boxes
            </h2>
          </div>

          {/* Right Content */}
          <div className="lg:w-1/2 text-gray-600 text-base">
            <p>
              Our engagement gift boxes acknowledge the happy occasion of saying
              “yes” in style. Each of your guests, or as I call them, family,
              each can choose a personalized engagement gift box that represents
              a couple, family, or group of friends, with special touch
              components that include Assorted Bengali sweets and jarred dry
              fruits that evoke both cultural, and indulgence.
            </p>
          </div>
        </div>

        {/* Service 1 */}
        <div className="flex flex-col md:flex-row items-center service-items">
          <div className="w-full md:w-1/2 h-64 md:h-full service-img">
            <Image
              className="w-full object-cover"
              src={"/shared/favours/bridal.webp"}
              width={400}
              height={200}
              priority
              alt={"Haldi Ceremony"}
            />
          </div>
          <div className="bg-dark-pink p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
            <h2 className="text-white uppercase text-[24px] sm:text-[28px] font-bold mb-2">
              Bridal Gift Boxes
            </h2>
            <p className="text-white mt-3">
              This is a gift for the bride. However, these fashionable bridal
              boxes may be used for a bridal shower, mehendi, or sangeet night
              in order to pamper the bride-to-be with notes, keepsakes, and food
              gifts, including dry fruit jar gifts that offer nourishment, and
              style.
            </p>
          </div>
        </div>

        {/* Service 2 */}
        <div className="flex flex-col md:flex-row items-center service-items">
          <div className="green-bg p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
            <h2 className="text-white uppercase text-[24px] sm:text-[28px] font-bold mb-2">
              Bride & Groom Gift Box
            </h2>
            <p className="text-white mt-3">
              This box represents a union, and reflects balance, care, and
              charm. Our couple boxes can be given as a very intentional tribute
              filled with the couple&apos;s favorites, including Assorted
              Bengali sweets, gourmet snacks and wellness-based surprises.
            </p>
          </div>
          <div className="w-full md:w-1/2 h-64 md:h-full service-img">
            <Image
              className="w-full object-cover"
              src={"/shared/favours/grrom.webp"}
              width={400}
              height={200}
              priority
              alt={"Sangeet Night"}
            />
          </div>
        </div>

        {/* Service 3 */}
        <div className="flex flex-col md:flex-row items-center service-items">
          <div className="w-full md:w-1/2 h-64 md:h-full service-img">
            <Image
              className="w-full object-cover"
              src={"/shared/favours/return.webp"}
              width={400}
              height={200}
              priority
              alt={"Wedding Ceremony"}
            />
          </div>
          <div className="bg-dark-pink p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
            <h2 className="text-white uppercase text-[24px] sm:text-[28px] font-bold mb-2">
              Party Favors & Return Gifts
            </h2>
            <p className="text-white mt-3">
              Are you preparing for a wedding, engagement, or reception party?
              Our return gift boxes can include many of the same gifts you
              provide your family or guests - at an appropriate and festive
              pricing to match your event theme (including cultural pieces such
              as traditional sweets and a jarred healthy snack for them to take
              home). Something to remember by..
            </p>
          </div>
        </div>
      </section>


   {/* Contact Section */}
      <section className="contact-sec bg-gray-100 dark:bg-gray-900">
        <div className="py-8 px-4 lg:py-10 lg:px-6 max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-5 items-center justify-center lg:justify-between">
            <div className="w-4/5 contact-left">
              <h2 className="mb-3 text-3xl lg:text-4xl text-center lg:text-left tracking-tight font-extrabold text-gray-900 dark:text-white">
                Ready to plan Your Wedding Party Favours?
              </h2>
              <p className="font-light text-gray-500 sm:text-xl text-center lg:text-left dark:text-gray-400">
                Contact us today to request a quote or schedule a consultation.
              </p>
            </div>
            <div className="w-1/5 text-end contact-right">
              <a href="/contactus" className=" text-white btn-bg-dark-pink   font-medium rounded-lg text-lg px-5 py-3   inline-flex items-center flex">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <AccordionList accordionData={accordionData} />

      

    </Layout>
  );
}

export const metadata: Metadata = {
  title: "Wedding Party Favors & Gift Box Services | Tabla Catering",
  description: `Best, beautiful & personal wedding party favors and customizable gift boxes for brides, grooms, and guests by Tabla Catering - elegant & unforgettable.`,
  keywords: [],
  authors: [{ name: "Tabla", url: "https://www.tablafranchise.com" }],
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
