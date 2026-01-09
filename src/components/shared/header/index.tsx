"use client";
import Image from "next/image";
import "./index.scss";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import { usePathname } from "next/navigation";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const restrictedRoutes = [
    "/special-offer-indian-food-catering",
    "/special-offer-orlando",
  ];

  const isRestricted = restrictedRoutes.includes(pathname);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const hasInitialUrl = localStorage.getItem("initial_url");
      if (!hasInitialUrl) {
        const initialUrl = window.location.href;
        localStorage.setItem("initial_url", initialUrl);
      }
    }
  }, []);
  const LogoContent = (
    <Image
      src="/shared/logo.webp"
      className="header-logo"
      alt="Header-Logo"
      width={150}
      height={62}
      priority
    />
  );

  return (
    <header className="header-area rounded-b-lg tracking-wide z-50 md:absolute relative top-0 inset-x-0 max-w-6xl mx-auto">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center ${isRestricted ? 'justify-center' : 'justify-between'} h-20 header-outer`}>
          {isRestricted ? (
            <div className="flex items-center cursor-default">
              {LogoContent}
            </div>
          ) : (
            <Link href="/" className="flex items-center">
              {LogoContent}
            </Link>
          )}

          {!isRestricted && (
            <>
              <nav className="hidden lg:flex items-center space-x-6 h-full">
                <Link href="/" className="font-bold hover:text-red-800 dark:text-gray-800 nav-link">Home</Link>
                <div className="relative group h-full services-dropdown">
                  <span className="cursor-pointer font-bold hover:text-red-800 dark:text-gray-800 nav-link">
                    Services <FaChevronDown className="arrow-down font-normal text-sm ms-2" />
                  </span>
                  <ul className="services-dropdown-area absolute hidden group-hover:block bg-white text-black shadow-lg rounded">
                    <li><Link href="/services/wedding-catering-service" className="block px-4 py-2 hover:bg-gray-100 nav-link">Wedding Catering</Link></li>
                    <li><Link href="/services/private-event-catering" className="block px-4 py-2 hover:bg-gray-100 nav-link">Private Event Catering</Link></li>
                    <li><Link href="/services/corporate-event-catering" className="block px-4 py-2 hover:bg-gray-100 nav-link">Corporate Events Catering</Link></li>
                    <li><Link href="/services/convention-events-catering" className="block px-4 py-2 hover:bg-gray-100 nav-link">Convention Events Catering</Link></li>
                    <li><Link href="/services/tray-order-menu" className="block px-4 py-2 hover:bg-gray-100 nav-link">Tray Order Menu</Link></li>
                    <li><Link href="/services/restaurant-buyout" className="block px-4 py-2 hover:bg-gray-100 nav-link">Restaurant Buyout</Link></li>
                  </ul>
                </div>
                <Link href="/ballroom-venue-orlando" className="font-bold hover:text-red-800 dark:text-gray-800 nav-link">Ballroom</Link>
                <Link href="/wedding-party-favours" className="font-bold hover:text-red-800 dark:text-gray-800 nav-link">Party Favor</Link>
                <Link href="/catering-packages" className="font-bold hover:text-red-800 dark:text-gray-800 nav-link">Packages</Link>
                <Link href="/blogs" className="font-bold hover:text-red-800 dark:text-gray-800 nav-link">Blogs</Link>
                <Link href="/contactus" className="font-bold hover:text-red-800 dark:text-gray-800 nav-link">Contact us</Link>
              </nav>

              <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden text-gray-700">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {menuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </>
          )}
        </div>
      </div>

      {!isRestricted && menuOpen && (
        <div className="lg:hidden bg-white shadow-md px-6 py-4 space-y-4">
          <Link href="/" className="block font-bold nav-link dark:text-gray-800" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="/ballroom-venue-orlando" className="block font-bold nav-link dark:text-gray-800" onClick={() => setMenuOpen(false)}>Ballroom</Link>
          <Link href="/contactus" className="block font-bold nav-link dark:text-gray-800" onClick={() => setMenuOpen(false)}>Contact us</Link>
        </div>
      )}
    </header>
  );
}