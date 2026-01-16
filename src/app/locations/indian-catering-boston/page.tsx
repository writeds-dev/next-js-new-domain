import InnerLocationDetails from "@/_components/locationDetails/page";
import { Metadata } from "next";

export default async function CateringServicesBostan() {

  const hero = {
    "title": "Indian Catering in Boston, MA",
    "breadcrumb": "Home / Indian Catering in Boston, MA",
    "images": {
      "mobile": "/shared/locations/colony/banner-768-by-400.webp",
      "tablet": "/shared/locations/colony/banner-1280-by-500.webp",
      "desktop": "/shared/locations/colony/banner-1920-by-800.webp"
    }
  };
  const sections = [
    {
       "sectionId": "",
      "title": "Indian Catering in Boston, MA",
      "text": [
        "Looking for reliable, modern, and flavorful Indian catering in Boston that fits today’s fast-moving events and professional gatherings? Welcome to Tabla, where authentic Indian cuisine meets efficient service, stylish presentation, and menus designed for both intimate groups and large celebrations.",
        "As one of the most trusted Indian caterers in Boston, we bring together bold flavors, regional specialties, and seamless execution for weddings, corporate events, private parties, and everything in between. Whether you need Indian food catering in Boston for a business lunch, a festive wedding, or a family milestone, Tabla delivers quality you can taste and service you can trust. ",
        "From classic North Indian favorites to South Indian catering, Gujarati catering, and crowd-pleasing Indo-Chinese catering, our team creates experiences that feel effortless for hosts and unforgettable for guests. "
      ],
      "image": "/shared/locations/colony/4-Corporate-Catering-Services-in-The-Colony.webp",
      "reverse": false,
      cta: {
        text: "Book Now",
         url: "",
           showFormModal: true
      },
    },
    {
       "sectionId": "",
      "title": "Top Indian Catering Services in Boston, MA for Every Occasion ",
      "text": [
        "Boston is a city of culture, business, and celebration, and your food should match the moment. ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Our catering services are designed to adapt to every type of gathering: </h3>",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Elegant weddings and pre-wedding functions </li><li>Corporate meetings and conferences </li><li>Private birthdays and anniversaries </li><li>Cultural and religious events</li><li>University and office lunch catering </li></ul> ",
        "With professional coordination, punctual delivery, and flexible menu options, Tabla has become a preferred name among Boston Indian caterers and event planners alike. "
      ],
      "image": "/shared/locations/colony/2-Why-Choose-Tabla-for-Catering-in-The-Colony.webp",
      "reverse": true,
      cta: {
       text: "",
        url: "",
      },
    },
    {
       "sectionId": "",
      "title": "Why Choose Tabla for Indian Catering in Boston? ",
      "text": [
        "At Tabla, catering is not an add-on. It is a specialty.  ",
         "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>What sets us apart from other Indian restaurant catering services in Boston: </h3>",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Authentic recipes prepared by experienced Indian chefs </li><li>Multi-regional menus including North Indian, South Indian, Gujarati, and Indo-Chinese </li><li>Clean, modern presentation suitable for professional events </li><li>Scalable service from 30 guests to several hundred </li><li>Dedicated coordination and on-time delivery </li><li>Custom menus for dietary needs and preferences </li></ul> ",
        "We combine the heart of traditional cooking with the speed and precision of a modern catering operation. "
      ],
      "image": "/shared/locations/colony/3-Wedding-Catering-in-The-Colony.webp",
      "reverse": false,
      cta: {
        text: "",
         url: "",
      },
    },
    {
       "sectionId": "",
      "title": "Wedding Catering in Boston by Expert Indian Chefs ",
      "text": [
        "Your wedding deserves food that guests remember long after the last song ends. ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Our Indian wedding catering in Boston, MA covers every celebration, including: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Mehndi and Sangeet nights </li><li>Wedding ceremonies </li><li>Receptions </li><li>Post-wedding brunches  </li></ul> ",
        "We offer traditional Indian spreads, regional specialties, live grill stations, and fusion menus tailored to your theme and guest profile. From elegant plating to large-scale buffet setups, our team ensures your <a href='https://www.tablacatering.com/services/wedding-catering-service' target='_blank'  class='text-red-800 hover:underline'>wedding catering</a> is seamless, flavorful, and stress-free. "
      ],
      "image": "/shared/locations/colony/1-Top-Catering-Services-in-The-Colony-for-Every-Occasion.webp",
      "reverse": true,
      cta: {
        text: "Explore Packages",
        downloadMenu: "https://www.tablacatering.com/shared/Tabla-Convention-Corporate.pdf",
          templateType: "wedding",
        subject: "Your Tabla Wedding & Event Venues in Orlando, FL"
      },
    },
    {
       "sectionId": "",
      "title": "Corporate Catering Services in Boston ",
      "text": [
        "Professional events require food that impresses without slowing things down. ",
         "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Our corporate caterers in Boston team supports:</h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Office lunches </li><li>Client meetings </li><li>Conferences  </li><li>Training sessions </li><li>Product launches </li></ul> ",
        "With efficient setup, punctual delivery, and balanced menus that appeal to diverse teams, we help businesses elevate their events with reliable <a href='https://www.tablacatering.com/' target='_blank'  class='text-red-800 hover:underline'>Indian cuisine catering</a> that feels both comforting and refined. "
      ],
      "image": "/shared/locations/colony/5-Private-Catering-&-Small-Gatherings-in-The-Colony.webp",
      "reverse": false,
      cta: {
        text: "",
         url: "",
      },
    },
    {
       "sectionId": "",
      "title": "Private Catering & Small Gatherings in Boston ",
      "text": [
        "Hosting a celebration at home or a private venue? ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Our private catering services are perfect for: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Birthday parties </li><li>Anniversary dinners </li><li>Baby showers </li><li>Family gatherings </li><li>Cultural functions </li></ul>",
        "We manage food planning, portion sizing, and menu balance so you can focus on enjoying time with your guests. "
      ],
      "image": "/shared/locations/colony/6-Breakfast-&-Lunch-Catering-Packages-in-The-Colony.webp",
      "reverse": true,
      cta: {
        text: "",
         url: "",
      },
    },
    {
       "sectionId": "",
      "title": "Indian Breakfast & Lunch Catering Packages in Boston ",
      "text": [
        "Early events deserve just as much attention as evening ones. ",
         "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Our Indian lunch catering and breakfast packages are popular for: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Corporate morning meetings </li><li>University events </li><li>Religious gatherings </li><li>Community functions </li></ul>",
        "Options range from light South Indian breakfasts to hearty North Indian lunch spreads, always prepared fresh and served hot. "
      ],
      "image": "/shared/locations/colony/7-Customizable-Catering-Packages-in-The-Colony.webp",
      "reverse": false,
      cta: {
        text: "",
         url: "",
      },
    },
     {
       "sectionId": "",
      "title": "Customizable Catering Packages in Boston",
      "text": [
        "No two events are the same. Your catering should not be either. ",
          "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Our packages can be customized based on: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Guest count </li><li>Event type </li><li>Regional cuisine preference </li><li>Spice levels </li><li>Vegetarian and non-vegetarian ratios </li><li>Dietary requirements </li></ul>",
        "Whether you need a compact menu or a full multi-course spread, we design catering that fits your vision and budget. "
      ],
      "image": "/shared/locations/colony/8-Grill-Catering-Menu-in-The-Colony.webp",
      "reverse": false,
      cta: {
        text: "",
         url: "",
      },
    },
       {
       "sectionId": "",
      "title": "Grill Catering Menu in Boston  ",
      "text": [
        "Our grill station is a guest favorite. ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>We offer live and prepared grill menus featuring: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Tandoori chicken </li><li>Paneer tikka </li><li>Seekh kebabs </li><li>Vegetable skewers </li><li>Fusion Indo-Chinese grilled appetizers </li></ul>",
        "These dishes bring aroma, excitement, and visual appeal to weddings, corporate events, and private celebrations.  "
      ],
      "image": "/shared/locations/colony/9-Let-Tabla-Cater-Your-Next-Event-in-The-Colony.webp",
      "reverse": false,
      cta: {
        text: "",
         url: "",
      },
    },
     {
       "sectionId": "",
      "title": "Let Tabla Cater Your Next Event in Boston ",
      "text": [
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>When you choose Tabla, you are choosing: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Experience </li><li>Consistency </li><li>Authentic flavor </li><li>Modern service standards </li></ul>",
        "From intimate gatherings to grand weddings, our team ensures your event is remembered for all the right reasons. ",
        "If you are searching for dependable, premium <strong>Indian catering in Boston,</strong> your table is already set with us. "
      ],
      "image": "/shared/locations/miami/Full-Catering-Services-for-Every-Occasion-in-Miami.webp",
      "reverse": false,
      cta: {
        text: "",
         url: "",
      },
    }
  ];
  const whyChooseUs = {
    "image": "/shared/locations/colony/Why-Choose-Tabla-Food-Catering.webp",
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
      "left": "/shared/locations/colony/lets-make-small1.webp",
      "overlay": "/shared/locations/colony/lets-make-small2.webp"
    }
  };
  const carousel = {
    "slides": [
      "/shared/locations/colony/lets-make-large1.webp",
      "/shared/locations/colony/lets-make-large2.webp",
      "/shared/locations/colony/lets-make-large3.webp"
    ]
  };
  const accordion = [
    {
      "question": "What catering services do you offer in Boston, MA?",
      "answer": "We provide full Indian catering for weddings, corporate events, private parties, cultural gatherings, breakfast meetings, and lunch events, including buffet service, packaged meals, and grill menus. "
    },
    {
      "question": "What is the minimum number of guests required for Tabla catering? ",
      "answer": "Our catering services start at a minimum of 30 guests, allowing us to maintain quality, consistency, and proper service standards. "
    },
    {
      "question": "Do you offer North Indian catering? ",
      "answer": "Yes. We offer a complete North Indian menu including curries, biryanis, breads, appetizers, and traditional desserts."
    },
    {
      "question": "Do you provide South Indian catering services? ",
      "answer": "Absolutely. Our South Indian catering includes dishes like dosa, idli, vada, sambar, coconut chutney, and regional rice specialties. "
    },
    {
      "question": "Do you offer kebab catering? ",
      "answer": "Yes. Our grill and kebab menu features chicken, lamb, paneer, and vegetable options, ideal for weddings and corporate events. "
    },
    {
      "question": "What is Indian fusion catering?  ",
      "answer": "Indian fusion catering blends traditional flavors with modern styles, including Indo-Chinese dishes, contemporary appetizers, and creative plating. "
    },
    {
      "question": "Do you offer Gujarati catering services? ",
      "answer": "Yes. We provide authentic Gujarati menus featuring sweet, savory, and traditional regional dishes upon request. "
    },
      {
      "question": "Do you offer live food stations for Sangeet or wedding events? ",
      "answer": "Yes. Live grill and chaat stations are available for weddings, Sangeet nights, and receptions. "
    },
      {
      "question": "Can you cater for Indian regional wedding lunches? ",
      "answer": "We regularly cater regional wedding lunches and can tailor menus to North Indian, South Indian, Gujarati, or mixed traditions. "
    },
      {
      "question": "Can I customize my catering menu? ",
      "answer": "Of course. All menus are customizable based on guest count, preferences, dietary needs, and event type. "
    },
     {
      "question": "Do you offer breakfast and lunch catering in Boston? ",
      "answer": "Yes. We provide dedicated breakfast and lunch catering packages for offices, universities, and community events. "
    },
     {
      "question": "Do you have grill catering services in Boston? ",
      "answer": "Yes. Our grill catering menu is one of our most popular offerings for both private and large-scale events."
    },
     {
      "question": "Do you offer corporate catering for Boston businesses? ",
      "answer": "We specialize in corporate catering for meetings, conferences, and office events across Boston. "
    },
     {
      "question": "How early should I book catering in Boston? ",
      "answer": "We recommend booking at least 2–3 weeks in advance, especially during peak wedding and holiday seasons. "
    },
     {
      "question": "Do you offer private catering for small parties?",
      "answer": "Yes. We cater for private events starting from 30 guests with fully customized menus and service options. "
    },
  ];


  return (
    <InnerLocationDetails hero={hero} sections={sections} whyChooseUs={whyChooseUs} weddingCta={weddingCta} carousel={carousel} accordion={accordion} ></InnerLocationDetails>
  );
}

export const metadata: Metadata = {
  title: "Authentic Indian Catering in Boston, MA | Indian Wedding Caterers ",
  description:
    "Experience authentic Indian catering in Boston, MA with Tabla Catering, expert Indian wedding caterers offering delicious cuisine for weddings and special events. ",
  keywords: [
    "authentic Indian catering Boston MA", 
    "Indian wedding caterers Boston", 
    "Indian catering services Boston", 
    "Indian wedding catering Boston MA", 
    "Tabla Catering Boston", 
    "Indian food catering Boston", 
    "wedding caterers Boston MA", 
    "South Asian wedding catering Boston", 
    "Indian event catering Boston", 
    "best Indian caterers Boston" 
  ],
  alternates: {
    canonical: "https://www.tablacatering.com/locations/indian-catering-boston",
  },
  openGraph: {
    title: "Authentic Indian Catering in Boston, MA | Indian Wedding Caterers ",
    description:
      "Experience authentic Indian catering in Boston, MA with Tabla Catering, expert Indian wedding caterers offering delicious cuisine for weddings and special events. ",
    url: "https://www.tablacatering.com/locations/indian-catering-boston",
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

