import InnerLocationDetails from "@/_components/locationDetails/page";
import { Metadata } from "next";

export default async function CateringServicesPetersburg() {

  const hero = {
    "title": "Indian Catering in Petersburg, FL ",
    "breadcrumb": "Home / Indian Catering in Petersburg, FL ",
    "images": {
      "mobile": "/shared/locations/jacksonville/banner-768-by-400.webp",
      "tablet": "/shared/locations/jacksonville/banner-1280-by-500.webp",
      "desktop": "/shared/locations/jacksonville/banner-1920-by-800.webp"
    }
  };
  const sections = [
    {
       "sectionId": "",
      "title": "Indian Catering in Petersburg, FL",
      "text": [
        "Looking for Petersburg Indian caterers with a modern twist? Tabla Modern Indian Café brings fresh, stylish Indian food catering in Petersburg—perfect for weddings, corporate events, private parties, and social gatherings that want flavor with flair. Think classic Indian taste, modern presentation, and café-style elegance. ",
        "If you’re searching for Indian catering in Petersburg that feels contemporary, flexible, and effortlessly cool welcome to Tabla. "
      ],
      "image": "/shared/locations/jacksonville/Full-Catering-Services-in-Jacksonville-for-Every-Occasion.webp",
      "reverse": false,
      cta: {
        text: "Book Now",
         url: "",
           showFormModal: true
      },
    },
    {
       "sectionId": "",
      "title": "Top Indian Catering Services in Petersburg, FL for Every Occasion ",
      "text": [
        "Tabla Modern Indian Café offers Indian cuisine catering designed for today’s events—clean flavors, beautiful presentation, and smooth execution. ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>We cater for: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Indian wedding catering in Petersburg</li><li>Corporate caterers in Petersburg </li><li>Private catering & home events </li><li>Indian lunch catering & brunch catering </li><li>South Indian, Gujarati & Indo-Chinese catering </li></ul> ",
        "From cozy gatherings to large celebrations, our café-style catering keeps it fresh, flavorful, and memorable."
      ],
      "image": "/shared/locations/jacksonville/Authentic Indian Catering Services in Jacksonville.webp",
      "reverse": true,
      cta: {
       text: "",
        url: "",
      },
    },
    {
       "sectionId": "",
      "title": "Why Choose Tabla for Indian Catering in Petersburg?",
      "text": [
        "We blend traditions with modern café culture. ",
         "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Why hosts love Tabla: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Contemporary Indian menus </li><li>Fresh, vibrant ingredients </li><li>Stylish presentation </li><li>Easy coordination </li><li>Custom menus for every event </li></ul> ",
        "Our catering feels current, clean, and curated—never heavy, never outdated."
      ],
      "image": "/shared/locations/jacksonville/Brunch-&-Corporate-Catering-Made-Easy-in-Jacksonville.webp",
      "reverse": false,
      cta: {
        text: "",
         url: "",
      },
    },
    {
       "sectionId": "",
      "title": "Wedding Catering in Petersburg by Expert Indian Chefs",
      "text": [
        "Your wedding deserves food that feels special and modern. ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>We offer Indian wedding catering in Petersburg for: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Sangeet & Mehndi </li><li>Ceremonies </li><li>Receptions </li><li>Regional wedding lunches </li></ul> ",
        "From classic North Indian favorites to South Indian, Gujarati, and fusion menus, we design wedding catering that looks beautiful and tastes unforgettable. "
      ],
      "image": "/shared/locations/jacksonville/Jacksonville-Wedding-Catering-That-Creates-Memories.webp",
      "reverse": true,
      cta: {
        text: "Explore Packages",
        downloadMenu: "https://www.tablacatering.com/shared/Tabla-Wedding-and-Private-Events-Packages.pdf",
          templateType: "wedding",
        subject: "Your Tabla Wedding & Event Venues in Orlando, FL"
      },
    },
    {
       "sectionId": "",
      "title": "Corporate Catering Services in Petersburg ",
      "text": [
        "As one of the most trusted corporate caterers in Petersburg, Tabla delivers modern Indian food that works for business. ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Perfect for: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Office lunches </li><li>Training days </li><li>Client meetings </li> <li>Corporate celebrations </li></ul>",
        "Our Indian lunch catering is fresh, light, and designed to please diverse teams."
      ],
      "image": "/shared/locations/jacksonville/Halal-&-Chinese-Food-Catering-Options-in-Jacksonville.webp",
      "reverse": false,
      cta: {
        text: "",
         url: "",
      },
    },
    {
       "sectionId": "",
      "title": "Private Catering & Small Gatherings in Petersburg ",
      "text": [
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Our private catering services are perfect for:  </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Birthdays </li><li>Anniversaries </li><li>House parties </li><li>Friends & family events </li></ul>",
        "With a 30-guest minimum, we bring café-style Indian food catering in Petersburg straight to your celebration—stylish, flavorful, and stress-free. "
      ],
      "image": "/shared/locations/jacksonville/Catering-for-Small-Parties-&-Birthdays-in-Jacksonville.webp",
      "reverse": true,
      cta: {
        text: "",
         url: "",
      },
    },
    {
       "sectionId": "",
      "title": "Indian Breakfast & Lunch Catering Packages in Petersburg ",
      "text": [
        "Start your event with bright, comforting flavors.",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Our breakfast and lunch catering includes:</h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>South Indian classics </li><li>Brunch-style spreads </li><li>Light corporate lunches  </li><li>Community events </li></ul>",
        "From dosas and idlis to wraps, bowls, and curries—our café-inspired menus feel fresh and satisfying.  "
      ],
      "image": "/shared/locations/jacksonville/Trusted-by-Families-&-Businesses-Alike.webp",
      "reverse": false,
      cta: {
        text: "",
         url: "",
      },
    },
       {
       "sectionId": "",
      "title": "Customizable Catering Packages in Petersburg ",
      "text": [
        "Your event, your style. ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>We customize: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Cuisine type  </li><li>Spice levels </li><li>Vegetarian or non-veg</li><li>Service format </li></ul>",
        "From traditional Indian food catering in Petersburg to modern Indian fusion catering, we build menus that fit your vibe. "
      ],
      "image": "/shared/locations/winterpark/7-Fully-Customizable-Catering-Packages-for-Any-Event.webp",
      "reverse": false,
      cta: {
        text: "",
         url: "",
      },
    },
       {
       "sectionId": "",
      "title": "Grill Catering Menu in Petersburg ",
      "text": [
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Love smoky flavors? Our grill catering menu includes: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Tandoor-style dishes </li><li>Kebab catering </li><li>Live grill stations </li></ul>",
        "Perfect for weddings, outdoor parties, and festive nights—bold flavor with modern flair.  "
      ],
      "image": "/shared/locations/jacksonville/Trusted-by-Families-&-Businesses-Alike.webp",
      "reverse": false,
      cta: {
        text: "",
         url: "",
      },
    },
  ];
  const whyChooseUs = {
    "image": "/shared/locations/jacksonville/Why-Choose-Tabla-Food-Catering.webp",
    "points": [
      "Original Indian food catering and world cuisines.",
      "Weddings, corporate, and private parties: flexible menus.",
      "Easy tray orders and restaurant buyout.",
      "Trusted by families, businesses, and top wedding vendors"
    ]
  };
  const weddingCta = {
    "overlayTitle": "Let Tabla Cater Your Next Event in Petersburg ",
    "overlayText": [
      "If you want Indian catering in Petersburg that feels modern, stylish, and delicious—Tabla Modern Indian Café is ready. We deliver: Contemporary Indian cuisine, Smooth service, Stress-free planning. You enjoy the moment. We’ll handle the flavor. ",
    ],
    "images": {
      "left": "/shared/locations/jacksonville/lets-make-small1.webp",
      "overlay": "/shared/locations/jacksonville/lets-make-small2.webp"
    }
  };
  const carousel = {
    "slides": [
      "/shared/locations/jacksonville/lets-make-large1.webp",
      "/shared/locations/jacksonville/lets-make-large2.webp",
      "/shared/locations/jacksonville/lets-make-large3.webp"
    ]
  };
  const accordion = [
    {
      "question": "What catering services do you offer in Petersburg? ",
      "answer": "We offer modern Indian catering for weddings, corporate events, private parties, brunches, and cultural celebrations. Our menus blend traditional Indian flavors with a contemporary café-style presentation. "
    },
    {
      "question": "What is the minimum number of guests required for Tabla catering? ",
      "answer": "Our catering service requires a minimum of 30 guests to ensure proper planning and smooth service. This allows us to maintain quality, freshness, and presentation for every event. "
    },
    {
      "question": "Do you offer North Indian catering?",
      "answer": "Yes, we serve classic North Indian dishes like curries, breads, and tandoor items. All dishes can be customized for spice level and dietary preferences. "
    },
    {
      "question": "Do you provide South Indian catering services? ",
      "answer": "We offer authentic South Indian dishes, including dosas, idlis, vadas, and rice-based meals. These are perfect for weddings, religious events, and family gatherings. "
    },
    {
      "question": "Do you offer kebab catering? ",
      "answer": "Yes, our catering includes grilled and tandoor-style kebabs in chicken, lamb, and vegetarian options. They are ideal for receptions, cocktail parties, and outdoor events.  "
    },
    {
      "question": "What is Indian fusion catering? ",
      "answer": "Indian fusion catering combines traditional Indian spices with global cooking styles. This includes Indo-Chinese dishes and modern café-inspired Indian plates. "
    },
    {
      "question": "Do you offer Gujarati catering services? ",
      "answer": "Yes, we provide traditional Gujarati dishes for weddings, community events, and religious functions. Menus can be designed around family customs and regional preferences. "
    },
    {
      "question": "Do you offer live food stations for Sangeet or wedding events? ",
      "answer": "We provide live food stations such as grills, chaat, and tandoor counters. These stations create an interactive and festive dining experience for guests. "
    },
    {
      "question": "Can you cater for Indian regional wedding lunches?  ",
      "answer": "Yes, we specialize in catering for regional Indian wedding traditions. Menus are planned based on cultural style, family preferences, and event rituals. "
    },
    {
      "question": "Can I customize my catering menu? ",
      "answer": "Every catering menu is fully customizable, from cuisine type to spice level. You can choose vegetarian, non-vegetarian, vegan, and fusion options. "
    },
     {
      "question": "Do you offer breakfast and lunch catering in Petersburg? ",
      "answer": "Yes, we offer breakfast, brunch, and lunch catering for offices, schools, and private events. Menus include light café-style dishes as well as traditional Indian meals.  "
    },
     {
      "question": "Do you have grill catering services in Petersburg?",
      "answer": "Yes, we offer grill and tandoor-based catering for indoor and outdoor events. This is popular for celebrations, weddings, and large gatherings. "
    },
     {
      "question": "Do you offer corporate catering for Petersburg businesses? ",
      "answer": "We provide professional corporate catering for meetings, conferences, and office lunches. Our service is reliable, timely, and designed for business needs."
    },
     {
      "question": "How early should I book catering in Petersburg? ",
      "answer": "We recommend booking as early as possible, especially for weekends and wedding seasons. Early booking ensures menu availability and preferred dates. "
    },
     {
      "question": "Do you offer private catering for small parties? ",
      "answer": "Yes, we offer private catering for family events and social gatherings. A minimum of 30 guests is required for private catering services. "
    },
  ];


  return (
    <InnerLocationDetails hero={hero} sections={sections} whyChooseUs={whyChooseUs} weddingCta={weddingCta} carousel={carousel} accordion={accordion} ></InnerLocationDetails>
  );
}

export const metadata: Metadata = {
  title: "Indian Food Catering in Petersburg, FL | Tabla Catering ",
  description:
    "Tabla Catering offers Indian food catering in Petersburg, FL for weddings, offices, events, and parties. Fresh, delicious, and perfect for any occasion.",
  keywords: [
    "Indian food catering Petersburg FL", 
    "Indian wedding catering Petersburg", 
    "corporate catering Petersburg FL", 
    "office lunch catering Petersburg", 
    "party catering Petersburg", 
    "Indian cuisine catering Petersburg", 
    "Tabla Catering Petersburg FL", 
    "fresh Indian catering", 
    "event catering Petersburg", 
    "premium Indian catering" 
  ],
  alternates: {
    canonical: "https://www.tablacatering.com/locations/indian-catering-petersburg",
  },
  openGraph: {
    title: "Indian Food Catering in Petersburg, FL | Tabla Catering ",
    description:
      "Tabla Catering offers Indian food catering in Petersburg, FL for weddings, offices, events, and parties. Fresh, delicious, and perfect for any occasion.",
    url: "https://www.tablacatering.com/locations/indian-catering-petersburg",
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

