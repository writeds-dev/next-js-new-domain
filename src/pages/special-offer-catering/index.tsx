import About from "@/components/about";
import Catering from "@/components/catering";
import Faq from "@/components/faq";
import HeroBanner from "@/components/home-banner";
import Menu from "@/components/menu";
import Recognized from "@/components/recognized";
import Video from "@/components/video";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import "@/app/globals.scss"; // Global styles
import Layout from "@/components/shared/layout";
import Link from "next/link";
import Head from "next/head";
import Service from "@/components/service";
import GetFree from "@/components/get-free";
import Ready from "@/components/ready";

export default function Home() {
  return (
    <>
      <Head>
        <title>Indian Food Caterers | Catering Services for All Events</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <Layout>
        <HeroBanner data={heroData}></HeroBanner>
        <Service data={serviceData}></Service>
        <GetFree></GetFree>
        <About data={aboutData}></About>

        <Catering data={cateringData}></Catering>

        <Recognized
          title="Recognized By"
          images={[
            { src: "/shared/1.png", alt: "Recognized-Award 1" },
            { src: "/shared/2.png", alt: "Recognized-Award 2" },
            { src: "/shared/3.png", alt: "Recognized-Award 3" },
            { src: "/shared/4.png", alt: "Recognized-Award 4" },
            { src: "/shared/5.png", alt: "Recognized-Award 5" },
            { src: "/shared/6.png", alt: "Recognized-Award 6" },
            { src: "/shared/7.png", alt: "Recognized-Award 7" },
            { src: "/shared/8.png", alt: "Recognized-Award 8" },
            { src: "/shared/9.png", alt: "Recognized-Award 9" },
          ]}
        ></Recognized>

        <Menu subHeading={menuData.subHeading} conventionPlan={menuData.conventionPlan} sections={menuData.records}></Menu>

        <Video {...videoSectionData}></Video>
        <Ready></Ready>

        {/* <Faq items={faqData}></Faq> */}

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
  backgroundImage: "/shared/catering-hero.jpg",
  logoImage: "/shared/svg.png",
  heading: "From Mehndi to Reception! Memorable Indian Wedding Catering",
  description:
    "Indian weddings are bursting with color, music and, most importantly, amazing food. Tabla Catering combines tasty and fresh Indian food that will have all your guests smiling. Whether you have a small or large group, we will provide the food that works for you.",
  subheading: "Want to know more?",
  // bulletPoints: [
  //   "<strong>98% client satisfaction</strong> rate across all event types.",
  //   "Serving 10,000+ guests monthly nationwide.",
  //   "Catering services in U.S. cities including Orlando, Tampa, Miami, Dallas and Chicago.",
  //   "Suitable for small parties and large-scale events.",
  // ],
  plan: "Create a custom wedding food plan!",
  imageAlt: "catering services",
  logoAlt: "logo icons",
};

const aboutData = {
  leftImage: {
    src: "/shared/cateringNationwideLogo.jpg",
    alt: "Tray orders Image",
    text: "We can prepare the food right in front of your guests, so they can see, smell, and taste the food at its best.",
    highlight: "",
  },
  centerImage: {
    src: "/shared/cateringNationWide.jpg",
    alt: "indian catering services",
  },
  rightContent: {
    heading: "Live Food Stations = Dinner and a Show",
    initialParagraphs: [
      "Tandoori Grill",
      "Chaat and Dosa Station",
      "Kulfi and Indian Desserts",
      "Indo‑Chinese Stir‑Fry",
      "Live stations will provide a fun filled party and keep the food hot and fresh.",
      "Ideas for your sangeet or reception?",
    ],
    reception: "Speak to a professional for a custom wedding food plan!",
  },
};

const cateringData = {
  image: {
    src: "/shared/cateringNationwide2.jpg",
    alt: "breakfast catering",
  },
  link: {
    href: "#home",
    label: "START YOUR CATERING ORDER",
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
    pdfUrl: "/shared/NORTH+INDIAN.pdf",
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
    pdfUrl: "/shared/SOUTH+INDIAN.pdf",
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
    pdfUrl: "/shared/Gujarati.pdf",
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
    pdfUrl: "/shared/Indo-Chinese.pdf",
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
    pdfUrl: "/shared/INTERNATIONAL+FUSION.pdf",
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
    href: "#home",
    label: "Download Our Wedding Menu PDF.",
  },
};

const videoSectionData = {
  videoId: "LqR2FOGMmcA",
  title: "Make Your Wedding Feast Extra Special",
  description:
    "Flowers may be forgotten, but people always remember the food! The Indian wedding catering team will help you select the starters, mains and sweets that everyone will love.",
    FreeConsult: "Free consultation for a custom wedding food plan!"
};

const faqData = [
  {
    question:
      "What types of events do you cover under Indian Catering Services?",
    answer:
      "We cater to private events such as birthday parties, baby showers, and anniversaries, as well as wedding ceremonies like haldi, sangeet, and reception, corporate events, and conventions.",
    cta: { label: "INQUIRE TODAY", href: "#home" },
  },
  {
    question: "Where can I find Corporate Catering in Usa for business events?",
    answer:
      "We offer corporate catering for meetings, lunches, and large corporate events throughout Orlando.",
  },
  {
    question:
      "Do you offer Indian Food Catering for small and large gatherings?",
    answer:
      "Absolutely! We provide Indian food catering for both small parties and large-scale events with tailored menus based on your preferences.",
  },
  {
    question: "Do you provide catering services near me?",
    answer:
      "Though we are based in Orlando, we offer nationwide catering services. Contact us to check the feasibility of our services for your location.",
  },
  {
    question: "How far in advance should I book catering services?",
    answer:
      "We recommend booking at least four weeks in advance. For weddings and large events, early booking is preferred.",
  },
  {
    question: "Do you offer tastings before finalizing the menu?",
    answer:
      "Yes! You can schedule a complimentary tasting to sample our dishes before finalizing your booking.",
  },
  {
    question: "How can I book your catering services?",
    answer:
      "Visit our website & fill out a form, call us at 407-726-4020, or email us at events@tablacuisine.com to reach us and secure our services for your special day!",
  },
  {
    question: "What cities does Tabla Catering serve?",
    answer:
      "We provide catering services in Miami, Jacksonville, Gainesville, Daytona Beach, Kissimmee, Winter Park, Lake Nona, Oviedo, Clearwater Beach and Fort Lauderdale, offering customized menus for weddings, corporate events, and private parties.",
  },
  {
    question: "Do you offer breakfast catering in USA and surrounding areas?",
    answer:
      "Yes! Our breakfast catering services in Orlando, Kissimmee, and Daytona Beach feature delicious Indian and continental options perfect for corporate meetings and private gatherings.",
  },
  {
    question: "What options do you have for small party catering in Usa?",
    answer:
      "Our small party catering services in Orlando, FL, USA, Winter Park, and Lake Nona include customized menus, setup, and optional serving staff to ensure a seamless experience.",
  },
  {
    question: "Can we customize our catering menu?",
    answer:
      "Absolutely! We provide personalized catering menus in all our service areas, including Miami, Jacksonville, and Fort Lauderdale, based on dietary needs and event requirements.",
  },
  {
    question: "How early should I book catering for my event?",
    answer:
      "We recommend booking at least 4–6 weeks in advance for weddings and large events, while small gatherings can be arranged with 1–2 weeks’ notice.",
  },
];

const serviceData = [
  {
    title: "",
    description: "1,000+ couples in the USA trust us",
    link: { href: "", label: "" },
  },
  {
    title: "",
    description: "Adored by USA top wedding caterers",
    link: { href: "", label: "" },
  },
  {
    title: "",
    description: "Select from pre-set menus or design your own",
    link: { href: "", label: "" },
  },
  {
    title: "",
    description: "Our inviting team prepares, serves and cleans.",
    link: { href: "", label: "" },
  },
];
