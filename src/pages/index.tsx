import About from "@/components/about";
import Catering from "@/components/catering";
import Faq from "@/components/faq";
import HeroBanner from "@/components/home-banner";
import Menu from "@/components/menu";
import Recognized from "@/components/recognized";
import { SEO } from "@/components/shared/seo";
import { StructuredData } from "@/components/shared/structuredData";
import Video from "@/components/video";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import "@/app/globals.scss"; // Global styles
import Layout from "@/components/shared/layout";
import Link from "next/link";
import Service from "@/components/service";

export default function Home() {
  return (
    <>

      <StructuredData />
      <SEO />

      <Layout>
        <HeroBanner></HeroBanner>

        <Service></Service>

        <About></About>

        <Catering></Catering>

        <Recognized></Recognized>

        <Menu></Menu>

        <Video></Video>

        <Faq></Faq>

        <div className="back-button">
          <a target="_blank" aria-label="Visit Tablacuisine, opens in a new window"
            href="https://www.tablacuisine.com/"
            className="text-center tracking-[.1em] uppercase text-[14px] bg-red-800 hover:bg-red-900 px-5 py-3 text-white inline-block"
          >
            Visit Tablacuisine
          </a>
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
          {/* <div>
            <a href="https://x.com/i/flow/login?redirect_after_login=%2Ftablacuisine" aria-label="twitter" className="fixed-twitter" target="_blank"> <FaTwitter className='text-md' /> <span>Twitter</span></a>
          </div> */}
        </div>
      </Layout>
    </>
  );
}
