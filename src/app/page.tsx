import About from "@/components/about";
import Catering from "@/components/catering";
import HeroBanner from "@/components/home-banner";
import Menu from "@/components/menu";
import Recognized from "@/components/recognized";
import { SEO } from "@/components/shared/seo";
import { StructuredData } from "@/components/shared/structuredData";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import "@/app/globals.scss"; // Global styles
import Layout from "@/components/shared/layout";
import Faq from "@/components/faq";
import Link from "next/link";
import Service from "@/components/service";
import HomeVideo from "@/components/home-video";

export default function Home() {
  return (
    <>

      <StructuredData />
      <SEO />

      <Layout>
        <HeroBanner data={heroData}></HeroBanner>

        <Service data={serviceData}></Service>

        <About data={aboutData}></About>

        <Catering data={cateringData}></Catering>

        <Recognized title="Recognized By"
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
          ]}></Recognized>

        <Menu subHeading={undefined} conventionPlan={undefined} sections={menuData.records}></Menu>

         <HomeVideo></HomeVideo>

        <Faq items={faqData} ></Faq>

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
 cornerImage: "/Diwali/ai.png", 
 cornerImageAlt: "A decorative corner icon", 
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
} as const;



const serviceData = [
    {
      title: "Wedding Catering",
      description: "Create your sweet day with custom menus, beautiful presentation and seamless service that showcases your love story.",
      serviceImage: "/shared/Wedding-Catering.svg",
      logoAlt: "Wedding-Catering",
      link: { href: "/services/wedding-catering-service", label: "Explore Catering" },
    },
    {
      title: "Private Catering",
      description: "Celebrate your private event with intimate dining experiences. Take advantage of chef curated menus with an upscale dining experience with personalized service.",
        serviceImage: "/shared/Private-Catering.svg",
      logoAlt: "Private-Catering",
      link: { href: "/services/private-event-catering", label: "Explore Catering" },
    },
    {
      title: "Corporate Catering",
      description: "Energize your meetings, conferences or team lunch with professionally planned menus that are sure to delight teams and impress clients.",
        serviceImage: "/shared/Corporate-Catering.svg",
      logoAlt: "Corporate-Catering",
      link: { href: "/services/corporate-event-catering", label: "Explore Catering" },
    },
    {
      title: "Convention Catering",
      description: "Be there as a full service caterer to large scale events or conventions. We provide efficient, high-volume catering while not sacrificing food quality or experience.",
        serviceImage: "/shared/Convention-Catering.svg",
      logoAlt: "Convention-Catering",
      link: { href: "/services/convention-events-catering", label: "Explore Catering" },
    },
       {
      title: "Tray Order Menu",
      description: "Spend quality time with your loved ones while we do the heavy lifting with our elaborate party tray menu available in sizes ranging from small, medium and large.",
        serviceImage: "/shared/Convention-Catering.svg",
      logoAlt: "Convention-Catering",
      link: { href: "/services/tray-order-menu", label: "Explore Catering" },
    },
       {
      title: "Restaurant Buyout",
      description: "Celebrate your next event with Tabla's restaurant buyout options for the moments that deserve more than a table. Tabla brings you room to gather, laugh, and make memories over unforgettable and delicious meals.",
        serviceImage: "/shared/Convention-Catering.svg",
      logoAlt: "Convention-Catering",
      link: { href: "/services/restaurant-buyout", label: "Explore Catering" },
    },
  ]

