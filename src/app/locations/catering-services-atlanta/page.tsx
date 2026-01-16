import InnerLocationDetails from "@/_components/locationDetails/page";
import { Metadata } from "next";

export default async function CateringServicesAtlanta() {
  const hero = {
    "title": "Indian Catering in Atlanta, GA ",
    "breadcrumb": "Home / Indian Catering in Atlanta, GA ",
    "images": {
      "mobile": "/shared/locations/miami/banner-768-by-400.webp",
      "tablet": "/shared/locations/miami/banner-1280-by-500.webp",
      "desktop": "/shared/locations/miami/banner-1920-by-800.webp"
    }
  };
  const sections = [
    {
      "sectionId": "",
      "title": "Indian Catering in Atlanta, GA ",
      "text": [
        "If you’re searching for reliable and flavorful Indian catering in Atlanta, Tabla Catering delivers restaurant-quality cuisine with polished service for every type of event. From intimate gatherings to grand celebrations, our Indian food catering in Atlanta is designed to impress guests and make hosting effortless. ",
        "When you are looking to find an <a href='https://www.tablacatering.com/' target='_blank' class='text-red-800 hover:underline'>Indian catering company </a> serious and tasty in Atlanta, you can turn to Tabla Catering, which offers delicious dishes and courtesy on any occasion at the level of a restaurant. Whether in small parties or larger events, our catering services present guests with a memorable experience and make hosting a hassle-free experience. "
      ],
      "image": "/shared/locations/miami/Corporate-Catering-&-Brunch-Services-in-Miami.webp",
      "reverse": false,
      cta: {
        text: "Book Now",
        url: "",
        showFormModal: true
      },
    },
    {
      "sectionId": "",
      "title": "Why Choose Tabla for Indian Catering in Atlanta?",
      "text": [
        "Tabla Catering is known for consistency, quality, and flavor. Our team of expert chefs and coordinators ensures that every event receives the same care as a fine-dining experience. ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Why Atlanta chose Tabla: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Freshly prepared authentic Indian cuisine </li><li>North Indian, South Indian, Gujarati & Indo-Chinese options  </li><li>Custom menus for all event sizes </li> <li>Professional delivery and setup  </li><li>Trusted Indian restaurant catering brand </li></ul> ",
        "From weddings to business events, Tabla brings confidence to your table. "
      ],
      "image": "/shared/locations/miami/Why-Miami-Chooses-Tabla-Catering.webp",
      "reverse": true,
      cta: {
        text: "",
        url: ""
      },
    },
    {
      "sectionId": "",
      "title": "Wedding Catering in Atlanta by Expert Indian Chefs ",
      "text": [
        "Indian wedding catering in Atlanta requires experience, scale, and cultural understanding—and Tabla delivers all three. From Sangeet and Mehndi to ceremony lunches and grand receptions, our chefs curate menus that honor tradition and delight every guest. ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>We offer:  </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>North Indian wedding menus </li><li>South Indian wedding lunches </li><li>Gujarati and regional specialties </li> <li>Live food stations & grill setups</li><li>Elegant buffet and plated options </li></ul> ",
        "Your wedding deserves flavor, beauty, and flawless service—Tabla handles it all. "
      ],
      "image": "/shared/locations/miami/Wedding-&-Celebration-Catering-in-Miami.webp",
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
      "title": "Corporate Catering Services in Atlanta",
      "text": [
        "Looking for dependable corporate caterers in Atlanta? Tabla provides Indian catering services for meetings, trainings, conferences, and office celebrations. ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Perfect for:  </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Office lunches </li><li>Board meetings </li><li>Conferences </li> <li>Holiday parties </li><li>Team celebrations </li></ul> ",
        "Our Indian lunch catering in Atlanta offers flavorful, filling meals that keep teams happy and energized. "
      ],
      "image": "/shared/locations/miami/Full-Catering-Services-for-Every-Occasion-in-Miami.webp",
      "reverse": true,
      cta: {
        text: "",
        url: ""
      },
    },
    {
      "sectionId": "",
      "title": "Private Catering & Small Gatherings in Atlanta ",
      "text": [
        "From birthdays and anniversaries to house parties and cultural events, Tabla offers private catering services in Atlanta that feel personal and polished. ",
        "Whether it’s 30 guests or 300, our Indian cuisine catering is tailored to your occasion, taste, and budget—without compromising quality. "
      ],
      "image": "/shared/locations/miami/Private-Parties-&-Small-Gatherings-in-Miami.webp",
      "reverse": false,
      cta: {
        text: "",
        url: ""
      },
    },
    {
      "sectionId": "",
      "title": "Indian Breakfast & Lunch Catering Packages in Atlanta ",
      "text": [
        "Start your event right with Indian breakfast catering or host a stress-free lunch with our curated catering packages. ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Popular options include: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>South Indian breakfast (idli, dosa, vada, chutneys) </li><li>North Indian lunch spreads </li><li>Vegetarian and non-vegetarian combos </li><li>Light corporate lunch packages </li></ul> ",
        "Perfect for schools, offices, temples, and community events."
      ],
      "image": "/shared/locations/miami/Breakfast-&-Lunch-Catering-Packages-in-Miami.webp",
      "reverse": true,
      cta: {
        text: "",
        url: ""
      },
    },
    {
      "sectionId": "",
      "title": "Customizable Catering Packages in Atlanta ",
      "text": [
        "Every event is different—and your menu should be too.  ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Tabla offers fully customizable catering packages in Atlanta so you can choose: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Cuisine style (North Indian, South Indian, Gujarati, Indo-Chinese) </li><li>Spice level and dietary preferences </li><li>Guest count and service style </li><li>Budget-friendly or premium menus </li></ul> ",
        "Your vision, your menu—crafted by Tabla. "
      ],
      "image": "/shared/locations/miami/Customised-catering-Menu.webp",
      "reverse": false,
      cta: {
        text: "",
        url: ""
      },
    },
      {
      "sectionId": "",
      "title": "Grill Catering Menu in Atlanta ",
      "text": [
        "Our grill catering in Atlanta brings live tandoor-style flavors to your event. Perfect for weddings, outdoor parties, and celebrations that need extra excitement. ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Grill favorites include:</h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Tandoori chicken </li><li>Seekh kebabs </li><li>Paneer tikka </li><li>Fish and lamb grills </li></ul> ",
        "Smoky aromas, bold flavors, and unforgettable experiences. "
      ],
      "image": "/shared/locations/schaumburg/3-Wedding-Catering-in-Schaumburg.webp",
      "reverse": false,
      cta: {
        text: "",
        url: ""
      },
    }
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
  const carousel = {
    "slides": [
      "/shared/locations/miami/lets-make-large1.webp",
      "/shared/locations/miami/lets-make-large2.webp",
      "/shared/locations/miami/lets-make-large3.webp"
    ]
  };
  const weddingCta = {
    "overlayTitle": "Let Tabla Cater Your Next Event in Atlanta ",
    "overlayText": [
      "If you’re looking for Indian food catering in Atlanta that’s professional, flavorful, and stress-free, Tabla Catering is your answer. From weddings and <a href='https://www.tablacatering.com/services/corporate-event-catering' class='font-semibold underline'>corporate events</a> to private parties and cultural celebrations, we bring authentic Indian cuisine and premium service to every table. "
    ],
    "images": {
      "left": "/shared/locations/miami/lets-make-small1.webp",
      "overlay": "/shared/locations/miami/lets-make-small2.webp"
    }
  };
  const accordion = [
    {
      "question": "What catering services do you offer in Atlanta? ",
      "answer": "We offer full-service Indian catering in Atlanta, including weddings, corporate events, private parties, cultural events, breakfast, lunch, dinner, and grill catering with customizable menus. "
    },
    {
      "question": "What is the minimum number of guests required for Tabla catering? ",
      "answer": "Our minimum catering size is 30 guests. This allows us to maintain quality, consistency, and professional service for every event. "
    },
    {
      "question": "Do you offer North Indian catering? ",
      "answer": "Yes, we specialize in North Indian catering with favorites like butter chicken, paneer dishes, dal, biryani, naan, and rich curries. "
    },
    {
      "question": "Do you provide South Indian catering services? ",
      "answer": "Absolutely. We offer South Indian catering in Atlanta, including idli, dosa, vada, sambhar, coconut chutney, and traditional meals. "
    },
    {
      "question": "Do you offer kebab catering? ",
      "answer": "Yes. Our kebab and grill catering includes tandoori chicken, seekh kebabs, paneer tikka, lamb grills, and more. "
    },
    {
      "question": "What is Indian fusion catering? ",
      "answer": "Indian fusion catering blends traditional Indian flavors with modern or global influences, like Indo-Chinese dishes and contemporary plating styles.  "
    },
    {
      "question": "Do you offer Gujarati catering services? ",
      "answer": "Yes, we provide Gujarati catering with traditional vegetarian dishes, festive menus, and regional specialties. "
    },
    {
      "question": "Do you offer live food stations for Sangeet or wedding events?",
      "answer": "Yes. We offer live stations for weddings and Sangeet events, including chaat counters, grill stations, dosa stations, and dessert bars. "
    },
    {
      "question": "Can you cater for Indian regional wedding lunches?",
      "answer": "Yes. We customize menus for North Indian, South Indian, Gujarati, Punjabi, and regional-style wedding lunches and dinners. "
    },
    {
      "question": "Can I customize my catering menu? ",
      "answer": "Yes. Every Tabla catering menu in Atlanta is customizable based on taste, spice level, dietary needs, guest count, and budget. "
    },
    {
      "question": "Do you offer breakfast and lunch catering in Atlanta? ",
      "answer": "Yes. We provide Indian breakfast catering and lunch catering for offices, schools, temples, and private events. "
    },
    {
      "question": "Do you have grill catering services in Atlanta? ",
      "answer": "Yes. Our grill catering service includes live tandoor setups and grilled Indian specialties for outdoor and large-scale events. "
    },
    {
      "question": "Do you offer corporate catering for Atlanta businesses? ",
      "answer": "Yes. We are trusted corporate caterers in Atlanta, serving meetings, conferences, team lunches, and business events.  "
    },
    {
      "question": "How early should I book catering in Atlanta? ",
      "answer": "We recommend booking at least 2–4 weeks in advance. For weddings and large events, earlier is always better.  "
    },
    {
      "question": "Do you offer private catering for small parties? ",
      "answer": "Yes. We provide private catering services in Atlanta for birthdays, anniversaries, family gatherings, and cultural events. "
    },
  ];

  return (
    <InnerLocationDetails hero={hero} sections={sections} whyChooseUs={whyChooseUs} weddingCta={weddingCta} carousel={carousel} accordion={accordion}></InnerLocationDetails>
  );
}


export const metadata: Metadata = {
  title: "Authentic Indian Catering in Atlanta, GA | Indian Wedding Caterers ",
  description:
    "",
  keywords: [
   "authentic Indian catering Atlanta GA", 
   "Indian wedding caterers Atlanta", 
   "Indian catering services Atlanta", 
   "Indian wedding catering Atlanta GA", 
   "Tabla Catering Atlanta", 
   "Indian food catering Atlanta", 
   "South Asian wedding catering Atlanta", 
   "event catering Atlanta GA", 
   "best Indian caterers Atlanta" 
  ],
  alternates: {
    canonical: "https://www.tablacatering.com/locations/catering-services-atlanta",
  },
  openGraph: {
    title: "Authentic Indian Catering in Atlanta, GA | Indian Wedding Caterers ",
    description:
      "",
    url: "https://www.tablacatering.com/locations/catering-services-atlanta",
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
