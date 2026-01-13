import Layout from "@/components/shared/layout";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HiArrowLongRight } from "react-icons/hi2";
import { IoLocationOutline } from "react-icons/io5";


export default function Locations() {
      return (
            <>
                  <Layout>
                        <div className="relative w-full h-[150px] md:h-[250px] lg:h-[400px] overflow-hidden">
                              <Image
                                    className="w-full h-full object-cover block md:hidden"
                                    src="/shared/location/location-banner-768-by-400.webp"
                                    fill
                                    priority
                                    alt="Mobile Sub Banner for Catering service for wedding"
                              />
                              <Image
                                    className="w-full h-full object-cover hidden md:block lg:hidden"
                                    src="/shared/location/location-banner-1280-by-500.webp"
                                    fill
                                    priority
                                    alt="Tablet Sub Banner for Catering service for wedding"
                              />
                              <Image
                                    className="w-full h-full object-cover hidden lg:block"
                                    src="/shared/location/location-banner-1920-by-800.webp"
                                    fill
                                    priority
                                    alt="Desktop Sub Banner for Catering service for wedding"
                              />
                              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent flex items-end lg:pb-20 pb-10 px-4 md:px-20">
                                    <div className="max-w-6xl mx-auto text-white text-center">
                                          <h1 className="text-2xl md:text-4xl font-bold mb-2">
                                                Locations and Services
                                          </h1>
                                          <p className="text-gray-300 text-sm md:text-base">
                                                <span className="text-white">Home</span> / Locations and Services
                                          </p>
                                    </div>
                              </div>
                        </div>

                        <section className="location-area py-12 relative">
                              <div className="w-full max-w-6xl px-4 md:px-5 lg:px-5 mx-auto">
                                    <h2 className="text-3xl font-bold text-center text-red-900 uppercase">
                                          Lunch Delivery And Catering Near You
                                    </h2>
                                    <div className="w-16 h-1 bg-red-900 mx-auto mb-12 mt-2"></div>

                                    <div className="columns-1 sm:columns-2 md:columns-3 gap-x-4 gap-y-10">
                                          {/* class: break-inside-avoid mb-6 */}
                                          <div className=" mb-6">
                                                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2 flex gap-2 items-center"><IoLocationOutline className="text-red-800 min-w-5" />Florida</h3>
                                                <ul className="space-y-1">
                                                      <li className="relative ps-7"><Link href="/locations/full-service-catering-miami" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Miami</Link></li>
                                                      <li className="relative ps-7"><Link href="/locations/catering-services-winter-park" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Winter Park</Link></li>
                                                      <li className="relative ps-7"><Link href="/locations/full-service-catering-orlando" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Orlando</Link></li>
                                                      <li className="relative ps-7"><Link href="/locations/full-service-catering-jacksonville" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Jacksonville</Link></li>
                                                      <li className="relative ps-7"><Link href="/locations/catering-services-tampa" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Tampa</Link></li>
                                                      <li className="relative ps-7"><Link href="/locations/catering-gainesville" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Gainesville </Link></li>
                                                      <li className="relative ps-7"><Link href="/locations/full-service-catering-west-palm-beach" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />West Palm Beach</Link></li>
                                                      {/* <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Oviedo</Link></li>*/}
                                                      {/* <li className="relative ps-7"><Link href="/locations/indian-catering-services-clermont" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Clermont</Link></li>  */}
                                                </ul>
                                          </div>

                                          <div className="break-inside-avoid mb-6">
                                                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2 flex gap-2 items-center"><IoLocationOutline className="text-red-800 min-w-5" />Texas</h3>
                                                <ul>
                                                      <li className="relative ps-7"><Link href="/locations/catering-services-the-colony" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />The Colony</Link></li>
                                                      {/* <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Houston</Link></li>
                                                      <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Dallas</Link></li>
                                                      <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Austin</Link></li>
                                                      <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Fort Worth</Link></li>
                                                      <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Denton</Link></li> */}
                                                </ul>
                                          </div>

                                          {/* <div className="break-inside-avoid mb-6">
                                                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2 flex gap-2 items-center"><IoLocationOutline className="text-red-800 min-w-5" />Ohio</h3>
                                                <ul className="space-y-1">
                                                      <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Cleveland</Link></li>
                                                      <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Columbus</Link></li>
                                                </ul>
                                          </div> */}

                                          <div className="break-inside-avoid mb-6">
                                                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2 flex gap-2 items-center"><IoLocationOutline className="text-red-800 min-w-5" />Illinois</h3>
                                                <ul className="space-y-1">
                                                      {/* <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Chicago</Link></li>
                                                      <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Rockford</Link></li> */}
                                                      <li className="relative ps-7"><Link href="/locations/catering-services-schaumburg" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Schaumburg</Link></li>
                                                </ul>
                                          </div>

                                          <div className="break-inside-avoid mb-6">
                                                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2 flex gap-2 items-center"><IoLocationOutline className="text-red-800 min-w-5" />Kentucky</h3>
                                                <ul className="space-y-1">
                                                      <li className="relative ps-7"><Link href="/locations/catering-services-richmond" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Richmond</Link></li>
                                                </ul>
                                          </div>

                                          {/*   <div className="break-inside-avoid mb-6">
                                                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2 flex gap-2 items-center"><IoLocationOutline className="text-red-800 min-w-5" />Virginia</h3>
                                                <ul className="space-y-1">
                                                      <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Northern</Link></li>
                                                      <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Richmond</Link></li>
                                                </ul>
                                          </div>

                                          <div className="break-inside-avoid mb-6">
                                                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2 flex gap-2 items-center"><IoLocationOutline className="text-red-800 min-w-5" />California</h3>
                                                <ul>
                                                      <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />	Los Angeles</Link></li>
                                                      <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Oakland</Link></li>
                                                      <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />San Diego</Link></li>
                                                      <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Fresno</Link></li>
                                                      <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Berkeley</Link></li>
                                                </ul>
                                          </div>

                                          <div className="break-inside-avoid mb-6">
                                                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2 flex gap-2 items-center"><IoLocationOutline className="text-red-800 min-w-5" />Georgia</h3>
                                                <ul>
                                                      <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Atlanta</Link></li>
                                                      <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Alpharetta</Link></li>
                                                      <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Gainesville</Link></li>
                                                      <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Albany</Link></li>
                                                </ul>
                                          </div>

                                          <div className="break-inside-avoid mb-6">
                                                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2 flex gap-2 items-center"><IoLocationOutline className="text-red-800 min-w-5" />Washington</h3>
                                                <ul>
                                                      <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Seattle</Link></li>
                                                      <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Shelton</Link></li>
                                                      <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Tacoma</Link></li>
                                                      <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Kent</Link></li>
                                                </ul>
                                          </div>*/}

                                          <div className="break-inside-avoid mb-6">
                                                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2 flex gap-2 items-center"><IoLocationOutline className="text-red-800 min-w-5" />Minnesota</h3>
                                                <ul className="space-y-1">
                                                      {/* <li className="relative ps-7"><Link href="/locations/indian-food-catering-eden-prairie" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Eden Prairies</Link></li> */}
                                                      {/* <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Saint paul</Link></li>
                                                      <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Richfield</Link></li>
                                                      <li className="relative ps-7"><Link href="/locations/inner-location-details" className="text-gray-800 dark:text-gray-300 hover:underline hover:text-red-800 transition"><HiArrowLongRight className="absolute left-0 top-1" />Roseville</Link></li> */}
                                                </ul>
                                          </div> 

                                    </div>
                              </div>
                        </section>

                  </Layout>
            </>
      )
}

export const metadata: Metadata = {
      title: "Find Catering Locations & Menu | Tabla Indian Catering",
      description:
            "Discover Tabla’s catering locations and menu! Enjoy authentic Indian cuisine for weddings, parties, and events. Fresh flavors & diverse dishes await.",
      keywords: [
            "Indian catering services",
            "Catering menu Orlando ",
            "Indian food catering ",
            "Tabla catering ",
            "Event catering Indian cuisine"
      ],
      openGraph: {
            title: "Find Catering Locations & Menu | Tabla Indian Catering",
            description:
                  "Discover Tabla’s catering locations and menu! Enjoy authentic Indian cuisine for weddings, parties, and events. Fresh flavors & diverse dishes await.",
            url: "https://www.tablacatering.com/locations",
            siteName: "Tabla Indian Catering",
            images: [
                  {
                        url: "https://www.tablacatering.com/_next/image?url=%2Fshared%2Flogo.webp&w=384&q=75",
                        width: 384,
                        height: 384,
                        alt: "Tabla Indian Catering Logo",
                  },
            ],
            locale: "en_US",
            type: "website",
      },
};