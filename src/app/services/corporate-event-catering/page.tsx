
import ServicesPage from "@/components/corporate-event-catering/page";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Professional Corporate Event Catering in Orlando, Miami, Tampa & Atlanta",
  description: `Tabla Catering provides professional corporate catering in Orlando, Miami, Tampa, Jacksonville & Atlanta for office lunches, meetings, conferences & events.`,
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