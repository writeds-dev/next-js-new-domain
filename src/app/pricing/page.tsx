import Image from "next/image";
import Layout from "@/components/shared/layout";
import { FaCheck, FaCheckCircle } from "react-icons/fa";
import { Metadata } from "next";

export default function PricingPage() {
  return (
    <Layout>
      <div className="relative w-full h-[150px] md:h-[250px] lg:h-[400px] overflow-hidden">
        {/* Mobile Image */}
        <Image
          className="w-full h-full object-cover block md:hidden"
          src="/shared/pricing/banner-768-by-400.webp" // 768 × 400
          fill
          priority
          alt="Mobile Sub Banner for Catering service for pricing"
        />

        {/* Tablet Image */}
        <Image
          className="w-full h-full object-cover hidden md:block lg:hidden"
          src="/shared/pricing/banner-1280-by-500.webp" // 1280 × 500
          fill
          priority
          alt="Tablet Sub Banner for Catering service for pricing"
        />

        {/* Desktop Image */}
        <Image
          className="w-full h-full object-cover hidden lg:block"
          src="/shared/pricing/banner-1920-by-800.webp" // 1920 × 800
          fill
          priority
          alt="Desktop Sub Banner for Catering service for pricing"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent flex items-end lg:pb-20 pb-10 px-8 md:px-40">
          <div className="max-w-6xl mx-auto text-white text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Explore our Catering Packages and Offers</h1>
            <p className="text-gray-300 text-sm md:text-base">
              <span className="text-white">Home</span> / Explore our Catering Packages and Offers
            </p>
          </div>
        </div>
      </div>

      {/* Pricing Table */}
      <section className="pricing-area bg-white dark:bg-gray-900">
        <div className="py-8 px-4 mx-auto max-w-6xl lg:py-16 lg:px-6">
          <div className="text-center mb-8 lg:mb-12">

            <h2 className="text-3xl font-bold text-center text-red-900 uppercase"> Our Packages</h2>
            <div className="w-16 h-1 bg-red-900 mx-auto mb-12 mt-2"></div>
            {/* <p className="mb-5 font-light text-gray-500 sm:text-xl dark:text-gray-400">
        Here at Flowbite we focus on markets where technology, innovation, and capital can unlock long-term value and drive economic growth.
      </p> */}
          </div>
          <div className="pricing-outer space-y-8 lg:grid lg:grid-cols-3 sm:gap-10 lg:space-y-0">

            {/* Pricing Card - Silver Package */}
            <div className="pricing-list flex flex-col justify-between p-6 mx-auto max-w-lg text-center text-gray-900 bg-white rounded-lg border border-gray-100 shadow dark:border-gray-600 xl:p-8 dark:bg-gray-800 dark:text-white">
              <div>
                <h3 className="mb-0 text-2xl font-semibold">Silver Package</h3>
                {/* <p className="font-light text-gray-500 sm:text-lg dark:text-gray-400">
          Best option for personal use & for your next project.
        </p> */}
                <div className="flex justify-center items-baseline my-6">
                  <span className="mr-2 text-5xl font-extrabold">$40</span>
                  {/* <span className="text-gray-500 dark:text-gray-400">/month</span> */}
                </div>
                <ul role="list" className="space-y-4 text-left">
                  {[
                    "2 Veg. Appetizers",
                    "2 Non-Veg. Appetizers",
                    "2 Veg. Entrees",
                    "1 Dal",
                    "2 Non-Veg. Entrees",
                    "Jeera Rice/Pulao",
                    "Naan (Butter or Garlic)",
                    "Raita, Papad, Pickle, Salad",
                    "2 Desserts"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <FaCheck className="text-green-600 min-w-6 max-w-6" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {/* <a href="#" className="text-white bg-red-800 hover:bg-red-900  focus:ring-red-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:text-white dark:focus:ring-red-800">
          Get started
        </a> */}
            </div>

            {/* Pricing Card - Gold Package */}
            <div className="pricing-list flex flex-col justify-between p-6 mx-auto max-w-lg text-center text-gray-900 bg-white rounded-lg border border-gray-100 shadow dark:border-gray-600 xl:p-8 dark:bg-gray-800 dark:text-white">
              <div>
                <h3 className="mb-0 text-2xl font-semibold">Gold Package</h3>
                {/* <p className="font-light text-gray-500 sm:text-lg dark:text-gray-400">
          Relevant for multiple users, extended & premium support.
        </p> */}
                <div className="flex justify-center items-baseline my-6">
                  <span className="mr-2 text-5xl font-extrabold">$50</span>
                  {/* <span className="text-gray-500 dark:text-gray-400">/month</span> */}
                </div>
                <ul role="list" className="space-y-4 text-left">
                  {[
                    "3 Veg. Appetizers",
                    "2 Non-Veg. Appetizers",
                    "3 Veg. Entrees",
                    "1 Dal",
                    "3 Non-Veg. Entrees",
                    "Jeera Rice/Pulao",
                    "Naan (Butter or Garlic)",
                    "Raita, Papad, Pickle, Salad",
                    "3 Desserts"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <FaCheck className="text-green-600 min-w-6 max-w-6" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {/* <a href="#" className="text-white bg-red-800 hover:bg-red-900  focus:ring-red-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:text-white dark:focus:ring-red-800">
          Get started
        </a> */}
            </div>

            {/* Pricing Card - Platinum Package */}
            <div className="pricing-list flex flex-col justify-between p-6 mx-auto max-w-lg text-center text-gray-900 bg-white rounded-lg border border-gray-100 shadow dark:border-gray-600 xl:p-8 dark:bg-gray-800 dark:text-white">
              <div>
                <h3 className="mb-0 text-2xl font-semibold">Platinum Package</h3>
                {/* <p className="font-light text-gray-500 sm:text-lg dark:text-gray-400">
          Best for large scale uses and extended redistribution rights.
        </p> */}
                <div className="flex justify-center items-baseline my-6">
                  <span className="mr-2 text-5xl font-extrabold">$60</span>
                  {/* <span className="text-gray-500 dark:text-gray-400">/month</span> */}
                </div>
                <ul role="list" className="space-y-4 text-left">
                  {[
                    "3 Veg. Appetizers",
                    "3 Non-Veg. Appetizers",
                    "3 Veg. Entrees",
                    "1 Dal",
                    "4 Non-Veg. Entrees",
                    "Hakka Noodles or Pad Thai (can be made live)",
                    "Jeera Rice/Pulao",
                    "Naan (Butter or Garlic)",
                    "Raita, Papad, Pickle, Salad",
                    "4 Desserts"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <FaCheck className="text-green-600 min-w-6 max-w-6" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {/* <a href="#" className="text-white bg-red-800 hover:bg-red-900  focus:ring-red-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:text-white dark:focus:ring-red-800">
          Get started
        </a> */}
            </div>

          </div>
        </div>
      </section>


      <section className="max-w-6xl mx-auto px-6 pb-12">
        <h2 className="text-3xl font-bold text-center text-red-900 uppercase">Upgrades</h2>
        <div className="w-16 h-1 bg-red-900 mx-auto mb-4 mt-2"></div>
        <p className="max-w-4xl mx-auto mb-12 text-gray-600 font-light text-center sm:text-xl dark:text-gray-400">
          Want to enhance your catering experience? Upgrade your catering with live food stations, ceremony drinks, fusion menus and more.
        </p>

        <div className="flex flex-wrap justify-center gap-6 lg:gap-10 pricing-card">


          <div className="text-left flex-1 min-w-[280px] max-w-[320px] border bg-fuchsia-100 border-fuchsia-300 rounded p-4 transition-transform duration-300 ease-in-out hover:scale-105">
            <div className="bg-fuchsia-200 p-3 rounded-md inline-block mb-4">
              {/* <svg className="w-6 h-6 text-fuchsia-600" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L4 5v6c0 5.25 3.66 9.58 8 10 4.34-.42 8-4.75 8-10V5l-8-3z" />
          </svg> */}
              <Image
                className="w-10 h-10 object-contain"
                src={"/shared/pricing/Live-Station.svg"}
                width={40}
                height={40}
                priority
                alt={"Live Stations"}
              />
            </div>
            <h3 className="text-lg font-semibold mb-3">Live Stations</h3>
            <p className="text-gray-700 mb-4">Add an exciting live cooking stations to your event:</p>
            <ul className="space-y-2 text-sm text-gray-700 columns-1 sm:columns-2">
              <li className="flex items-start"><FaCheckCircle className="w-4 h-4 text-fuchsia-600 mr-2" />Chat Station</li>
              <li className="flex items-start"><FaCheckCircle className="w-4 h-4 text-fuchsia-600 mr-2" />Indo-Chinese Station</li>
              <li className="flex items-start"><FaCheckCircle className="w-4 h-4 text-fuchsia-600 mr-2" />Mexican Station</li>
              <li className="flex items-start"><FaCheckCircle className="w-4 h-4 text-fuchsia-600 mr-2" />Italian Station</li>
              <li className="flex items-start"><FaCheckCircle className="w-4 h-4 text-fuchsia-600 mr-2" />Mediterranean Station</li>
              <li className="flex items-start"><FaCheckCircle className="w-4 h-4 text-fuchsia-600 mr-2" />South Indian Station</li>
              <li className="flex items-start"><FaCheckCircle className="w-4 h-4 text-fuchsia-600 mr-2" />Kabab Station</li>
              <li className="flex items-start"><FaCheckCircle className="w-4 h-4 text-fuchsia-600 mr-2" />Thai Station</li>
            </ul>
          </div>


          <div className="text-left flex-1 min-w-[280px] max-w-[320px] border bg-rose-100 border-rose-300 rounded p-4 transition-transform duration-300 ease-in-out hover:scale-105">
            <div className="bg-rose-200 p-3 rounded-md inline-block mb-4">
              {/* <svg className="w-6 h-6 text-rose-600" fill="currentColor" viewBox="0 0 24 24">
            <path d="M4 4h16v2H4zm0 5h16v2H4zm0 5h10v2H4z" />
          </svg> */}
              <Image
                className="w-10 h-10 object-contain"
                src={"/shared/pricing/Ceremony-Drink.svg"}
                width={40}
                height={40}
                priority
                alt={"Ceremony Drinks"}
              />
            </div>
            <h3 className="text-lg font-semibold mb-3">Ceremony Drinks</h3>
            <p className="text-gray-700 mb-4">Offer beverages to your guests with our specialty drink stations:</p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start"><FaCheckCircle className="w-4 h-4 text-rose-600 mr-2" />Mocktail Masala Bar</li>
              <li className="flex items-start"><FaCheckCircle className="w-4 h-4 text-rose-600 mr-2" />Fresh Coconut Bar</li>
              <li className="flex items-start"><FaCheckCircle className="w-4 h-4 text-rose-600 mr-2" />Fresh Squeezed Sugarcane Juice</li>
            </ul>
          </div>



          <div className="text-left flex-1 min-w-[280px] max-w-[320px] border bg-teal-100 border-teal-300 rounded p-4 transition-transform duration-300 ease-in-out hover:scale-105">
            <div className="bg-teal-200 p-3 rounded-md inline-block mb-4">
              {/* <svg className="w-6 h-6 text-teal-600" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l7 4v6c0 5.25-3.66 9.58-8 10-4.34-.42-8-4.75-8-10V6l7-4z" />
          </svg> */}
              <Image
                className="w-10 h-10 object-contain"
                src={"/shared/pricing/Fusion-menus.svg"}
                width={40}
                height={40}
                priority
                alt={"Fusion Menus"}
              />
            </div>
            <h3 className="text-lg font-semibold mb-3">Fusion Menus</h3>
            <p className="text-gray-700 mb-4">Choose our fusion cuisine options to explore a huge selection of possibilities on your menu, with options for action dinner station.</p>
            <ul className="space-y-2 text-sm text-gray-700 columns-1 sm:columns-2">
              <li className="flex items-start"><FaCheckCircle className="w-4 h-4 text-teal-600 mr-2" />Indo-Chinese</li>
              <li className="flex items-start"><FaCheckCircle className="w-4 h-4 text-teal-600 mr-2" />Thai</li>
              <li className="flex items-start"><FaCheckCircle className="w-4 h-4 text-teal-600 mr-2" />Italian</li>
              <li className="flex items-start"><FaCheckCircle className="w-4 h-4 text-teal-600 mr-2" />Mediterranean</li>
              <li className="flex items-start"><FaCheckCircle className="w-4 h-4 text-teal-600 mr-2" />Mexican</li>
            </ul>
          </div>


          <div className="text-left flex-1 min-w-[280px] max-w-[320px] border bg-indigo-100 border-indigo-300 rounded p-4 transition-transform duration-300 ease-in-out hover:scale-105">
            <div className="bg-indigo-200 p-3 rounded-md inline-block mb-4">
              {/* <svg className="w-6 h-6 text-indigo-600" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l7 4v6c0 5.25-3.66 9.58-8 10-4.34-.42-8-4.75-8-10V6l7-4z" />
          </svg> */}
              <Image
                className="w-10 h-10 object-contain"
                src={"/shared/pricing/Fusion-Desserts.svg"}
                width={40}
                height={40}
                priority
                alt={"Fusion Desserts"}
              />
            </div>
            <h3 className="text-lg font-semibold mb-3">Fusion Desserts</h3>
            <p className="text-gray-700 mb-4">Select from a wide range of creative dessert options.</p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start"><FaCheckCircle className="w-4 h-4 text-indigo-600 mr-2" />Live Dessert Stations</li>
              <li className="flex items-start"><FaCheckCircle className="w-4 h-4 text-indigo-600 mr-2" />Martini Glass or Shot Glass Display</li>
              <li className="flex items-start"><FaCheckCircle className="w-4 h-4 text-indigo-600 mr-2" />Eggless Pastries and Cakes</li>
            </ul>
          </div>


          <div className="text-left flex-1 min-w-[280px] max-w-[320px] border bg-lime-100 border-lime-300 rounded p-4 transition-transform duration-300 ease-in-out hover:scale-105">
            <div className="bg-lime-200 p-3 rounded-md inline-block mb-4">
              {/* <svg className="w-6 h-6 text-lime-600" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l7 4v6c0 5.25-3.66 9.58-8 10-4.34-.42-8-4.75-8-10V6l7-4z" />
          </svg> */}
              <Image
                className="w-10 h-10 object-contain"
                src={"/shared/pricing/FruitChesse-station.svg"}
                width={40}
                height={40}
                priority
                alt={"Fruit and Cheese Station"}
              />
            </div>
            <h3 className="text-lg font-semibold mb-3">Fruit and Cheese Station</h3>
            <p className="text-gray-700 mb-4">A curated selection of fresh fruits and cheeses.</p>
          </div>

        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6">
        <div className="p-6 mb-12 bg-yellow-50 border-l-4 border-yellow-400 rounded-md shadow-md">
          <p className="text-sm text-gray-700">
            <span className="font-semibold text-gray-900">Note:</span> Additional charge of
            <span className="font-medium text-gray-900">$300</span> will be added for a live station. You can choose your
            preferred dishes from our menu to tailor your package. Exact non-veg choices will be finalized after discussion.
            Certain non-veg options may be subject to additional cost. The pricing excludes tax and is based on a minimum
            of <span className="font-medium text-gray-900">300 guests</span>.
          </p>
        </div>
      </section>

      <section className="contact-sec bg-gray-100 dark:bg-gray-900">
        <div className="py-8 px-4 lg:py-10 lg:px-6 max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-5 items-center justify-center lg:justify-between">
            <div className="w-4/5 contact-left">
              <h2 className="mb-3 text-2xl lg:text-3xl text-center lg:text-left tracking-tight font-extrabold text-gray-900 dark:text-white">
                Ready to Elevate the Menu for your Event?
              </h2>
              <p className="font-light text-gray-500 sm:text-xl text-center lg:text-left dark:text-gray-400">
                Let’s discuss how we can help you improve your guests’ experiences. Contact us today and request a quote!
              </p>
            </div>
            <div className="w-1/5 text-end contact-right">
              <a href="/contactus" className=" text-white bg-red-700 hover:bg-red-800   font-medium rounded-lg text-lg px-5 py-3 dark:bg-red-600 dark:hover:bg-red-700  inline-flex items-center flex">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}

export const metadata: Metadata = {
  title: 'Catering Packages & Pricing | Tabla Catering',
  description: `Explore affordable catering packages at Tabla Catering. Get transparent pricing for weddings, corporate events, and private functions tailored to your needs.`,
  keywords: ["catering packages", "catering services prices", "catering services cost"],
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