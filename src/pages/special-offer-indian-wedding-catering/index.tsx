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
          <Link
            target="_blank"
            aria-label="Visit Tablacuisine, opens in a new window"
            href="https://www.tablacuisine.com/"
            className="text-center tracking-[.1em] uppercase text-[14px] bg-red-800 hover:bg-red-900 px-5 py-3 text-white inline-block"
          >
            Visit Tablacuisine
          </Link>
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
        </div>
      </Layout>
    </>
  );
}

const heroData = {
  backgroundImage: "/shared/catering-hero.webp",
  logoImage: "/shared/svg.png",
  heading: "Premium Indian Catering Services in USA",
  description:
    "Tabla offers premium Indian catering services in Florida and across the USA, ideal for weddings, birthdays, corporate events, and private gatherings. We serve gourmet, made-from-scratch North Indian, South Indian, and Indo-Chinese and International fusions, with customizable menus to meet all dietary needs.",
  subheading: "Choose Tabla Catering:",
  bulletPoints: [
    "<strong>98% client satisfaction</strong> rate across all event types.",
    "Serving 10,000+ guests monthly nationwide.",
    "Catering services in U.S. cities including Orlando, Tampa, Miami, Dallas and Chicago.",
    "Suitable for small parties and large-scale events.",
  ],
  imageAlt: "catering services",
  logoAlt: "logo icons",

  
  popupGifSrc: "/Diwali/diya.gif",            
  offerImageSrc: "/Diwali/hero-banner-modal.webp",
 offerImageSrcMobile:'/Diwali/mobile-banner-modal.webp', 
  popupGifAlt: "Open Diwali offer",
  offerImageAlt: "Diwali catering offer",
} as const;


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
  records: [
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
    pdfUrl: "https://tablacatering.com/shared/MenuDesign.pdf",
    label: "Download Our Wedding Menu PDF",
  },
};
