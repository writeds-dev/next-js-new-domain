import Image from "next/image";
import Layout from "@/components/shared/layout";
import AccordionList from "../../../_components/accordionList";
import Carousel from "../../../_components/carousel";
import { Metadata } from "next";

export default function ServicesPage() {
  
      const slides = ["/shared/wedding/lets-make-slide1.webp", "/shared/wedding/lets-make-slide2.webp", "/shared/wedding/lets-make-slide3.webp"];

        const accordionData = [
       {
    question:
      "Do you provide full-service Indian wedding catering for all events?",
    answer:
      "Absolutely! We specialize in Indian wedding catering for all types of wedding celebrations—from the Haldi and Sangeet to the main wedding ceremony and the wedding reception catering. Whether you need buffet-style service or plated dinners, our team ensures a smooth and flavorful experience.",
  },
  {
    question:
      " Can you help us connect with other wedding vendors and Indian wedding planners?",
    answer:
      "Yes, we work closely with a network of trusted wedding vendors and Indian wedding planners to ensure your event is perfectly coordinated. We can help you connect with decorators, photographers, DJs, and more to match your theme and culture.",
  },
     {
    question:
      "Do you offer catering at Indian wedding venues?",
    answer:
      "Definitely. We are familiar with many popular Indian wedding venues in the area and can easily coordinate with them to provide seamless service. Whether your celebration is in a banquet hall or an outdoor setting, our team adapts to the venue layout for a perfect catering setup.",
  },
  {
    question:
      "Do you offer private event catering for smaller gatherings?",
    answer:
      "Yes, we provide private event catering for engagement parties, mehndi nights, anniversaries, and more. Whether it’s an intimate family gathering or a lively pre-wedding bash, we’ll tailor the menu and service to fit your occasion.",
  },
     {
    question:
      "Are your wedding catering packages affordable?",
    answer:
      "We offer affordable wedding catering options without compromising on quality. As affordable caterers for weddings, we design custom packages to fit different budgets, guest sizes, and menu preferences—always with premium ingredients and exceptional service.",
  },
  {
    question:
      "Can we customize our wedding menu based on regional Indian cuisine?",
    answer:
      "Of course! We offer custom wedding menus that include a wide range of regional flavors—North Indian, South Indian, Gujarati, and more. You can also add halal wedding catering, vegan, or gluten-free options depending on your needs.",
  },
     {
    question:
      "What types of food do you serve for wedding receptions?",
    answer:
      "For your wedding reception, we can create everything from traditional marriage food to modern fusion dishes. Think flavorful curries, Indo-Chinese starters, tandoori platters, desserts like Gulab Jamun—and even live cooking stations for added flair.",
  },
  {
    question:
      "Do you collaborate with other catering vendors?",
    answer:
      "Yes, if you're working with multiple catering vendors or need specific dietary services, we’re happy to coordinate. Our goal is to ensure your guests enjoy a unified and seamless food experience, no matter the size or scale of your event.",
  },
     {
    question:
      "What makes Tabla Catering different from other wedding caterers?",
    answer:
      "We combine over 15 years of experience, passion for Indian cuisine, and attention to detail to deliver unmatched wedding food catering. Our personalized service, cultural understanding, and dedication to excellence make us a preferred choice among wedding caterers in the area.",
  },
  {
    question:
      "Do you offer wedding catering services in multiple areas of Florida?",
    answer:
      "A: Yes! Tabla Catering proudly provides wedding catering services across many areas of Florida, including Miami, Jacksonville, Gainesville, Daytona Beach, Kissimmee, Winter Park, Lake Nona, Oviedo, Clearwater Beach, and Fort Lauderdale.",
  },
   {
    question:
      "How do we get started with planning our catering services?",
    answer:
      "It's easy! Just contact us with your event details. We’ll schedule a consultation to discuss your vision, budget, and food preferences. From there, we’ll craft a tailored plan to make your Indian wedding catering stress-free and delicious.",
  },
     ];


  return (
    <Layout>
      {/* Sub Banner */}
      <div className="relative w-full h-[150px] md:h-[250px] lg:h-[400px] overflow-hidden">
          {/* Mobile Image */}
                      <Image
                        className="w-full h-full object-cover block md:hidden"
                        src="/shared/wedding/banner-768-by-400.webp" // 768 × 400
                        fill
                        priority
                        alt="Mobile Sub Banner for Catering service for wedding"
                      />
                    
                      {/* Tablet Image */}
                      <Image
                        className="w-full h-full object-cover hidden md:block lg:hidden"
                        src="/shared/wedding/banner-1280-by-500.webp" // 1280 × 500
                        fill
                        priority
                        alt="Tablet Sub Banner for Catering service for wedding"
                      />
                    
                      {/* Desktop Image */}
                      <Image
                        className="w-full h-full object-cover hidden lg:block"
                        src="/shared/wedding/banner-1920-by-800.webp" // 1920 × 800
                        fill
                        priority
                        alt="Desktop Sub Banner for Catering service for wedding"
                      />
                    
                            {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent flex items-end lg:pb-20 pb-10 px-8 md:px-40">
          <div className="max-w-6xl mx-auto text-white text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Services</h1>
            <p className="text-gray-300 text-sm md:text-base">
              <span className="text-white">Home</span> / Wedding Catering Service
            </p>
          </div>
        </div>
      </div>

      {/* About Section */}
      <section className="about-area max-w-6xl mx-auto px-6 py-16 flex flex-col lg:flex-row items-center justify-center">
      <div className="about-left flex flex-col sm:flex-row w-full  lg:w-1/2  items-center lg:justify-start justify-center md:gap-6 gap-6">
            <Image
              className="w-50 h-100 object-cover rounded sm:rounded-[100px] about-long"
              src={"/shared/wedding/what-we-do-large.webp"}
              width={200}
              height={600}
              priority
              alt={"what-we-do-large-for-wedding"}
            />
            <div className="flex flex-row sm:flex-col gap-4 short-img">
              <Image
                className="w-50 h-50 object-cover short-one"
                src={"/shared/wedding/what-we-do-1.webp"}
                width={200}
                height={200}
                priority
                alt={"what-we-do-small-for-wedding1"}
              />
              <Image
                className="w-50 h-50 object-cover short-two"
                src={"/shared/wedding/what-we-do-2.webp"}
                width={200}
                height={200}
                priority
                alt={"what-we-do-small-for-wedding2"}
              />
            </div>
          </div>

          <div className="about-right w-full lg:w-1/2">
            <div className="text-sm text-red-800 font-semibold uppercase">
              What We Do
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">
              Indian Wedding Catering for Your Special Day
            </h2>
            <p className="text-gray-700 mt-4">
              At Tabla Catering, we bring the vibrant flavors of India to your
              most cherished celebrations. Whether it’s an intimate private
              event catering for your Haldi or a grand wedding reception, our
              experienced team crafts unforgettable culinary experiences with
              heart and tradition.
            </p>
            <p className="text-gray-700 mt-4">
              With over 15 years of expertise in Indian wedding catering, we
              understand that every detail matters. From custom wedding menus to
              dietary preferences like halal wedding catering, we’re here to
              deliver food that reflects your vision, culture, and taste.
            </p>
          </div>
      </section>

      {/* Wedding Section */}
      <section className="wedding-area pb-16">
        <div className="flex flex-col md:flex-row w-full wedding-inner">
          <div className="relative w-full md:w-1/2 wedding-list">
            <Image
              className="w-full h-auto object-cover small-height"
              src={"/shared/wedding/lets-make1.webp"}
              width={400}
              height={250}
              priority
              alt={"lets-make-for-wedding"}
            />
            <div className="overlay-img text-white">
              <Image
                className="w-full h-auto object-cover small-height"
                src={"/shared/wedding/lets-make2.webp"}
                width={400}
                height={250}
                priority
                alt={"lets-make-for-wedding2"}
              />
              <div className="overlay-text">
                <h2 className="text-2xl font-bold mb-2">Let’s Make Your Wedding Unforgettable</h2>
                <div className="border-t border-yellow-300 w-10 my-2"></div>
                <p className="text-sm md:text-base mb-4">
                  Whether it’s a large gathering or an intimate event...
                </p>
                <p className="text-sm md:text-base">
                  From the first bite to the final toast, we promise a catering experience your guests will rave about.
                </p>
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2 swiper-area">
            <Carousel slides={slides} />
          </div>
        </div>
      </section>

      {/* Services Area */}

      <section className="service-area max-w-6xl mx-auto px-6 pb-12 space-y-15">
          <div className="max-w-4xl mx-auto text-center">
            <div className="text-sm text-red-800 font-semibold uppercase">
              Our Services
            </div>
            <h2 className="text-2xl text-3xl md:text-4xl font-bold mt-2">
              Wedding Catering for Every Ceremony & Celebration
            </h2>
          </div>

          {/* Service 1 */}
          <div className="flex flex-col md:flex-row items-center service-items">
            <div className="w-full md:w-1/2 h-64 md:h-full service-img">
              <Image
                className="w-full object-cover"
                src={"/shared/wedding/haldi.webp"}
                width={400}
                height={200}
                priority
                alt={"Haldi Ceremony"}
              />
            </div>
            <div className="bg-red-800 p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
              <h2 className="text-white uppercase text-[24px] sm:text-[28px] font-bold mb-2">
                Haldi Ceremony
              </h2>
              <p className="text-white mt-3">
                Celebrate your Haldi with color, music—and of course, delicious
                food! Our team curates dishes that match the festive vibe, from
                chaats and fresh fruit platters to traditional Indian snacks and
                beverages. Let us take care of the catering while you enjoy the
                moment.
              </p>
            </div>
          </div>

          {/* Service 2 */}
          <div className="flex flex-col md:flex-row items-center service-items">
            <div className="green-bg p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
              <h2 className="text-white uppercase text-[24px] sm:text-[28px] font-bold mb-2">
                Sangeet Night
              </h2>
              <p className="text-white mt-3">
                Make your Sangeet night a joyful feast! Whether you prefer
                authentic Indian cuisine or want to mix it up with Indo-Chinese
                and fusion favorites, our culinary team will tailor a spread
                that gets everyone dancing—and dining.
              </p>
            </div>
            <div className="w-full md:w-1/2 h-64 md:h-full service-img">
              <Image
                className="w-full object-cover"
                src={"/shared/wedding/sangeet.webp"}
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
                src={"/shared/wedding/wedding.webp"}
                width={400}
                height={200}
                priority
                alt={"Wedding Ceremony"}
              />
            </div>
            <div className="bg-red-800 p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
              <h2 className="text-white uppercase text-[24px] sm:text-[28px] font-bold mb-2">
                Wedding Ceremony
              </h2>
              <p className="text-white mt-3">
                Your big day deserves a menu as special as the occasion. From
                North Indian curries to South Indian specialties, we create
                wedding food catering that matches your style. Choose from a
                wide range of entrées, breads, sides, drinks, and desserts—all
                customizable for your taste and guests.
              </p>
              <p className="text-white mt-3">
                We also offer{" "}
                <span className="font-bold">live cooking stations</span> to
                elevate your event with interactive culinary flair.
              </p>
            </div>
          </div>

          {/* Service 4 */}
          <div className="flex flex-col md:flex-row items-center service-items">
            <div className="green-bg p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
              <h2 className="text-white uppercase text-[24px] sm:text-[28px] font-bold mb-2">
                Wedding Reception
              </h2>
              <p className="text-white mt-3">
                Conclude your celebrations with an elegant reception catering
                experience. Whether you prefer buffet-style spreads,
                family-style servings, or plated dinners, we’ll make it
                seamless. Delight guests with sweets like Kheer and Gulab Jamun
                as the perfect finale.
              </p>
            </div>
            <div className="w-full md:w-1/2 h-64 md:h-full service-img">
              <Image
                className="w-full object-cover"
                src={"/shared/wedding/reception.webp"}
                width={400}
                height={200}
                priority
                alt={"Wedding Reception"}
              />
            </div>
          </div>
        </section>


      {/* Contact Section */}
      <section className="contact-sec bg-gray-100 dark:bg-gray-900">
        <div className="py-8 px-4 lg:py-10 lg:px-6 max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-5 items-center justify-center lg:justify-between">
            <div className="w-4/5 contact-left">
              <h2 className="mb-3 text-3xl lg:text-4xl text-center lg:text-left tracking-tight font-extrabold text-gray-900 dark:text-white">
                Ready to plan your dream wedding menu?
              </h2>
              <p className="font-light text-gray-500 sm:text-xl text-center lg:text-left dark:text-gray-400">
                Contact us today to request a quote or schedule a consultation.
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

      {/* FAQ Section */}
      <AccordionList accordionData={accordionData}/>
      
    </Layout>
  );
}


export const metadata: Metadata = {
  title: 'Wedding Food Catering & Vendor Services | Tabla Catering',
  description: `Make your big day unforgettable with Tabla Catering’s expert wedding food catering and trusted vendor services for every style and budget.`,
  keywords: ["indian wedding catering", "wedding caterers", "indian wedding caterers", "wedding catering", "wedding food catering", "wedding catering services", "affordable wedding catering", "wedding bbq catering", "affordable caterers for weddings", "marriage food catering", "custom wedding menus", "reception catering"],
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