const aboutData = {
  leftImage: {
    src: "/shared/cateringNationwideLogo.jpg",
    alt: "Tray orders Image",
    text: "Provide catering with the rich flavors of India for every occasion. Specializes in",
    highlight: "Tray orders, Private events & large group gatherings.",
  },
  centerImage: {
    src: "/shared/cateringNationWide.jpg",
    alt: "indian catering services",
  },
  rightContent: {
    heading: "Indian Catering Services for All Events & Occasions",
    initialParagraphs: [
      "Tabla Cuisine offers one of the best Indian catering services in the USA, transforming your celebrations into unforgettable life experiences. Whether you need Indian catering near you for a wedding, anniversary, birthday party, or corporate event, we cater to all occasions with customizable menus—including Indian cuisine, Indo-Chinese, Thai, and Asian Fusion.",
      "Choose Tabla for affordable catering services in <a href='https://www.tablacatering.com/locations/full-service-catering-orlando' class='text-red-800 hover:text-red-900 hover:underline'> Orlando </a>, <a href='https://www.tablacatering.com/locations/full-service-catering-miami' class='text-red-800 hover:text-red-900 hover:underline'> Miami </a>, <a href='https://www.tablacatering.com/locations/full-service-catering-jacksonville' class='text-red-800 hover:text-red-900 hover:underline'> Jacksonville </a>, Gainesville, Daytona Beach, Kissimmee, Winter Park, Lake Nona, Oviedo, Clearwater Beach, Fort Lauderdale, and across the USA.",
    ],
    expandableParagraphs: [
      "From breakfast catering to elaborate dinners, our passionate multicultural team ensures every detail is perfected for catering for small & large events. At Tabla Catering, our curated menu features regional Indian delicacies, bringing authentic flavors to your occasions and events.",
      "Looking for top-tier event catering services? Contact us today to make your next gathering a culinary success—we’d love to share our delicious food with your guests!",
    ],
  },
}


const cateringData = {
  image: {
    src: "/shared/cateringNationwide2.jpg",
    alt: "breakfast catering",
  },
  link: {
    href: "#home",
    label: "Start Your Catering Order",
  },
}

const menuData ={
 records:[
  {
    title: "NORTH INDIAN",
    description: [
      "Represents the rich culinary traditions of Northern India.",
      "Known for iconic tandoori and korma dishes.",
      "Bold, creamy, and spiced gravies with widespread use of dairy (cream, ghee, paneer).",
      "A signature of culinary excellence with every dish prepared by expert chefs.",
      "Best dishes: Butter Chicken, Paneer Tikka, Dal Makhani, Naan, Tandoori Roti.",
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
      src: "/shared/updates/1.png",
      alt: "NORTH INDIAN",
    },
  },
  {
    title: "SOUTH INDIAN",
    description: [
      "Originates from the southern states of Andhra Pradesh, Karnataka, Kerala, Tamil Nadu, and Telangana.",
      "Utilizes spices, tamarind, rice and coconut in several forms. Known for its fermented dishes, Dosa, Idli, Vada, Uttapam.",
      "Normally accompanied by Sambar, coconut and Tomato Chutney and spicy powders. Balanced, tangy, spicy and savoury flavours.",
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
      src: "/shared/updates/2-1.png",
      alt: "SOUTH INDIAN",
    },
  },
  {
    title: "GUJARATI",
    description: [
      "Mostly vegetarian, representing the food culture of Gujarat in Western India.",
      "Famous for its careful spice levels, and sweetness associated with almost all dishes.",
      "Typical thali consists of a meal including Daal, Bhat (rice), Shak (vegetables), Roti/Puri, and a dessert.",
      "Popular desserts include Keri no ras (A mango pulp), Shrikhand, Gajar Halwa, and Gulab Jamun.",
      "Provides a nutritious, delicious experience at every meal.",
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
      src: "/shared/updates/3-1.png",
      alt: "GUJARATI",
    },
  },
  {
    title: "INDO CHINESE",
    description: [
      "A combination of Indian and Chinese eating experiences and flavours.",
      "The ‘Indian Chinese’ flavors come from ingredients like soy sauce, garlic, ginger and chili, and are arranged in ways that can create greedy and tangy, spicy, and packed snacks and dishes, like Chili Paneer, Hakka Noodles Manchurian and fried rice.",
      "Very popular in street stall and party menu items due to its bold dark, salty flavours and quick cooking process.",
      "Helps to appeal to both Indian eating people and people inclined toward Southeast Asian flavours.",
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
      src: "/shared/updates/4-1.png",
      alt: "INDO CHINESE",
    },
  },
  {
    title: "INTERNATIONAL FUSION",
    description: [
      "A hybrid of mixing worldwide ingredients with Indian/Asia, Thai and Mexican cooking styles.",
      "An innovative take on traditional flavours (from all over the globe!).",
      "Well recognised for their unique deep flavour, vibrancy of colour and artistic plate presentation.",
      "Can be overwhelmed and broadened, by fusing Asian aspects into Western, Mediterranean or Latin dishes.",
      "Perfect for occasions that require contemporary and culturally diverse menus.",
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
      src: "/shared/updates/5-1.png",
      alt: "INTERNATIONAL FUSION",
    },
  },
],
}

