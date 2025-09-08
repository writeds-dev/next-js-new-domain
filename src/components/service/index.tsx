import "./index.scss";
import Link from "next/link";
import Image from "next/image";

export interface ServiceData {
  title?: string;
  description?: string;
  serviceImage: string;
  logoAlt: string;
  link: {
    href: string;
    label?: string;
  };
}

interface ServiceSectionProps {
  data: ServiceData[];
}

export default function Service({ data }: ServiceSectionProps) {
  return (
    <>
      <section id="service" className="service-area pt-16 pb-8">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-red-900 uppercase">
            Services
          </h2>
          <div className="w-16 h-1 bg-red-900 mx-auto mb-6 mt-2"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.map((item, index) => (
              <div
                key={index}
                className="bg-card dark:bg-[#1e1e1e] rounded-xl hover:scale-105 border border-gray-100 p-4 hover:shadow-lg transition duration-200 flex justify-between flex-col items-center"
              >
                <div className="text-center">
                  <div className="flex justify-center items-start">
                    <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center mb-4">
                      <Image
                        width={30}
                        height={30}
                        className=""
                        src={item.serviceImage}
                        alt={item.logoAlt}
                      />
                    </div>
                  </div>
                  {item.title && (
                    <h3 className="text-xl font-semibold text-foreground mb-3">
                      {item.title}
                    </h3>
                  )}
                  {item.description && (
                    <p className="text-sm leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </div>
                {item.link.label && (
                  <Link
                    className="w-full text-center block bg-red-800 mt-6 text-white py-2.5 px-4 rounded font-medium hover:bg-red-800 transition-colors duration-200"
                    href={item.link.href} aria-label={`Explore Catering for ${item.title}`}
                  >
                    {item.link.label}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
