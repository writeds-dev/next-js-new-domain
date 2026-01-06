import { FaFacebook, FaInstagram } from "react-icons/fa";
import "./index.scss";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <>
      <footer className="bg-black text-white pt-20 pb-4 relative">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <Link
                href="javascript:void(0)"
                aria-label="footer-logo"
                className="block"
              >
                <Image
                  width={150}
                  height={62}
                  src="/shared/logo-white.webp"
                  alt="Footer-logo-white"
                ></Image>
              </Link>
              <p className="mt-2 text-gray-400">
                We’re Providing Everyday Fresh and Quality Products.
              </p>
              <div className="flex space-x-3 mt-4">
                <Link
                  target="_blank"
                  href="https://www.instagram.com/tablaindiancatering"
                  rel="noopener noreferrer"
                  aria-label="Footer Instagram, opens in a new tab"
                  className="cursor-pointer footer-social w-8 h-8 flex items-center justify-center rounded-full text-white text-2xl transition-all duration-300 hover:scale-110"
                >
                  <FaInstagram className="text-sm" />
                </Link>
                <Link
                  target="_blank"
                  href="https://m.facebook.com/tablaindiancatering"
                  rel="noopener noreferrer"
                  aria-label="Footer Facebook, opens in a new tab"
                  className="cursor-pointer footer-social w-8 h-8 flex items-center justify-center rounded-full text-white text-2xl transition-all duration-300 hover:scale-110"
                >
                  <FaFacebook className="text-sm" />
                </Link>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Explore</h3>
              <ul className="space-y-2 footer-menu-links">
                <li className="mb-2">
                  <Link href="/" className="text-gray-400">
                    Home
                  </Link>
                </li>
                <li className="mb-2">
                  <Link
                    href="/ballroom-venue-orlando"
                    className="text-gray-400"
                  >
                    Ballroom
                  </Link>
                </li>
                <li className="mb-2">
                  <Link href="/wedding-party-favours" className="text-gray-400">
                    Party Favor
                  </Link>
                </li>
                <li className="mb-2">
                  <Link href="/catering-packages" className="text-gray-400">
                    Packages
                  </Link>
                </li>
                <li className="mb-2">
                  <Link href="/blogs" className="text-gray-400">
                    Blogs
                  </Link>
                </li>
                <li className="mb-2">
                  <Link href="/contactus" className="text-gray-400">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Services</h3>
              <ul className="space-y-2 footer-menu-links">
                <li className="mb-2">
                  <Link
                    href="/services/wedding-catering-service"
                    className="text-gray-400"
                  >
                    Wedding Catering
                  </Link>
                </li>
                <li className="mb-2">
                  <Link
                    href="/services/private-event-catering"
                    className="text-gray-400"
                  >
                    Private Event Catering
                  </Link>
                </li>
                <li className="mb-2">
                  <Link
                    href="/services/corporate-event-catering"
                    className="text-gray-400"
                  >
                    Corporate Events Catering
                  </Link>
                </li>
                <li className="mb-2">
                  <Link
                    href="/services/convention-events-catering"
                    className="text-gray-400"
                  >
                    Convention Events Catering
                  </Link>
                </li>
                <li className="mb-2">
                  <Link
                    href="/services/tray-order-menu"
                    className="text-gray-400"
                  >
                    Tray Order Menu
                  </Link>
                </li>
                <li className="mb-2">
                  <Link
                    href="/services/restaurant-buyout"
                    className="text-gray-400"
                  >
                    Restaurant Buyout
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Contact</h3>
              <p className="text-gray-400">
                5829 Grand National Dr Suite C, Orlando, FL 32819, United States
              </p>
              <p className="mt-2 mb-3">
                <Link
                  target="_blank"
                  href="tel:+14077264020"
                  className="cursor-pointer text-gray-200 underline"
                >
                  +1 407-726-4020
                </Link>
              </p>
              <p>
                <Link
                  target="_blank"
                  href="mailto:tablawinterpark@tablacuisine.com"
                  className="cursor-pointer text-gray-200"
                >
                  tablacatering@tablacuisine.com
                </Link>
              </p>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-4 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
            <p>© {new Date().getFullYear()} Tabla Cuisine ®. All rights reserved</p>
            <div className="flex space-x-4">
              <Link
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Terms of Services, opens in a new tab"
                href="https://www.tablacuisine.com/terms-and-condition"
                className="cursor-pointer hover:text-white"
              >
                Terms of Services
              </Link>
              <span>/</span>
              <Link
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Privacy Policy, opens in a new tab"
                href="https://www.tablacuisine.com/privacy-policy"
                className="cursor-pointer hover:text-white"
              >
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
