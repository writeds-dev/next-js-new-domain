import "@/app/globals.scss";
import Script from "next/script";
import PixelScripts from "@/components/pixelScripts";
import AppGlobalProviders from "./Providers/AppGlobalProviders";
import SchemaScript from "@/Schema/page";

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
    url: "/locations/catering-services-miami",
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
    url: "/locations/catering-services-orlando",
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
    url: "/locations/catering-services-jacksonville",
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

  },
  {
    url: "/locations/catering-services-winter-park",
    faq_schema: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [{
        "@type": "Question",
        "name": "What catering services do you offer in Winter Park?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We handle complete catering for weddings, plus business gatherings or personal get-togethers - birthdays, morning meetups, midday meals, and similar occasions. Besides that, you can grab tray setups or take over the whole restaurant if needed."
        }
      }, {
        "@type": "Question",
        "name": "Do you offer customizable catering packages in Winter Park?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yep! Every menu can be changed however you like - pick meals that fit your party vibe, what guests enjoy, or specific eating needs."
        }
      }, {
        "@type": "Question",
        "name": "How far in advance should I book catering in Winter Park?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "For weddings or big gatherings, it’s best to book around 1 to 3 months ahead. When it comes to smaller get-togethers, you might snag a spot faster - it depends on what's open."
        }
      }, {
        "@type": "Question",
        "name": "Do you provide on-site staff for catering events?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. Our professional staff handles setup, service, and cleanup to ensure a seamless experience."
        }
      }, {
        "@type": "Question",
        "name": "Can you handle corporate catering orders for Winter Park offices?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes — we specialize in Winter Park corporate catering, offering breakfast, lunch, and dinner packages suitable for any workplace event."
        }
      }, {
        "@type": "Question",
        "name": "Do you offer delivery and setup for catering events?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yep. We’ll bring it to you, get everything ready, or even handle serving - based on what you need for your event."
        }
      }, {
        "@type": "Question",
        "name": "What cuisines are included in your Winter Park catering menu?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our menu includes Indian cuisine, Indo-Chinese, fusion dishes, vegetarian and vegan options, halal-friendly choices, and special grill items."
        }
      }]
    },
    website_schema: {
      "@context": "https://schema.org/",
      "@type": "WebSite",
      "name": "Tabla Indian Catering",
      "url": "https://www.tablacatering.com/locations/catering-services-winter-park",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://www.tablacatering.com/locations/catering-services-winter-park{search_term_string}https://www.tablacatering.com/locations/catering-services-winter-park",
        "query-input": "required name=search_term_string"
      }
    },
    organization_schema: {

      "@context": "https://schema.org",

      "@type": "Organization",

      "name": "Premium Catering Services in Winter Park, FL",

      "alternateName": "Tabla Indian Catering",

      "url": "https://www.tablacatering.com/locations/catering-services-winter-park",

      "logo": "https://www.tablacatering.com/locations/catering-services-winter-park"

    }
  },
  {
    url: "/locations/catering-services-schaumburg",
    faq_schema: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [{
        "@type": "Question",
        "name": "What catering services do you offer in Schaumburg?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We cater to weddings, corporations, private events, small parties, breakfast and lunch, grill menus, and personalized packages to suit any occasion."
        }
      }, {
        "@type": "Question",
        "name": "Can I customize my catering menu?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. We develop customizable menus relevant to your event theme, nutritional requirements, dishes tastes, and number of guests."
        }
      }, {
        "@type": "Question",
        "name": "Do you offer breakfast and lunch catering in Schaumburg?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we do cater full breakfast service, hot lunch buffets and lunch boxes and corporate lunch menus in offices and events."
        }
      }, {
        "@type": "Question",
        "name": "Do you provide grill catering services?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, our grill catering menu in Schaumburg has tandoori, kebabs, paneer skewers, and personalized life grills."
        }
      }, {
        "@type": "Question",
        "name": "Do you handle corporate catering for Schaumburg offices?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we offer meetings, conferences, training, holiday lunches, and office celebrations at a flexible menu and timely service."
        }
      }, {
        "@type": "Question",
        "name": "How early should I book catering in Schaumburg?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "For weddings and large events, book 2–3 months ahead. For corporate or small gatherings, advance notice of 5–7 days is recommended."
        }
      }, {
        "@type": "Question",
        "name": "Do you offer private catering for small parties?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes — we specialize in small party catering for birthdays, family celebrations, home events, and intimate gatherings of all sizes."
        }
      }]
    },
    website_schema: {
      "@context": "https://schema.org/",
      "@type": "WebSite",
      "name": "Catering Services in Schaumburg, IL",
      "url": "https://www.tablacatering.com/locations/catering-services-schaumburg",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://www.tablacatering.com/locations/catering-services-schaumburg{search_term_string}https://www.tablacatering.com/locations/catering-services-schaumburg",
        "query-input": "required name=search_term_string"
      }
    },
    organization_schema: {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Catering Services in Schaumburg, IL",
      "alternateName": "Tabla Indian Catering",
      "url": "https://www.tablacatering.com/locations/catering-services-schaumburg",
      "logo": ""
    }
  },

  {
    url: "/locations/catering-services-richmond",
    faq_schema: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [{
        "@type": "Question",
        "name": "What are your catering services in Richmond, KY?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We offer wedding catering, corporate events, small parties, birthdays, and small gatherings, breakfast catering, lunch catering, grill catering, and large celebrations."
        }
      }, {
        "@type": "Question",
        "name": "Is my catering menu customizable?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. Every menu is customized to your event theme, diet, favorite flavors and the number of guests."
        }
      }, {
        "@type": "Question",
        "name": "Do you provide breakfast and lunch catering in Richmond?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes--we have a breakfast and lunch delivery system available to offices, schools, individual events, and weekend parties."
        }
      }, {
        "@type": "Question",
        "name": "Do you provide grill catering services in Richmond?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! Our grill catering service comprises tandoori, skewers, kebabs, paneer tikka, and fusion grill items- ideal in both outdoor and casual events."
        }
      }, {
        "@type": "Question",
        "name": "Do you handle corporate catering in Richmond, KY?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Indeed, we serve regional workplaces alongside company gatherings, workshops, or conferences - offering adaptable dining solutions marked by professionalism. While meeting diverse needs efficiently."
        }
      }, {
        "@type": "Question",
        "name": "How far in advance should I book catering in Richmond?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We suggest reserving your spot 2–4 weeks ahead. When it’s a wedding or big gathering, doing so sooner means better options for food choices plus staffing."
        }
      }, {
        "@type": "Question",
        "name": "Do you offer private catering for small parties?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Indeed, our focus is on compact gatherings in Richmond, delivering tailored meal options for cozy occasions, children's birthdays, or household festivities."
        }
      }]
    },
    website_schema: {
      "@context": "https://schema.org/",
      "@type": "WebSite",
      "name": "Tabla Indian Catering",
      "url": "https://www.tablacatering.com/locations/catering-services-richmond",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://www.tablacatering.com/locations/catering-services-richmond{search_term_string}https://www.tablacatering.com/locations/catering-services-richmond",
        "query-input": "required name=search_term_string"
      }
    },
    organization_schema: {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Premium Catering Services in Richmond, KY",
      "alternateName": "Tabla Indian Catering",
      "url": "https://www.tablacatering.com/locations/catering-services-richmond",
      "logo": "https://www.tablacatering.com/_next/image?url=%2Fshared%2Flogo.webp&w=256&q=75"
    }
  },

  {
    url: "/locations/catering-services-the-colony",
    faq_schema: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [{
        "@type": "Question",
        "name": "What catering services do you offer in The Colony, TX?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our services include wedding catering, corporate catering, private parties catering, breakfast and lunch catering, grill catering, and tailor-made event menus in The Colony."
        }
      }, {
        "@type": "Question",
        "name": "Can I customize my catering menu?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Our menus are all adjustable according to the size of the event, cuisine, dietary requirements, and style of service."
        }
      }, {
        "@type": "Question",
        "name": "Do you offer breakfast and lunch catering in The Colony?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. We offer breakfast spreads, buffet lunches, and office-friendly lunch programmes at meetings and functions."
        }
      }, {
        "@type": "Question",
        "name": "Do you have grill catering services in The Colony?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. The grill menu is best suited to the outdoor special events, parties, and celebrations requiring bold crowd-appealing flavors."
        }
      }, {
        "@type": "Question",
        "name": "Do you offer corporate catering for The Colony Business?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We cater to both small-scale special events, like office lunches, and big company projects, like events with high levels of professionalism and reliability."
        }
      }, {
        "@type": "Question",
        "name": "How early should I book catering in The Colony?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We suggest making a reservation for at least 2- 4 weeks. Larger occasions like weddings might require faster bookings to ensure that they are available."
        }
      }, {
        "@type": "Question",
        "name": "Do you offer private catering for small parties?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Our small party catering services are ideal for home events, family gatherings, and intimate celebrations."
        }
      }]
    },
    website_schema: {
      "@context": "https://schema.org/",
      "@type": "WebSite",
      "name": "Tabla Indian Catering",
      "url": "https://tablacatering.com/locations/catering-services-the-colony",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://tablacatering.com/locations/catering-services-the-colony{search_term_string}https://tablacatering.com/locations/catering-services-the-colony",
        "query-input": "required name=search_term_string"
      }
    },
    organization_schema: {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Premium Catering Services in The Colony, TX",
      "alternateName": "Tabla Indian Catering",
      "url": "https://tablacatering.com/locations/catering-services-the-colony",
      "logo": "https://www.tablacatering.com/_next/image?url=%2Fshared%2Flogo.webp&w=256&q=75",
      "sameAs": [
        "https://m.facebook.com/tablaindiancatering",
        "https://www.instagram.com/tablaindiancatering"
      ]
    }

  },

  {
    url: "/locations/catering-gainesville",
    faq_schema: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [{
        "@type": "Question",
        "name": " What catering services do you provide in Gainesville, FL?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We provide full catering in Gainesville - whether it’s a wedding, business gathering, brunch or morning meal; for private events, we adjust the menu depending on guest count."
        }
      }, {
        "@type": "Question",
        "name": "Do you offer custom-made catering services in Gainesville?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. All the packages are completely customizable: select menus, portion sizes, service style, and dietary options to accommodate your event."
        }
      }, {
        "@type": "Question",
        "name": "Do you provide breakfast or brunch catering in Gainesville, FL?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. We cater to breakfast and brunch services at corporate events, meetings, and other personal gatherings with light and hearty menu choices."
        }
      }, {
        "@type": "Question",
        "name": "Why is Tabla one of the best catering companies in Gainesville?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We are one of the most trusted catering companies in Gainesville because of our link to Tabla Indian Restaurant, good quality of food, custom packages, and service delivery."
        }
      }, {
        "@type": "Question",
        "name": "Do you provide wedding catering in Gainesville?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Our specialty lies in wedding and celebration catering, elegant menus, professional service, and a customized experience on your big day."
        }
      }, {
        "@type": "Question",
        "name": "Do you offer food services for personal events or get-togethers?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Indeed. Our team provides personalized meal arrangements alongside intimate event dining across Gainesville - ideal for celebrations like birthdays or milestones, also suitable for reunions and personal gatherings."
        }
      }, {
        "@type": "Question",
        "name": "How far in advance should I book catering in Gainesville, FL?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We suggest arranging catering around 2-3 weeks ahead. When it’s a wedding or big gathering, reserving sooner means better chances of getting what you need while making things easier overall."
        }
      }, {
        "@type": "Question",
        "name": "Could you share your Gainesville catering options for us to look over?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Indeed. Our Gainesville catering selection features Indian dishes, brunch offerings, breakfast packages, also flexible choices. Reach out to see available menus or receive tailored suggestions."
        }
      }]
    },
    website_schema: {
      "@context": "https://schema.org/",
      "@type": "WebSite",
      "name": "Tabla Catering",
      "url": "https://www.tablacatering.com/locations/catering-gainesville",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://www.tablacatering.com/locations/catering-gainesville{search_term_string}https://www.tablacatering.com/locations/catering-gainesville",
        "query-input": "required name=search_term_string"
      }
    },
    organization_schema: {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Catering Gainesville FL for Events & Parties",
      "alternateName": "Tabla Indian Catering",
      "url": "https://www.tablacatering.com/locations/catering-gainesville",
      "logo": "https://www.tablacatering.com/_next/image?url=%2Fshared%2Flogo.webp&w=256&q=75",
      "sameAs": [
        "https://m.facebook.com/tablaindiancatering",
        "https://www.instagram.com/tablaindiancatering"
      ]
    }
  },

  {
    url: "/locations/catering-services-tampa",
    faq_schema: {

      "@context": "https://schema.org",

      "@type": "FAQPage",

      "mainEntity": [

        {

          "@type": "Question",

          "name": "Which catering options are available in Tampa?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "We offer complete catering services in Tampa, FL, including catering for weddings, brunch events, corporate gatherings, private parties, and large celebrations. Every menu can be customized to suit your event style, guest count, and preferences."

          }

        },

        {

          "@type": "Question",

          "name": "Are wedding catering options available in Tampa?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "Yes. Our Tampa wedding catering services include curated menus, tasting sessions, premium presentation, and full on-site team support to ensure a flawless wedding experience."

          }

        },

        {

          "@type": "Question",

          "name": "Can I book breakfast or brunch catering in Tampa?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "Absolutely. We provide breakfast and brunch catering in Tampa for corporate offices, retreats, social gatherings, and private events, offering flexible menu options to meet diverse needs."

          }

        },

        {

          "@type": "Question",

          "name": "Do you offer customizable catering menus in Tampa, FL?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "Yes, all our Tampa catering menus are fully customizable. You can choose your preferred cuisine, accommodate dietary requirements, adjust spice levels, and select the style of service based on your event."

          }

        },

        {

          "@type": "Question",

          "name": "How early should I book catering services in Tampa?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "For weddings, we recommend booking 2 to 6 months in advance. Corporate events and private gatherings typically require 1 to 4 weeks’ notice, depending on the event size and requirements."

          }

        },

        {

          "@type": "Question",

          "name": "Do you provide on-site staff and setup for Tampa events?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "Yes. We offer delivery, professional setup, servers, buffet attendants, and complete on-site support to ensure a smooth and stress-free catering experience in Tampa."

          }

        },

        {

          "@type": "Question",

          "name": "Do you offer catering for small private gatherings in Tampa?",

          "acceptedAnswer": {

            "@type": "Answer",

            "text": "Yes. Our small party catering packages in Tampa are ideal for intimate home gatherings, birthday celebrations, and family dinners."

          }

        }

      ]

    },
    website_schema: {

      "@context": "https://schema.org/",

      "@type": "WebSite",

      "name": "Tabla Indian Catering",

      "url": "https://www.tablacatering.com/locations/catering-services-tampa",

      "potentialAction": {

        "@type": "SearchAction",

        "target": "https://www.tablacatering.com/locations/catering-services-tampa{search_term_string}https://www.tablacatering.com/locations/catering-services-tampa",

        "query-input": "required name=search_term_string"

      }

    },
    organization_schema: {

      "@context": "https://schema.org",

      "@type": "Organization",

      "name": "Premium Catering Services in Tampa, FL",

      "alternateName": "Tabla Indian Catering",

      "url": "https://www.tablacatering.com/locations/catering-services-tampa",

      "logo": "https://www.tablacuisine.com/logo.webp"

    }
  },

  {
    url: "/locations/indian-catering-services-clermont",
    faq_schema: {

      "@context": "https://schema.org",

      "@type": "FAQPage",

      "mainEntity": [{

        "@type": "Question",

        "name": "What catering services do you offer in Clermont, FL?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "We provide full catering services, including weddings, corporate events, private gatherings, brunch, breakfast, and grill catering across Clermont."

        }

      }, {

        "@type": "Question",

        "name": "Can I customize my catering menu?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. Tabla Indian Catering offers fully customizable catering packages tailored to your event size, preferences, and dietary requirements."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer breakfast and lunch catering in Clermont?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Absolutely. We offer breakfast, brunch catering, and lunch catering options ideal for offices, meetings, and social events."

        }

      }, {

        "@type": "Question",

        "name": "Do you have grill catering services in Clermont?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. Our grill catering menu features tandoor-style and grilled Indian dishes perfect for outdoor and festive events."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer corporate catering for Clermont businesses?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. We specialize in corporate catering services, including meetings, conferences, training, and office celebrations."

        }

      }, {

        "@type": "Question",

        "name": "How early should I book catering in Clermont?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "We recommend booking as early as possible, especially for weddings and peak dates, to ensure availability."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer private catering for small parties?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. We provide private catering services for small gatherings, home events, and intimate celebrations."

        }

      }]

    },
    website_schema: {

      "@context": "https://schema.org/",

      "@type": "WebSite",

      "name": "Clermont Tabla Indian Catering",

      "url": "https://www.tablacatering.com/locations/catering-services-clermont",

      "potentialAction": {

        "@type": "SearchAction",

        "target": "https://www.tablacatering.com/locations/catering-services-clermont{search_term_string}https://www.tablacatering.com/locations/catering-services-clermont",

        "query-input": "required name=search_term_string"

      }

    },
    organization_schema: {

      "@context": "https://schema.org",

      "@type": "Organization",

      "name": "Premium Catering in Clermont, FL",

      "alternateName": "Tabla Indian Catering",

      "url": "https://www.tablacatering.com/locations/catering-services-clermont",

      "logo": "https://www.tablacatering.com/shared/logo.webp",

      "sameAs": [

        "https://www.facebook.com/tablaindiancatering?_rdr",

        "https://www.instagram.com/tablaindiancatering/#"

      ]

    }
  },

  {
    url: "/locations/indian-food-catering-eden-prairie",
    faq_schema: {

      "@context": "https://schema.org",

      "@type": "FAQPage",

      "mainEntity": [{

        "@type": "Question",

        "name": "What catering services do you offer in Eden Prairie?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "We provide full catering services including weddings, corporate events, private parties, brunch, breakfast catering, and grill catering throughout Eden Prairie."

        }

      }, {

        "@type": "Question",

        "name": "Can I customize my catering menu?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. We offer fully customizable catering packages based on your event size, menu preferences, and dietary needs."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer breakfast and lunch catering in Eden Prairie?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Absolutely. Tabla provides breakfast catering, brunch catering, and lunch packages for offices, meetings, and social gatherings."

        }

      }, {

        "@type": "Question",

        "name": "Do you have grill catering services in Eden Prairie?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. Our grill catering menu features tandoor-style and grilled Indian dishes, perfect for outdoor and festive events."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer corporate catering for Eden Prairie businesses?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. We specialize in corporate catering services for meetings, trainings, conferences, and office celebrations."

        }

      }, {

        "@type": "Question",

        "name": "How early should I book catering in Eden Prairie?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "We recommend booking as early as possible, especially for weddings and peak dates, to ensure availability."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer private catering for small parties?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. We provide private catering services for small gatherings, home events, and intimate celebrations."

        }

      }]

    },
    website_schema: {

      "@context": "https://schema.org/",

      "@type": "WebSite",

      "name": "Indian Food Catering for Events & Offices in Eden Prairie",

      "url": "https://www.tablacatering.com/locations/indian-food-catering-eden-prairie",

      "potentialAction": {

        "@type": "SearchAction",

        "target": "https://www.tablacatering.com/locations/indian-food-catering-eden-prairie{search_term_string}https://www.tablacatering.com/locations/indian-food-catering-eden-prairie",

        "query-input": "required name=search_term_string"

      }

    },
    organization_schema: {

      "@context": "https://schema.org",

      "@type": "Organization",

      "name": "Indian Food Catering for Events & Offices in Eden Prairie",

      "alternateName": "Tabla Indian Catering",

      "url": "https://www.tablacatering.com/locations/indian-food-catering-eden-prairie",

      "logo": "https://www.tablacatering.com/shared/logo.webp",

      "sameAs": [

        "https://www.facebook.com/tablaindiancatering",

        "https://www.instagram.com/tablaindiancatering"

      ]

    }
  },

  {
    url: "/locations/indian-food-catering-fort-worth",
    faq_schema: {

      "@context": "https://schema.org",

      "@type": "FAQPage",

      "mainEntity": [{

        "@type": "Question",

        "name": "What Indian catering services do you offer in Fort Worth?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "We provide full catering services, including weddings, corporate events, private gatherings, brunches, and breakfast catering. Our menus are flexible and designed to scale for events of all sizes."

        }

      }, {

        "@type": "Question",

        "name": "Can I customize my catering menu?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. All Tabla catering menus are customizable. Our team works with you to tailor dishes, portions, and selections based on your event type and guest preferences."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer breakfast and lunch catering in Fort Worth?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Absolutely. We offer breakfast catering, brunch catering, and lunch packages ideal for corporate meetings, daytime events, and celebrations."

        }

      }, {

        "@type": "Question",

        "name": "Do you have grill catering services in Fort Worth?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. Our grill catering menu features tandoor-style grilled dishes that add bold flavor and variety to events, especially outdoor or celebratory gatherings."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer corporate catering for Fort Worth businesses?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. Tabla provides professional corporate catering services in Fort Worth for offices, meetings, conferences, and company events."

        }

      }, {

        "@type": "Question",

        "name": "How early should I book catering in Fort Worth?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "We recommend booking as early as possible, especially for weddings and large events. Peak dates fill quickly to maintain quality and service standards."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer private catering for small parties?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. Our private catering services are perfect for intimate gatherings, family celebrations, and home events, with menus scaled to your guest count."

        }

      }, {

        "@type": "Question",

        "name": "What is the minimum number of guests required for Tabla catering?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Our catering service typically requires a minimum of 30 guests. This helps us maintain food quality and service standards for every event."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer North Indian catering?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes, we specialize in North Indian catering, including popular dishes like butter chicken, paneer curries, dal makhani, naan, and biryani."

        }

      }, {

        "@type": "Question",

        "name": "Do you provide South Indian catering services?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes, Tabla offers South Indian catering with items such as dosa, idli, vada, sambhar, chutneys, and traditional South Indian meals."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer kebab catering?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes, we provide a dedicated kebab catering menu featuring veg and non-veg kebabs, tikkas, and grilled appetizers, perfect for receptions and cocktail events."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer Gujarati catering services?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes, we provide Gujarati catering with authentic flavors, including traditional vegetarian dishes and sweets, ideal for weddings and cultural events."

        }

      }, {

        "@type": "Question",

        "name": "Can you cater for Indian regional wedding lunches?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes, we specialize in Indian regional wedding lunches, customized to regional tastes such as North Indian, South Indian, Gujarati, and fusion menus."

        }

      }]

    },
    website_schema: {

      "@context": "https://schema.org/",

      "@type": "WebSite",

      "name": "Tabla Indian Catering in Fort Worth",

      "url": "https://www.tablacatering.com/locations/indian-food-catering-fort-worth",

      "potentialAction": {

        "@type": "SearchAction",

        "target": "https://www.tablacatering.com/locations/indian-food-catering-fort-worth{search_term_string}https://www.tablacatering.com/locations/indian-food-catering-fort-worth",

        "query-input": "required name=search_term_string"

      }

    },
    local_schema: {

      "@context": "https://schema.org",

      "@type": "Restaurant",

      "@id": "https://www.tablacatering.com/locations/indian-food-catering-fort-worth/#restaurant",

      "name": "Tabla Indian Catering – Fort Worth",

      "url": "https://www.tablacatering.com/locations/indian-food-catering-fort-worth",

      "image": "https://www.tablacatering.com/shared/logo.webp",

      "telephone": "+1 407-726-4020",

      "servesCuisine": [

        "Indian",

        "North Indian",

        "South Indian",

        "Gujarati",

        "Indian Fusion"

      ],

      "acceptsReservations": false,

      "priceRange": "$$",

      "address": {

        "@type": "PostalAddress",

        "addressLocality": "Fort Worth",

        "addressRegion": "TX",

        "addressCountry": "US"

      },

      "areaServed": {

        "@type": "AdministrativeArea",

        "name": "Fort Worth, TX",

        "addressCountry": "US"

      },

      "hasOfferCatalog": {

        "@type": "OfferCatalog",

        "name": "Tabla Indian Catering Services",

        "itemListElement": [

          {

            "@type": "Offer",

            "itemOffered": {

              "@type": "Service",

              "name": "Indian Wedding Catering Services"

            }

          },

          {

            "@type": "Offer",

            "itemOffered": {

              "@type": "Service",

              "name": "Indian Catering Services"

            }

          },

          {

            "@type": "Offer",

            "itemOffered": {

              "@type": "Service",

              "name": "Private Catering Services"

            }

          },

          {

            "@type": "Offer",

            "itemOffered": {

              "@type": "Service",

              "name": "Breakfast Catering Services"

            }

          }

        ]

      }

    }
  },

  {
    url: "/locations/indian-catering-fort-lauderdale",
    faq_schema: {

      "@context": "https://schema.org",

      "@type": "FAQPage",

      "mainEntity": [{

        "@type": "Question",

        "name": "What catering services do you offer in Fort Lauderdale?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "We offer full catering services in Fort Lauderdale, including wedding catering, corporate catering, private events, breakfast and lunch catering, and grill-based menus for a wide range of occasions."

        }

      }, {

        "@type": "Question",

        "name": "Can I customize my catering menu?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. Tabla provides fully customizable catering packages, allowing you to tailor dishes, portion sizes, and menu styles to suit your event and guest preferences"

        }

      }, {

        "@type": "Question",

        "name": "Do you offer breakfast and lunch catering in Fort Lauderdale?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Absolutely. Our breakfast and lunch catering packages are ideal for offices, meetings, and daytime events, offering flavorful options that are convenient and satisfying."

        }

      }, {

        "@type": "Question",

        "name": "Do you have grill catering services in Fort Lauderdale?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. We offer grill catering menus featuring tandoor-inspired dishes that are perfect for weddings, outdoor events, and celebrations that call for bold flavors."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer corporate catering for Fort Lauderdale businesses?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. Tabla is a trusted choice for corporate caterers in Fort Lauderdale, providing professional service, timely delivery, and menus suitable for diverse teams."

        }

      }, {

        "@type": "Question",

        "name": "How early should I book catering in Fort Lauderdale?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "We recommend booking as early as possible, especially for weddings and peak dates, to ensure availability and allow time for menu planning."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer private catering for small parties?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. Our private catering services are ideal for small gatherings, family celebrations, and intimate events where quality and presentation matter."

        }

      }]

    },
    website_schema: {

      "@context": "https://schema.org/",

      "@type": "WebSite",

      "name": "Tabla Indian Catering in Fort Lauderdale",

      "url": "https://www.tablacatering.com/locations/indian-catering-fort-lauderdale",

      "potentialAction": {

        "@type": "SearchAction",

        "target": "https://www.tablacatering.com/locations/indian-catering-fort-lauderdale{search_term_string}https://www.tablacatering.com/locations/indian-catering-fort-lauderdale",

        "query-input": "required name=search_term_string"

      }

    },
    local_schema: {

      "@context": "https://schema.org",

      "@type": "Restaurant",

      "@id": "https://www.tablacatering.com/locations/indian-catering-fort-lauderdale/#restaurant",

      "name": "Tabla Indian Catering in Fort Lauderdale",

      "url": "https://www.tablacatering.com/locations/indian-catering-fort-lauderdale",

      "image": "https://www.tablacatering.com/shared/logo.webp",

      "telephone": "+1 407-726-4020",

      "servesCuisine": [

        "Indian",

        "North Indian",

        "South Indian",

        "Gujarati",

        "Indian Fusion"

      ],

      "acceptsReservations": false,

      "priceRange": "$$",

      "address": {

        "@type": "PostalAddress",

        "addressLocality": "Fort Lauderdale",

        "addressRegion": "FL",

        "addressCountry": "US"

      },

      "areaServed": {

        "@type": "AdministrativeArea",

        "name": "Fort Lauderdale, FL",

        "addressCountry": "US"

      },

      "hasOfferCatalog": {

        "@type": "OfferCatalog",

        "name": "Tabla Indian Catering Services",

        "itemListElement": [

          {

            "@type": "Offer",

            "itemOffered": {

              "@type": "Service",

              "name": "Indian Wedding Catering Services"

            }

          },

          {

            "@type": "Offer",

            "itemOffered": {

              "@type": "Service",

              "name": "Indian Catering Services"

            }

          },

          {

            "@type": "Offer",

            "itemOffered": {

              "@type": "Service",

              "name": "Private Catering Services"

            }

          },

          {

            "@type": "Offer",

            "itemOffered": {

              "@type": "Service",

              "name": "Breakfast Catering Services"

            }

          }

        ]

      }

    }
  },

  {
    url: "/locations/indian-catering-petersburg",
    faq_schema: {

      "@context": "https://schema.org",

      "@type": "Restaurant",

      "@id": "https://www.tablacatering.com/locations/indian-catering-petersburg ",

      "name": " Indian Catering in Petersburg",

      "url": " https://www.tablacatering.com/locations/indian-catering-petersburg ",

      "image": "https://www.tablacatering.com/shared/logo.webp",

      "telephone": "+1 407-726-4020",

      "servesCuisine": [

        "Indian",

        "North Indian",

        "South Indian",

        "Gujarati",

        "Indian Fusion"

      ],

      "acceptsReservations": false,

      "priceRange": "$$",

      "address": {

        "@type": "PostalAddress",

        "addressLocality": "Petersburg",

        "addressRegion": "FL",

        "addressCountry": "US"

      },

      "areaServed": {

        "@type": "AdministrativeArea",

        "name": " Petersburg, FL",

        "addressCountry": "US"

      },

      "hasOfferCatalog": {

        "@type": "OfferCatalog",

        "name": "Tabla Indian Catering Services",

        "itemListElement": [

          {

            "@type": "Offer",

            "itemOffered": {

              "@type": "Service",

              "name": "Indian Wedding Catering Services"

            }

          },

          {

            "@type": "Offer",

            "itemOffered": {

              "@type": "Service",

              "name": "Indian Catering Services"

            }

          },

          {

            "@type": "Offer",

            "itemOffered": {

              "@type": "Service",

              "name": "Private Catering Services"

            }

          },

          {

            "@type": "Offer",

            "itemOffered": {

              "@type": "Service",

              "name": "Breakfast Catering Services"

            }

          }

        ]

      }

    },
    website_schema: {

      "@context": "https://schema.org/",

      "@type": "WebSite",

      "name": "Indian Food Catering in Petersburg, FL",

      "url": "https://www.tablacatering.com/locations/indian-catering-petersburg",

      "potentialAction": {

        "@type": "SearchAction",

        "target": "https://www.tablacatering.com/locations/indian-catering-petersburg{search_term_string}https://www.tablacatering.com/locations/indian-catering-petersburg",

        "query-input": "required name=search_term_string"

      }

    },
    local_schema: {

      "@context": "https://schema.org",

      "@type": "Restaurant",

      "@id": "https://www.tablacatering.com/locations/indian-catering-petersburg ",

      "name": " Indian Catering in Petersburg",

      "url": " https://www.tablacatering.com/locations/indian-catering-petersburg ",

      "image": "https://www.tablacatering.com/shared/logo.webp",

      "telephone": "+1 407-726-4020",

      "servesCuisine": [

        "Indian",

        "North Indian",

        "South Indian",

        "Gujarati",

        "Indian Fusion"

      ],

      "acceptsReservations": false,

      "priceRange": "$$",

      "address": {

        "@type": "PostalAddress",

        "addressLocality": "Petersburg",

        "addressRegion": "FL",

        "addressCountry": "US"

      },

      "areaServed": {

        "@type": "AdministrativeArea",

        "name": " Petersburg, FL",

        "addressCountry": "US"

      },

      "hasOfferCatalog": {

        "@type": "OfferCatalog",

        "name": "Tabla Indian Catering Services",

        "itemListElement": [

          {

            "@type": "Offer",

            "itemOffered": {

              "@type": "Service",

              "name": "Indian Wedding Catering Services"

            }

          },

          {

            "@type": "Offer",

            "itemOffered": {

              "@type": "Service",

              "name": "Indian Catering Services"

            }

          },

          {

            "@type": "Offer",

            "itemOffered": {

              "@type": "Service",

              "name": "Private Catering Services"

            }

          },

          {

            "@type": "Offer",

            "itemOffered": {

              "@type": "Service",

              "name": "Breakfast Catering Services"

            }

          }

        ]

      }

    }
  },

  {
    url: "/locations/indian-catering-boston",
    faq_schema: {

      "@context": "https://schema.org",

      "@type": "FAQPage",

      "mainEntity": [{

        "@type": "Question",

        "name": "What catering services do you offer in Boston, MA?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "We provide full Indian catering for weddings, corporate events, private parties, cultural gatherings, breakfast meetings, and lunch events, including buffet service, packaged meals, and grill menus."

        }

      }, {

        "@type": "Question",

        "name": "What is the minimum number of guests required for Tabla catering?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Our catering services start at a minimum of 30 guests, allowing us to maintain quality, consistency, and proper service standards."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer North Indian catering?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. We offer a complete North Indian menu including curries, biryanis, breads, appetizers, and traditional desserts."

        }

      }, {

        "@type": "Question",

        "name": "Do you provide South Indian catering services?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Absolutely. Our South Indian catering includes dishes like dosa, idli, vada, sambar, coconut chutney, and regional rice specialties."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer kebab catering?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. Our grill and kebab menu features chicken, lamb, paneer, and vegetable options, ideal for weddings and corporate events."

        }

      }, {

        "@type": "Question",

        "name": "What is Indian fusion catering?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Indian fusion catering blends traditional flavors with modern styles, including Indo-Chinese dishes, contemporary appetizers, and creative plating."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer Gujarati catering services?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. We provide authentic Gujarati menus featuring sweet, savory, and traditional regional dishes upon request."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer live food stations for Sangeet or wedding events?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. Live grill and chaat stations are available for weddings, Sangeet nights, and receptions."

        }

      }, {

        "@type": "Question",

        "name": "Can you cater for Indian regional wedding lunches?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "We regularly cater regional wedding lunches and can tailor menus to North Indian, South Indian, Gujarati, or mixed traditions."

        }

      }, {

        "@type": "Question",

        "name": "Can I customize my catering menu?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Of course. All menus are customizable based on guest count, preferences, dietary needs, and event type."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer breakfast and lunch catering in Boston?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. We provide dedicated breakfast and lunch catering packages for offices, universities, and community events."

        }

      }, {

        "@type": "Question",

        "name": "Do you have grill catering services in Boston?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. Our grill catering menu is one of our most popular offerings for both private and large-scale events."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer corporate catering for Boston businesses?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "We specialize in corporate catering for meetings, conferences, and office events across Boston."

        }

      }, {

        "@type": "Question",

        "name": "How early should I book catering in Boston?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "We recommend booking at least 2–3 weeks in advance, especially during peak wedding and holiday seasons."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer private catering for small parties?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. We cater for private events starting from 30 guests with fully customized menus and service options."

        }

      }]

    },
    website_schema: {

      "@context": "https://schema.org/",

      "@type": "WebSite",

      "name": "Indian Catering in Boston, MA",

      "url": "https://www.tablacatering.com/locations/indian-catering-boston",

      "potentialAction": {

        "@type": "SearchAction",

        "target": "https://www.tablacatering.com/locations/indian-catering-boston{search_term_string}https://www.tablacatering.com/locations/indian-catering-boston",

        "query-input": "required name=search_term_string"

      }

    },
    local_schema: {

      "@context": "https://schema.org",

      "@type": "Restaurant",

      "@id": "https://www.tablacatering.com/locations/indian-catering-boston",

      "name": "Indian Catering in Boston",

      "url": "https://www.tablacatering.com/locations/indian-catering-boston",

      "image": "https://www.tablacatering.com/shared/logo.webp",

      "telephone": "+1 407-726-4020",

      "servesCuisine": [

        "Indian",

        "North Indian",

        "South Indian",

        "Gujarati",

        "Indian Fusion"

      ],

      "acceptsReservations": false,

      "priceRange": "$$",

      "address": {

        "@type": "PostalAddress",

        "addressLocality": "Boston",

        "addressRegion": "MA",

        "addressCountry": "US"

      },

      "areaServed": {

        "@type": "AdministrativeArea",

        "name": "Boston, MA",

        "addressCountry": "US"

      },

      "hasOfferCatalog": {

        "@type": "OfferCatalog",

        "name": "Tabla Indian Catering Services",

        "itemListElement": [

          {

            "@type": "Offer",

            "itemOffered": {

              "@type": "Service",

              "name": "Indian Wedding Catering Services"

            }

          },

          {

            "@type": "Offer",

            "itemOffered": {

              "@type": "Service",

              "name": "Indian Catering Services"

            }

          },

          {

            "@type": "Offer",

            "itemOffered": {

              "@type": "Service",

              "name": "Private Catering Services"

            }

          },

          {

            "@type": "Offer",

            "itemOffered": {

              "@type": "Service",

              "name": "Breakfast Catering Services"

            }

          }

        ]

      }

    }
  },

  {
    url: "/locations/catering-services-atlanta",
    faq_schema: {

      "@context": "https://schema.org",

      "@type": "FAQPage",

      "mainEntity": [{

        "@type": "Question",

        "name": "What catering services do you offer in Atlanta?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "We offer full-service Indian catering in Atlanta, including weddings, corporate events, private parties, cultural events, breakfast, lunch, dinner, and grill catering with customizable menus."

        }

      }, {

        "@type": "Question",

        "name": "What is the minimum number of guests required for Tabla catering?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Our minimum catering size is 30 guests. This allows us to maintain quality, consistency, and professional service for every event."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer North Indian catering?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes, we specialize in North Indian catering with favorites like butter chicken, paneer dishes, dal, biryani, naan, and rich curries."

        }

      }, {

        "@type": "Question",

        "name": "Do you provide South Indian catering services?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Absolutely. We offer South Indian catering in Atlanta, including idli, dosa, vada, sambhar, coconut chutney, and traditional meals."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer kebab catering?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. Our kebab and grill catering includes tandoori chicken, seekh kebabs, paneer tikka, lamb grills, and more."

        }

      }, {

        "@type": "Question",

        "name": "What is Indian fusion catering?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Indian fusion catering blends traditional Indian flavors with modern or global influences, like Indo-Chinese dishes and contemporary plating styles."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer Gujarati catering services?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes, we provide Gujarati catering with traditional vegetarian dishes, festive menus, and regional specialties."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer live food stations for Sangeet or wedding events?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. We offer live stations for weddings and Sangeet events, including chaat counters, grill stations, dosa stations, and dessert bars"

        }

      }, {

        "@type": "Question",

        "name": "Can you cater for Indian regional wedding lunches?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. We customize menus for North Indian, South Indian, Gujarati, Punjabi, and regional-style wedding lunches and dinners."

        }

      }, {

        "@type": "Question",

        "name": "Can I customize my catering menu?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. Every Tabla catering menu in Atlanta is customizable based on taste, spice level, dietary needs, guest count, and budget."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer breakfast and lunch catering in Atlanta?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. We provide Indian breakfast catering and lunch catering for offices, schools, temples, and private events."

        }

      }, {

        "@type": "Question",

        "name": "Do you have grill catering services in Atlanta?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. Our grill catering service includes live tandoor setups and grilled Indian specialties for outdoor and large-scale events."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer corporate catering for Atlanta businesses?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. We are trusted corporate caterers in Atlanta, serving meetings, conferences, team lunches, and business events."

        }

      }, {

        "@type": "Question",

        "name": "How early should I book catering in Atlanta?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "We recommend booking at least 2–4 weeks in advance. For weddings and large events, earlier is always better."

        }

      }, {

        "@type": "Question",

        "name": "Do you offer private catering for small parties?",

        "acceptedAnswer": {

          "@type": "Answer",

          "text": "Yes. We provide private catering services in Atlanta for birthdays, anniversaries, family gatherings, and cultural events."

        }

      }]

    },
    website_schema: {

      "@context": "https://schema.org/",

      "@type": "WebSite",

      "name": "Authentic Indian Catering in Atlanta, GA",

      "url": "https://www.tablacatering.com/locations/catering-services-atlanta",

      "potentialAction": {

        "@type": "SearchAction",

        "target": "https://www.tablacatering.com/locations/catering-services-atlanta{search_term_string}https://www.tablacatering.com/locations/catering-services-atlanta",

        "query-input": "required name=search_term_string"

      }

    },
    local_schema: {

      "@context": "https://schema.org",

      "@type": "Restaurant",

      "@id": "https://www.tablacatering.com/locations/catering-services-atlanta",

      "name": "Indian Catering in Atlanta",

      "url": "https://www.tablacatering.com/locations/catering-services-atlanta",

      "image": "https://www.tablacatering.com/shared/logo.webp",

      "telephone": "+1 407-726-4020",

      "servesCuisine": [

        "Indian",

        "North Indian",

        "South Indian",

        "Gujarati",

        "Indian Fusion"

      ],

      "acceptsReservations": false,

      "priceRange": "$$",

      "address": {

        "@type": "PostalAddress",

        "addressLocality": "Atlanta",

        "addressRegion": "GA",

        "addressCountry": "US"

      },

      "areaServed": {

        "@type": "AdministrativeArea",

        "name": "Atlanta, GA",

        "addressCountry": "US"

      },

      "hasOfferCatalog": {

        "@type": "OfferCatalog",

        "name": "Tabla Indian Catering Services",

        "itemListElement": [

          {

            "@type": "Offer",

            "itemOffered": {

              "@type": "Service",

              "name": "Indian Wedding Catering Services"

            }

          },

          {

            "@type": "Offer",

            "itemOffered": {

              "@type": "Service",

              "name": "Indian Catering Services"

            }

          },

          {

            "@type": "Offer",

            "itemOffered": {

              "@type": "Service",

              "name": "Private Catering Services"

            }

          },

          {

            "@type": "Offer",

            "itemOffered": {

              "@type": "Service",

              "name": "Breakfast Catering Services"

            }

          }

        ]

      }

    }
  },

];

