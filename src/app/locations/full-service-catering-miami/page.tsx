import InnerLocationDetails from "@/_components/locationDetails/page";
import { Metadata } from "next";

export default async function CateringServicesMiami() {
  const hero = {
    "title": "Catering Services in Miami",
    "breadcrumb": "Home / Catering Services in Miami",
    "images": {
      "mobile": "/shared/locations/miami/banner-768-by-400.webp",
      "tablet": "/shared/locations/miami/banner-1280-by-500.webp",
      "desktop": "/shared/locations/miami/banner-1920-by-800.webp"
    }
  };
  const sections = [
    {
      "sectionId": "",
      "title": "Catering Services for Every Occasion in Miami",
      "text": [
        "In search of the <strong>best catering services for events in Miami?</strong> Tabla Miami offers high-quality food and hospitality services at every event. It can be a wedding, a business party, or any other small event; our food catering around Miami, FL, is set to make your event stress-free and memorable. ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>What We Offer: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Catering services (Wedding Buffet) and plating.  </li><li>Miami corporate meeting and event catering.  </li><li>Breakfast catering, lunch catering, and brunch catering.  </li> <li>Birthday and anniversary <a href='https://tablacatering.com/services/private-event-catering' target='_blank' class='text-red-800 hover:underline'>private catering services. </a>  </li></ul> ",
        "We do the work, menu planning, configuration, staffing, and cleaning up: this way, you have time to enjoy your visitors, rather than worry.  ",
        "Call today to get a free Miami catering quote or visit our menu online. "
      ],
      "image": "/shared/locations/miami/Full-Catering-Services-for-Every-Occasion-in-Miami.webp",
      "reverse": false,
      cta: {
        text: "Book Now",
        url: "",
        showFormModal: true
      },
    },
    {
      "sectionId": "",
      "title": "Why Miami Chooses Tabla Catering ",
      "text": [
        "Tabla is a leading catering company that specializes in celebrations in Miami. Having 15+ years of experience, we can provide a perfect catering service to corporate events, luxury wedding catering with customized menus, and even simple <strong>small party catering in Miami.</strong> ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Here’s Why People Love Us:</h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Recommended by hundreds of local families, wedding planners & corporations. </li><li>Extended menus (Halal, vegetarian, vegan, Indo-Chinese menus). </li><li>Affordable lunch catering services, including delivery. </li> <li>Open pricing - no hidden facts. </li></ul> ",
        "We aim to make all our events eating experiences that guests will talk about. "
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
      "title": "Wedding & Celebration Catering in Miami ",
      "text": [
        "Ensure your special day is memorable with Tabla wedding catering packages, inclusive of buffet. We will customize everything, including appetizers and desserts and can serve plated or buffet food. ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Popular Options:   </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Wedding buffet catering at affordable prices.  </li><li>Live cooking stations at luxury wedding catering.  </li><li>Personalised menus to suit your theme and diet.  </li> <li>Clear rates so you are aware of what catering costs per head.  </li></ul> ",
        "<strong>Pro Tip:</strong> You should also consider booking your <a href='https://www.tablacatering.com/services/wedding-catering-service' target='_blank' class='text-red-800 hover:underline'>wedding catering</a> ahead of schedule, as the peak season gets occupied fast. "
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
      "title": "Corporate Catering & Brunch Services in Miami ",
      "text": [
        "Wow your team and clients with professional, time-sensitive, and delicious Miami corporate catering. ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Corporate Catering Includes: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Office and event breakfast catering services.  </li><li>Budget-friendly office dining - buffet or personal.  </li><li>Full service crew and rental equipment upon request.  </li> <li>Punctual delivery and installation of successful meetings.  </li></ul> ",
        "Whether it is a light office lunch or an extended conference, Tabla brings quality food that keeps everybody happy and productive. "
      ],
      "image": "/shared/locations/miami/Corporate-Catering-&-Brunch-Services-in-Miami.webp",
      "reverse": true,
      cta: {
        text: "",
        url: ""
      },
    },
    {
      "sectionId": "",
      "title": "Private Parties & Small Gatherings in Miami ",
      "text": [
        "Having a birthday, anniversary, or mini gathering?  <a href='https://www.tablacatering.com/' target='_blank' class='text-red-800 hover:underline'>Tabla Catering</a> provides small party catering, which is simple to reserve and entirely customizable. ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Perfect For: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Small dinner party catering with served plating. </li><li>Child-friendly menus and fun birthday catering. </li><li>Affordable family buffet options. </li> <li>Delivery and tray orders to small home gatherings. </li></ul> ",
        "We deliver our restaurant quality food directly to your party without the hassle. "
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
      "title": "Breakfast & Lunch Catering Packages in Miami ",
      "text": [
        "Have to feed your team or guests early morning?  <a href='https://www.tablacatering.com/' target='_blank' class='text-red-800 hover:underline'>Tabla Catering</a> provides breakfast catering at events and offices and lunch catering services to both small and large groups of people.  ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Menu Options: </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Healthy Vegetarian breakfast catering. </li><li>Indo-Chinese lunch party deals at offices. </li><li>Boxed lunch catering or buffet-style. </li><li>Delivery of affordable lunch catering packages. </li><li>Ideal when hosting a team meeting, training, or weekend brunch. </li></ul> ",
        "Perfect for team meetings, training sessions, and weekend brunches.  "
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
      "title": "Customizable Catering Packages  ",
      "text": [
        "Our catering packages are designed to be simple, transparent, and budget-friendly.",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Example Packages:  </h3> ",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li><strong>Silver ($40 per guest):</strong> 2 entrées, sides, dessert  </li><li><strong>Gold ($50 per guest):</strong> 3 entrées, starters, drinks  </li><li><strong>Platinum ($60 per guest):</strong> Premium entrées & live stations  </li></ul> ",
        "Place an order tray so that you can enjoy hassle-free and tasty catering!"
      ],
      "image": "/shared/locations/miami/Customised-catering-Menu.webp",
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
  const accordion = [
    {
      "question": "What are the best options for Indian Catering in Miami for weddings and events? ",
      "answer": "Tabla catering is among the best needs of Indian, Indo-Chinese as well as Halal menus with buffet or plated delivery of the Indian dishes; they serve at a wedding, corporate event, and also at a private party in Miami. "
    },
    {
      "question": "Which companies provide authentic Indian Food Catering in Miami with customizable menus?",
      "answer": "Tabla Miami also has a reputation for offering fully personalized Indian catering menus that derive from vegetarian, vegan, and regional cuisines, designed to your event theme and guest preferences. "
    },
    {
      "question": "How can I book Wedding Food Catering in Miami for a traditional Indian celebration? ",
      "answer": "Tabla Miami is bookable by requesting a free quote online or by calling their team. They provide tastings, custom menu planning, and complete wedding catering. "
    },
    {
      "question": "Why should you choose specialized Wedding Caterers in Miami for Indian functions? ",
      "answer": "Indian wedding caterers know the culture well, food preferences, and ethnic meal order - so no need to worry, with special Indian catering, you'll be in a full-fledged celebration. "
    },
    {
      "question": "Can business catering services in Miami include Indian cuisine for corporate events?",
      "answer": "Yes! Tabla provides a catering service to Indian business lunch, boxed meals, and buffets during corporate meetings, conferences, and an office celebration set up. "
    },
    {
      "question": "What are commercial catering services in Miami, and how do they differ from private catering? ",
      "answer": "Commercial catering works large events as conferences and galas, whereas private catering deals with small events such as birthdays or family dinners. "
    },
    {
      "question": "Which private catering services in Miami are best for small family gatherings or parties? ",
      "answer": "Tabla Miami deals in small party catering with a menu that is flexible, including appetizers and chaats, and complete buffet trays at birthdays and anniversaries. "
    },
    {
      "question": "How much does catering for weddings in Miami cost with an Indian menu? ",
      "answer": "Plat variety Wedding catering packages in Miami begin at $40 per person, priced according to the menu selections, service style, and number of guests. "
    },
    {
      "question": "Why are wedding buffet catering services popular for Indian weddings in Miami? ",
      "answer": "Buffet catering is ideal for large festive events with guests having a greater selection of Indian delicacies, live stations, and desserts. "
    },
    {
      "question": "Can lunch catering in Miami include Indian thali or vegetarian options? ",
      "answer": "Absolutely! Tabla provides catering services with thali-style lunch, a full vegetarian menu, and even a vegan menu on request. "
    },
    {
      "question": "What catering packages are available in Miami for Indian weddings and parties?",
      "answer": "Tabla provides packages with tiered options (Silver, Gold, Platinum) and customizable appetizers and mains, desserts, and live cooking stations to build around your event and budget. "
    },
    {
      "question": "Which catering companies in Miami provide breakfast catering with Indian dishes?",
      "answer": "Tabla Miami provides catering breakfast food in Miami that includes fresh meals such as dosas, idlis, parathas, and Indo-fusion breakfast platters. "
    },
    {
      "question": "Can private catering services in Miami handle intimate Haldi or Sangeet ceremonies? ",
      "answer": "Yes - Tabla drafts menus to serve pre-wedding functions such as Haldi and Sangeet, Snack and drinks bar stations, and presentation of festive foods. "
    },
    {
      "question": "What are the best small party catering options in Miami for authentic Indian food? ",
      "answer": "Tabla Miami small tray orders, buffets, and live chaat stations make the ideal house party, anniversary, and milestone refreshment. "
    },
    {
      "question": "Which Miami corporate catering companies serve Indian cuisine for business events?",
      "answer": "Tabla has become a fast favorite with Indian corporate catering, which serves hot lunch buffets, box lunches, and vegetarian dishes to office events.  "
    },
    {
      "question": "Why is food catering in Miami, FL, important for big occasions like anniversaries or receptions? ",
      "answer": "With professional catering, you get high-quality food, timetable service, and no stressful hosting, therefore you have time to celebrate with your population. "
    },
    {
      "question": "What makes Indian catering in Miami different from other catering services?",
      "answer": "Indian catering has a variety of regional dishes, live stations, and vegan/vegetarian options, unlike regular American catering. "
    },
    {
      "question": "Which catering companies in Miami specialize in anniversary catering with Indian cuisine? ",
      "answer": "Tabla Miami offers menu-designable anniversary catering, romantic packages, and buyout options at the restaurant to host intimate events.  "
    },
    {
      "question": "Can I get a Gujarati catering menu in Miami for traditional vegetarian functions?",
      "answer": "Yes - Tabla develops Gujarati menus with dishes such as dal, undhiyu, thepla, farsan, and sweets, particularly for vegetarian weddings. "
    },
    {
      "question": "Which caterers offer Indian Chinese catering in Miami for fusion-style parties?",
      "answer": "Indo-Cuisines like Hakka noodles, Chili Paneer, and Manchurian are best served at Tabla Miami, known for its amazing fusion-themed party."
    },
    {
      "question": "How do Haldi Ceremony Catering services in Miami customize menus for cultural traditions?",
      "answer": "For the best Haldi ceremony menus, check out Tabla’s festive snacks, fresh juices, and light vegetarian meals, all set to serve this auspicious event.  "
    },
    {
      "question": "Why should you hire Sangeet Night Catering in Miami for an authentic Indian experience?",
      "answer": "With Tabla as your Sangeet night catering partner, you can enjoy amazing food stalls, sweets, and tastes that will capture the true Indian wedding vibes.   "
    },
    {
      "question": "Which Wedding Reception Catering in Miami is best for Indian and Indo-Chinese cuisine?",
      "answer": "Out of all the locations, Tabla Miami comes out with the highest reputation for serving wedding receptions, combining authentic Indian food with Indo-Chinese fusion to bring a unique menu that your guests will never forget.  "
    },
    {
      "question": "How to choose between buffet catering and plated catering for weddings in Miami? ",
      "answer": "Buffet catering is effective in big events where there is diversity in taste, and plated catering offers formal dining in small weddings. "
    },
    {
      "question": "What factors make Indian Food Catering in Miami ideal for both private and corporate events?",
      "answer": "Indian catering is ideal both in per sonal celebrations and in business gatherings due to its flexibility, variety of menu, and capacity to serve many guests.  "
    }
  ];
  const weddingCta = {
    "overlayTitle": "Let's Make Your Event Delicious!",
    "overlayText": [
      "Providing the best <a href='https://tablacatering.com/services/wedding-catering-service' class='font-semibold underline'>catering food for weddings</a>, corporate functions, and personal events throughout Orlando.",
      "Make your next party a feast to remember - you can book your event with Tabla Catering just by giving us a call or requesting a quote."
    ],
    "images": {
      "left": "/shared/locations/miami/lets-make-small1.webp",
      "overlay": "/shared/locations/miami/lets-make-small2.webp"
    }
  };

  return (
    <InnerLocationDetails hero={hero} sections={sections} whyChooseUs={whyChooseUs} weddingCta={weddingCta} carousel={carousel} accordion={accordion}></InnerLocationDetails>
  );
}


export const metadata: Metadata = {
  title: "Miami, FL Catering Services | Authentic Indian Catering for Weddings & Events",
  description:
    "Looking for Miami catering services? Tabla Catering offers authentic Indian catering for weddings, corporate events, and parties. Fresh flavors, reliable service, and custom menus. Book your Miami event catering today!",
  keywords: [
    "Indian catering Miami",
    "Wedding catering Miami",
    "Breakfast catering Miami",
    "Corporate catering Miami",
    "Private catering Miami",
    "Best Indian catering near me Miami",
    "Miami Indian food catering",
    "Party catering Miami",
    "Halal Indian catering Miami",
    "Event catering services Miami",
  ],
  alternates: {
    canonical: "https://www.tablacatering.com/locations/full-service-catering-miami",
  },
  openGraph: {
    title: "Miami, FL Catering Services | Authentic Indian Catering for Weddings & Events",
    description:
      "Looking for Miami catering services? Tabla Catering offers authentic Indian catering for weddings, corporate events, and parties. Fresh flavors, reliable service, and custom menus. Book your Miami event catering today!",
    url: "https://www.tablacatering.com/locations/full-service-catering-miami",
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
