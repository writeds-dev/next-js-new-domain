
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

export default function CorporateCatering(){
  return <ServicesPage/>
}