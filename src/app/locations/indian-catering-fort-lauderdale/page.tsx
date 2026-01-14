import InnerLocationDetails from "@/_components/locationDetails/page";
import { Metadata } from "next";

export default async function CateringServicesFortLauderdale() {

  const hero = {
    "title": "Catering Services in Fort Lauderdale, FL",
    "breadcrumb": "Home / Catering Services in Fort Lauderdale, FL",
    "images": {
      "mobile": "/shared/locations/schaumburg/banner-768-by-400.webp",
      "tablet": "/shared/locations/schaumburg/banner-1280-by-500.webp",
      "desktop": "/shared/locations/schaumburg/banner-1920-by-800.webp"
    }
  };
  const sections = [
    {
        "sectionId": "",
      "title": "Top Indian Catering Services in Fort Lauderdale, FL for Every Occasion",
      "text": [
        "When it comes to memorable events, great food makes all the difference. Tabla Catering delivers elevated Indian cuisine catering in Fort Lauderdale, designed to impress guests while keeping hosting effortless. From intimate gatherings to large-scale celebrations, our team brings authentic flavors, professional execution, and dependable service to every event. ",
        "As one of the trusted Fort Lauderdale caterers, Tabla offers food catering solutions that balance tradition, presentation, and flexibility—perfect for weddings, corporate events, private parties, and more."
      ],
      "image": "/shared/locations/schaumburg/2-Why-Choose-Tabla-for-Catering-in-Schaumburg.webp",
      "reverse": false,
      cta: {
        text: "Book Now",
         url: "",
          showFormModal: true
      },
    },
    {
        "sectionId": "",
      "title": "Why Choose Tabla for Indian Catering in Fort Lauderdale?",
      "text": [
        "Tabla is more than a catering provider—we’re a partner in your celebration. Clients across South Florida choose us for our attention to detail, consistency, and ability to adapt menus to any occasion.  ",
            "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>What sets Tabla apart: </h3>",
        "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Authentic Indian recipes prepared by experienced chefs </li><li>Scalable catering for small and large events </li><li>Reliable timelines and professional service </li><li>Vegetarian, non-vegetarian, and customizable options </li><li>A reputation built on quality and guest satisfaction </li></ul> ",
        "Whether you’re searching for food catering in Fort Lauderdale or experienced caterers in Fort Lauderdale who understand diverse events, Tabla delivers with confidence. "
      ],
      "image": "/shared/locations/schaumburg/1-Top-Catering-Services-in-Schaumburg-for-Every-Occasion.webp",
      "reverse": true,
      cta: {
        text: "",
         url: "",
      },
    },
    {
        "sectionId": "",
      "title": "Wedding Catering in Fort Lauderdale by Expert Indian Chefs ",
      "text": [
        "Your wedding deserves food that feels just as special as the moment. Tabla specializes in wedding catering in Fort Lauderdale, offering menus that reflect tradition, celebration, and refined taste.  ",
        "From elegant receptions to multi-day wedding events, our chefs curate dishes that honor Indian culinary heritage while appealing to modern palates. Rich curries, tandoor specialties, aromatic rice dishes, and handcrafted appetizers come together to create a dining experience your guests will remember long after the last course. ",
        "Our team works closely with couples and planners to ensure every detail—from menu flow to service style—fits seamlessly into your vision. "
      ],
      "image": "/shared/locations/schaumburg/3-Wedding-Catering-in-Schaumburg.webp",
      "reverse": false,
      cta: {
        text: "",
         url: "",
      },
    },
    {
        "sectionId": "",
      "title": "Corporate Catering Services in Fort Lauderdale ",
      "text": [
        "Professional events call for catering that’s organized, polished, and dependable. Tabla is a preferred choice among corporate caterers in Fort Lauderdale, offering flexible menus for meetings, trainings, conferences, and office celebrations. ",
         "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Our corporate catering services focus on: </h3>",
         "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Timely delivery and smooth setup </li><li>Menus suitable for diverse teams </li><li>Lunch catering that’s satisfying without slowing productivity </li><li>Clear coordination from planning to execution  </li></ul> ",
        "Whether it’s a small team lunch or a large corporate gathering, Tabla ensures your event runs smoothly and leaves a strong impression. "
      ],
      "image": "/shared/locations/schaumburg/4-Corporate-Catering-Services-in-Schaumburg.webp",
      "reverse": true,
      cta: {
        text: "Explore packages",
        downloadMenu: "https://www.tablacatering.com/shared/Tabla-Convention-Corporate.pdf",
          templateType: "wedding",
        subject: "Your Tabla Wedding & Event Venues in Orlando, FL"
      },
    },
    {
        "sectionId": "",
      "title": "Private Catering & Small Gatherings in Fort Lauderdale ",
      "text": [
        "Hosting a birthday, anniversary, or family celebration? Tabla offers <a href='https://www.tablacatering.com/services/private-event-catering' target='_blank'  class='text-red-800 hover:underline'>private catering services</a> that bring restaurant-quality Indian food to your event—without the stress. ",
        "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Our private catering is ideal for: </h3>",
         "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Home gatherings and milestone celebrations</li><li>Cultural and religious events </li><li>Small parties where flavor and presentation matter </li></ul> ",
        "With thoughtful portions and customizable menus, our team makes it easy to serve food your guests will genuinely enjoy. "
      ],
      "image": "/shared/locations/schaumburg/5-Private-Catering-&-Small-Gatherings-in-Schaumburg.webp",
      "reverse": false,
      cta: {
        text: "",
         url: "",
      },
    },
    {
        "sectionId": "",
      "title": "Breakfast & Lunch Catering Packages in Fort Lauderdale ",
      "text": [
        "From early meetings to mid-day celebrations, Tabla offers flexible breakfast and lunch catering packages in Fort Lauderdale designed for convenience and quality. ",
         "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Popular options include: </h3>",
         "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Breakfast spreads with warm, comforting flavors </li><li>Lunch catering with curries, rice dishes, and breads </li><li>Balanced menus that work for professional and social settings </li></ul> ",
        "Our lunch catering services are especially popular with offices and organizations looking for something beyond standard catering fare."
      ],
      "image": "/shared/locations/schaumburg/6-Breakfast-&-Lunch-Catering-Packages-in-Schaumburg.webp",
      "reverse": true,
      cta: {
        text: "",
         url: "",
      },
    },
    {
        "sectionId": "",
      "title": "Customizable Catering Packages in Fort Lauderdale",
      "text": [
        "No two events are the same—and your catering shouldn’t be either. Tabla offers customizable catering packages that adapt to your guest count, dietary needs, and event style. ",
         "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Customization options include:</h3>",
         "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Vegetarian-focused menus </li><li>Mixed veg and non-veg selections </li><li>Menu scaling for intimate or large events </li><li>Adjustments for spice levels and preferences </li></ul> ",
        "This flexibility allows us to deliver <a href='https://www.tablacatering.com/' target='_blank'  class='text-red-800 hover:underline'>Indian cuisine catering</a> that feels personal, thoughtful, and well-matched to your occasion. "
      ],
      "image": "/shared/locations/schaumburg/7-Customizable-Catering-Packages-in-Schaumburg.webp",
      "reverse": false,
      cta: {
        text: "",
         url: "",
      },
    },
       {
        "sectionId": "",
      "title": "Grill Catering Menu in Fort Lauderdale ",
      "text": [
        "For events that call for bold flavors and visual appeal, our grill catering menu in Fort Lauderdale is a standout choice. Tandoor-inspired dishes bring smoky aromas, vibrant presentation, and crowd-pleasing taste to any gathering. ",
         "<h3 class='text-[22px] font-semibold mb-0 text-gray-800 dark:text-gray-200'>Grill catering is perfect for:  </h3>",
         "<ul class='list-disc pl-6 space-y-1 text-gray-700 dark:text-gray-200'><li>Weddings and receptions </li><li>Outdoor events and celebrations </li><li>Corporate gatherings seeking something distinctive </li></ul> ",
        "Prepared fresh and served with care, our grilled selections add energy and excitement to your event menu. "
      ],
      "image": "/shared/locations/schaumburg/8-Grill-Catering-Menu-in-Schaumburg.webp",
      "reverse": true,
      cta: {
        text: "",
         url: "",
      },
    }
  ];
  const whyChooseUs = {
    "image": "/shared/locations/schaumburg/Why-Choose-Tabla-Food-Catering.webp",
    "points": [
      "Both authentic Indian and international cuisines based on fresh, quality-based ingredients",
      "Full-service catering for weddings, company parties and individual events ",
      "Flexible and customizable menu options",
      "Professional staff and smooth event organization",
      "Reliable caterers serving Palm beach and the surrounding Florida areas"
    ]
  }

  const weddingCta = {
    "overlayTitle": "Let Tabla Cater Your Next Event in Fort Lauderdale ",
    "overlayText": [
        "From weddings and corporate functions to private celebrations and lunch catering, Tabla is proud to be among the most trusted <a href='https://www.tablacatering.com/locations/indian-catering-fort-lauderdale' target='_blank'  class='text-red-800 hover:underline'>Fort Lauderdale caterers</a> for Indian cuisine catering. Our commitment is simple: exceptional food, professional service, and a seamless experience from start to finish. If you’re planning an event and want catering that feels elevated, reliable, and memorable, Tabla is ready to serve.",
    ],
    "images": {
      "left": "/shared/locations/schaumburg/lets-make-small1.webp",
      "overlay": "/shared/locations/schaumburg/lets-make-small2.webp"
    }
  }

  const carousel = {
    "slides": [
      "/shared/locations/schaumburg/lets-make-large1.webp",
      "/shared/locations/schaumburg/lets-make-large2.webp",
      "/shared/locations/schaumburg/lets-make-large3.webp"
    ]
  };
  const accordion = [
    {
      "question": "What catering services do you offer in Fort Lauderdale?",
      "answer": "We offer full catering services in Fort Lauderdale, including wedding catering, corporate catering, private events, breakfast and lunch catering, and grill-based menus for a wide range of occasions. "
    },
    {
      "question": "Can I customize my catering menu? ",
      "answer": "Yes. Tabla provides fully customizable catering packages, allowing you to tailor dishes, portion sizes, and menu styles to suit your event and guest preferences."
    },
    {
      "question": "Do you offer breakfast and lunch catering in Fort Lauderdale? ",
      "answer": "Absolutely. Our breakfast and lunch catering packages are ideal for offices, meetings, and daytime events, offering flavorful options that are convenient and satisfying. "
    },
    {
      "question": "Do you have grill catering services in Fort Lauderdale?",
      "answer": "Yes. We offer grill catering menus featuring tandoor-inspired dishes that are perfect for weddings, outdoor events, and celebrations that call for bold flavors."
    },
    {
      "question": "Do you offer corporate catering for Fort Lauderdale businesses? ",
      "answer": "Yes. Tabla is a trusted choice for corporate caterers in Fort Lauderdale, providing professional service, timely delivery, and menus suitable for diverse teams. "
    },
    {
      "question": "How early should I book catering in Fort Lauderdale? ",
      "answer": "We recommend booking as early as possible, especially for weddings and peak dates, to ensure availability and allow time for menu planning. "
    },
    {
      "question": "Do you offer private catering for small parties? ",
      "answer": "Yes. Our private catering services are ideal for small gatherings, family celebrations, and intimate events where quality and presentation matter. "
    }
  ]

  return (
    <InnerLocationDetails hero={hero} sections={sections} whyChooseUs={whyChooseUs} weddingCta={weddingCta} carousel={carousel} accordion={accordion} ></InnerLocationDetails>
  );
}


export const metadata: Metadata = {
  title: "Indian Catering in Fort Lauderdale, FL | Weddings & Events – Tabla Catering ",
  description:
    "Tabla Catering offers authentic Indian catering in Fort Lauderdale, FL for weddings, corporate events & breakfast. Fresh flavors, custom menus—book today! ",
  keywords: [
  "Fort Lauderdale caterers", 
  "wedding catering Fort Lauderdale", 
  "catering Fort Lauderdale fl", 
  "caterers in Fort Lauderdale", 
  "food catering fort lauderdale", 
  "corporate caterers Fort Lauderdale", 
  "Private catering", 
  "Lunch catering", 
  "Indian cuisine catering"
  ],
  alternates: {
    canonical: "https://www.tablacatering.com/locations/indian-catering-fort-lauderdale",
  },
  openGraph: {
    title: "Indian Catering in Fort Lauderdale, FL | Weddings & Events – Tabla Catering ",
    description:
      "Tabla Catering offers authentic Indian catering in Fort Lauderdale, FL for weddings, corporate events & breakfast. Fresh flavors, custom menus—book today! ",
    url: "https://www.tablacatering.com/locations/indian-catering-fort-lauderdale",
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