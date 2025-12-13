
import ServicesPage from "@/components/convention-events-catering/page";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Professional Convention & Event Catering in Orlando, Miami, Tampa & Atlanta",
  description: `Professional convention and event catering in Orlando, Miami, Tampa & Atlanta by Tabla. Customized menus and seamless service for conferences & corporate events.`,
  keywords: [
    "Convention catering services",
    "Corporate event catering",
    "Conference catering solutions",
    "Professional catering for conventions",
    "Convention center catering",
    "Custom catering for conventions",
  ],
  authors: [{ name: "Tabla", url: "https://www.tablafranchise.com" }],
};

export default function ConventionCatering(){
  return <ServicesPage/>
}