
import ServicesPage from "@/components/wedding-catering-service/page";
import { Metadata } from "next";
export const metadata: Metadata = {
  title:
    "Indian Wedding Catering & Trusted Wedding Vendors | Tabla Catering USA",
  description: `Tabla Catering offers Indian wedding catering services with trusted wedding vendors across the USA. Authentic flavors, elegant presentation, flawless service.`,
  keywords: [
    "Indian wedding catering",
    "wedding caterers",
    "indian wedding services",
    "best wedding catering in usa",
    "Indian wedding vendors",
  ],
  authors: [{ name: "Tabla", url: "https://www.tablafranchise.com" }],
};

export default function WeddingCatering(){
  return <ServicesPage/>
}