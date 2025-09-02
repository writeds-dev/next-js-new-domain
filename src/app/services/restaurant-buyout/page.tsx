import ServicesPage from "@/components/restaurant-buyout/page";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Full Restaurant Buyout in Florida, USA | Tabla Catering",
  description: `Host your private event with a full restaurant buyout at Tabla Catering. Perfect for weddings, parties, or corporate events in Florida, USA. Reserve your space today!`,
  keywords: [
    "full restaurant buyout",
    "restaurant event space",
    "restaurant party buyout",
    "small restaurant buyout",
    "restaurant buyout for corporate events",
  ],
  authors: [{ name: "Tabla", url: "https://www.tablafranchise.com" }],
};


export default function RestaurantBuyout(){
  return <ServicesPage/>
}