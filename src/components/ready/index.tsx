import Link from "next/link";
import Image from "next/image";

export default function Ready() {
  return (
    <section className="video-area pb-16 ready-going-area">
      <div className="max-w-6xl mx-auto px-6">
        <div className="video-inner flex items-stretch">
          <div className="w-1/2 text-white video-description video-description-red px-10 py-14">
            <h2 className="text-2xl md:text-3xl font-bold text-white uppercase">
              Ready to get going?
            </h2>
            <div className="w-16 h-1 bg-white mr-auto mb-6 mt-2"></div>
            <p className="mb-3 text-[18px] leading-7">
              Planning should be fun, not stressful! Let us do the cooking while
              you enjoy your special day! Serving Orlando and all of Central
              Florida. Experts in Indian food wedding catering Perfect for all
              versions of weddings.
            </p>
            <Link
              href="#home"
              rel="noopener noreferrer"
              className="bg-white rounded py-2 px-4 text-red-900 font-semibold inline-block text-center"
              aria-label=""
            >
              Get Personalized Catering Suggestions!
            </Link>
          </div>
          <div className="w-1/2 ready-going-img">
            <Image
                        className="w-full object-cover h-90"
                        src={"/shared/indian/ready.webp"}
                        width={400}
                        height={200}
                        priority
                        alt={"Ready to get going"}
                      />
          </div>
        </div>
      </div>
    </section>
  );
}
