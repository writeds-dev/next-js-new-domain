import Image from "next/image";
import Layout from "@/components/shared/layout";
import { FaEnvelope, FaMapMarkerAlt, FaPhone } from "react-icons/fa";
import Link from "next/link";
import { Metadata } from "next";

export default function Contactus() {
  return (
    <Layout>
      {/* Sub Banner */}
      <div className="relative w-full h-[150px] md:h-[250px] lg:h-[400px] overflow-hidden">
        {/* Mobile Image */}
        <Image
          className="w-full h-full object-cover block md:hidden"
          src="/shared/contact/banner-768-by-400.webp" // 768 × 400
          fill
          priority
          alt="Mobile Sub Banner for Catering service for contact"
        />

        {/* Tablet Image */}
        <Image
          className="w-full h-full object-cover hidden md:block lg:hidden"
          src="/shared/contact/banner-1280-by-500.webp" // 1280 × 500
          fill
          priority
          alt="Tablet Sub Banner for Catering service for contact"
        />

        {/* Desktop Image */}
        <Image
          className="w-full h-full object-cover hidden lg:block"
          src="/shared/contact/banner-1920-by-800.webp" // 1920 × 800
          fill
          priority
          alt="Desktop Sub Banner for Catering service for contact"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent flex lg:items-center items-end lg:pb-0 pb-16 px-8 md:px-40">
          <div className="max-w-6xl mx-auto text-white text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-0">Contact Us</h1>
            {/* <p className="text-gray-300 text-sm md:text-base">
              <span className="text-white">Home</span> / Private Event Catering Service
            </p> */}
          </div>
        </div>
      </div>

      {/* Contact Form Card */}
      {/* <section className="px-6">
       <div className="contact-card-area max-w-4xl mx-auto mt-8 lg:mt-[-100px] mb-14 px-6 md:px-18 py-6 md:py-12 bg-white shadow-xl rounded-2xl relative z-10">
        <h2 className="text-2xl font-bold text-center text-red-900 uppercase">Ready to Plan Your Event with Tabla Catering?</h2>
        <div className="w-16 h-1 bg-red-900 mx-auto mb-4 mt-2"></div>
        <p className="mt-4 mb-10 text-center text-[17px] leading-6 text-gray-500 text-center">We’re here to make your celebration unforgettable with our exquisite catering services. Get in touch now to discuss your requirements!</p>
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TextField fullWidth id="outlined-basic" label="First Name" variant="outlined" />
            <div>
            <TextField fullWidth id="outlined-basic" label="Last Name" variant="outlined" />
            </div>
            <div>
            <TextField fullWidth id="outlined-basic" label="Email" variant="outlined" />
            </div>
            <div>
            <TextField fullWidth id="outlined-basic" label="Phone Number" variant="outlined" />
            </div>
          </div>

          <div>
          <TextField fullWidth id="outlined-basic" label="Description" variant="outlined" />
          </div>

          <div className="text-center">
            <button
              type="submit"
              className="w-full  text-white bg-red-700 hover:bg-red-800   font-medium rounded-lg text-lg px-5 py-3 me-2 mb-2 dark:bg-red-600 dark:hover:bg-red-700  inline-flex items-center justify-center cursor-pointer uppercase"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
      </section> */}

      {/* Contact Detail Card */}

      <section className="px-6 pt-8">
        <div className="max-w-4xl mx-auto mb-10 p-6 bg-white rounded-2xl border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {/* Address */}
            <div className="space-y-2">
              <div className="w-12 h-12 mx-auto flex items-center justify-center bg-orange-100 text-orange-500 rounded-xl text-xl">
                <FaMapMarkerAlt />
              </div>
              <h3 className="font-semibold text-gray-800">Address</h3>
              <p className="text-sm text-gray-500">5847 Grand National Drive, Orlando, FL 32819</p>
            </div>

            {/* Contact */}
            <div className="space-y-2">
              <div className="w-12 h-12 mx-auto flex items-center justify-center bg-cyan-100 text-cyan-500 rounded-xl text-xl">
                <FaPhone />
              </div>
              <h3 className="font-semibold text-gray-800">Contact</h3>
              <Link target="_blank" href="tel:+14077264020" className="cursor-pointer underline text-sm text-gray-500">
                +1 407-726-4020
              </Link>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <div className="w-12 h-12 mx-auto flex items-center justify-center bg-green-100 text-green-500 rounded-xl text-xl">
                <FaEnvelope />
              </div>
              <h3 className="font-semibold text-gray-800">Email</h3>
              <Link target="_blank" href="mailto:events@tablacuisine.com" className="cursor-pointer underline text-sm text-gray-500">
                events@tablacuisine.com
              </Link>
            </div>

          </div>
        </div>
      </section>

    </Layout>

  )
}


export const metadata: Metadata = {
  title: 'Contact Tabla Catering Experts',
  description: `Have questions or want to book catering? Contact Tabla Catering today! Our team is ready to help plan your next event with delicious Indian cuisine.`,
  keywords: ["catering service address", "Get in touch with Tabla Catering", "Tabla Catering contact information", "Tabla Catering service inquiry"],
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