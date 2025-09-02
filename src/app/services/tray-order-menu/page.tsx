
import ServicesPage from "@/components/tray-order-menu/page";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Catering Tray Menu in Florida, USA | Tabla Catering",
  description: `Explore Tabla Catering's tray order menu in Florida, USA. Perfect for parties, weddings, and events. Delicious Indian food delivered fresh and ready to serve.`,
  keywords: [ "catering tray menu", "party tray menu", "Indian food tray order", "food trays for events", "tray order menu", "tray menu", "tray food menu "],
  authors: [{ name: "Tabla", url: "https://www.tablafranchise.com" }],
};


export default function TrayOrderMenu(){
  return <ServicesPage/>
}