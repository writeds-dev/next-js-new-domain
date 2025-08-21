import Image from "next/image";
import Link from "next/link";

export default function GetFree() {
  return (
    <>
      {/* <section className="get-free bg-red-800 p-4 rounded-xl flex items-center gap-4 justify-between text-white max-w-5xl mx-auto">
        <div>
          <h2 className="text-3xl mb-3">Plan your wedding event today! </h2>
          <p className="text-md">
            If you are searching for Indian catering near me, or looking <br />{" "}
            for live food stations, you&apos;re in the right place.
          </p>
        </div>
        <div className="d-block flex-fill">
          <Link
            href="/"
            rel="noopener noreferrer"
            className="bg-white rounded py-3 px-6 text-red-900 inline-block text-center"
            aria-label=""
          >
            Get a free tasting for your next convention!
          </Link>
        </div>
      </section> */}
      {/* bg-[#e06145] */}
      <section className="get-free max-w-6xl mx-auto mt-6 mb-18 px-4">
        <div className="relative bg-[#4e5d0e] get-free-area p-6 md:p-10 lg:p-16 flex flex-col lg:flex-row items-start justify-between">
          {/* Text + Input Section */}
          <div className="text-white z-10 get-free-content">
            <p className="text-sm font-medium mb-2 uppercase tracking-widest">
              Why Choose
            </p>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6">
              Tabla for Your Wedding Catering?
            </h2>
            <ul className="get-list mb-4">
              <li>1,000+ couples in the USA trust us</li>
              <li>Recommended by leading wedding planners and venues</li>
              <li>Select from pre-set menus or design your own</li>
              <li>Our professional team prepares, serves and cleans</li>
            </ul>
            <p className="text-[18px] mb-4">
              If you are searching for Indian Wedding Catering near you, or
              looking
              for live food stations, you&apos;re in the right place.
            </p>
            <p className="text-xl mb-4">Plan your dream wedding today!</p>
            <Link
              href="#home"
              className="bg-white rounded py-3 px-6 text-[#4e5d0e] font-semibold inline-block text-center"
            >
              Get A Free Tasting For Your Special Celebration!
            </Link>
          </div>

          {/* Bowl Image */}
          <Image
            width={400}
            height={400}
            className="absolute top-[-40px] bowl-img right-[0px] w-[250px] lg:w-[300px] z-0"
            src="/shared/INDO CHINESE 2.png"
            alt=""
          />

          {/* Decorative Dots & Veggies */}
          <div className="absolute bottom-8 left-1/3 w-5 h-5 bg-yellow-400 rounded-full"></div>
          {/* <div className="absolute bottom-12 right-10 w-3 h-3 bg-red-400 rounded-full"></div> */}
          <Image
            src="/shared/onion.svg"
            width={250}
            height={250}
            alt="onion"
            className="absolute bottom-[-60px] left-[55%] w-60 opacity-80"
          />
          <Image
            src="/shared/lec.svg"
            width={250}
            height={250}
            alt="lettuce"
            className="absolute bottom-[-60px] right-0 w-60"
          />
        </div>
      </section>
    </>
  );
}
