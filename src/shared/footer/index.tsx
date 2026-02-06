import { FaFacebook, FaInstagram, FaYoutube, FaLinkedin } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white py-16 px-6 md:px-12 lg:px-24 border-t border-gray-200 text-gray-700">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          <div className="space-y-6">
            <Image
              width={140}
              height={50}
              src="/shared/logo-new.svg"
              alt="LMS Logo"
              className="h-auto"
            />
            <p className="text-sm leading-relaxed">
              Empowering learners worldwide with expert-led courses. Join our community to master new skills and advance your career.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4 pt-2">
              <Link href="#" className="hover:text-blue-600 transition-colors"><FaFacebook size={20} /></Link>
              <Link href="#" className="hover:text-pink-500 transition-colors"><FaInstagram size={20} /></Link>
              <Link href="#" className="hover:text-black transition-colors"><BsTwitterX size={20} /></Link>
              <Link href="#" className="hover:text-blue-700 transition-colors"><FaLinkedin size={20} /></Link>
              <Link href="#" className="hover:text-red-600 transition-colors"><FaYoutube size={20} /></Link>
            </div>
          </div>

          <div>
            <h3 className="text-gray-900 font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm">
              <li><Link href="/courses" className="hover:text-blue-600">All Courses</Link></li>
              <li><Link href="/about" className="hover:text-blue-600">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-blue-600">Contact Us</Link></li>
              <li><Link href="/instructor-registration" className="hover:text-blue-600">Become an Instructor</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-900 font-bold mb-6">Top Categories</h3>
            <ul className="space-y-4 text-sm">
              <li><Link href="#" className="hover:text-blue-600">Web Development</Link></li>
              <li><Link href="#" className="hover:text-blue-600">Business Management</Link></li>
              <li><Link href="#" className="hover:text-blue-600">Digital Marketing</Link></li>
              <li><Link href="#" className="hover:text-blue-600">Data Science</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-900 font-bold mb-6">Stay Updated</h3>
            <p className="text-sm mb-4">Subscribe to get latest course updates.</p>
            <form className="flex flex-col space-y-3">
              <input
                type="email"
                placeholder="Email Address"
                className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="bg-blue-600 text-white text-sm font-semibold py-2 rounded-lg hover:bg-blue-700 transition">
                Subscribe
              </button>
            </form>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 space-y-4 md:space-y-0">
          <p>© {currentYear} LMS Platform. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
            <Link href="/terms" className="hover:underline">Terms of Service</Link>
            <Link href="/cookie-policy" className="hover:underline">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}