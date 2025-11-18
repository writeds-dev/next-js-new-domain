import "@/app/globals.scss"; 
import { PostHogProvider } from "../components/PostHogProvider";
import Script from "next/script";
import Image from "next/image";
import PixelScripts from "@/components/pixelScripts";
import { headers } from "next/headers";

const schemas = [
  {
    url: "/wedding-party-favours",
    local_schema: {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      name: " Wedding Party Favors & Gift Box Services | Tabla Catering ",
      image:
        "https://res.cloudinary.com/dv1bullaf/v1748121913/logo_akrz1z.webp",
      "@id":
        " https://www.tablacatering.com/wedding-party-favours/#localbusiness",
      url: " https://www.tablacatering.com/wedding-party-favours",
      telephone: "+1-407-726-4020",
      servesCuisine: ["Indian", "Thai", "Indo-Chinese"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "5829 Grand National Dr, Ballroom Building",
        addressLocality: "Orlando",
        addressRegion: "FL",
        postalCode: "32819",
        addressCountry: "US",
      },
      sameAs: [
        "https://www.facebook.com/tablaindiancatering",
        "https://www.instagram.com/tablaindiancatering/",
      ],
    },
    organization_schema: {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: " Wedding Party Favors & Gift Box Services | Tabla Catering ",
      alternateName: "Tabla Catering",
      url: " https://www.tablacatering.com/wedding-party-favours",
      logo: "https://res.cloudinary.com/dv1bullaf/v1748121913/logo_akrz1z.webp",
      sameAs: [
        "https://m.facebook.com/tablaindiancatering",
        "https://www.instagram.com/tablaindiancatering",
      ],
    },
    faq_schema: {
      "@context": "https://schema.org",

      "@type": "FAQPage",

      "mainEntity": [{

        "@type": "Question",

        "name": "Can we request personalized modifications to our wedding favor boxes?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes! We provide personalized wedding favor boxes which can include your names, wedding date, thank-you notes, or even a custom logo. We’ll design the box to match your wedding color scheme or theme."

        }

      }, {

        "@type": "Question",

        "name": "Can you explain what the wedding gift boxes at Tabla contain?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Our gift boxes for wedding parties are thoughtfully curated with items like Bengali sweets, jarred dry fruits, and customizable treats. We can also include special favors based on your preferences."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer multiple dietary options for guests who need special food accommodations?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. For our wedding box favors, we can prepare options without masala, sugar-free treats, or other dietary accommodations upon request."

        }

      }, {

        "@type": "Question",

        "name": "What is the minimum number of wedding party gift boxes that we need to purchase?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "The minimum order depends on your requirements, but generally, we cater to bulk orders of custom wedding party favor boxes to ensure consistency in design and quality."

        }

      }, {

        "@type": "Question",

        "name": "Do you provide luxury wedding favor gift boxes for couples?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. We design luxury wedding favor gift boxes for couples, featuring elegant packaging and premium items like dry fruits, artisanal sweets, and keepsakes that guests will treasure."

        }

      }, {

        "@type": "Question",

        "name": "Can I order small wedding party gift box favours?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Of course! We offer small wedding party gift box favours that are perfect for intimate gatherings, bridal showers, or as thoughtful thank-you gifts for close friends and family."

        }

      }, {

        "@type": "Question",

        "name": "Is it possible to buy custom wedding party favour boxes online?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. You can easily place your order for custom wedding party favour boxes online through our website. Our team will help you with personalization, design, and delivery."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer wedding party favor boxes filled with sweets?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Absolutely! We provide wedding party favor boxes filled with sweets, including traditional Bengali sweets and other customizable options to suit your celebration."

        }

      }, {

        "@type": "Question",

        "name": "Can we get bride and groom favour boxes separately?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. We create bride and groom favour boxes with unique designs and packaging that reflect their individual styles while still fitting the overall wedding theme."

        }

      }, {

        "@type": "Question",

        "name": "Do you provide personalized wedding party favours for guests?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes, we specialize in personalized wedding party favours for guests. Each box can be tailored with names, thank-you notes, or customized contents to make every guest feel special."

        }

      }]
    }
  },
  {
    url: "/services/corporate-event-catering",
    local_schema: {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      name: "Catering Services for Corporate Events & Lunches | Tabla Catering",
      image:
        "https://res.cloudinary.com/dv1bullaf/v1748121913/logo_akrz1z.webp",
      "@id":
        "https://www.tablacatering.com/services/corporate-event-catering/#restaurant",
      url: "https://www.tablacatering.com/services/corporate-event-catering/",
      telephone: "+1-407-726-4020",
      servesCuisine: ["Indian", "Thai", "Indo-Chinese"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "5829 Grand National Dr, Ballroom Building",
        addressLocality: "Orlando",
        addressRegion: "FL",
        postalCode: "32819",
        addressCountry: "US",
      },
      sameAs: [
        "https://www.facebook.com/tablaindiancatering",
        "https://www.instagram.com/tablaindiancatering/",
      ],
    },
    faq_schema: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do you offer catering for corporate events of all sizes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, our corporate catering services are available for everything from small team meetings to large-scale conferences. We can scale our menu and setup to suit your event size and format.",
          },
        },
        {
          "@type": "Question",
          name: "Can you handle last-minute office lunch catering requests?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We try our best to accommodate short-notice orders for office lunch catering. However, early booking is recommended to ensure menu flexibility and availability.",
          },
        },
        {
          "@type": "Question",
          name: "What types of cuisines do you provide for corporate lunch catering?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Our corporate lunch catering includes a mix of Indian, Indo-Chinese, and Thai dishes. Whether you want a light meal or a full buffet, we can customize it to your team’s preferences.",
          },
        },
        {
          "@type": "Question",
          name: "Do you offer vegetarian and vegan options for business lunch catering?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely! We have a wide range of vegetarian, vegan, and gluten-free items available for business lunch catering, so everyone on your team is included.",
          },
        },
        {
          "@type": "Question",
          name: "Is breakfast catering available for morning corporate meetings?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, we offer corporate breakfast catering with options like spiced tea, savory bites, and healthy alternatives to fuel a productive morning.",
          },
        },
        {
          "@type": "Question",
          name: "Can you provide staffing for on-site service at our corporate event?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, we offer full-service caterers for corporate events, including professional staff for setup, serving, and cleanup to ensure everything runs smoothly.",
          },
        },
      ],
    },
    organization_schema: {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Catering Services for Corporate Events & Lunches | Tabla Catering",
      alternateName: "Tabla Catering",
      url: "https://www.tablacatering.com/services/corporate-event-catering",
      logo: "https://res.cloudinary.com/dv1bullaf/v1748121913/logo_akrz1z.webp",
      sameAs: [
        "https://m.facebook.com/tablaindiancatering",
        "https://www.instagram.com/tablaindiancatering",
      ],
    },
  },
  {
    url: "/services/private-event-catering",
    local_schema: {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      name: "Private Event Catering Services | Tabla Catering",
      image:
        "https://res.cloudinary.com/dv1bullaf/v1748121913/logo_akrz1z.webp",
      "@id":
        "https://www.tablacatering.com/services/private-event-catering/#restaurant",
      url: "https://www.tablacatering.com/services/private-event-catering/",
      telephone: "+1-407-726-4020",
      servesCuisine: ["Indian", "Thai", "Indo-Chinese"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "5829 Grand National Dr, Ballroom Building",
        addressLocality: "Orlando",
        addressRegion: "FL",
        postalCode: "32819",
        addressCountry: "US",
      },
      sameAs: [
        "https://www.facebook.com/tablaindiancatering",
        "https://www.instagram.com/tablaindiancatering/",
      ],
    },
    faq_schema: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do you offer private event catering for small gatherings?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, Tabla specializes in private event catering for both small and large gatherings. Whether it’s an intimate dinner, a milestone celebration, or a casual get-together, we’ll work with you to design a customized menu that fits your vision and guest list.",
          },
        },
        {
          "@type": "Question",
          name: "Can I book Tabla for private party catering at home or an outside venue?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely! We offer private party catering at your home, office, or any venue of your choice. Our team handles everything from setup to service, ensuring a seamless and stress-free experience.",
          },
        },
        {
          "@type": "Question",
          name: "What options do you have for Indian food catering for a small party?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We provide a wide range of Indian food catering for small party needs, including traditional curries, street food-style snacks, Indo-Chinese fusion, and delightful desserts. Our customizable packages ensure every dish matches your guests’ tastes and dietary preferences.",
          },
        },
        {
          "@type": "Question",
          name: "Do you provide catering services for birthday parties, including kids’ parties?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, we offer full catering for birthday party celebrations, including catering for kiddies parties. From mild, kid-friendly items to spicy favorites for adults, our menu has something for everyone. We can also include sweet treats and fun drinks to make it festive!",
          },
        },
        {
          "@type": "Question",
          name: "What makes Tabla a good choice for birthday food catering?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "With years of experience and a diverse menu, we bring authentic, flavorful dishes to your celebration. Our birthday food catering service covers everything—from appetizers to desserts—so you can enjoy your day while we handle the food.",
          },
        },
        {
          "@type": "Question",
          name: "Do you offer small events catering on short notice?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Depending on availability, yes! We do our best to accommodate small events catering inquiries even on short notice. We recommend contacting us as early as possible to ensure the best options and availability.",
          },
        },
      ],
    },
    organization_schema: {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Private Event Catering Services | Tabla Catering",
      alternateName: "Tabla Catering",
      url: "https://www.tablacatering.com/services/private-event-catering",
      logo: "https://res.cloudinary.com/dv1bullaf/v1748121913/logo_akrz1z.webp",
      sameAs: [
        "https://m.facebook.com/tablaindiancatering",
        "https://www.instagram.com/tablaindiancatering",
      ],
    },
  },
  {
    url: "/services/wedding-catering-service",
    local_schema: {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      name: "Wedding Food Catering & Vendor Services",
      image:
        "https://res.cloudinary.com/dv1bullaf/v1748121913/logo_akrz1z.webp",
      "@id":
        "https://www.tablacatering.com/services/wedding-catering-service/#restaurant",
      url: "https://www.tablacatering.com/services/wedding-catering-service/",
      telephone: "+1-407-726-4020",
      servesCuisine: ["Indian", "Thai", "Indo-Chinese"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "5829 Grand National Dr, Ballroom Building",
        addressLocality: "Orlando",
        addressRegion: "FL",
        postalCode: "32819",
        addressCountry: "US",
      },
      sameAs: [
        "https://www.facebook.com/tablaindiancatering",
        "https://www.instagram.com/tablaindiancatering/",
      ],
    },
    faq_schema: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do you provide full-service Indian wedding catering for all events?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely! We specialize in Indian wedding catering for all types of wedding celebrations—from the Haldi and Sangeet to the main wedding ceremony and the wedding reception catering. Whether you need buffet-style service or plated dinners, our team ensures a smooth and flavorful experience.",
          },
        },
        {
          "@type": "Question",
          name: "Can you help us connect with other wedding vendors and Indian wedding planners?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, we work closely with a network of trusted wedding vendors and Indian wedding planners to ensure your event is perfectly coordinated. We can help you connect with decorators, photographers, DJs, and more to match your theme and culture.",
          },
        },
        {
          "@type": "Question",
          name: "Do you offer catering at Indian wedding venues?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Definitely. We are familiar with many popular Indian wedding venues in the area and can easily coordinate with them to provide seamless service. Whether your celebration is in a banquet hall or an outdoor setting, our team adapts to the venue layout for a perfect catering setup.",
          },
        },
        {
          "@type": "Question",
          name: "Do you offer private event catering for smaller gatherings?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, we provide private event catering for engagement parties, mehndi nights, anniversaries, and more. Whether it’s an intimate family gathering or a lively pre-wedding bash, we’ll tailor the menu and service to fit your occasion.",
          },
        },
        {
          "@type": "Question",
          name: "Are your wedding catering packages affordable?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We offer affordable wedding catering options without compromising on quality. As affordable caterers for weddings, we design custom packages to fit different budgets, guest sizes, and menu preferences—always with premium ingredients and exceptional service.",
          },
        },
        {
          "@type": "Question",
          name: "Can we customize our wedding menu based on regional Indian cuisine?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Of course! We offer custom wedding menus that include a wide range of regional flavors—North Indian, South Indian, Gujarati, and more. You can also add halal wedding catering, vegan, or gluten-free options depending on your needs.",
          },
        },
        {
          "@type": "Question",
          name: "What types of food do you serve for wedding receptions?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "For your wedding reception, we can create everything from traditional marriage food to modern fusion dishes. Think flavorful curries, Indo-Chinese starters, tandoori platters, desserts like Gulab Jamun—and even live cooking stations for added flair.",
          },
        },
        {
          "@type": "Question",
          name: "Do you collaborate with other catering vendors?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, if you're working with multiple catering vendors or need specific dietary services, we’re happy to coordinate. Our goal is to ensure your guests enjoy a unified and seamless food experience, no matter the size or scale of your event.",
          },
        },
        {
          "@type": "Question",
          name: "What makes Tabla Catering different from other wedding caterers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We combine over 15 years of experience, passion for Indian cuisine, and attention to detail to deliver unmatched wedding food catering. Our personalized service, cultural understanding, and dedication to excellence make us a preferred choice among wedding caterers in the area.",
          },
        },
        {
          "@type": "Question",
          name: "Do you offer wedding catering services in multiple areas of Florida?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes! Tabla Catering proudly provides wedding catering services across many areas of Florida, including Miami, Jacksonville, Gainesville, Daytona Beach, Kissimmee, Winter Park, Lake Nona, Oviedo, Clearwater Beach, and Fort Lauderdale.",
          },
        },
        {
          "@type": "Question",
          name: "How do we get started with planning our catering services?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It's easy! Just contact us with your event details. We’ll schedule a consultation to discuss your vision, budget, and food preferences. From there, we’ll craft a tailored plan to make your Indian wedding catering stress-free and delicious.",
          },
        },
      ],
    },
    organization_schema: {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Wedding Food Catering & Vendor Services",
      alternateName: "Tabla Catering",
      url: "https://www.tablacatering.com/services/wedding-catering-service",
      logo: "https://res.cloudinary.com/dv1bullaf/v1748121913/logo_akrz1z.webp",
      sameAs: [
        "https://m.facebook.com/tablaindiancatering",
        "https://www.instagram.com/tablaindiancatering",
      ],
    },
  },
  {
    url: "/ballroom-venue-orlando",
    local_schema: {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      name: "Elegant Ballroom Venue in Orlando, FL | Tabla Catering",
      image:
        "https://res.cloudinary.com/dv1bullaf/v1748121913/logo_akrz1z.webp",
      "@id":
        " https://www.tablacatering.com/ballroom-venue-orlando/#localbusiness",
      url: " https://www.tablacatering.com/ballroom-venue-orlando",
      telephone: "+1-407-726-4020",
      servesCuisine: ["Indian", "Thai", "Indo-Chinese"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "5829 Grand National Dr, Ballroom Building",
        addressLocality: "Orlando",
        addressRegion: "FL",
        postalCode: "32819",
        addressCountry: "US",
      },
      sameAs: [
        "https://www.facebook.com/tablaindiancatering",
        "https://www.instagram.com/tablaindiancatering/",
      ],
    },
    organization_schema: {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: " Wedding Party Favors & Gift Box Services | Tabla Catering ",
      alternateName: "Tabla Catering",
      url: "  https://www.tablacatering.com/ballroom-venue-orlando",
      logo: "https://res.cloudinary.com/dv1bullaf/v1748121913/logo_akrz1z.webp",
      sameAs: [
        "https://m.facebook.com/tablaindiancatering",
        "https://www.instagram.com/tablaindiancatering",
      ],
    },
  },
  {
    url: "/catering-packages",
    local_schema: {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      name: "Catering Packages & Pricing | Tabla Catering",
      image:
        "https://res.cloudinary.com/dv1bullaf/v1748121913/logo_akrz1z.webp",
      "@id": "https://www.tablacatering.com/catering-packages/#restaurant",
      url: "https://www.tablacatering.com/catering-packages",
      telephone: "+1-407-726-4020",
      servesCuisine: ["Indian", "Thai", "Indo-Chinese"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "5829 Grand National Dr, Ballroom Building",
        addressLocality: "Orlando",
        addressRegion: "FL",
        postalCode: "32819",
        addressCountry: "US",
      },
      sameAs: [
        "https://www.facebook.com/tablaindiancatering",
        "https://www.instagram.com/tablaindiancatering/",
      ],
    },
    organization_schema: {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Catering Packages & Pricing | Tabla Catering",
      alternateName: "Tabla Catering",
      url: "https://www.tablacatering.com/catering-packages",
      logo: "https://res.cloudinary.com/dv1bullaf/v1748121913/logo_akrz1z.webp",
      sameAs: [
        "https://m.facebook.com/tablaindiancatering",
        "https://www.instagram.com/tablaindiancatering",
      ],
    },
  },
  {
    url: "/contactus",
    organization_schema: {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Contact Tabla Catering Experts",
      alternateName: "Tabla Catering",
      url: "https://www.tablacatering.com/contactus",
      logo: "https://res.cloudinary.com/dv1bullaf/v1748121913/logo_akrz1z.webp",
      sameAs: [
        "https://m.facebook.com/tablaindiancatering",
        "https://www.instagram.com/tablaindiancatering",
      ],
    },
    local_schema: {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      name: "Contact Tabla Catering Experts",
      image: "/v1748121913/logo_akrz1z.webp",
      "@id": "https://www.tablacatering.com/contactus/#restaurant",
      url: "https://www.tablacatering.com/contactus/",
      telephone: "+1-407-726-4020",
      servesCuisine: ["Indian", "Thai", "Indo-Chinese"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "5829 Grand National Dr, Ballroom Building",
        addressLocality: "Orlando",
        addressRegion: "FL",
        postalCode: "32819",
        addressCountry: "US",
      },
      sameAs: [
        "https://www.facebook.com/tablaindiancatering",
        "https://www.instagram.com/tablaindiancatering/",
      ],
    },
  },

  // Inner Locations Schemas
  {
    url: "/locations/full-service-catering-miami",
    local_schema:
    {
      "@context": "https://schema.org",

      "@type": "LocalBusiness",

      "name": "Tabla Indian Catering",

      "image": "https://www.tablacatering.com/_next/image?url=%2Fshared%2Flogo.webp&w=384&q=75",

      "@id": "https://www.tablacatering.com/full-service-catering-miami/#catering",

      "url": "https://www.tablacatering.com/full-service-catering-miami/#catering ",

      "telephone": "+1 407-726-4020",

      "priceRange": "$20",

      "address": {
        "@type": "PostalAddress",

        "streetAddress": "2450 W 84th St Suite 8",

        "addressLocality": "Miami",

        "addressRegion": "FL",

        "postalCode": "33016",

        "addressCountry": "US"
      },

      "geo": {
        "@type": "GeoCoordinates",

        "latitude": 40.741895,

        "longitude": -73.989308
      }
    },
    faq_schema: {
      "@context": "https://schema.org",

      "@type": "FAQPage",

      "mainEntity": [
        {
          "@type": "Question",

          "name": "What are the best options for Indian Catering in Miami for weddings and events?",

          "acceptedAnswer": {
            "@type": "Answer",

            "text": "Tabla catering offers Indian, Indo-Chinese, and Halal menus with buffet or plated delivery for weddings, corporate events, and private parties in Miami."
          }
        },

        {
          "@type": "Question",

          "name": "Which companies provide authentic Indian Food Catering in Miami with customizable menus?",

          "acceptedAnswer": {
            "@type": "Answer",

            "text": "Tabla Miami is known for offering personalized Indian catering menus including vegetarian, vegan, and regional cuisines tailored to event themes and guest preferences."
          }
        },

        {
          "@type": "Question",

          "name": "How can I book Wedding Food Catering in Miami for a traditional Indian celebration?",

          "acceptedAnswer": {
            "@type": "Answer",

            "text": "You can book Tabla Miami by requesting a free quote online or calling their team. They offer tastings, custom menu planning, and full wedding catering services."
          }
        },

        {
          "@type": "Question",

          "name": "Why should you choose specialized Wedding Caterers in Miami for Indian functions?",

          "acceptedAnswer": {
            "@type": "Answer",

            "text": "Specialized Indian wedding caterers understand cultural traditions, food preferences, and ethnic dining styles, ensuring an authentic celebration experience."
          }
        },

        {
          "@type": "Question",

          "name": "Can business catering services in Miami include Indian cuisine for corporate events?",

          "acceptedAnswer": {
            "@type": "Answer",

            "text": "Yes, Tabla provides Indian business lunches, boxed meals, and buffets for corporate meetings, conferences, and office celebrations."
          }
        },

        {
          "@type": "Question",

          "name": "What are commercial catering services in Miami, and how do they differ from private catering?",

          "acceptedAnswer": {
            "@type": "Answer",

            "text": "Commercial catering serves large events like conferences and galas, while private catering focuses on smaller events such as birthdays or family dinners."
          }
        },

        {
          "@type": "Question",

          "name": "Which private catering services in Miami are best for small family gatherings or parties?",

          "acceptedAnswer": {
            "@type": "Answer",

            "text": "Tabla Miami offers flexible menus with appetizers, chaats, and buffet trays for birthdays, anniversaries, and intimate gatherings."
          }
        },

        {
          "@type": "Question",

          "name": "How much does catering for weddings in Miami cost with an Indian menu?",

          "acceptedAnswer": {
            "@type": "Answer",

            "text": "Wedding catering packages in Miami start at around $40 per person, with final pricing depending on menu selections, service style, and guest count."
          }
        },

        {
          "@type": "Question",

          "name": "Why are wedding buffet catering services popular for Indian weddings in Miami?",

          "acceptedAnswer": {
            "@type": "Answer",

            "text": "Buffet catering is ideal for large festive events, offering guests a wide variety of Indian dishes, live stations, and desserts."
          }
        },

        {
          "@type": "Question",

          "name": "Can lunch catering in Miami include Indian thali or vegetarian options?",

          "acceptedAnswer": {
            "@type": "Answer",

            "text": "Yes, Tabla provides thali-style lunch catering along with full vegetarian and vegan menu options on request."
          }
        },

        {
          "@type": "Question",

          "name": "What catering packages are available in Miami for Indian weddings and parties?",

          "acceptedAnswer": {
            "@type": "Answer",

            "text": "Tabla offers tiered catering packages (Silver, Gold, Platinum) with customizable appetizers, mains, desserts, and live cooking stations."
          }
        },

        {
          "@type": "Question",

          "name": "Which catering companies in Miami provide breakfast catering with Indian dishes?",

          "acceptedAnswer": {
            "@type": "Answer",

            "text": "Tabla Miami offers Indian breakfast catering including dosas, idlis, parathas, and Indo-fusion breakfast platters."
          }
        },

        {
          "@type": "Question",

          "name": "Can private catering services in Miami handle intimate Haldi or Sangeet ceremonies?",

          "acceptedAnswer": {
            "@type": "Answer",

            "text": "Yes, Tabla provides custom menus for Haldi and Sangeet ceremonies, including festive snacks, drinks, and themed food stations."
          }
        },

        {
          "@type": "Question",

          "name": "What are the best small party catering options in Miami for authentic Indian food?",

          "acceptedAnswer": {
            "@type": "Answer",

            "text": "Tabla Miami offers small tray orders, buffets, and live chaat stations perfect for house parties, anniversaries, and family events."
          }
        },

        {
          "@type": "Question",

          "name": "Which Miami corporate catering companies serve Indian cuisine for business events?",

          "acceptedAnswer": {
            "@type": "Answer",

            "text": "Tabla is a popular choice for Indian corporate catering, providing hot lunch buffets, box lunches, and vegetarian options for office events."
          }
        },

        {
          "@type": "Question",

          "name": "Why is food catering in Miami, FL, important for big occasions like anniversaries or receptions?",

          "acceptedAnswer": {
            "@type": "Answer",

            "text": "Professional catering ensures high-quality food, timely service, and stress-free hosting, allowing hosts to enjoy the celebration."
          }
        },

        {
          "@type": "Question",

          "name": "What makes Indian catering in Miami different from other catering services?",

          "acceptedAnswer": {
            "@type": "Answer",

            "text": "Indian catering offers diverse regional dishes, live food stations, and vegetarian/vegan options, unlike standard American catering services."
          }
        },

        {
          "@type": "Question",

          "name": "Which catering companies in Miami specialize in anniversary catering with Indian cuisine?",

          "acceptedAnswer": {
            "@type": "Answer",

            "text": "Tabla Miami provides customizable anniversary catering, romantic menu packages, and private event hosting options."
          }
        },

        {
          "@type": "Question",

          "name": "Can I get a Gujarati catering menu in Miami for traditional vegetarian functions?",

          "acceptedAnswer": {
            "@type": "Answer",

            "text": "Yes, Tabla offers Gujarati catering menus including dal, undhiyu, thepla, farsan, and traditional sweets for vegetarian weddings and events."
          }
        },

        {
          "@type": "Question",

          "name": "Which caterers offer Indian Chinese catering in Miami for fusion-style parties?",

          "acceptedAnswer": {
            "@type": "Answer",

            "text": "Tabla Miami is known for Indo-Chinese fusion catering with dishes like Hakka noodles, Chili Paneer, and Manchurian for themed parties."
          }
        },

        {
          "@type": "Question",

          "name": "How do Haldi Ceremony Catering services in Miami customize menus for cultural traditions?",

          "acceptedAnswer": {
            "@type": "Answer",

            "text": "Tabla designs festive Haldi menus including snacks, fresh juices, and light vegetarian meals to suit cultural traditions."
          }
        },

        {
          "@type": "Question",

          "name": "Why should you hire Sangeet Night Catering in Miami for an authentic Indian experience?",

          "acceptedAnswer": {
            "@type": "Answer",

            "text": "Tabla’s Sangeet catering includes food stalls, sweets, and authentic Indian dishes that capture the festive spirit of Indian weddings."
          }
        },

        {
          "@type": "Question",

          "name": "Which Wedding Reception Catering in Miami is best for Indian and Indo-Chinese cuisine?",

          "acceptedAnswer": {
            "@type": "Answer",

            "text": "Tabla Miami is highly rated for wedding reception catering, offering authentic Indian dishes alongside Indo-Chinese fusion menus."
          }
        },

        {
          "@type": "Question",

          "name": "How to choose between buffet catering and plated catering for weddings in Miami?",

          "acceptedAnswer": {
            "@type": "Answer",

            "text": "Buffet catering suits large weddings with diverse tastes, while plated catering is best for smaller, formal gatherings."
          }
        },

        {
          "@type": "Question",

          "name": "What factors make Indian Food Catering in Miami ideal for both private and corporate events?",

          "acceptedAnswer": {
            "@type": "Answer",

            "text": "Indian catering is ideal for private and corporate events due to its menu flexibility, variety of dishes, and ability to serve large guest groups."
          }
        }
      ]
    },
    website_schema: {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Tabla Indian Catering",
      "url": "https://www.tablacatering.com/locations/full-service-catering-miami",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://www.tablacatering.com/locations/full-service-catering-miami?search={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    },
    organization_schema: {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Tabla Catering",
      "alternateName": "Tabla Indian Catering",
      "url": "https://www.tablacatering.com/locations/full-service-catering-miami",
      "logo": "https://www.tablacatering.com/_next/image?url=%2Fshared%2Flogo.webp&w=384&q=75",
      "sameAs": [
        "https://m.facebook.com/tablaindiancatering",
        "https://www.instagram.com/tablaindiancatering"
      ]
    }

  },
  {
    url: "/locations/full-service-catering-orlando",
    local_schema:
    {

      "@context": "https://schema.org",

      "@type": "LocalBusiness",

      "name": "Tabla Indian Catering",

      "image": "https://www.tablacatering.com/_next/image?url=%2Fshared%2Flogo.webp&w=384&q=75",

      "@id": "https://www.tablacatering.com/full-service-catering-orlando/#restaurant",

      "url": "https://www.tablacatering.com/full-service-catering-orlando",

      "telephone": "+1 407-726-4020",

      "priceRange": "$20",

      "address": {

        "@type": "PostalAddress",

        "streetAddress": "5829 Grand National Dr Suite C",

        "addressLocality": "Orlando",

        "addressRegion": "FL",

        "postalCode": "32819",

        "addressCountry": "US"

      },

      "geo": {

        "@type": "GeoCoordinates",

        "latitude": 28.4770929,

        "longitude": -81.45494

      }

    },
    faq_schema: {

      "@context": "https://schema.org",

      "@type": "FAQPage",

      "mainEntity": [{

        "@type": "Question",

        "name": "What types of catering services does Tabla Catering offer?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "We provide complete wedding and private parties, corporate lunches, brunch, and additional wedding activities, tray orders, and restaurant buyouts."

        }

      }, {

        "@type": "Question",

        "name": "Does Tabla Catering handle wedding events?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Absolutely! Our professional wedding caterers will prepare menus, including BBQ spreads to exquisite buffets, that will suit your wedding day."

        }

      }, {

        "@type": "Question",

        "name": "Absolutely! Our professional wedding caterers will prepare menus, including BBQ spreads to exquisite buffets, that will suit your wedding day.",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes, we offer special packages for intimate events, including catering for kids' parties and birthday celebrations."

        }

      }, {

        "@type": "Question",

        "name": "Can Tabla Catering manage corporate events?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "we are trusted corporate event caterers, offering lunch boxes, buffets, and plated options for office meetings and conferences."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer menu tastings?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes! We provide menu tastings so you can finalize your selections with confidence before your event."

        }

      }, {

        "@type": "Question",

        "name": "Do you bring staff on-site to catering events?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes, we also have professional on-site personnel (servers, setup crew, and occasionally chefs). This is the guarantee when you have a smooth event, and your guests will have an amazing service throughout."

        }

      }, {

        "@type": "Question",

        "name": "What areas do you serve?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "We are based in Orlando and the surrounding neighborhoods, but we travel far to get to your special events. Get in touch with us to find out the availability and catering to your location."

        }

      }, {

        "@type": "Question",

        "name": "Do you cater to custom menus for weddings and private events?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Absolutely. Each event is a special occasion, and we take great pride in crafting our menu to suit your individual needs. We support dietary needs (vegetarian, vegan, halal, gluten-free) and design a buffet that will please everyone attending."

        }

      }, {

        "@type": "Question",

        "name": "Do you deal with wedding vendors and planners?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes - we are already partners with wedding organizers, decorators, and planners to help everything run smoothly. Our catering will be a part of the entire operational process of your event."

        }

      }]

    },
    website_schema: {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Tabla Indian Catering",
      "url": "https://www.tablacatering.com/locations/full-service-catering-orlando",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://www.tablacatering.com/locations/full-service-catering-orlando?search={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    },
    organization_schema: {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Tabla Catering",
      "alternateName": "Tabla Indian Catering",
      "url": "https://www.tablacatering.com/locations/full-service-catering-orlando",
      "logo": "https://www.tablacatering.com/_next/image?url=%2Fshared%2Flogo.webp&w=384&q=75",
      "sameAs": [
        "https://m.facebook.com/tablaindiancatering",
        "https://www.instagram.com/tablaindiancatering"
      ]
    }

  },
  {
    url: "/locations/full-service-catering-jacksonville",
    local_schema: {
      "@context": "https://schema.org",

      "@type": "LocalBusiness",

      "name": "Tabla Indian Catering Jacksonville",

      "image": "https://www.tablacatering.com/_next/image?url=%2Fshared%2Flogo.webp&w=384&q=75",

      "@id": "https://www.tablacatering.com/locations/full-service-catering-jacksonville/#restaurant",

      "url": "https://www.tablacatering.com/locations/full-service-catering-jacksonville",

      "telephone": "+1 407-726-4020",

      "priceRange": "$20",

      "address": {

        "@type": "PostalAddress",

        "streetAddress": "4955 Belfort Rd Ste 100",

        "addressLocality": "Jacksonville",

        "addressRegion": "FL",

        "postalCode": "32256",

        "addressCountry": "US"

      },

      "geo": {

        "@type": "GeoCoordinates",

        "latitude": 30.2448243,

        "longitude": -81.5829892

      }
    },
    faq_schema: {

      "@context": "https://schema.org",

      "@type": "FAQPage",

      "mainEntity": [

        {

          "@type": "Question",

          "name": "What types of catering services are available in Jacksonville?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "Jacksonville offers a variety of catering services including BBQ catering, wedding catering, corporate catering, brunch catering, and small party catering. At Tabla Catering, we design menus tailored to each event."

          }

        },

        {

          "@type": "Question",

          "name": "Which is the best company for catering services in Jacksonville, FL?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "The best catering companies in Jacksonville, FL, offer great taste, excellent service, and versatile menus. Tabla Catering is a top choice for family gatherings, corporate events, and personal celebrations."

          }

        },

        {

          "@type": "Question",

          "name": "Do catering companies in Jacksonville, FL, provide BBQ catering?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "Yes! Jacksonville, FL, has many caterers, including Tabla Catering, which provides BBQ catering for weddings, outdoor parties, and casual celebrations."

          }

        },

        {

          "@type": "Question",

          "name": "How do I choose wedding caterers in Jacksonville?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "When choosing wedding caterers in Jacksonville, look for menu customization and experience in handling large events with halal catering, vegetarian catering, or BBQ catering options."

          }

        },

        {

          "@type": "Question",

          "name": "Can I book breakfast catering in Jacksonville for office meetings?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "Absolutely! Many caterers, including Tabla Catering, provide breakfast catering with healthy, vibrant options ideal for corporate meetings or morning events in Jacksonville."

          }

        },

        {

          "@type": "Question",

          "name": "Where can I find baby shower catering near me in Jacksonville?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "Tabla Catering offers baby shower catering services in Jacksonville with themed menus, savory and sweet dishes, and customized options for intimate celebrations."

          }

        },

        {

          "@type": "Question",

          "name": "Do catering services in Jacksonville offer healthy catering options?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "Yes, many catering companies in Jacksonville, including Tabla Catering, provide healthy catering options such as vegetarian, vegan, and low-fat dishes."

          }

        },

        {

          "@type": "Question",

          "name": "What is the average cost of small party catering in Jacksonville?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "The cost of small party catering in Jacksonville depends on the menu and guest count. Tabla Catering provides flexible packages that fit most budgets."

          }

        },

        {

          "@type": "Question",

          "name": "Can private catering services in Jacksonville handle wedding showers or bridal showers?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "Yes, private catering services in Jacksonville, like Tabla Catering, specialize in wedding showers and bridal showers with personalized menus and tailored services."

          }

        },

        {

          "@type": "Question",

          "name": "Are catering restaurants in Jacksonville also available as wedding vendors?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "Yes, many catering firms in Jacksonville also serve as full-service wedding vendors, offering catering, event setup, display, and professional party management."

          }

        }

      ]

    },
    website_schema: {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Tabla Indian Catering",
      "url": "https://www.tablacatering.com/locations/full-service-catering-jacksonville",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://www.tablacatering.com/locations/full-service-catering-jacksonville?search={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    },
    organization_schema: {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Tabla Catering",
      "alternateName": "Tabla Indian Catering",
      "url": "https://www.tablacatering.com/locations/full-service-catering-jacksonville",
      "logo": "https://www.tablacatering.com/_next/image?url=%2Fshared%2Flogo.webp&w=384&q=75",
      "sameAs": [
        "https://m.facebook.com/tablaindiancatering",
        "https://www.instagram.com/tablaindiancatering"
      ]
    }

  },
  {
    url: "/locations/full-service-catering-west-palm-beach",
    faq_schema: {

      "@context": "https://schema.org",

      "@type": "FAQPage",

      "mainEntity": [

        {

          "@type": "Question",

          "name": "What types of catering services do you offer in West Palm Beach?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "Tabla Catering offers complete catering services including weddings, corporate events, private celebrations, brunch, and dinner in West Palm Beach, FL."

          }

        },

        {

          "@type": "Question",

          "name": "Do you offer Indian food catering in West Palm Beach?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "Yes — Tabla provides high-quality Indian cuisine using fresh ingredients. Our Indian catering menu includes both classic and modern dishes for any event."

          }

        },

        {

          "@type": "Question",

          "name": "How can I book catering in West Palm Beach, FL?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "You can book catering by calling or visiting Tabla Catering's website and speaking with our team. We will handle all details and secure the date of your event."

          }

        },

        {

          "@type": "Question",

          "name": "Do you provide wedding catering in Palm Beach?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "Absolutely. Our wedding catering services include buffet, plated meals, and multi-day events to make your celebration unforgettable."

          }

        },

        {

          "@type": "Question",

          "name": "Do you offer breakfast catering options in West Palm Beach?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "Yes, we provide breakfast and brunch catering for business meetings, retreats, and morning gatherings of any size."

          }

        },

        {

          "@type": "Question",

          "name": "Are corporate catering services available in West Palm Beach?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "Yes — local businesses rely on our professional catering services for full-service corporate events that leave a lasting impression."

          }

        },

        {

          "@type": "Question",

          "name": "Do you offer lunch catering in West Palm Beach?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "Yes, our lunch catering menu includes a variety of vegetarian, non-vegetarian, and fusion dishes, perfect for corporate or social events."

          }

        },

        {

          "@type": "Question",

          "name": "Can you cater for events outside West Palm Beach, FL?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "Yes, we also provide catering to nearby Florida areas. Contact us to check availability for your location."

          }

        },

        {

          "@type": "Question",

          "name": "Do you offer customizable catering menus in Florida?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "Yes, every menu can be customized to match your event theme, guest preferences, and dietary requirements."

          }

        },

        {

          "@type": "Question",

          "name": "Why choose Tabla Palm Beach catering services?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "We bring heart, flavor, and professionalism to every event — ensuring each meal feels special and every guest leaves happy."

          }

        }

      ]

  },

  }

];
export default async function Layout({ children }: { children: React.ReactNode }) {
  const headersList = await headers();
  const path = headersList.get("x-original-uri") || "/";

  const matchedSchema = schemas.find((schema) => schema.url === path);
  const canonicalUrl = `https://www.tablacatering.com${path}`;

  const isHomePage = path === "/";

 
  const homeSEO = {
    title: "Indian Food Catering for Offices, Events, Parties | Tabla Catering",
    description:
      "Tabla Catering offers professional Indian food catering for offices, parties & events. Enjoy fresh, authentic flavors and reliable service tailored to make every celebration memorable.",
    keywords:
      "catering services, breakfast catering, indian food caterers, indian caterers, lunch catering, brunch catering, corporate lunch catering, party catering, boxed lunch catering, chinese food catering, halal catering",
    image: "https://www.tablacatering.com/shared/cateringNationwideLogo.jpg",
    url: "https://www.tablacatering.com/",
  };

  return (
    <html lang="en">
      <head>

        {/* Inject Homepage SEO */}
        {isHomePage && (
          <>
            <title>{homeSEO.title}</title>
            <meta name="description" content={homeSEO.description} />
            <meta name="keywords" content={homeSEO.keywords} />
            <link rel="canonical" href={homeSEO.url} />

            <meta property="og:title" content={homeSEO.title} />
            <meta property="og:description" content={homeSEO.description} />
            <meta property="og:image" content={homeSEO.image} />
            <meta property="og:url" content={homeSEO.url} />

            <meta name="twitter:title" content={homeSEO.title} />
            <meta name="twitter:description" content={homeSEO.description} />
            <meta name="twitter:image" content={homeSEO.image} />
          </>
        )}

        {/* Facebook Pixel */}
        <Script
          id="facebook-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s){
                if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '1434023414642911');
              fbq('track', 'PageView');
            `,
          }}
        />

        <noscript>
          <Image
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=1434023414642911&ev=PageView&noscript=1"
            alt="Facebook Pixel"
          />
        </noscript>

        {/* Google Tag Manager */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-JHW6867LNN"
          async
        />

        <Script
          id="gtm-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-JHW6867LNN');
            `,
          }}
        />

        {/* Schema Markup */}
        {matchedSchema && (
          <>
            {matchedSchema.local_schema && (
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify(matchedSchema.local_schema),
                }}
              />
            )}

            {matchedSchema.organization_schema && (
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify(matchedSchema.organization_schema),
                }}
              />
            )}

            {matchedSchema.faq_schema && (
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify(matchedSchema.faq_schema),
                }}
              />
            )}
          </>
        )}

        <link rel="canonical" href={canonicalUrl} />
      </head>

      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5GXKZ9NX"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>

        <PixelScripts />
        <PostHogProvider>{children}</PostHogProvider>
      </body>
    </html>
  );
}
