import ServicesPage from "@/components/wedding-catering-service/page";
import { Metadata } from "next";

export const metadata: Metadata = {
  // 1. Title & Description
  title: "Wedding Catering Service | Premium Indian Wedding Caterers USA",
  description:
    "Explore premium Indian wedding catering across the USA. Tabla Catering offers elegant menus, professional service, and unforgettable flavors for weddings nationwide.",

  // 2. Canonical URL
  alternates: {
    canonical:
      "https://www.tablacatering.com/services/wedding-catering-service",
  },

  // 3. Keywords
  keywords: [
    "Indian wedding catering",
    "wedding caterers",
    "indian wedding services",
    "best wedding catering in usa",
    "Indian wedding vendors",
  ],

  // 4. Publisher / Author (Valid Next.js field)
  authors: [{ name: "Tabla", url: "https://www.tablacatering.com" }],

  // 5. Open Graph
  openGraph: {
    type: "website",
    siteName: "Tabla Catering",
    locale: "en_US",
    title:
      "Wedding Catering Service | Premium Indian Wedding Caterers USA",
    description:
      "Explore premium Indian wedding catering across the USA. Tabla Catering offers elegant menus, professional service, and unforgettable flavors for weddings nationwide.",
    url: "https://www.tablacatering.com/services/wedding-catering-service",
    images: [
      {
        url: "https://www.tablacatering.com/assets/images/wedding-catering-hero.jpg",
        width: 1200,
        height: 630,
        alt: "Elegant Indian wedding catering setup by Tabla Catering",
      },
    ],
  },

  // 6. Twitter Card
  twitter: {
    card: "summary_large_image",
    title:
      "Wedding Catering Service | Premium Indian Wedding Caterers USA",
    description:
      "Explore premium Indian wedding catering across the USA. Tabla Catering offers elegant menus, professional service, and unforgettable flavors for weddings nationwide.",
    images: [
      "https://www.tablacatering.com/assets/images/wedding-catering-hero.jpg",
    ],
  },

  // 7. Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // 8. Custom Meta Tags (Publisher FIX included)
  other: {
    // ✔ This is how you FORCE publisher for OG (Facebook / LinkedIn)
    "article:publisher": "https://www.facebook.com/Tabla",

    rating: "general",
  },
};

export default function WeddingCatering() {
  return <ServicesPage />;
}