export const metadata = {
  title: "Indian Food Catering for Offices, Events, Parties | Tabla Catering",
  description:
    "Tabla Catering offers professional Indian food catering for offices, parties & events. Enjoy fresh, authentic flavors and reliable service tailored to make every celebration memorable.",
  keywords:
    "catering services, breakfast catering, indian food caterers, indian caterers, lunch catering, brunch catering, corporate lunch catering, party catering, boxed lunch catering, chinese food catering, halal catering",
  openGraph: {
    title: "Indian Food Catering for Offices, Events, Parties | Tabla Catering",
    description:
      "Tabla Catering offers professional Indian food catering for offices, parties & events. Enjoy fresh, authentic flavors and reliable service tailored to make every celebration memorable.",
    url: "https://www.tablacatering.com/",
    type: "website",
    images: [
      {
        url: "https://www.tablacatering.com/shared/cateringNationwideLogo.jpg",
        width: 1200,
        height: 630,
        alt: "Tabla Catering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Indian Food Catering for Offices, Events, Parties | Tabla Catering",
    description:
      "Tabla Catering offers professional Indian food catering for offices, parties & events. Enjoy fresh, authentic flavors and reliable service tailored to make every celebration memorable.",
    images: [
      "https://www.tablacatering.com/shared/cateringNationwideLogo.jpg",
    ],
  },
  alternates: {
    canonical: "https://www.tablacatering.com/",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Schema JSON-LD is fine here as it doesn't block rendering */}
        <SchemaScript schemas={schemas} />
      </head>

      <body>
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-ND9VSD6G');
            `,
          }}
        />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-ND9VSD6G"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>

        <PixelScripts />

        <AppGlobalProviders>
          {children}
        </AppGlobalProviders>
      </body>
    </html>
  );
}