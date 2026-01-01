import InnerLocationDetails from "@/_components/locationDetails/page";
import { Metadata } from "next";

export default async function CateringServicesColony() {

  const hero = {
    "title": "Catering Services in The Colony, TX",
    "breadcrumb": "Home / Catering Services in The Colony, TX",
    "images": {
      "mobile": "/shared/locations/colony/banner-768-by-400.webp",
      "tablet": "/shared/locations/colony/banner-1280-by-500.webp",
      "desktop": "/shared/locations/colony/banner-1920-by-800.webp"
    }
  };
  const sections = [
    {
       "sectionId": "",
      "title": "Top Catering Services in The Colony, TX for Every Occasion ",
      "text": [
        "In search of quality, tasty <strong>catering services in The Colony</strong> that will make every occasion a notch higher? Tabla Catering offers true Indian tastes, contemporary display, and professional service to any-sized celebration. Our food catering in The Colony specializes in small and large gatherings to satisfy your guests and make things easier in your planning. ",
        "We rank among the <a href='https://colony.tablacuisine.com/' target='_blank'  class='text-red-800 hover:underline'>top-rated catering services in The Colony,</a> focusing on North Indian, yet also offering South Indian dishes. Our specialty includes Indo-Chinese cuisine - alongside grilled options - all freshly made per request, customized to suit your occasion. Whether it’s a wedding or a corporate gathering - or simply a family get-together - we ensure everything runs seamlessly. Each event becomes flavorful, enjoyable without unnecessary fuss. "
      ],
      "image": "/shared/locations/colony/1-Top-Catering-Services-in-The-Colony-for-Every-Occasion.webp",
      "reverse": false,
      cta: {
        text: "Book Now",
         url: "",
           showFormModal: true
      },
    },
    {
       "sectionId": "",
      "title": "Why Choose Tabla for Catering in The Colony? ",
      "text": [
        "<a href='https://www.tablacatering.com/' target='_blank'  class='text-red-800 hover:underline'>Tabla Catering</a> is not just a meal, but the whole event. Families, businesses, and planners select us due to consistency, quality, and hospitality each and every time. ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Why we are unique among The Colony caterers:  </h3>",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Freshly made authentic Indian and fusion cuisines.   </li><li>Wedding menus, corporate menus, and personal menus.  </li><li>Professional on-site personnel to install, maintain, and clean.  </li><li>Small party and large group packages.  </li><li>Reliable and tasty catering service in The Colony.  </li></ul> ",
        "Our team takes care of the details so that you can enjoy your time at your event stress-free. "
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
      "title": "Wedding Catering in The Colony ",
      "text": [
        "Your wedding must have food that is memorable as the ceremony itself. Being professional wedding caterers in The Colony, we also take a close collaboration with couples in designing their menus to match culture, tradition, and taste. Our wedding catering services include, but are not limited to, elegant buffet tables, plated dinner spreads, festal grill spread, and multivenue wedding celebrations.  ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Custom menu planning </li><li>Dietary accommodations (vegetarian, vegan, halal, gluten-free) </li><li>Professional presentation and on-site service </li><li>Support for rehearsal dinners, cocktail parties, and receptions  </li></ul> ",
        "Each of the dishes encourages a memorable experience with your guests. "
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
      "title": "Corporate Catering Services in The Colony ",
      "text": [
        "Tabla provides smooth <strong>The Colony corporate catering</strong> from executive lunches to full-scale company events, which serve as productivity works and impress your clients.  ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Our services include customized dining plans in:  </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Team meetings and corporate lunches. </li><li>Conferences and training sessions. </li><li>Office parties and milestones. </li><li>Customer meetings and social events. </li></ul> ",
        "Our menus include buffet options along with boxed meals or grilled food setups - making us a top pick for events in The Colony.  "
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
      "title": "Private Catering & Small Gatherings in The Colony ",
      "text": [
        "Making your occasion unforgettable starts with our <a href='https://www.tablacatering.com/services/private-event-catering' target='_blank'  class='text-red-800 hover:underline'>private catering services.</a> No matter if it's a birthday, an anniversary, or simply friends meeting up at home, everything is covered smoothly. When the group is small, portions are adjusted perfectly - flavor meets simplicity, along with thoughtful touches throughout. ",
        "You decide the tone - relaxed or classy - we make all the immediate arrangements, catering, and staging so you can concentrate on your attendees. "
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
      "title": "Breakfast & Lunch Catering Packages in The Colony ",
      "text": [
        "Breakfast and <strong>lunch catering services in The Colony</strong> will keep our guests feeling fresh regardless of whether it is an early morning meeting or a midday event. Popular options include: ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Popular options include:  </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Breakfast buffets and light spreads  </li><li>Corporate lunch buffets </li><li>Individual meal packaging for offices  </li><li>Vegetarian and protein-forward selections </li></ul>",
        "The packages can be used in workplaces, schools, and daytime functions. "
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
      "title": "Customizable Catering Packages in The Colony  ",
      "text": [
        "Each occasion is unique, and your catering must be as well. With our completely customizable packages, you can: ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Choose cuisines and menu styles </li><li>Adjust spice levels and portions </li><li>Select buffet, plated, or family-style service </li><li>Accommodate all dietary needs  </li></ul>",
        "This flexibility is why clients trust us as one of the most reliable <strong>catering companies in The Colony. </strong>"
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
      "title": "Grill Catering Menu in The Colony  ",
      "text": [
        "Looking for something hearty with great flavor? Our barbecue catering offers fresh, flame-grilled classics - perfect for backyard gatherings, special occasions, or relaxed get-togethers. ",
        "A common pick for birthdays or company gatherings - also great for weekend get-togethers needing bold taste and lasting impression. "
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
      "title": "Let Tabla Cater Your Next Event in The Colony  ",
      "text": [
        "Tabla Catering delivers great food with thoughtful service - for weddings, business gatherings, or personal parties. If you need reliable <strong>catering in The Colony,</strong> our team stands ready to help plan an occasion your guests will remember.  ",
        "Ask for a quote and get Tabla Catering to make your next event truly superior. "
      ],
      "image": "/shared/locations/colony/9-Let-Tabla-Cater-Your-Next-Event-in-The-Colony.webp",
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
      "question": "What catering services do you offer in The Colony, TX?  ",
      "answer": "Our services include wedding catering, corporate catering, private parties catering, breakfast and lunch catering, grill catering, and tailor-made event menus in The Colony. "
    },
    {
      "question": "Can I customize my catering menu? ",
      "answer": "Yes. Our menus are all adjustable according to the size of the event, cuisine, dietary requirements, and style of service. "
    },
    {
      "question": "Do you offer breakfast and lunch catering in The Colony?  ",
      "answer": "Absolutely. We offer breakfast spreads, buffet lunches, and office-friendly lunch programmes at meetings and functions.  "
    },
    {
      "question": "Do you have grill catering services in The Colony? ",
      "answer": "Yes. The grill menu is best suited to the outdoor special events, parties, and celebrations requiring bold crowd-appealing flavors.  "
    },
    {
      "question": "Do you offer corporate catering for The Colony Business? ",
      "answer": "Yes. We cater to both small-scale special events, like office lunches, and big company projects, like events with high levels of professionalism and reliability. "
    },
    {
      "question": "How early should I book catering in The Colony?  ",
      "answer": "We suggest making a reservation for at least 2- 4 weeks. Larger occasions like weddings might require faster bookings to ensure that they are available.  "
    },
    {
      "question": "Do you offer private catering for small parties? ",
      "answer": "Yes. Our small party catering services are ideal for home events, family gatherings, and intimate celebrations.  "
    },
  ];


  return (
    <InnerLocationDetails hero={hero} sections={sections} whyChooseUs={whyChooseUs} weddingCta={weddingCta} carousel={carousel} accordion={accordion} ></InnerLocationDetails>
  );
}

export const metadata: Metadata = {
  title: "Premium Catering Services in The Colony, TX | Tabla Indian Catering ",
  description:
    " Enjoy premium catering services in The Colony, TX with Tabla Catering. From weddings to corporate events and private parties, we deliver fresh flavors and seamless service. ",
  keywords: [
    "catering The Colony", 
    "catering The Colony", 
    "caterers in The Colony", 
    "catering companies in  The Colony", 
    "food catering  The Colony", 
    "catering service  The Colony", 
    "The Colony corporate catering", 
    "small party catering  The Colony", 
    "The Colony grill catering menu", 
    "private catering services", 
    "lunch catering  The Colony", 
    "breakfast catering", 
    "wedding caterers in  The Colony" 
  ],
  alternates: {
    canonical: "https://www.tablacatering.com/locations/catering-services-the-colony",
  },
  openGraph: {
    title: "Premium Catering Services in The Colony, TX | Tabla Indian Catering ",
    description:
      " Enjoy premium catering services in The Colony, TX with Tabla Catering. From weddings to corporate events and private parties, we deliver fresh flavors and seamless service. ",
    url: "https://www.tablacatering.com/locations/catering-services-the-colony",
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

