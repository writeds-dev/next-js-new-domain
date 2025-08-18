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
  // openGraph: {
  //   title: 'Convention Catering Services | Tabla Catering',
  //   description: 'This is a blog post about something awesome.',
  //   url: 'https://example.com/blog/slug',
  //   siteName: 'My Awesome Blog',
  //   images: [
  //     {
  //       url: 'https://example.com/og-image.jpg',
  //       width: 1200,
  //       height: 630,
  //     },
  //   ],
  //   locale: 'en_US',
  //   type: 'article',
  // },
  // twitter: {
  //   card: 'summary_large_image',
  //   title: 'Awesome Blog Post Title',
  //   description: 'This is a blog post about something awesome.',
  //   images: ['https://example.com/og-image.jpg'],
  // },
};


export default function RestaurantBuyout(){
  return <ServicesPage/>
}