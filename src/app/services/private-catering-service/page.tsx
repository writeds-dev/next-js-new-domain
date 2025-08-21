

import ServicesPage from "@/components/private-catering-service/page";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: 'Private Event Catering Services in Florida, USA | Tabla Catering',
  description: `From birthdays to intimate gatherings, Tabla Catering offers private catering in Florida, USA, featuring authentic Indian cuisine and customizable menus tailored to your celebration.`,
  keywords: ["private event catering", "private party catering", "private catering service", "private catering company"],
  authors: [{ name: 'Tabla', url: 'https://www.tablafranchise.com' }],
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

export default function PrivateCatering(){
  return <ServicesPage/>
}