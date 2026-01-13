import InnerLocationDetails from "@/_components/locationDetails/page";
import { Metadata } from "next";

export default async function CateringServicesFortWorth() {

  const hero = {
    "title": "Catering Services in Fort Worth, TX",
    "breadcrumb": "Home / Catering Services in Fort Worth, TX",
    "images": {
      "mobile": "/shared/locations/colony/banner-768-by-400.webp",
      "tablet": "/shared/locations/colony/banner-1280-by-500.webp",
      "desktop": "/shared/locations/colony/banner-1920-by-800.webp"
    }
  };
  const sections = [
    {
       "sectionId": "",
      "title": "Top Indian Catering Services in Fort Worth, TX for Every Occasion",
      "text": [
        "When it comes to Fort Worth Indian catering, hosts want more than just food — they want reliability, flexibility, and flavors guests remember. Tabla delivers <strong>Indian food catering</strong> that blends authentic recipes with polished execution, making events effortless and elevated. ",
        "Whether you’re planning a wedding, corporate gathering, brunch, or private celebration, Tabla Indian catering in Fort Worth, TX, offers full-service solutions designed around your event’s needs. From intimate gatherings to large-scale celebrations, our team brings thoughtful planning, bold flavors, and seamless service to every table. "
      ],
      "image": "/shared/locations/colony/2-Why-Choose-Tabla-for-Catering-in-The-Colony.webp",
      "reverse": false,
      cta: {
        text: "Book Now",
         url: "",
           showFormModal: true
      },
    },
    {
       "sectionId": "",
      "title": "Why Choose Tabla for Indian Catering in Fort Worth?",
      "text": [
        "Tabla isn’t just a catering company — we’re an extension of the <a href='https://www.tablacuisine.com/' target='_blank'  class='text-red-800 hover:underline'>Tabla Indian restaurant</a> experience, trusted by hosts who value quality and consistency. ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>What sets Tabla apart for Indian catering in Fort Worth: </h3>",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Authentic Indian cuisine prepared by experienced chefs </li><li>Full catering services with professional coordination </li><li>Scalable menus for small to large events </li><li>Clear communication and dependable timelines </li><li>Vegetarian, non-vegetarian, and mixed menu options </li><li>Customizable catering packages tailored to your event </li></ul> ",
        "From the first inquiry to the final plate served, our team ensures your event feels smooth, organized, and memorable. "
      ],
      "image": "/shared/locations/colony/1-Top-Catering-Services-in-The-Colony-for-Every-Occasion.webp",
      "reverse": true,
      cta: {
       text: "",
        url: "",
      },
    },
    {
       "sectionId": "",
      "title": "Indian Wedding Catering in Fort Worth by Expert Indian Chefs ",
      "text": [
        "Your wedding deserves food that reflects celebration, tradition, and care. Tabla provides wedding catering in Fort Worth with menus crafted to honor cultural traditions while delighting diverse guest lists. ",
          "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>We cater: </h3>",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Wedding ceremonies & receptions </li><li>Sangeet, Mehndi & pre-wedding events </li><li>Engagement parties & rehearsal dinners </li></ul> ",
        "Our chefs specialize in creating rich, crowd-pleasing menus featuring signature curries, tandoor-grilled dishes, biryanis, and elegant accompaniments. Every dish is thoughtfully presented, balanced in flavor, and served with precision — so your celebration flows beautifully from start to finish. "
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
      "title": "Corporate Catering Services in Fort Worth ",
      "text": [
        "Looking for reliable  <a href='https://www.tablacatering.com/' target='_blank' class='text-red-800 hover:underline'>Indian food catering</a> for your business? Tabla offers professional corporate catering services in Fort Worth designed for meetings, training, team lunches, and corporate events. ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Perfect for: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Office lunches & board meetings </li><li>Client presentations </li><li>Company celebrations</li><li>Conferences & networking events </li></ul> ",
        "Our corporate catering solutions are punctual, polished, and easy to manage — delivering flavorful meals that keep teams energized without disrupting schedules. "
      ],
      "image": "/shared/locations/colony/4-Corporate-Catering-Services-in-The-Colony.webp",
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
      "title": "Private Catering & Small Gatherings in Fort Worth ",
      "text": [
        "From birthdays to anniversaries, family milestones to home celebrations, Tabla provides private catering services that feel personal and stress-free. ",
           "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Ideal for: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Birthday parties </li><li>Family gatherings </li><li>House parties </li><li>Intimate celebrations </li></ul> ",
        "We handle the food so you can focus on your guests. Each menu is curated to match your group size, preferences, and event style — ensuring every guest leaves satisfied."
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
      "title": "Breakfast & Lunch Catering Packages in Fort Worth ",
      "text": [
        "Start your event on a flavorful note with Indian breakfast catering in Fort Worth or energize your afternoon with Indian brunch catering and lunch options. ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Our breakfast and lunch catering packages are perfect for: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Morning meetings </li><li>Corporate brunches </li><li>Community events</li><li>Daytime celebrations </li></ul>",
        "Choose from comforting classics, lighter options, and balanced meals designed to serve well, travel efficiently, and impress without excess. "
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
      "title": "Customizable Catering Packages in Fort Worth",
      "text": [
        "No two events are alike — and neither are our menus. Tabla offers customizable catering packages built around your vision. ",
         "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>You can tailor: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Menu selections </li><li>Portion sizes </li><li>Dietary preferences </li><li>Event scale & service style </li></ul>",
        "Whether you’re planning a formal celebration or a casual gathering, our catering team works closely with you to create a menu that fits your occasion perfectly. "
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
      "title": "Grill Catering Menu in Fort Worth ",
      "text": [
        "Add a bold, smoky touch to your event with Tabla’s <strong>grill catering menu in Fort Worth.</strong> Our grill selections feature expertly marinated proteins and vegetables cooked to perfection. ",
         "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Expect: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Tandoor-style grilled dishes </li><li>Robust spices and balanced heat </li><li>Crowd-favorite grilled options </li></ul>",
        "This menu style is ideal for outdoor events, celebrations, and gatherings where flavor-forward dishes take center stage"
      ],
      "image": "/shared/locations/colony/8-Grill-Catering-Menu-in-The-Colony.webp",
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
    "overlayTitle": "Let Tabla Cater Your Next Event in Fort Worth ",
    "overlayText": [
      "From weddings and corporate events to brunches and private celebrations, Tabla delivers Indian catering services in Fort Worth, TX, with care, consistency, and culinary excellence. When you choose Tabla Indian catering, you’re choosing experience, professionalism, and flavors that bring people together. ",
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
      "question": "What Indian catering services do you offer in Fort Worth? ",
      "answer": "We provide full catering services, including weddings, corporate events, private gatherings, brunches, and breakfast catering. Our menus are flexible and designed to scale for events of all sizes. "
    },
    {
      "question": "Can I customize my catering menu? ",
      "answer": "Yes. All Tabla catering menus are customizable. Our team works with you to tailor dishes, portions, and selections based on your event type and guest preferences. "
    },
    {
      "question": "Do you offer breakfast and lunch catering in Fort Worth? ",
      "answer": "Absolutely. We offer breakfast catering, brunch catering, and lunch packages ideal for corporate meetings, daytime events, and celebrations. "
    },
    {
      "question": "Do you have grill catering services in Fort Worth? ",
      "answer": "Yes. Our grill catering menu features tandoor-style grilled dishes that add bold flavor and variety to events, especially outdoor or celebratory gatherings. "
    },
    {
      "question": "Do you offer corporate catering for Fort Worth businesses? ",
      "answer": "Yes. Tabla provides professional corporate catering services in Fort Worth for offices, meetings, conferences, and company events. "
    },
    {
      "question": "How early should I book catering in Fort Worth?",
      "answer": "We recommend booking as early as possible, especially for weddings and large events. Peak dates fill quickly to maintain quality and service standards. "
    },
    {
      "question": "Do you offer private catering for small parties? ",
      "answer": "Yes. Our private catering services are perfect for intimate gatherings, family celebrations, and home events, with menus scaled to your guest count. "
    },
      {
      "question": "What is the minimum number of guests required for Tabla catering? ",
      "answer": "Our catering service typically requires a minimum of 30 guests. This helps us maintain food quality and service standards for every event. "
    },
      {
      "question": " Do you offer North Indian catering? ",
      "answer": "Yes, we specialize in North Indian catering, including popular dishes like butter chicken, paneer curries, dal makhani, naan, and biryani. "
    },
      {
      "question": " Do you provide South Indian catering services? ",
      "answer": "Yes, Tabla offers South Indian catering with items such as dosa, idli, vada, sambhar, chutneys, and traditional South Indian meals. "
    },
      {
      "question": "Do you offer kebab catering? ",
      "answer": "Yes, we provide a dedicated kebab catering menu featuring veg and non-veg kebabs, tikkas, and grilled appetizers, perfect for receptions and cocktail events. "
    },
      {
      "question": " Do you offer Gujarati catering services? ",
      "answer": "Yes, we provide Gujarati catering with authentic flavors, including traditional vegetarian dishes and sweets, ideal for weddings and cultural events. "
    },
      {
      "question": "Can you cater for Indian regional wedding lunches? ",
      "answer": "Yes, we specialize in Indian regional wedding lunches, customized to regional tastes such as North Indian, South Indian, Gujarati, and fusion menus. "
    },
  ];


  return (
    <InnerLocationDetails hero={hero} sections={sections} whyChooseUs={whyChooseUs} weddingCta={weddingCta} carousel={carousel} accordion={accordion} ></InnerLocationDetails>
  );
}

export const metadata: Metadata = {
  title: "Indian Food Catering in Fort Worth, FL for Weddings, Breakfast & Events",
  description:
    "Indian food catering in Schaumburg, IL for weddings, breakfast, and special events. Authentic flavors, fresh ingredients, and customized menus.",
  keywords: [
    "Indian food catering in Fort Worth", 
    "Indian wedding catering", 
    "events catering", 
    "catering for small party", 
    "Indian breakfast catering", 
    "Private catering services"
  ],
  alternates: {
    canonical: "https://www.tablacatering.com/locations/indian-food-catering-fort-worth",
  },
  openGraph: {
    title: "Indian Food Catering in Fort Worth, FL for Weddings, Breakfast & Events",
    description:
      "Indian food catering in Schaumburg, IL for weddings, breakfast, and special events. Authentic flavors, fresh ingredients, and customized menus.",
    url: "https://www.tablacatering.com/locations/indian-food-catering-fort-worth",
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

