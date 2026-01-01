import InnerLocationDetails from "@/_components/locationDetails/page";
import { Metadata } from "next";

export default async function CateringServicesOrlando() {

  const hero = {
    "title": "Catering Services in Orlando",
    "breadcrumb": "Home / Full Catering Services in Orlando, FL for Every Occasion",
    "images": {
      "mobile": "/shared/locations/orlando/banner-768-by-400.webp",
      "tablet": "/shared/locations/orlando/banner-1280-by-500.webp",
      "desktop": "/shared/locations/orlando/banner-1920-by-800.webp"
    }
  };
  const sections = [
    {
      "sectionId": "",
      "title": "Authentic Indian Catering Services in Orlando, FL",
      "text": [
        "We are all fond of Indian cuisine, but the real question is where to find the best one in Orlando. This is where Tabla’s full catering services in Orlando, FL, come into the picture. With core and classic Indian food, simply bringing exotic flavors made from fresh ingredients, we turn every celebration into an unforgettable one. From weddings, corporate events, to small family functions, we cater to every occasion. Whether it is rich, flavorful curries or fresh biryanis, our goal is to provide you with a custom menu catered to your event and make this a memorable one.",
        "Our focus is on customizing a menu according to your theme, nutrition, and the size of the event. This way, we ensure you feel every single bite mouth-watering and unforgettable."
      ],
      "image": "/shared/locations/orlando/Authentic-Indian-Catering-Services.webp",
      "reverse": false,
      cta: {
        text: "Book Now",
        url: "",
        showFormModal: true
      },
    },
    {
      "sectionId": "",
      "title": "Brunch & Corporate Catering in Orlando, FL Made Easy",
      "text": [
        "Hosting a weekend retreat or a business meeting? Our brunch catering and corporate catering in Orlando, FL, make everyone happy and well-fed. We provide draw-up menus, in the vegetarian, vegan, and non-vegetarian options, so they are best suited to small parties or to us.",
        "Breakfast buffets, hot lunch Buffets, we serve them easily to impress Clients or treat your team. We take care of everything, setting up, delivering, and organizing your corporate event, and making it a smooth and stress-free experience."
      ],
      "image": "/shared/locations/orlando/Brunch-&-Corporate-Catering.webp",
      "reverse": true,
      cta: {
        text: "",
        url: "",
      },
    },
    {
      "sectionId": "",
      "title": "Wedding Food Catering That Creates Memories",
      "text": [
        "Your marriage day should have a feast as beautiful as the rest of your celebration. Our professional wedding caterers in Orlando collaborate with you to develop a menu that reflects your love story. Wedding BBQ catering to classy buffets and plated meals, we welcome flavors that every guest would rave about — enjoy the moment and leave the details to us.",
        "We also host multi-day parties, cocktail events, and rehearsal dinners, ensuring each wedding is catered to throughout from beginning to end."
      ],
      "image": "/shared/locations/orlando/Wedding-Food-Catering.webp",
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
      "title": "Halal & Chinese Food Catering Orlando Options",
      "text": [
        "Looking for variety? We are proud to provide halal catering and Chinese food catering services, so all guests have something to adore. With Customizable menus, we establish a dining experience that fits your event, regardless of the occasion, and is freshly prepared.",
        "This allows you to easily match various tastes and dietary requirements to have a well-rounded and inclusive menu when it comes to weddings, corporate outings, and family celebrations."
      ],
      "image": "/shared/locations/orlando/Option-1-Chinese-Food-Catering-Buffet.webp",
      "reverse": true,
      cta: {
        text: "",
        url: "",
      },
    },
    {
      "sectionId": "",
      "title": "Catering for Small Parties & Birthdays",
      "text": [
        "Whether it is a family dinner or a birthday event, we cater to all kinds of kids' parties and birthday parties of any scale. Whether you are hosting children on a theme-based menu or a large party catering, we are confident that each celebration will be delicious and entertaining.",
        "Our chefs prepare crowd-pleasing favorites, including finger foods and snacks, and full meal packages, so you can host while we do the food."
      ],
      "image": "/shared/locations/orlando/Small-Parties-&-Birthdays.webp",
      "reverse": false,
      cta: {
        text: "",
        url: "",
      },
    },
    {
      "sectionId": "",
      "title": "Trusted by Families & Businesses Alike",
      "text": [
        "Our vision drives us to be the best wedding and corporate caterers in Orlando, with a strong brand name and goodwill among families, large corporations, and event managers throughout Florida.",
        "We dedicate each occasion with top-notch service, quality, and presentation, ensuring you just relax and sit back while we handle everything.",
        "Driving a mission to ensure not just quality food but also a memorable experience for special guests. Our consistency, professionalism, and smooth operating capabilities are what make our customers connect with us."
      ],
      "image": "/shared/locations/orlando/Trusted-by-Families-&-Businesses-Alike-Section.webp",
      "reverse": true,
      cta: {
        text: "",
        url: "",
      },
    },
    {
      "sectionId": "",
      "title": "Tray Order Menu",
      "text": [
        "Feel like having restaurant-quality food at your door? With our tray order menu, you can easily prepare mouth-watering meals at home, in the office, or for your upcoming event. Select from our vegetarian, halal Indian food, and chef's special dishes - all prepared fresh and served with care. Always a great choice when you have a last-minute party, office luncheon, or family dinner - just give us your order, and we will do the rest.",
        "Place an order tray so that you can enjoy hassle-free and tasty catering!"
      ],
      "image": "/shared/locations/orlando/Tray-Order-Menu-Section.webp",
      "reverse": false,
      cta: {
        text: "Explore Packages",
        downloadMenu: "https://www.tablacatering.com/shared/TrayOrder.pdf",
           templateType: "tray",
        subject: "Your Tabla Catering Tray Order Menu in Orlando, FL"
      },
    },
    {
      "sectionId": "",
      "title": "Restaurant Buyout",
      "text": [
        "Seeking a more intimate dining experience? We offer a restaurant buyout service, allowing full access to the space of Tabla to host a wedding, corporate event, or other unique celebrations. Your own personal menu, professional staff, and experience to remember.",
        "It is perfect for an intimate wedding, a private corporate event, and any other special occasion where you need a venue that is fully dedicated to you.",
        "Let Tabla Catering host your next private event at the restaurant!"
      ],
      "image": "/shared/locations/orlando/Restaurant-Buyout.webp",
      "reverse": true,
       cta: {
        text: "Explore Packages",
        downloadMenu: "https://www.tablacatering.com/shared/RestaurantBuyout.pdf",
           templateType: "restaurant",
        subject: "Your Tabla Restaurant Buyout in Orlando, FL"
      },
    }
  ];
  const whyChooseUs = {
    "image": "/shared/locations/orlando/Why-choose-us.webp",
    "points": [
      "Original Indian food catering and world cuisines.",
      "Weddings, corporate, and private parties: flexible menus.",
      "Easy tray orders and restaurant buyout.",
      "Trusted by families, businesses, and top wedding vendors"
    ]
  }

  const weddingCta = {
    "overlayTitle": "Let's Make Your Event Delicious!",
    "overlayText": [
      "Providing the best catering food for weddings, corporate functions, and personal events throughout Orlando.",
      "Make your next party a feast to remember - you can book your event with Tabla Catering just by giving us a call or requesting a quote."
    ],
    "images": {
      "left": "/shared/locations/orlando/lets-make-small1.webp",
      "overlay": "/shared/locations/orlando/lets-make-small2.webp"
    }
  }

  const carousel = {
    "slides": [
      "/shared/locations/orlando/lets-make-large1.webp",
      "/shared/locations/orlando/lets-make-large2.webp",
      "/shared/locations/orlando/lets-make-large3.webp"
    ]
  };
  const accordion = [
    {
      "question": "What types of catering services does Tabla Catering offer?",
      "answer": "We provide complete wedding and private parties, corporate lunches, brunch, and additional wedding activities, tray orders, and restaurant buyouts."
    },
    {
      "question": "Does Tabla Catering handle wedding events?",
      "answer": "Absolutely! Our professional wedding caterers will prepare menus, including BBQ spreads to exquisite buffets, that will suit your wedding day."
    },
    {
      "question": "Do you provide catering for small gatherings?",
      "answer": "Yes, we offer special packages for intimate events, including catering for kids' parties and birthday celebrations."
    },
    {
      "question": "Can Tabla Catering manage corporate events?",
      "answer": "Yes — we are trusted corporate event caterers, offering lunch boxes, buffets, and plated options for office meetings and conferences."
    },
    {
      "question": "Do you offer menu tastings?",
      "answer": "Yes! We provide menu tastings so you can finalize your selections with confidence before your event."
    },
    {
      "question": "Do you bring staff on-site to catering events?",
      "answer": "Yes, we also have professional on-site personnel (servers, setup crew, and occasionally chefs). This is the guarantee when you have a smooth event, and your guests will have an amazing service throughout."
    },
    {
      "question": "What areas do you serve?",
      "answer": "We are based in Orlando and the surrounding neighborhoods, but we travel far to get to your special events. Get in touch with us to find out the availability and catering to your location."
    },
    {
      "question": "Do you cater to custom menus for weddings and private events?",
      "answer": "Absolutely. Each event is a special occasion, and we take great pride in crafting our menu to suit your individual needs. We support dietary needs (vegetarian, vegan, halal, gluten-free) and design a buffet that will please everyone attending."
    },
    {
      "question": "Do you deal with wedding vendors and planners?",
      "answer": "Yes - we are already partners with wedding organizers, decorators, and planners to help everything run smoothly. Our catering will be a part of the entire operational process of your event."
    }
  ]

  return (
    <InnerLocationDetails hero={hero} sections={sections} whyChooseUs={whyChooseUs} weddingCta={weddingCta} carousel={carousel} accordion={accordion} ></InnerLocationDetails>
  );
}


export const metadata: Metadata = {
  title: "Full-Service Catering in Orlando | Tabla Indian Catering",
  description:
    "Experience premium full-service catering in Orlando with Tabla Indian Catering. From weddings to parties and corporate events, enjoy authentic flavors and excellent service.",
  keywords: [
    "Indian catering Orlando",
    "Wedding catering Orlando",
    "Breakfast catering Orlando",
    "Corporate catering Orlando",
    "Private catering Orlando",
    "Best Indian catering near me Orlando",
    "Orlando Indian food catering",
    "Party catering Orlando",
    "Halal Indian catering Orlando",
    "Event catering services Orlando",
  ],
  alternates: {
    canonical: "https://www.tablacatering.com/locations/full-service-catering-orlando",
  },
  openGraph: {
    title: "Full-Service Catering in Orlando | Tabla Indian Catering",
    description:
      "Experience premium full-service catering in Orlando with Tabla Indian Catering. From weddings to parties and corporate events, enjoy authentic flavors and excellent service.",
    url: "https://www.tablacatering.com/locations/full-service-catering-orlando",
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