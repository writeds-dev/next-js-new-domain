import React from "react";

export const StructuredData = () => {
  const restaurantSchema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Indian Food Caterers | Catering Services in Orlando, FL",
    address: {
      "@type": "PostalAddress",
      streetAddress: "5829 Grand National Dr Ballroom Building",
      addressLocality: "Orlando",
      addressRegion: "FL",
      postalCode: "32819",
    },
    image: "https://www.tablacatering.com/shared/cateringNationwideLogo.jpg",
    email: "tablacatering@tablacuisine.com",
    telePhone: "(407) 726-4020",
    url: "https://www.tablacatering.com/",
    paymentAccepted: ["cash", "check", "credit card", "invoice", "paypal"],
    openingHours: "Mo,Tu,We,Th,Fr,Sa,Su 09:00-23:00",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:00",
        closes: "23:00",
      },
    ],
    geo: {
      "@type": "GeoCoordinates",
      latitude: "28.465380",
      longitude: "-81.479172",
    },
    priceRange: "$",
  };

  const websiteSchema = {
    "@context": "http://schema.org/",
    "@type": "WebSite",
    url: "https://www.tablacatering.com/",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://www.tablacatering.com/?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };


  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [{
      "@type": "Question",
      "name": "What types of events do you cover under Indian Catering Services?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We cater to private events such as birthday parties, baby showers, and anniversaries, as well as wedding ceremonies like haldi, sangeet, and reception, corporate events, and conventions."
      }
    }, {
      "@type": "Question",
      "name": "Where can I find Corporate Catering in Usa for business events?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We offer corporate catering for meetings, lunches, and large corporate events throughout Orlando."
      }
    }, {
      "@type": "Question",
      "name": "Do you offer Indian Food Catering for small and large gatherings?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely! We provide Indian food catering for both small parties and large-scale events with tailored menus based on your preferences."
      }
    }, {
      "@type": "Question",
      "name": "Do you provide catering services near me?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Though we are based in Orlando, we offer nationwide catering services. Contact us to check the feasibility of our services for your location."
      }
    }, {
      "@type": "Question",
      "name": "How far in advance should I book catering services?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We recommend booking at least four weeks in advance. For weddings and large events, early booking is preferred."
      }
    }, {
      "@type": "Question",
      "name": "Do you offer tastings before finalizing the menu?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! You can schedule a complimentary tasting to sample our dishes before finalizing your booking."
      }
    }, {
      "@type": "Question",
      "name": "How can I book your catering services?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Visit our website & fill out a form, call us at 407-726-4020, or email us at events@tablacuisine.com to reach us and secure our services for your special day!"
      }
    }, {
      "@type": "Question",
      "name": "What cities does Tabla Catering serve?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We provide catering services in Miami, Jacksonville, Gainesville, Daytona Beach, Kissimmee, Winter Park, Lake Nona, Oviedo, Clearwater Beach and Fort Lauderdale, offering customized menus for weddings, corporate events, and private parties."
      }
    }, {
      "@type": "Question",
      "name": "Do you offer breakfast catering in USA and surrounding areas?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! Our breakfast catering services in Orlando, Kissimmee, and Daytona Beach feature delicious Indian and continental options perfect for corporate meetings and private gatherings."
      }
    }, {
      "@type": "Question",
      "name": "What options do you have for small party catering in Usa?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Our small party catering services in Orlando, FL, USA, Winter Park, and Lake Nona include customized menus, setup, and optional serving staff to ensure a seamless experience."
      }
    }, {
      "@type": "Question",
      "name": "Can we customize our catering menu?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely! We provide personalized catering menus in all our service areas, including Miami, Jacksonville, and Fort Lauderdale, based on dietary needs and event requirements."
      }
    }, {
      "@type": "Question",
      "name": "How early should I book catering for my event?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We recommend booking at least 4–6 weeks in advance for weddings and large events, while small gatherings can be arranged with 1–2 weeks’ notice."
      }
    }]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
};
