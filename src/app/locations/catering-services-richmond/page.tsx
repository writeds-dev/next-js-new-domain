import InnerLocationDetails from "@/_components/locationDetails/page";
import { Metadata } from "next";

export default async function CateringServicesRichmond() {

  const hero = {
    "title": "Catering Services in Richmond, KY",
    "breadcrumb": "Home / Catering Services in Richmond, KY",
    "images": {
      "mobile": "/shared/locations/miami/banner-768-by-400.webp",
      "tablet": "/shared/locations/miami/banner-1280-by-500.webp",
      "desktop": "/shared/locations/miami/banner-1920-by-800.webp"
    }
  };
  const sections = [
    {
       "sectionId": "",
      "title": "Top Indian Catering Services in Richmond, KY for Every Occasion",
      "text": [
        "When you are in need of exceptional <strong>indian catering in Richmond, KY,</strong> one that will bring flavor, freshness, and memorable moments to any event, you have Tabla Catering. Our menu includes traditional Indian food, innovative fusion meals, and wedding, corporate, family, and small-gathering menus. ",
        "Feast on our wide range of worldly-spiced curries, grill specials, and sophisticated buffets; present a solid, dependable professional service to your party of all sizes. Our chefs make meals; you will remember whether you are entertaining 20 or 200 or more guests.  "
      ],
      "image": "/shared/locations/miami/Breakfast-&-Lunch-Catering-Packages-in-Miami.webp",
      "reverse": false,
      cta: {
        text: "Book Now",
         url: "",
           showFormModal: true
      },
    },
    {
       "sectionId": "",
      "title": "Why Choose Tabla for Catering in Richmond? ",
      "text": [
        "Selecting the appropriate caterer is important, and Tabla is proud to be a reputable brand for <strong>food catering in Richmond, KY.</strong>",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>The reason why hosts, planners, and families select us is:</h3>",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Fresh, homemade Indian, Indo-Chinese, and fusion food. </li><li>Vegetarian, vegan, gluten-free, and halal-friendly.</li><li>Flexible menus of any size and theme. </li><li>On-site support staff that are ready to set up, maintain, and clean up. </li><li>Suitable for weddings, corporate events, private events, and school events. </li><li>Simple ordering, timely delivery, and smooth execution of events. </li><li>Tabla provides high-quality, reliable catering in Richmond. </li></ul> ",
        "When you need a dependable, high-quality <strong>catering service in Richmond,</strong> Tabla ensures every detail is handled with care. "
      ],
      "image": "/shared/locations/miami/Corporate-Catering-&-Brunch-Services-in-Miami.webp",
      "reverse": true,
      cta: {
       text: "",
        url: "",
      },
    },
    {
       "sectionId": "",
      "title": "Wedding Catering in Richmond, KY ",
      "text": [
        "Your wedding is special enough to have a feast. Being professional <strong>wedding caterers in Richmond,</strong> we design a beautiful and memorable menu as a reflection of your taste, culture, and style of celebration. ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>We offer: </h3>",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Multi-course buffet and plated menus </li><li>Live food stations & grill options </li><li>Cocktail-hour appetizers </li><li>Prewedding ceremonies like sangeet, mehendi, and rehearsal dinners. </li><li>Diet-friendly menus such as vegan and gluten-free.  </li></ul> ",
        "Whether it is an intimate ceremony or a big reception, Tabla offers unparalleled warmth, flavor, and presentation to your big day. "
      ],
      "image": "/shared/locations/miami/Customised-catering-Menu.webp",
      "reverse": false,
      cta: {
        text: "Explore Packages",
        downloadMenu: "https://www.tablacatering.com/shared/Tabla-Wedding-and-Private-Events-Packages.pdf",
          templateType: "wedding",
        subject: "Your Tabla Wedding & Event Venues in Orlando, FL"
      },
    },
    {
       "sectionId": "",
      "title": "Corporate Catering Services in Richmond ",
      "text": [
        "Wow your employees, customers, or suppliers with new, delicious <a href='https://www.tablacatering.com/services/corporate-event-catering' target='_blank'  class='text-red-800 hover:underline'>corporate catering.</a> It is ideal for office lunches, training sessions, conferences, and business events. ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>We provide: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Hot buffet lunches </li><li>Breakfast catering </li><li>Individually packed lunch boxes </li><li>Snacks & beverage service </li><li>Setup, delivery & on-site staff (when needed) </li></ul> ",
        "We ensure office meetings are made tasty and stress-free with flexible packages. "
      ],
      "image": "/shared/locations/miami/Full-Catering-Services-for-Every-Occasion-in-Miami.webp",
      "reverse": true,
        cta: {
        text: "",
         url: "",
      },
    },
    {
       "sectionId": "",
      "title": "Private Catering & Small Gatherings in Richmond ",
      "text": [
        "Organizing a birthday, an anniversary, a graduation, or a family reunion? Entertaining our private catering in Richmond is easy.  ",
         "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>We provide small party catering services of all sizes, including: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Kids’ birthdays </li><li>Family dinners </li><li>Holiday gatherings </li><li>Backyard parties </li><li>Theme nights & special celebrations </li></ul> ",
        "Along with crowd-favorite appetizers, full-course meals, experience handcrafted foodstuffs as we do the preparation, and you experience the moment. "
      ],
      "image": "/shared/locations/miami/Private-Parties-&-Small-Gatherings-in-Miami.webp",
      "reverse": false,
      cta: {
        text: "",
         url: "",
      },
    },
    {
       "sectionId": "",
      "title": "Breakfast & Lunch Catering Packages in Richmond, KY  ",
      "text": [
        "Greet your day with a yummy breakfast catering, or enjoy your evening event with a hot, delicious <a href='https://richmond.tablacuisine.com/' target='_blank'  class='text-red-800 hover:underline'>lunch catering in Richmond.</a> Popular options include:  ",
         "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Breakfast Catering </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Masala omelets </li><li>Paratha platters </li><li>Upma, idli & dosa selections </li><li>Fresh fruit & pastries </li></ul> ",
          "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Lunch Catering  </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Curry & rice combinations </li><li>Indo-Chinese lunch bowls </li><li>Biryani packages</li><li>Sandwich & fusion lunch menus </li></ul> ",
        "Perfect for workplaces and at schools, retreats, and daytime occasions. "
      ],
      "image": "/shared/locations/miami/Why-Miami-Chooses-Tabla-Catering.webp",
      "reverse": true,
      cta: {
        text: "",
         url: "",
      },
    },
    {
       "sectionId": "",
      "title": "Customizable Catering Packages in Richmond ",
      "text": [
        "Every occasion is something special - and so should be your menu.  ",
         "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>We assist you to personalize all the details, including: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Spice levels </li><li>Vegetarian & vegan menus </li><li>Halal-friendly options </li><li>Fusion dishes  </li><li>Grill menus </li><li>Kid-friendly selections </li><li>Event-specific requests  </li></ul> ",
        "Just talk, and your ideal event meal is in place. "
      ],
      "image": "/shared/locations/miami/Wedding-&-Celebration-Catering-in-Miami.webp",
      "reverse": false,
      cta: {
        text: "",
         url: "",
      },
    },
      {
       "sectionId": "",
      "title": "Grill Catering Menu in Richmond, KY ",
      "text": [
        "Our <strong>grill catering menu in Richmond</strong> provides smoky, bold tastes to your backyard gatherings, outdoor events, and celebrations. ",
         "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Grill favorites include:  </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Tandoori chicken & wings  </li><li>Paneer tikka </li><li>Seekh kebabs </li><li>Grilled veggies & fusion skewers </li></ul> ",
        "Ideal for wedding days, company picnics, and family barbecues. "
      ],
      "image": "/shared/locations/miami/Corporate-Catering-&-Brunch-Services-in-Miami.webp",
      "reverse": false,
      cta: {
        text: "",
         url: "",
      },
    },
  ];
  const whyChooseUs = {
    "image": "/shared/locations/miami/Why-Choose-Tabla-Food-Catering.webp",
    "points": [
      "Original Indian food catering and world cuisines.",
      "Weddings, corporate, and private parties: flexible menus.",
      "Easy tray orders and restaurant buyout.",
      "Trusted by families, businesses, and top wedding vendors"
    ]
  };
  const weddingCta = {
    "overlayTitle": "Call to Action ",
    "overlayText": [
      "Let Tabla Catering turn your event into a feast to remember! ",
      "Serving weddings, corporate events, and private parties across Jacksonville, Orlando & beyond. ",
      "Call now to book your catering service with Tabla Catering! "
    ],
    "images": {
      "left": "/shared/locations/miami/lets-make-small1.webp",
      "overlay": "/shared/locations/miami/lets-make-small2.webp"
    }
  };
  const carousel = {
    "slides": [
      "/shared/locations/miami/lets-make-large1.webp",
      "/shared/locations/miami/lets-make-large2.webp",
      "/shared/locations/miami/lets-make-large3.webp"
    ]
  };
  const accordion = [
    {
      "question": "What are your catering services in Richmond, KY? ",
      "answer": "We offer wedding catering, corporate events, small parties, birthdays, and small gatherings, breakfast catering, lunch catering, grill catering, and large celebrations. "
    },
    {
      "question": "Is my catering menu customizable?  ",
      "answer": "Absolutely. Every menu is customized to your event theme, diet, favorite flavors and the number of guests."
    },
    {
      "question": "Do you provide breakfast and lunch catering in Richmond? ",
      "answer": "Yes--we have a breakfast and lunch delivery system available to offices, schools, individual events, and weekend parties. "
    },
    {
      "question": "Do you provide grill catering services in Richmond? ",
      "answer": "Yes! Our grill catering service comprises tandoori, skewers, kebabs, paneer tikka, and fusion grill items- ideal in both outdoor and casual events.  "
    },
    {
      "question": "Do you handle corporate catering in Richmond, KY? ",
      "answer": "Indeed, we serve regional workplaces alongside company gatherings, workshops, or conferences - offering adaptable dining solutions marked by professionalism. While meeting diverse needs efficiently. "
    },
    {
      "question": "How far in advance should I book catering in Richmond? ",
      "answer": "We suggest reserving your spot 2–4 weeks ahead. When it’s a wedding or big gathering, doing so sooner means better options for food choices plus staffing."
    },
    {
      "question": "Do you offer private catering for small parties?  ",
      "answer": "Indeed, our focus is on compact gatherings in Richmond, delivering tailored meal options for cozy occasions, children's birthdays, or household festivities. "
    },
  ];


  return (
    <InnerLocationDetails hero={hero} sections={sections} whyChooseUs={whyChooseUs} weddingCta={weddingCta} carousel={carousel} accordion={accordion} ></InnerLocationDetails>
  );
}