const faqData = [
  {
    question: "What types of events do you cover under Indian Catering Services?",
    answer: "We cater to private events such as birthday parties, baby showers, and anniversaries, as well as wedding ceremonies like haldi, sangeet, and reception, corporate events, and conventions.",
  },
  {
    question: "Where can I find Corporate Catering in Usa for business events?",
    answer: "We offer corporate catering for meetings, lunches, and large corporate events throughout Orlando.",
  },
  {
    question: "Do you offer Indian Food Catering for small and large gatherings?",
    answer: "Absolutely! We provide Indian food catering for both small parties and large-scale events with tailored menus based on your preferences.",
  },
  {
    question: "Do you provide catering services near me?",
    answer: "Though we are based in Orlando, we offer nationwide catering services. Contact us to check the feasibility of our services for your location.",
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
    question: "Do you offer breakfast catering in USA and surrounding areas?",
    answer: "Yes! Our breakfast catering services in Orlando, Kissimmee, and Daytona Beach feature delicious Indian and continental options perfect for corporate meetings and private gatherings.",
  },
  {
    question: "What options do you have for small party catering in Usa?",
    answer: "Our small party catering services in Orlando, FL, USA, Winter Park, and Lake Nona include customized menus, setup, and optional serving staff to ensure a seamless experience.",
  },
  {
    question: "Can we customize our catering menu?",
    answer: "Absolutely! We provide personalized catering menus in all our service areas, including Miami, Jacksonville, and Fort Lauderdale, based on dietary needs and event requirements.",
  },
  {
    question: "How early should I book catering for my event?",
    answer: "We recommend booking at least 4–6 weeks in advance for weddings and large events, while small gatherings can be arranged with 1–2 weeks’ notice.",
  },

    {
    question: "What is the minimum number of guests required for Tabla catering?",
    answer: "Our catering service typically requires a minimum of 30 guests. This helps us maintain food quality and service standards for every event. ",
  },
    {
    question: "Do you offer North Indian catering?",
    answer: "Yes, we specialize in North Indian catering, including popular dishes like butter chicken, paneer curries, dal makhani, naan, and biryani. ",
  },
    {
    question: "Do you provide South Indian catering services? ",
    answer: "Yes, Tabla offers South Indian catering with items such as dosa, idli, vada, sambhar, chutneys, and traditional South Indian meals. ",
  },
    {
    question: "Do you offer kebab catering? ",
    answer: "Yes, we provide a dedicated kebab catering menu featuring veg and non-veg kebabs, tikkas, and grilled appetizers, perfect for receptions and cocktail events. ",
  },
    {
    question: "What is Indian fusion catering?",
    answer: "Indian fusion catering combines traditional Indian flavors with modern or international styles, such as fusion appetizers, innovative presentations, and contemporary dishes. ",
  },
    {
    question: "Do you offer Gujarati catering services? ",
    answer: "Yes, we provide Gujarati catering with authentic flavors, including traditional vegetarian dishes and sweets, ideal for weddings and cultural events. ",
  },
    {
    question: "Do you offer live food stations for Sangeet or wedding events? ",
    answer: "Yes, we offer live food stations, including Sangeet stations with chaat, kebabs, dosa, and fusion counters to enhance the wedding experience. ",
  },
    {
    question: "Can you cater for Indian regional wedding lunches? ",
    answer: "Yes, we specialize in Indian regional wedding lunches, customized to regional tastes such as North Indian, South Indian, Gujarati, and fusion menus. ",
  },
];
