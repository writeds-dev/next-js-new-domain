
import HeroBanner from "@/components/Locations ad/orlando-location/home-banner";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import "@/app/globals.scss"; 
import Layout from "@/components/shared/layout";
import Link from "next/link";
import Head from "next/head";
import Whyorlando from "@/components/Locations ad/orlando-location/1Why-Orlando/page";
import { MarqueeBanner } from "@/components/Locations ad/orlando-location/2Marquee/page";
import { CateringMenu } from "@/components/Locations ad/orlando-location/3Catering-Menu/page";
import Orlandoservice from "@/components/Locations ad/orlando-location/4Orlando-Service/page";
import Professionalcatering from "@/components/Locations ad/orlando-location/5Professional-catering/page";
import Servingarea from "@/components/Locations ad/orlando-location/6Serving-Area/page";
import Trust from "@/components/Locations ad/orlando-location/7Orlando-Trust/page";
import  BookingCta  from "@/components/Locations ad/orlando-location/8Booking-Cta/page";
import OfferPage from "@/components/special-offer-indian-food-catering/offerpage/page";
export default function Home() {
  return (
    <>
      <Head>
        <title>Indian Food Caterers | Catering Services for All Events</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <Layout>
        <HeroBanner data={heroData}></HeroBanner>
        <Whyorlando/>
        <MarqueeBanner/>
        <CateringMenu/>
        <Trust/>
        <Professionalcatering/>
        <Orlandoservice/>
        <Servingarea/>
        <OfferPage/>
        <BookingCta/>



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
} as const;




