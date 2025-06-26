import Form from "@/shared/form";
import "./index.scss";
import Image from "next/image";

export default function HeroBanner() {



  return (
    <>
      {/* Hero Section  */}
      <section id="home" className="hero-area relative  min-h-[100vh] flex items-center justify-center text-white">
        <div className="hero-bgimg">
          <Image
            className="object-cover"
            src={'/shared/catering-hero.jpg'}
            fill
            priority
            alt={'catering services'}
          />

        </div>
        <div className="banner-content-area grid lg:grid-cols-2 gap-20 items-center max-w-6xl ml-0 px-2">
          <div className="hero-content lg:py-10 pt-10 pb-0 rounded-lg mt-20 w-full">
            <div className="flex items-center justify-start">
              <Image
                width={40}
                height={40}
                className="mb-6"
                src="/shared/svg.png"
                alt="logo icons"
              />
            </div>
            {/* <h1 className="text-green text-4xl font-bold leading-12">
            Looking for the Perfect Indian Food Catering to Elevate Your Special Occasion?
            </h1> */}
            <p className="text-[18px] leading-8">
          Tabla offers premium Indian catering services in Florida and across the USA, ideal for weddings, birthdays, corporate events, and private gatherings. We serve gourmet, made-from-scratch North Indian, South Indian, and Indo-Chinese and International fusions, with customizable menus to meet all dietary needs.
            </p>
           <h1 className="my-4 text-[22px] font-bold text-green"> Choose Tabla Catering:</h1>
            <ul className="banner-list">
              <li className="mb-3"><strong>98% client satisfaction</strong> rate across all event types.</li>
              <li className="mb-3">Serving 10,000+ guests monthly nationwide.</li>
              <li className="mb-3">Catering services in U.S. cities including Orlando, Tampa, Miami, Dallas and Chicago.</li>
              <li className="mb-3">Suitable for small parties and large-scale events.</li>
            </ul>
            {/* <a
              href="#quote"
              className="mt-6 text-center tracking-[.15em] text-[14px] bg-red-800 hover:bg-red-900 px-6 py-3 text-white rounded-full inline-block"
            >
              START YOUR CATERING ORDER
            </a> */}
          </div>
          <div className=" lg:max-h-[720px] form-area min text-white py-10 text-center text-5xl lg:mt-35 mb-15 px-5">

          <Form></Form>

          </div>
        </div>
      </section>
    </>
  )
}