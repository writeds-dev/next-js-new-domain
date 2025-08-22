
import ServicesPage from "@/components/catering-service-for-conventions/page";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Convention Catering Services | Tabla Catering",
  description: `Make your convention unforgettable with Tabla Catering's professional services. Flavorful Indian cuisine, seamless service, and custom menus for any size event.`,
  keywords: [
    "Convention catering services",
    "Corporate event catering",
    "Conference catering solutions",
    "Professional catering for conventions",
    "Convention center catering",
    "Custom catering for conventions",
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

export default function ConventionCatering(){
  return <ServicesPage/>
}