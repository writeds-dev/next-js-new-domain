

import ServicesPage from "@/components/private-event-catering/page";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: 'Professional Private Catering in Orlando, Miami, Tampa, Jacksonville & Atlanta',
  description: `Private catering services in Orlando, Miami, Tampa, Jacksonville & Atlanta by Tabla Catering. Perfect for weddings, corporate events, parties & celebrations.`,
  keywords: ["private event catering", "private party catering", "private catering service", "private catering company"],
  authors: [{ name: 'Tabla', url: 'https://www.tablafranchise.com' }],
};

export default function PrivateCatering(){
  return <ServicesPage/>
}