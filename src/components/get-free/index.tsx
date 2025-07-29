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

<section className="get-free max-w-6xl mx-auto">
      <div className="relative bg-[#e06145] get-free-area p-10 lg:p-16 flex flex-col lg:flex-row items-center justify-between">
        {/* Text + Input Section */}
        <div className="text-white z-10">
          <p className="text-sm font-medium mb-2 uppercase tracking-widest">
            Plan
          </p>
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
          Plan your wedding <br></br> event today!
          </h2>
        <p className="text-xl mb-6">If you are searching for Indian catering near me, or looking <br></br>
for live food stations, you're in the right place.
</p>
<Link href="/" className="bg-white rounded py-3 px-6 text-red-900 inline-block text-center">Get A Free Tasting For Your Next Convention!</Link>
        </div>

        {/* Bowl Image */}
        <Image
          width={400}
          height={400}
          className="absolute top-[-40px] right-[-60px] w-[250px] lg:w-[300px] z-0"
          src="/shared/INDO CHINESE 2.png"
          alt=""
        />

        {/* Decorative Dots & Veggies */}
        <div className="absolute bottom-8 left-1/3 w-5 h-5 bg-yellow-400 rounded-full"></div>
        <div className="absolute bottom-12 right-10 w-3 h-3 bg-blue-500 rounded-full"></div>
        <Image
          src="/shared/onion.svg"
          width={150}
          height={150}
          alt="onion"
          className="absolute bottom-0 left-[55%] w-14 opacity-80"
        />
        <Image
          src="/shared/iec.svg"
          width={150}
          height={150}
          alt="lettuce"
          className="absolute top-1/2 right-0 w-14"
        />
      </div>
      </section>
    </>
  );
}
