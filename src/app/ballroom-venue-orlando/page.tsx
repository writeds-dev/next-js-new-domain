
import Ballroom from "@/components/ballroom-venue-orlando/page";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Ballroom in Orlando | Wedding Reception Venue - Tabla Catering',
  description: `Host your dream event at Tabla Catering’s Orlando ballroom. Perfect for wedding receptions, parties, and private events. Elegant space, delicious cuisine, and more!`,
  keywords: ["ballroom in Orlando", "wedding reception venue", "Orlando event venue", "banquet hall Orlando", "ballroom rental Orlando", "wedding venues Orlando", "Tabla Catering", "Indian catering Orlando", "private event space Orlando", "party venue Orlando", "event catering Orlando"],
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

export default function BallroomVenueOrlando(){
  return <Ballroom/>
}