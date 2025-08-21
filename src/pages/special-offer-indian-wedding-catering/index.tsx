import Catering from "@/components/catering";
import HeroBanner from "@/components/home-banner";
import Menu from "@/components/menu";
import Recognized from "@/components/recognized";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import "@/app/globals.scss"; // Global styles
import Layout from "@/components/shared/layout";
import Link from "next/link";
import Head from "next/head";
import GetFree from "@/components/get-free";
import Ready from "@/components/ready";
import AboutSpecialWeddingIndian from "@/components/about-special-wedding-indian";
import VideoSpecialOfferCateringIndian from "@/components/video-special-offer-catering-indian";

export default function Home() {
  return (
    <>
      <Head>
        <title>Indian Food Caterers | Catering Services for All Events</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <Layout>
        <HeroBanner data={heroData}></HeroBanner>
        <AboutSpecialWeddingIndian></AboutSpecialWeddingIndian>

        <Catering data={cateringData}></Catering>
    <GetFree></GetFree>
        <Recognized
          title="Recognized By"
          images={[
            { src: "/shared/5.webp", alt: "Recognized-Award 5" },
            { src: "/shared/7.webp", alt: "Recognized-Award 7" },
            { src: "/shared/6.webp", alt: "Recognized-Award 6" },
            { src: "/shared/2.png", alt: "Recognized-Award 2" },
            { src: "/shared/3.png", alt: "Recognized-Award 3" },
            { src: "/shared/4.png", alt: "Recognized-Award 4" },
            { src: "/shared/1.png", alt: "Recognized-Award 1" },
            { src: "/shared/8.png", alt: "Recognized-Award 8" },
            { src: "/shared/9.png", alt: "Recognized-Award 9" },
          ]}
        ></Recognized>

        <Menu subHeading={menuData.subHeading} conventionPlan={menuData.conventionPlan} sections={menuData.records}></Menu>

        <VideoSpecialOfferCateringIndian></VideoSpecialOfferCateringIndian>
        <Ready></Ready>

        <div className="back-button">
          <a
            target="_blank"
            aria-label="Visit Tablacuisine, opens in a new window"
            href="https://www.tablacuisine.com/"
            className="text-center tracking-[.1em] uppercase text-[14px] bg-red-800 hover:bg-red-900 px-5 py-3 text-white inline-block"
          >
            Visit Tablacuisine
          </a>
        </div>

        <div id="fixed-social">
          <div>
            <Link
              target="_blank"
              aria-label="Instagram, opens in a new window"
              href="https://www.instagram.com/tablaindiancatering"
              className="fixed-instagrem"
            >
              <FaInstagram className="text-md" /> <span>Instagram</span>
            </Link>
          </div>
          <div>
            <Link
              target="_blank"
              aria-label="Facebook, opens in a new window"
              href="https://m.facebook.com/tablaindiancatering"
              className="fixed-facebook"
            >
              <FaFacebook className="text-md" /> <span>Facebook</span>
            </Link>
          </div>
          {/* <div>
            <a href="https://x.com/i/flow/login?redirect_after_login=%2Ftablacuisine" aria-label="twitter" className="fixed-twitter" target="_blank"> <FaTwitter className='text-md' /> <span>Twitter</span></a>
          </div> */}
        </div>
      </Layout>
    </>
  );
}

const heroData = {
  backgroundImage: "/shared/indian/banner.webp",
  logoImage: "/shared/svg.png",
  heading: "From Mehndi to Reception! Memorable Indian Wedding Catering",
  description:
    "Indian weddings are bursting with color, music and, most importantly, amazing food. Tabla Catering combines tasty and fresh Indian food that will have all your guests smiling. Whether you have a small or large group, we will provide the food that works for you.", 
  // subheading: "Your dream wedding menu is just a step away! Fill out the form, and we’ll get in touch to create a perfect catering plan! ",
  bulletPoints: [
    "Your dream wedding menu is just a step away! ",
    " Fill out the form, and we’ll get in touch to create a perfect catering plan!",
  ],
  // plan: " Explore Wedding Catering Options!",
  imageAlt: "catering services",
  logoAlt: "logo icons",
};

// const aboutData = {
//   leftImage: {
//     src: "/shared/cateringNationwideLogo.jpg",
//     alt: "Tray orders Image",
//     text: "We can prepare the food right in front of your guests, so they can see, smell, and taste the food at its best.",
//     highlight: "",
//   },
//   centerImage: {
//     src: "/shared/cateringNationWide.jpg",
//     alt: "indian catering services",
//   },
//   rightContent: {
//     heading: "Live Food Stations = Dinner and a Show",
//     initialParagraphs: [
//       "- Tandoori Grill",
//       "- Chaat and Dosa Station",
//       "- Kulfi and Indian Desserts",
//       "- Indo‑Chinese Stir‑Fry",
//       "- Live stations will provide a fun filled party and keep the food hot and fresh.",
//       "- Ideas for your sangeet or reception?",
//     ],
//     reception: "Speak To A Professional For A Custom Wedding Food Plan!",
//   },
// };

const cateringData = {
  image: {
    src: "/shared/indian/order.webp",
    alt: "breakfast catering",
  },
  link: {
    href: "#home",
    label: "Start Your Catering Order",
  },
};

