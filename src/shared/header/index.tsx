"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  // LMS specific links
  const navLinks = [
    { name: "Courses", href: "/courses" },
    { name: "About Us", href: "/about" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm font-sans border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* --- LOGO --- */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="cursor-pointer">
              <Image
                src="/shared/logo-new.svg" // Replace with your LMS logo
                alt="LMS Logo"
                width={130}
                height={50}
                className="h-auto w-auto"
                priority
              />
            </Link>
          </div>

          {/* --- DESKTOP NAVIGATION --- */}
          <nav className="hidden lg:flex space-x-10 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-[16px] font-medium transition-colors duration-200 hover:text-blue-600 ${
                  pathname === link.href ? "text-blue-600" : "text-gray-700"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* --- AUTH BUTTONS (DESKTOP) --- */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link 
              href="/login" 
              className="px-6 py-2 text-sm font-semibold text-gray-700 hover:text-blue-600 transition"
            >
              Log in
            </Link>
            <Link 
              href="/signup" 
              className="px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition shadow-md"
            >
              Sign up
            </Link>
          </div>

          {/* --- MOBILE MENU BUTTON --- */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-gray-700 p-2 hover:bg-gray-100 rounded-md transition"
            >
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* --- MOBILE NAVIGATION --- */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 absolute w-full shadow-xl">
          <div className="px-4 pt-4 pb-6 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={handleLinkClick}
                className="block px-3 py-3 text-base font-semibold text-gray-800 hover:bg-gray-50 rounded-md"
              >
                {link.name}
              </Link>
            ))}
            <hr className="my-4 border-gray-100" />
            <div className="grid grid-cols-2 gap-4 pt-2">
              <Link
                href="/login"
                onClick={handleLinkClick}
                className="flex justify-center items-center px-4 py-3 text-base font-bold text-gray-700 border border-gray-200 rounded-lg"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                onClick={handleLinkClick}
                className="flex justify-center items-center px-4 py-3 text-base font-bold text-white bg-blue-600 rounded-lg"
              >
                Sign up
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}