import "./index.scss";
import Link from "next/link";
import { RxDoubleArrowRight  } from "react-icons/rx";

export interface ServiceData{
  title: string;
  description: string;
   link: {
    href: string;
    label: string;
  };
}

interface ServiceSectionProps {
  data: ServiceData [];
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

        
            <div className="flex justify-center items-center  gap-x-4 gap-y-4 lg:gap-y-0 flex-wrap md:flex-wrap lg:flex-nowrap lg:flex-row lg:justify-between">
              {data.map((item, index) => (
              <div key={index} className="group relative w-full text-center rounded-md p-4 transition-all duration-500 max-md:max-w-md max-md:mx-auto md:w-2/5 h-full xl:p-5 xl:w-1/4 hover:bg-red-900">
                <div className="flex justify-center items-center">
                  <div className="bg-red-50 rounded-md flex justify-center items-center mb-5 w-14 h-14 ">
                    <svg
                      width="30"
                      height="30"
                      viewBox="0 0 30 30"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M24.7222 11.6667V7.22225C24.7222 5.99495 23.7273 5 22.5 5H4.72222C3.49492 5 2.5 5.99492 2.5 7.22222V22.7778C2.5 24.0051 3.49492 25 4.72222 25H22.5C23.7273 25 24.7222 24.005 24.7222 22.7777V17.7778M20.8333 17.7778H25.2778C26.5051 17.7778 27.5 16.7829 27.5 15.5556V13.8889C27.5 12.6616 26.5051 11.6667 25.2778 11.6667H20.8333C19.606 11.6667 18.6111 12.6616 18.6111 13.8889V15.5556C18.6111 16.7829 19.606 17.7778 20.8333 17.7778Z"
                        stroke="#82181a"
                        stroke-width="2"
                      ></path>
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 capitalize transition-all duration-500 group-hover:text-white">
                 {item.title}
                </h3>
                <p className="text-sm font-normal text-gray-700 transition-all duration-500 leading-5 group-hover:text-white">
              {item.description}
                </p>
                <div className="mt-3 transition-all duration-500 text-gray-800 group-hover:text-white">
                  <Link className="flex items-center justify-center gap-2 relative see-link" href={item.link.href}>{item.link.label} <RxDoubleArrowRight  className="arrow"/> </Link>
                </div>
              </div>
                ))}
            </div>
        
        </div>
      </section>
    </>
  );
}
