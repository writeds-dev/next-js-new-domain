
import ServicesPage from "@/components/tray-order-menu/page";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Catering Tray Menu in Florida, USA | Tabla Catering",
  description: `Explore Tabla Catering's tray order menu in Florida, USA. Perfect for parties, weddings, and events. Delicious Indian food delivered fresh and ready to serve.`,
  keywords: [ "catering tray menu", "party tray menu", "Indian food tray order", "food trays for events", "tray order menu", "tray menu", "tray food menu "],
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


export default function TrayOrderMenu(){
  return <ServicesPage/>
}