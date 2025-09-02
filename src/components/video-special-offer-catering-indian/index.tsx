import Link from "next/link";

export default function VideoSpecialOfferCateringIndian() {
  return (
    <section className="video-area pb-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="video-inner flex items-stretch">
          <div className="w-1/2">
            <iframe
              width="560"
              height="315"
              src="https://www.youtube.com/embed/LqR2FOGMmcA?si=7d0FmneJgKwSp9Xz"
              title="YouTube video player for Wedding Feast"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
          <div className="w-1/2 text-white video-description px-10 py-14">
            <h2 className="text-2xl md:text-3xl font-bold text-white uppercase">
              Make Your Wedding Feast Extra Special
            </h2>
            <div className="w-16 h-1 bg-white mr-auto mb-6 mt-2"></div>
            <p className="mb-3 text-[18px] leading-7">
            Flowers may be forgotten, but people always remember the food! The Indian wedding catering team will help you select the starters, mains and sweets that everyone will love.
            </p>
            <Link
              href="#home"
              rel="noopener noreferrer"
              className="bg-white rounded py-2 px-4 text-green-800 font-semibold inline-block text-center"
              aria-label=""
            >
              Book a Free Consultation!
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
