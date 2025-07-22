'use client'
import Image from "next/image";
import "./index.scss";
import Link from "next/link";
import { useState } from 'react';
import { FaChevronDown } from "react-icons/fa";

export default function Header() {
const [menuOpen, setMenuOpen] = useState(false);
  return (

<header className="header-area rounded-b-lg tracking-wide z-50 md:absolute relative top-0 inset-x-0 max-w-6xl mx-auto">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 header-outer">
        
          {/* Left Logo */}
          <Link href="/" className="flex items-center">
            <Image src="/shared/logo.webp" className="header-logo" alt="Header-Logo" width={150} height={62} priority />
          </Link>


          {/* Right Menu */}
          <nav className="hidden lg:flex items-center space-x-6 h-full">
              <Link href="/" className="font-bold hover:text-red-800 dark:text-gray-800  nav-link">Home</Link>
            {/* Services Dropdown */}
            <div className="relative group h-full services-dropdown">
              <span className="cursor-pointer font-bold hover:text-red-800 dark:text-gray-800  nav-link">Services <FaChevronDown className="arrow-down font-normal text-sm ms-2" /></span>
              <ul className="services-dropdown-area absolute hidden group-hover:block bg-white shadow-lg rounded">
                 <li><Link href="/services/wedding-catering-service" className="block px-4 py-2 hover:text-red-800 hover:bg-gray-100 dark:text-gray-800  nav-link">Wedding Catering </Link></li>
                <li><Link href="/services/private-catering-service" className="block px-4 py-2 hover:text-red-800 hover:bg-gray-100 dark:text-gray-800  nav-link">Private Event Catering </Link></li>
                <li><Link href="/services/corporate-catering-service" className="block px-4 py-2 hover:text-red-800 hover:bg-gray-100 dark:text-gray-800  nav-link">Corporate Events Catering </Link></li>
                <li><Link href="/services/catering-service-for-conventions" className="block px-4 py-2 hover:text-red-800 hover:bg-gray-100 dark:text-gray-800  nav-link">Convention Events Catering </Link></li>
                <li><Link href="/services/tray-order-menu" className="block px-4 py-2 hover:text-red-800 hover:bg-gray-100 dark:text-gray-800  nav-link">Tray Order Menu </Link></li>
                 <li><Link href="/services/restaurant-buyout" className="block px-4 py-2 hover:text-red-800 hover:bg-gray-100 dark:text-gray-800  nav-link">Restaurant Buyout </Link></li>
              </ul>
            </div>
            <Link href="/ballroom-venue-orlando" className="font-bold hover:text-red-800 dark:text-gray-800  nav-link">Ballroom</Link>
            <Link href="/wedding-party-favours " className="font-bold hover:text-red-800 dark:text-gray-800  nav-link">Party Favours</Link>
            <Link href="/pricing" className="font-bold hover:text-red-800 dark:text-gray-800  nav-link">Packages</Link>
            {/* <Link href="/wedding-party-favours " className="font-bold hover:text-red-800 dark:text-gray-800  nav-link">Party Favours</Link> */}
            <Link href="/blogs" className="font-bold hover:text-red-800 dark:text-gray-800  nav-link">Blogs</Link>
   <Link href="/contactus" className="font-bold hover:text-red-800 dark:text-gray-800  nav-link">Contact us</Link>
          </nav>

            {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-gray-700 "
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>

        </div>
      </div>


      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white shadow-md px-6 py-4 space-y-4">
          <Link href="/#home" className="block font-bold nav-link dark:text-gray-800">Home</Link>
          <Link href="/#menu" className="block font-bold nav-link dark:text-gray-800">Menu</Link>
          {/* Dropdown in mobile menu */}
          <div className="relative group h-full services-dropdown">
              <span className="cursor-pointer font-bold hover:text-red-800 dark:text-gray-800  nav-link">Services  <FaChevronDown className="arrow-down font-normal text-sm ms-2" /></span>
              <ul className="services-dropdown-area">
                 <li><Link href="/services/wedding-catering-service" className="block px-4 py-2 hover:text-red-800 hover:bg-gray-100 dark:text-gray-800  nav-link">Wedding Catering</Link></li>
                <li><Link href="/services/private-catering-service" className="block px-4 py-2 hover:text-red-800 hover:bg-gray-100 dark:text-gray-800  nav-link">Private Event Catering</Link></li>
                <li><Link href="/services/corporate-catering-service" className="block px-4 py-2 hover:text-red-800 hover:bg-gray-100 dark:text-gray-800  nav-link">Corporate Events Catering</Link></li>
                <li><Link href="/services/catering-service-for-conventions" className="block px-4 py-2 hover:text-red-800 hover:bg-gray-100 dark:text-gray-800  nav-link">Convention Events Catering</Link></li>
                <li><Link href="/services/tray-order-menu" className="block px-4 py-2 hover:text-red-800 hover:bg-gray-100 dark:text-gray-800  nav-link">Tray Order Menu </Link></li>
                 <li><Link href="/services/restaurant-buyout" className="block px-4 py-2 hover:text-red-800 hover:bg-gray-100 dark:text-gray-800  nav-link">Restaurant Buyout </Link></li>
              </ul>
            </div>
          <Link href="/ballroom-venue-orlando" className="block font-bold nav-link dark:text-gray-800">Ballroom</Link>
            <Link href="/wedding-party-favours " className="block font-bold nav-link dark:text-gray-800">Party Favours</Link>
          <Link href="/pricing" className="block font-bold nav-link dark:text-gray-800">Packages</Link>
            {/* <Link href="/wedding-party-favours " className="font-bold hover:text-red-800 dark:text-gray-800  nav-link">Party Favours</Link> */}
           <Link href="/blogs" className="block font-bold nav-link dark:text-gray-800">Blogs</Link>
            <Link href="/contactus" className="block font-bold nav-link dark:text-gray-800">
Contact us</Link>

         
        </div>
      )}
    </header>
  );
}



