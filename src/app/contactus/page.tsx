import Image from "next/image";
import Layout from "@/components/shared/layout";
import { FaEnvelope, FaMapMarkerAlt, FaPhone } from "react-icons/fa";
import Link from "next/link";
import { Metadata } from "next";
import Form from "@/shared/appForm";

export default function Contactus() {
  return (
    <Layout>
      <div className="relative w-full h-[150px] md:h-[250px] lg:h-[400px] overflow-hidden">
        <Image
          className="w-full h-full object-cover block md:hidden"
          src="/shared/contact/banner-768-by-400.webp" // 768 × 400
          fill
          priority
          alt="Mobile Sub Banner for Catering service for contact"
        />
        <Image
          className="w-full h-full object-cover hidden md:block lg:hidden"
          src="/shared/contact/banner-1280-by-500.webp" // 1280 × 500
          fill
          priority
          alt="Tablet Sub Banner for Catering service for contact"
        />
        <Image
          className="w-full h-full object-cover hidden lg:block"
          src="/shared/contact/banner-1920-by-800.webp" // 1920 × 800
          fill
          priority
          alt="Desktop Sub Banner for Catering service for contact"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent flex lg:items-center items-end lg:pb-0 pb-16 px-8 md:px-40">
          <div className="max-w-6xl mx-auto text-white text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-0">Contact Us</h1>
          </div>
        </div>
      </div>

      <section className="px-6">
        <div className="contact-card-area max-w-4xl mx-auto mt-8 lg:mt-[-100px] mb-14 px-6 md:px-18 py-6 md:py-12 bg-white shadow-xl rounded-2xl relative z-10">
          <Form></Form>
        </div>
      </section>

      <section className="px-6 pt-8">
        <div className="max-w-4xl mx-auto mb-10 p-6 bg-white dark:bg-[#1e1e1e] rounded-2xl border border-gray-200 dark:border-gray-600">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="space-y-2">
              <div className="w-12 h-12 mx-auto flex items-center justify-center bg-orange-100 text-orange-500 rounded-xl text-xl">
                <FaMapMarkerAlt />
              </div>
              <h3 className="font-semibold text-gray-800 dark:text-white">Address</h3>
              <p className="text-sm text-gray-500 dark:text-gray-300">
                5829 Grand National Dr Suite C, Orlando, FL 32819, United States
              </p>
            </div>

            <div className="space-y-2">
              <div className="w-12 h-12 mx-auto flex items-center justify-center bg-cyan-100 text-cyan-500 rounded-xl text-xl">
                <FaPhone />
              </div>
              <h3 className="font-semibold text-gray-800 dark:text-white">Contact</h3>
              <Link
                target="_blank"
                href="tel:+14077264020"
                className="cursor-pointer underline text-sm text-gray-500 dark:text-gray-300"
              >
                +1 407-726-4020
              </Link>
            </div>

            <div className="space-y-2">
              <div className="w-12 h-12 mx-auto flex items-center justify-center bg-green-100 text-green-500 rounded-xl text-xl">
                <FaEnvelope />
              </div>
              <h3 className="font-semibold text-gray-800 dark:text-white">Email</h3>
              <Link
                target="_blank"
                href="mailto:events@tablacuisine.com"
                className="cursor-pointer underline text-sm text-gray-500 dark:text-gray-300"
              >
                events@tablacuisine.com
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export const metadata: Metadata = {
  title: "Contact Tabla Catering Experts",
  description: `Have questions or want to book catering? Contact Tabla Catering today! Our team is ready to help plan your next event with delicious Indian cuisine.`,
    alternates: {
    canonical:
      "https://www.tablacatering.com/contactus",
  },
  keywords: [
    "catering service address",
    "Get in touch with Tabla Catering",
    "Tabla Catering contact information",
    "Tabla Catering service inquiry",
  ],
  authors: [{ name: "Tabla", url: "https://www.tablafranchise.com" }],
};
