

import ServicesPage from "@/components/private-catering-service/page";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: 'Private Event Catering Services in Florida, USA | Tabla Catering',
  description: `From birthdays to intimate gatherings, Tabla Catering offers private catering in Florida, USA, featuring authentic Indian cuisine and customizable menus tailored to your celebration.`,
  keywords: ["private event catering", "private party catering", "private catering service", "private catering company"],
  authors: [{ name: 'Tabla', url: 'https://www.tablafranchise.com' }],
};

export default function PrivateCatering(){
  return <ServicesPage/>
}