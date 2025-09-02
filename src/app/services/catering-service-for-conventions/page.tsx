
import ServicesPage from "@/components/catering-service-for-conventions/page";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Convention Catering Services | Tabla Catering",
  description: `Make your convention unforgettable with Tabla Catering's professional services. Flavorful Indian cuisine, seamless service, and custom menus for any size event.`,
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