
import Faq from "@/components/special-offer-indian-food-catering/Faq/page";
import HeroBanner from "@/components/special-offer-indian-food-catering/home-banner";
import Menu from "@/components/special-offer-indian-food-catering/menu";
import { SEO } from "@/components/shared/seo";
import { StructuredData } from "@/components/shared/structuredData";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import "@/app/globals.scss"; 
import Layout from "@/components/shared/layout";
import Link from "next/link";
import Service from "@/components/special-offer-indian-food-catering/service";
import Head from "next/head";
import TestimonialSection from "@/components/special-offer-indian-food-catering/Testimonial/page";
import EventCTA from "@/components/special-offer-indian-food-catering/Calltoaction/page";
import ContactUs from "@/components/special-offer-indian-food-catering/ContactUs/page";
import CustomizableCatering from "@/components/special-offer-indian-food-catering/Customizable Catering/page";
import WhyChooseTabla from "@/components/special-offer-indian-food-catering/whychoose/page";

export default function Home() {
  return (
    <>
   <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <StructuredData />
      <SEO />

      <Layout>
        <HeroBanner data={heroData}></HeroBanner>

        <Service data={serviceData}></Service>
      <ContactUs/>
  

        <Menu subHeading={undefined} conventionPlan={undefined} sections={menuData.records}></Menu>
      <WhyChooseTabla/>
        <CustomizableCatering/>
        <TestimonialSection/>
        <Faq items={faqData} ></Faq>
        <EventCTA/>

        <div className="back-button">
          <Link target="_blank" aria-label="Visit Tablacuisine, opens in a new window"
            href="https://www.tablacuisine.com/"
            className="text-center tracking-[.1em] uppercase text-[14px] bg-red-800 hover:bg-red-900 px-5 py-3 text-white inline-block"
          >
            Visit Tablacuisine
          </Link>
        </div>

        <div id="fixed-social">
          <div>
            <Link target="_blank"
            aria-label="Instagram, opens in a new window" href="https://www.instagram.com/tablaindiancatering" className="fixed-instagrem">
              <FaInstagram className='text-md' /> <span>Instagram</span></Link>
          </div>
          <div>
            <Link target="_blank"  
            aria-label="Facebook, opens in a new window" href="https://m.facebook.com/tablaindiancatering" className="fixed-facebook">
              <FaFacebook className='text-md' /> <span>Facebook</span></Link>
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
    "Tabla Catering brings premium Indian cuisine catering to weddings, corporate events, private celebrations, conventions, and family gatherings — with fresh, made-from-scratch gourmet dishes crafted by expert chefs. As one of the best Indian food caterers in the USA, we make planning effortless with customizable menus, professional staff, flexible service styles, and a smooth, stress-free experience from start to finish.",
  subheading: "Authentic flavors. Seamless service. Unforgettable events. ",
  bulletPoints: [
    "<strong>98% client satisfaction</strong> rate across all event types.",
    "Serving 10,000+ guests monthly nationwide.",
    "Catering services in U.S. cities including Orlando, Tampa, Miami, Dallas and Chicago.",
    "Suitable for small parties and large-scale events.",
  ],
  imageAlt: "catering services",
  logoAlt: "logo icons",
} as const;


const serviceData = [
    {
      title: "Wedding Catering",
      description: "Create an unforgettable celebration with premium Indian cuisine catering crafted for your special day. From elegant plated dinners to luxurious buffet spreads, our chefs design menus that match your theme and delight every guest. Expect flawless service, beautiful presentation, and flavors that feel yours authentically.",
      serviceImage: "/shared/Wedding-Catering.svg",
      logoAlt: "Wedding-Catering",
      link: { href: "/services/wedding-catering-service", label: "Request a Quote" },
    },
    {
      title: "Private Catering",
      description: "Whether it’s an intimate gathering or a milestone celebration, our private catering services bring restaurant-quality dishes directly to your event. Enjoy chef-curated menus, elevated plating, and personalized service that transforms any occasion into something memorable.",
        serviceImage: "/shared/Private-Catering.svg",
      logoAlt: "Private-Catering",
      link: { href: "/services/private-event-catering", label: "Request a Quote" },
    },
    {
      title: "Corporate Catering",
      description: "Give your team or clients a dining experience that impresses you. We deliver professional, reliable Indian catering services for meetings, conferences, trainings, and corporate celebrations — always fresh, flavorful, and on time.",
        serviceImage: "/shared/Corporate-Catering.svg",
      logoAlt: "Corporate-Catering",
      link: { href: "/services/corporate-event-catering", label: "Request a Quote" },
    },
    {
      title: "Convention Catering",
      description: "Large-scale events deserve precision and creativity. Our high-volume catering solutions are designed for conventions, expos, and multi-day gatherings, offering consistent quality, streamlined service, and crowd-pleasing menus from start to finish.",
        serviceImage: "/shared/Convention-Catering.svg",
      logoAlt: "Convention-Catering",
      link: { href: "/services/convention-events-catering", label: "Request a Quote" },
    },
       {
      title: "Restaurant Buyout",
      description: "Host your next celebration in an exclusive, private dining atmosphere. A restaurant buyout gives you full access to the space, a customized menu, and dedicated staff — perfect for intimate weddings, corporate dinners, or special milestones. ",
        serviceImage: "/shared/Convention-Catering.svg",
      logoAlt: "Convention-Catering",
      link: { href: "/services/restaurant-buyout", label: "Request a Quote" },
    },
]

const menuData = {
  records: [
    {
      title: "North Indian Classics",
      buttonLabel: "View North Indian Menu",
      description: [
  "Rich, indulgent flavors crafted for true celebration dining",
"Signature classics like Butter Chicken and Dal Makhani",
"Freshly baked naan served hot from the tandoor",
"A selection of authentic tandoori specialties",
"A preferred menu choice for weddings and corporate galas"
      ],
      bgClass: "pink-area",
      bgBoxClass: "cat-left-img",
      pdfUrl: "https://www.tablacatering.com/shared/NORTH+INDIAN.pdf",
      ariaLabel: "North Indian menu, opens in a new tab",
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
      title: "South Indian Specialties",
      buttonLabel: "Explore South Indian Catering ",
      description: [
"Light, flavorful, and comforting",
"Featuring dosas, idlis, and vadas",
"Served with traditional sambars and fresh chutneys",
"Perfect for brunch catering and corporate lunches",
"An ideal choice for health-conscious events"
      ],
      bgClass: "green-area",
      bgBoxClass: "cat-right-img",
      pdfUrl: "https://www.tablacatering.com/shared/SOUTH+INDIAN.pdf",
      ariaLabel: "South Indian menu, opens in a new tab",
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
      title: "Indo-Chinese Favorites ",
      buttonLabel: "See Indo-Chinese Menu ",
      description: [
 "Bold, crowd-pleasing dishes like Chili Paneer, Manchurian, and Hakka Noodles",
"Ideal for cocktail receptions and conventions",
"Perfect for events that call for high-energy flavors"
      ],
      bgClass: "green-area",
      bgBoxClass: "cat-right-img",
      pdfUrl: "https://www.tablacatering.com/shared/Indo-Chinese.pdf",
      ariaLabel: "Indo Chinese menu, opens in a new tab",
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
      title: "Fusion & Contemporary Creations",
      buttonLabel: "Request the Fusion Catering Menu",
      description: [
"Modern Indian cuisine with a global twist",
"Thoughtfully designed for upscale corporate events",
"Perfect for destination weddings and premium celebrations",
"An unforgettable experience for hosts who want something truly distinctive"
      ],
      bgClass: "pink-area",
      bgBoxClass: "cat-left-img",
      pdfUrl: "https://www.tablacatering.com/shared/INTERNATIONAL+FUSION.pdf",
      ariaLabel: "International fusion menu, opens in a new tab",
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
};

const faqData = [
    {
        question: "What makes Tabla one of the best Indian cuisine catering companies in the USA?",
        answer: "Tabla delivers premium Indian cuisine catering with handcrafted dishes, customizable menus, professional staff, and nationwide service — making us a top choice for weddings, corporate events, and private gatherings.",
    },
    {
        question: "How much does Indian food catering cost?",
        answer: "Your Indian food catering cost varies by guest count, menu style, and service type. We offer flexible pricing for buffets, trays, weddings, corporate events, and full-service catering.",
    },
    {
        question: "Do you offer customizable Indian catering services?",
        answer: "Yes! Our Indian catering services include fully customizable menus tailored to dietary needs, event themes, and preferred cuisines.",
    },
    {
        question: "Can Tabla cater to large events or corporate conferences?",
        answer: "Absolutely. As a top Indian catering company, we handle conferences, conventions, and multi-day corporate events with complete setup, staffing, and efficient service.",
    },
    {
        question: "Do you provide Halal, vegan, or gluten-free catering?",
        answer: "Yes — we specialize in inclusive Indian food catering services with Halal, vegan, Jain, dairy-free, and gluten-free menu options.",
    },
    {
        question: "Do you travel outside of Florida for catering?",
        answer: "Yes! We provide USA-wide catering, including Dallas, Chicago, Miami, Orlando, and more.",
    },
    {
        question: "Do you offer restaurant-style Indian catering for small groups?",
        answer: "Yes — with tray orders and private packages, you can enjoy Indian restaurant catering at home, office, or private gatherings.",
    },
    {
        question: "What types of events do you cover under Indian Catering Services?",
        answer: "We cater to private events such as birthday parties, baby showers, and anniversaries, as well as wedding ceremonies like haldi, sangeet, and reception, corporate events, and conventions.",
        cta: { label: "INQUIRE TODAY", href: "#inquire" },
    },
    {
        question: "How far in advance should I book catering services?",
        answer: "We recommend booking at least four weeks in advance. For weddings and large events, early booking is preferred.",
    },
    {
        question: "Do you offer tastings before finalizing the menu?",
        answer: "Yes! You can schedule a complimentary tasting to sample our dishes before finalizing your booking.",
    },
    {
        question: "How can I book your catering services?",
        answer: "Visit our website & fill out a form, call us at 407-726-4020, or email us at events@tablacuisine.com to reach us and secure our services for your special day!",
    },
    {
        question: "What cities does Tabla Catering serve?",
        answer: "We provide catering services in Miami, Jacksonville, Gainesville, Daytona Beach, Kissimmee, Winter Park, Lake Nona, Oviedo, Clearwater Beach and Fort Lauderdale, offering customized menus for weddings, corporate events, and private parties.",
    },
    {
        question: "How early should I book catering for my event?",
        answer: "We recommend booking at least 4–6 weeks in advance for weddings and large events, while small gatherings can be arranged with 1–2 weeks’ notice.",
    },
];
