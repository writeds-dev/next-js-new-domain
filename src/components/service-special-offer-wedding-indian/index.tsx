import Link from "next/link";
import Image from "next/image";


export default function ServiceSpecialOfferWeddingIndian() {
  return (
    <>
      <section id="service" className="service-area pt-16 pb-10">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-red-900 uppercase">
            Services
          </h2>
          <div className="w-16 h-1 bg-red-900 mx-auto mb-6 mt-2"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-card rounded-xl hover:scale-105 border border-gray-100 p-4 hover:shadow-lg transition duration-200 flex justify-between flex-col">
                <div>
                  <div className="flex justify-between items-start">
                    <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center mb-4">
                      <Image
                        width={30}
                        height={30}
                        className=""
                        src="/shared/Wedding-Catering.svg"
                        alt="Wedding Catering"
                      />
                    </div>
                  </div>
                    <p className="text-sm leading-relaxed">
                   1,000+ couples in the USA trust us
                    </p>
                </div>
              </div>
               <div className="bg-card rounded-xl hover:scale-105 border border-gray-100 p-4 hover:shadow-lg transition duration-200 flex justify-between flex-col">
                <div>
                  <div className="flex justify-between items-start">
                    <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center mb-4">
                      <Image
                        width={30}
                        height={30}
                        className=""
                        src="/shared/Private-Catering.svg"
                        alt="Private Catering"
                      />
                    </div>
                  </div>
                    <p className="text-sm leading-relaxed">
                  Adored by USA top wedding caterers
                    </p>
                </div>
              </div>
               <div className="bg-card rounded-xl hover:scale-105 border border-gray-100 p-4 hover:shadow-lg transition duration-200 flex justify-between flex-col">
                <div>
                  <div className="flex justify-between items-start">
                    <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center mb-4">
                      <Image
                        width={30}
                        height={30}
                        className=""
                        src="/shared/Corporate-Catering.svg"
                        alt="Corporate Catering"
                      />
                    </div>
                  </div>
                    <p className="text-sm leading-relaxed">
                  Select from pre-set menus or design your own
                    </p>
                </div>
              </div>
               <div className="bg-card rounded-xl hover:scale-105 border border-gray-100 p-4 hover:shadow-lg transition duration-200 flex justify-between flex-col">
                <div>
                  <div className="flex justify-between items-start">
                    <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center mb-4">
                      <Image
                        width={30}
                        height={30}
                        className=""
                        src="/shared/Convention-Catering.svg"
                        alt="Convention Catering"
                      />
                    </div>
                  </div>
                    <p className="text-sm leading-relaxed">
                   Our inviting team prepares, serves and cleans.
                    </p>
                </div>
              </div>
          </div>
        </div>
      </section>
    </>
  );
}