// import Image from "next/image";
// import "./index.scss";
// import Link from "next/link";

// export default function Header() {

//   return (
//     <header className="header-area rounded-b-lg tracking-wide z-50 md:absolute relative top-0 inset-x-0 max-w-5xl mx-auto">
//       {/* Main Navbar Section */}
//       <div className="flex flex-wrap items-center justify-center gap-4 px-4 py-3 relative header-inner">
//         {/* Logo for large screens */}
//         <Link className="cursor-pointer lg:hidden" href="/">
//           <Image
//             width={150}
//             height={62}
//             src="/shared/logo.webp"
//             alt="Logo"
//             priority
//           />
//         </Link>

//         <a
//           href="https://www.tablacuisine.com/" target="_blank"
//           className="cursor-pointer lg:hidden text-center uppercase rounded text-[12px] bg-red-800 hover:bg-red-900 px-3 py-3 text-white inline-block"
//         >
//           Visit Tablacuisine
//         </a>


//         {/* Collapsible menu for small screens */}
//         <div
//           id="collapseMenu"
//           className={`w-full lg:block max-lg:hidden max-lg:w-1/2 max-lg:min-w-[300px] max-lg:top-0 max-lg:left-0 max-lg:p-6 max-lg:h-full max-lg:shadow-md max-lg:overflow-auto z-50 block}`}
//         >

//           {/* Menu Content */}
//           <div className="lg:flex max-lg:space-y-2 justify-center items-center">
//             {/* Left Menu Items */}
//             <ul className="lg:flex lg:gap-x-8 max-lg:space-y-2">
//               {[{ name: 'Home', scrollTo: '/#home' }, { name: 'About', scrollTo: '/#about' }, { name: 'Order', scrollTo: '/#order' }].map((item, index) => (
//                 <li key={index} className="max-lg:border-b max-lg:py-3">
//                   <Link
//                     href={item?.scrollTo}
//                     className="header-text cursor-pointer font-bold block nav-link"
//                   >
//                     {item.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>

//             {/* Logo in the center on small screens */}
//             <Link href="/" className="cursor-pointer mx-16">
//               <Image
//                 width={150}
//                 height={62}
//                 src="/shared/logo.webp"
//                 alt="Logo"
//                 priority
//               />
//             </Link>

//             {/* Right Menu Items */}
//             <ul className="lg:flex lg:gap-x-8 max-lg:space-y-2">
//               {[{ name: 'Recognized By', scrollTo: '/#recognized-by' }, { name: 'Menu', scrollTo: '/#menu' }, { name: 'FAQ', scrollTo: '/#faq' }].map((item, index) => (
//                 <li key={index} className="max-lg:border-b max-lg:py-3">
//                   <Link
//                     href={item?.scrollTo}
//                     className="header-text cursor-pointer font-bold  block nav-link"
//                   >
//                     {item.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }
