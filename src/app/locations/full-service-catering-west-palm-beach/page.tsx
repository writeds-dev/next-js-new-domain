import InnerLocationDetails from "@/_components/locationDetails/page";
import { Metadata } from "next";

export default async function CateringServicesWestPalmBeach() {

  const hero = {
    "title": "Catering Services in Palm Beach",
    "breadcrumb": "Home / Catering Services in Palm Beach",
    "images": {
      "mobile": "/shared/locations/palm/banner-768-by-400.jpg",
      "tablet": "/shared/locations/palm/banner-1280-by-500.jpg",
      "desktop": "/shared/locations/palm/banner-1920-by-800.jpg"
    }
  };
  const sections = [
    {
        "sectionId": "",
      "title": "Indian Catering Services in West Palm Beach, FL for Every Occasion",
      "text": [
        "Searching West Palm Beach catering that is both tasteful and sensitive? Tabla Indian Catering gives your event a taste of culinary magic. We offer <strong>full indian catering services in West Palm Beach, FL.</strong> Our menu has both the local Indian cuisine as well as international delicacies, prepared and presented very freshly.",
        "Whether it is a small family affair or a special occasion or a company event, we take our kitchen everywhere. The food delights all the guests and turns each meal into a wonderful experience."
      ],
      "image": "/shared/locations/palm/Full-Catering-ServicesFull-Catering-Services-for-Every-Occasion-in-Palm-beach.webp",
      "reverse": false,
      cta: {
        text: "Book Now",
         url: "",
          showFormModal: true
      },
    },
    {
        "sectionId": "",
      "title": "Authentic Indian Catering Services ",
      "text": [
        "Indian cuisine is not just a plate of food — it is fragrance, color, and diversity. <strong>Tabla Indian Catering</strong> brings that magic to West Palm Beach with food prepared using fresh and quality ingredients. ",
        "We do not only make meals, but we also bring experience. Be it an appetizing curry buffet, a biryani, or a tandoor, our team will design a custom Indian catering menu to fit your event theme and the tastes of your guests. With our professional catering services, we serve your table with heart, heritage, and hospitality! Our Indian food catering range spans everything from gorgeous weddings to lively birthdays and corporate luncheons."
      ],
      "image": "/shared/locations/palm/Authentic-Indian-Catering.webp",
      "reverse": true,
      cta: {
        text: "",
         url: "",
      },
    },
    {
        "sectionId": "",
      "title": "Brunch & Corporate Catering in West Palm Beach Made Easy ",
      "text": [
        "Food is a uniting factor- and that is what our <strong>corporate catering in West Palm Beach</strong> aims at.",
        "Whether you are organizing a business meeting, conference, or just an office party, we serve extraordinary dishes, such as hearty or revitalizing breakfast-spreads to big-hearted buffets which are time-bound and neatly served.",
        "We handle installing, serving, and cleaning because you have other things to do with guests and getting the experience done. "
      ],
      "image": "/shared/locations/palm/Brunch-&-corporate-catering.webp",
      "reverse": false,
      cta: {
        text: "",
         url: "",
      },
    },
    {
        "sectionId": "",
      "title": "Wedding Food Catering That Creates Memories",
      "text": [
        "A wedding is not just a feast; it is a love story. And each of these great stories needs an unforgettable feast.",
        "Tabla’s wedding caterers in Palm Beach can make your event an extraordinary meal filled with happiness, culture, and taste. Our chefs work with you to devise a menu that reflects your taste, culture, and vision — whether it’s a grand buffet, plated dinner, or elegant cocktail arrangement.",
        "During rehearsal dinners and the actual wedding, our <a href='https://www.tablacatering.com/services/wedding-catering-service' target='_blank'  class='text-red-800 hover:underline'>wedding caterers</a> take care of the food, serving, and continuity, allowing you to enjoy the most important aspects of the celebration: your love. "
      ],
      "image": "/shared/locations/palm/Wedding-food-catering-that-creates-memories.webp",
      "reverse": true,
      cta: {
        text: "Explore packages",
        downloadMenu: "https://www.tablacatering.com/shared/Tabla-Wedding-and-Private-Events-Packages.pdf",
          templateType: "wedding",
        subject: "Your Tabla Wedding & Event Venues in Orlando, FL"
      },
    },
    {
        "sectionId": "",
      "title": "Halal & Chinese Food Catering Options in West Palm Beach ",
      "text": [
        "At Tabla we know all our guests should have something they love on their table. That is the reason we have a halal and <strong>Chinese food catering</strong> besides our Indian menu.",
        "Our team makes every meal inclusive, delicious, and homemade, working according to the dietary requests (halal, vegan, or gluten-free).",
        "It can be a wedding, a business lunch, or even an evening party. We provide our <strong>Palm Beach</strong> catering service that lets people connect one dish after the other. "
      ],
      "image": "/shared/locations/palm/Hallal-&--Chinese.webp",
      "reverse": false,
      cta: {
        text: "",
         url: "",
      },
    },
    {
        "sectionId": "",
      "title": "Catering for Small Parties & Birthdays",
      "text": [
        "Great food is too good to celebrate too small. Be it a family dinner, your children’s birthday, or simply a get-together, Tabla’s special occasion catering services provide a unique twist to your gathering, small-party style.",
        "Our chefs prepare crowd favorites along with innovative bites of any size to satisfy every guest, including finger foods and spreads. Even if your party is outside the city, we bring our exceptional flavor and perfect service wherever your celebration takes place."
      ],
      "image": "/shared/locations/palm/Birthday-Parties.webp",
      "reverse": true,
      cta: {
        text: "",
         url: "",
      },
    },
    {
        "sectionId": "",
      "title": "Trusted by Families & Businesses Alike",
      "text": [
        "Over the years, Tabla has gained the trust of families, event planners, as well as businesses in Florida because of a single reason — we care. ",
        "Our West Palm Beach catering crew has a history of being professional, presentation dazzlers, and lovers of good cuisine. We can have everything going on the way, set it up, and clean it up, so you can sit back with your event and relax in peace.",
        "At Tabla we do not simply serve food, but we leave unforgettable impressions. "
      ],
      "image": "/shared/locations/palm/Trusted-by-famlies.webp",
      "reverse": false,
      cta: {
        text: "",
         url: "",
      },
    }
  ];
  const whyChooseUs = {
    "image": "/shared/locations/palm/Why-Choose-Tabla-Food-Catering.webp",
    "points": [
      "Both authentic Indian and international cuisines based on fresh, quality-based ingredients",
      "Full-service catering for weddings, company parties and individual events ",
      "Flexible and customizable menu options",
      "Professional staff and smooth event organization",
      "Reliable caterers serving Palm beach and the surrounding Florida areas"
    ]
  }

  const weddingCta = {
    "overlayTitle": "Let’s Make Your Event Delicious! ",
    "overlayText": [
      "Weddings, brunch, corporate lunch, and birthday party, <a href='https://www.tablacatering.com/' target='_blank' class='font-semibold underline'>Tabla Indian Catering</a> will deliver to your table the <strong>best catering in West Palm Beach.</strong>", 
      "We are in this place to ensure that your event is stress-free, tasty, and very memorable. Call and order your menu or get a quote as well; today: It is time to make your next celebration an event of remembrance."
    ],
    "images": {
      "left": "/shared/locations/palm/lets-make-small1.webp",
      "overlay": "/shared/locations/palm/lets-make-small2.webp"
    }
  }

  const carousel = {
    "slides": [
      "/shared/locations/palm/lets-make-large1.webp",
      "/shared/locations/palm/lets-make-large2.webp",
      "/shared/locations/palm/lets-make-large3.webp"
    ]
  };
  const accordion = [
    {
      "question": "What types of catering services do you offer in West Palm Beach? ",
      "answer": "We offer complete catering services to weddings, corporate and private celebrations, and brunch and dinner in West Palm Beach, FL. "
    },
    {
      "question": "Do you offer Indian food catering in West Palm Beach?",
      "answer": "Yes — Tabla focuses on high quality Indian cuisine which is made using fresh ingredients and provides quite classic as well as modern dishes that your guests will enjoy. "
    },
    {
      "question": "How can I book catering in West Palm Beach, FL?",
      "answer": "All you need to do is call or visit Tabla Catering by our site and chat with our team and we will arrange all the details and secure the day of your event."
    },
    {
      "question": "Do you provide wedding catering in Palm Beach?",
      "answer": "Absolutely. We offer Catering services to your wedding in means of buffet, plated meal, and multiday events. "
    },
    {
      "question": "Do you offer breakfast catering options in West Palm Beach?",
      "answer": "Yes, we also do breakfast and brunch catering for business meetings, retreats, and morning meetings of all sizes. "
    },
    {
      "question": "Are corporate catering services available in West Palm Beach? ",
      "answer": "Yes — local businesses rely on us to handle professional full-service catering of companies which makes a memorable impression."
    },
    {
      "question": "Do you offer lunch catering in West Palm Beach? ",
      "answer": "Of course. We have a variety of vegetarian, non-vegetarian and fusion menus in our lunch menu which is a perfect fit in terms of corporate or any social event."
    },
    {
      "question": "Can you cater for events outside West Palm Beach, FL? ",
      "answer": "Yes, we also cater to nearby Florida areas, including Miami, Boca Raton, and Wellington. Reach out to check our availability. "
    },
    {
      "question": "Do you offer customizable catering menus in Florida? ",
      "answer": "Yes. Every menu can be tailored to match your event theme, preferences, and dietary requirements. "
    },
     {
      "question": "Why choose your Palm Beach catering services? ",
      "answer": "Because we bring heart, flavor, and professionalism to every event — ensuring every meal feels special, and every guest leaves happy. "
    }
  ]

  return (
    <InnerLocationDetails hero={hero} sections={sections} whyChooseUs={whyChooseUs} weddingCta={weddingCta} carousel={carousel} accordion={accordion} ></InnerLocationDetails>
  );
}


export const metadata: Metadata = {
  title: "Indian Food Catering in West Palm Beach, FL for Weddings, Breakfast & Events",
  description:
    "Delight your guests with authentic Indian food! Tabla Catering in West Palm Beach, FL serves weddings, breakfast & events. Book your custom menu today!",
  keywords: [
    "Wedding catering West Palm Beach", 
    "Tabla catering West Palm Beach", 
    "Indian food catering for weddings", 
    "wedding caterers West Palm Beach", 
    "Authentic Indian wedding catering", 
    "private catering", 
    "Indian food catering", 
    "food caterers"
 
  ],
  alternates: {
    canonical: "https://www.tablacatering.com/locations/full-service-catering-west-palm-beach",
  },
  openGraph: {
    title: "Indian Food Catering in West Palm Beach, FL for Weddings, Breakfast & Events",
    description:
      "Delight your guests with authentic Indian food! Tabla Catering in West Palm Beach, FL serves weddings, breakfast & events. Book your custom menu today!",
    url: "https://www.tablacatering.com/locations/full-service-catering-west-palm-beach",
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