export const metadata: Metadata = {
  title: "Indian Food Catering in Richmond, KY for Weddings, Breakfast & Events",
  description:
    "Make your Richmond, KY event unforgettable with authentic Indian cuisine! Tabla Catering serves weddings, breakfast & events. Book your custom menu today!",
  keywords: [
  "catering Richmond, Ky ", 
  "caterers in Richmond", 
  "catering companies in Richmond", 
  "food catering Richmond", 
  "catering service Richmond", 
  "Richmond corporate catering", 
  "small party catering Richmond", 
  "Richmond grill catering menu", 
  "private catering services", 
  "lunch catering Richmond", 
  "breakfast catering", 
  "wedding caterers in Richmond" 
  ],
  alternates: {
    canonical: "https://www.tablacatering.com/locations/catering-services-richmond",
  },
  openGraph: {
    title: "Indian Food Catering in Richmond, KY for Weddings, Breakfast & Events",
    description:
      "Make your Richmond, KY event unforgettable with authentic Indian cuisine! Tabla Catering serves weddings, breakfast & events. Book your custom menu today!",
    url: "https://www.tablacatering.com/locations/catering-services-richmond",
    siteName: "Tabla Indian Catering",
    images: [
      {
        url: "https://www.tablacatering.com/_next/image?url=%2Fshared%2Flogo.webp&w=384&q=75",
        width: 384,
        height: 384,
        alt: "Tabla Indian Catering Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