const menuData = {
  subHeading: "No two weddings are the same, and that’s why Tabla Catering can provide different wedding menus that represent all flavors and traditions. Designed for any palate. Inspired by every Region.",
  records:[  
  {
    title: "NORTH INDIAN",
    description: [
      "Butter Chicken",
      "Dal Makhani",
      "Paneer Tikka",
      "Naan",
      "Pulao",
      "Chaat Bar",
    ],
    bgClass: "pink-area",
    bgBoxClass: "cat-left-img",
    pdfUrl: "https://www.tablacatering.com/shared/NORTH+INDIAN.pdf",
    ariaLabel: "North View menu, opens in a new tab",
    leftImage: {
      src: "/shared/NORTH INDIAN 2.png",
      alt: "indian food caterers",
    },
    rightImage: {
      src: "/shared/NORTH INDIAN.png",
      alt: "NORTH INDIAN",
    },
  },
  {
    title: "SOUTH INDIAN",
    description: [
      "Masala Dosa Live Station",
      "Sambar",
      "Coconut Chutney",
      "Curd Rice",
    ],
    bgClass: "green-area",
    bgBoxClass: "cat-right-img",
    pdfUrl: "https://www.tablacatering.com/shared/SOUTH+INDIAN.pdf",
    ariaLabel: "South View menu, opens in a new tab",
    leftImage: {
      src: "/shared/SOUTH INDIAN 2.png",
      alt: "lunch catering",
    },
    rightImage: {
      src: "/shared/SOUTH INDIAN.png",
      alt: "SOUTH INDIAN",
    },
  },
  {
    title: "GUJARATI",
    description: [
      "Undhiyu",
      "Fafda",
      "Handvo",
      "Dhokla",
      "Sweet Station with Mohanthal and Shrikhand",
    ],
    bgClass: "pink-area",
    bgBoxClass: "cat-left-img",
    pdfUrl: "https://www.tablacatering.com/shared/Gujarati.pdf",
    ariaLabel: "Gujarati View menu, opens in a new tab",
    leftImage: {
      src: "/shared/GUJARATI 2.png",
      alt: "corporate lunch catering",
    },
    rightImage: {
      src: "/shared/GUJARATI.png",
      alt: "GUJARATI",
    },
  },
  {
    title: "INDO CHINESE",
    description: [
      "Hakka Noodles",
      "Manchurian",
      "Spring Rolls",
      "Chilli Paneer",
      "Schezwan Rice",
    ],
    bgClass: "green-area",
    bgBoxClass: "cat-right-img",
    pdfUrl: "https://www.tablacatering.com/shared/Indo-Chinese.pdf",
    ariaLabel: "Indo Chinese View menu, opens in a new tab",
    leftImage: {
      src: "/shared/INDO CHINESE 2.png",
      alt: "party catering",
    },
    rightImage: {
      src: "/shared/INDO CHINESE.png",
      alt: "INDO CHINESE",
    },
  },
  {
    title: "INTERNATIONAL FUSION",
    description: [
      "Indian Mexico Tacos",
      "Desi Pasta",
      "Thai Curry",
      "Live Wok or Pasta stations",
    ],
    bgClass: "pink-area",
    bgBoxClass: "cat-left-img",
    pdfUrl: "https://www.tablacatering.com/shared/INTERNATIONAL+FUSION.pdf",
    ariaLabel: "International-fusion View menu, opens in a new tab",
    leftImage: {
      src: "/shared/INTERNATIONAL FUSION 2.png",
      alt: "chinese food catering",
    },
    rightImage: {
      src: "/shared/INTERNATIONAL FUSION.png",
      alt: "INTERNATIONAL FUSION",
    },
  },
],
  conventionPlan: {
    innerText: "Interested to know what is possible?",
     pdfUrl: "https://stag.tablacatering.com/shared/MenuDesign.pdf",
    label: "Download Our Wedding Menu PDF",
  },
};

// const videoSectionData = {
//   videoId: "LqR2FOGMmcA",
//   title: "Make Your Wedding Feast Extra Special",
//   description:
//     "Flowers may be forgotten, but people always remember the food! The Indian wedding catering team will help you select the starters, mains and sweets that everyone will love.",
//     FreeConsult: "Book a Free Consultation!"
// };

// const serviceData = [
//   {
//     title: "",
//     description: "1,000+ couples in the USA trust us",
//       serviceImage: "/shared/Wedding-Catering.svg",
//       logoAlt: "Wedding-Catering",
//     link: { href: "", label: "" },
//   },
//   {
//     title: "",
//     description: "Adored by USA top wedding caterers",
//       serviceImage: "/shared/Private-Catering.svg",
//       logoAlt: "Private-Catering",
//     link: { href: "", label: "" },
//   },
//   {
//     title: "",
//     description: "Select from pre-set menus or design your own",
//       serviceImage: "/shared/Corporate-Catering.svg",
//       logoAlt: "Corporate-Catering",
//     link: { href: "", label: "" },
//   },
//   {
//     title: "",
//     description: "Our inviting team prepares, serves and cleans.",
//       serviceImage: "/shared/Convention-Catering.svg",
//       logoAlt: "Convention-Catering",
//     link: { href: "", label: "" },
//   },
// ];
