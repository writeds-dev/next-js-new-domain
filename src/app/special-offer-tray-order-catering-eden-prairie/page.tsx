
import Faq from "@/components/special-offer-tray-order-catering-eden-prairie/Faq-eden/page";
import HeroBanner from "@/components/special-offer-tray-order-catering-eden-prairie/home-banner";
import { SEO } from "@/components/shared/seo";
import { StructuredData } from "@/components/shared/structuredData";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import "@/app/globals.scss"; 
import Layout from "@/components/shared/layout";
import Link from "next/link";
import Head from "next/head";
import EdenPrairieCatering from "@/components/special-offer-tray-order-catering-eden-prairie/Why-eden-Prairie/page";
import CustomizableCatering from "@/components/special-offer-tray-order-catering-eden-prairie/Guest-remember/page";
import WhyChooseTabla from "@/components/special-offer-tray-order-catering-eden-prairie/Perfect-office/page";
import EventCTA from "@/components/special-offer-tray-order-catering-eden-prairie/Calltoaction/page";
import Simpleordering from "@/components/special-offer-tray-order-catering-eden-prairie/Simple-Ordering/Page";
import Orderperfect from "@/components/special-offer-tray-order-catering-eden-prairie/Order-perfect/page";
import CTA1 from "@/components/special-offer-tray-order-catering-eden-prairie/Cta-1/page";
export default function Home() {
  return (
    <>
   <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <StructuredData />
      <SEO />
      <Layout>
      {/*component-1  */}
      <HeroBanner data={heroData}></HeroBanner> 
      {/*component-2  */}
      <EdenPrairieCatering/>
      {/*component-3  */}
      <WhyChooseTabla/>
      {/*component-4  */}
      <CustomizableCatering/>
      {/*component-5 */}
      <Simpleordering/>
      {/*component-6  */}
       <Orderperfect/>
      {/*component-7  */}
      <CTA1/>
       {/*component-8  */}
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
  backgroundImage: "/shared/indian/banner.webp",
  logoImage: "/shared/svg.png",
  heading: "Celebrate Every Occasion with Top-Quality Indian Food Tray Orders in Minneapolis ",
  description:"",
  subheading: "Authentic flavors. Seamless service. Unforgettable events. ",
  bulletPoints: [
    "Reliable Indian food tray order in Eden Prairie that tastes restaurant-fresh.",
    "Chef-crafted catering designed effortlessly for offices, parties, and large gatherings.",
    "All dishes are prepared fresh and ready for pickup or delivery.",
    "Perfect for office lunches, family celebrations, or last-minute events.",
    "Bold Indian flavors without the hassle of full-service catering.",
    "Popular dates and lunch slots fill fast in Eden Prairie—secure yours now.",
    "Serving Eden Prairie, Chanhassen, Chaska, Shakopee, and Edina with convenient tray order catering."
  ],
  imageAlt: "catering services",
  logoAlt: "logo icons",
} as const;





const faqData = [
  {
    question: "What is included in a tray order catering?",
    answer: "Our tray order catering includes freshly prepared Indian dishes in generous portions, perfect for sharing at offices, parties, and group events.",
  },
  {
    question: "Do you offer office catering tray orders in Eden Prairie?",
    answer: "Yes! We specialize in office catering tray orders in Eden Prairie, ideal for meetings, training, and team lunches.",
  },
  {
    question: "How many people does one tray serve?",
    answer: "Tray sizes vary; half trays serve 4-6 people, and full trays serve 8-10. Our team can help you choose the right quantity based on your guest count. ",
  },
  {
    question: "Is this different from full catering services?",
    answer: "Yes — tray order catering focuses on food only, making it a faster and more affordable option than full-service catering.",
  },
  {
    question: "Can I place a bulk food tray order for events?",
    answer: "Absolutely. Our bulk food tray order options are perfect for large gatherings and celebrations.",
  },
  {
    question: "How far in advance should I order trays?",
    answer: "We recommend ordering as early as possible, especially for lunch hours and weekends, as availability is limited.",
    cta: { label: "RESERVE NOW", href: "#" }, // Button for FAQ
  },
];