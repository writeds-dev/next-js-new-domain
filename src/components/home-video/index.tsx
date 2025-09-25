import Link from "next/link";

export default function HomeVideo() {
  return (
    <section className="video-area home-video-outer py-16 mb-16 bg-gray-50 dark:bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-red-900 uppercase">
          Taste, Toast, Tabla Hosts
        </h2>
        <div className="w-16 h-1 bg-red-900 mx-auto mb-6 mt-2"></div>
        <div className="video-inner relative">
          <div className="home-video-area h-[550px] max-w-[600px] rounded-2xl">
            <iframe
              width="560"
              height="315" // Changed height for better aspect ratio
              src="https://www.youtube.com/embed/59w-EuS2lVA?si=aCGPPrFIw4uO9UMR"
              title="YouTube video player for Tabla Catering Nationwide"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
          <div className="text-white video-description rounded-2xl px-10 py-14">
            <h2 className="text-3xl font-bold text-white uppercase">
              Tabla Catering Nationwide
            </h2>
            <div className="w-16 h-1 bg-white mr-auto mb-6 mt-2"></div>
            <p className="mb-3 text-[18px] leading-7">
              Tabla Cuisine provides the best Indian catering services in
              Orlando, FL and across the USA. We help to transform your
              celebrations into unforgettable life experiences.
            </p>

            <Link
              href="/"
              rel="noopener noreferrer"
              className="bg-white rounded py-2 px-6 text-green-800 font-semibold inline-block text-center"
              aria-label="Inquire Today"
            >
              Inquire Today
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
