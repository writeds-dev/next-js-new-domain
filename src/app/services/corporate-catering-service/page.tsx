
import ServicesPage from "@/components/corporate-catering-service/page";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Catering Services for Corporate Events & Lunches | Tabla Catering",
  description: `Tabla Catering offers professional catering services for corporate events, office lunches, and meetings with delicious menus and reliable service.`,
  keywords: [
    "catering for corporate events",
    "corporate lunch catering",
    "office lunch catering",
    "business lunch catering",
    "corporate breakfast catering",
    "caterers for corporate event",
    "corporate lunch catering",
    "office lunch catering",
  ],
  authors: [{ name: "Tabla", url: "https://www.tablafranchise.com" }],
};

export default function CorporateCatering(){
  return <ServicesPage/>
}