import "@/app/globals.scss"; // Global styles
import { PostHogProvider } from "../components/PostHogProvider";
import Script from "next/script";
import Image from "next/image";
import PixelScripts from "@/components/pixelScripts";
import { headers } from "next/headers"; // ✅ Server-only function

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
  },
  {
    url: "/services/corporate-catering-service",
    local_schema: {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      name: "Catering Services for Corporate Events & Lunches | Tabla Catering",
      image:
        "https://res.cloudinary.com/dv1bullaf/v1748121913/logo_akrz1z.webp",
      "@id":
        "https://www.tablacatering.com/services/corporate-catering-service/#restaurant",
      url: "https://www.tablacatering.com/services/corporate-catering-service/",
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
      url: "https://www.tablacatering.com/services/corporate-catering-service",
      logo: "https://res.cloudinary.com/dv1bullaf/v1748121913/logo_akrz1z.webp",
      sameAs: [
        "https://m.facebook.com/tablaindiancatering",
        "https://www.instagram.com/tablaindiancatering",
      ],
    },
  },
  {
    url: "/services/private-catering-service",
    local_schema: {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      name: "Private Event Catering Services | Tabla Catering",
      image:
        "https://res.cloudinary.com/dv1bullaf/v1748121913/logo_akrz1z.webp",
      "@id":
        "https://www.tablacatering.com/services/private-catering-service/#restaurant",
      url: "https://www.tablacatering.com/services/private-catering-service/",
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
      url: "https://www.tablacatering.com/services/private-catering-service",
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
    url: "/pricing",
    local_schema: {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      name: "Catering Packages & Pricing | Tabla Catering",
      image:
        "https://res.cloudinary.com/dv1bullaf/v1748121913/logo_akrz1z.webp",
      "@id": "https://www.tablacatering.com/pricing/#restaurant",
      url: "https://www.tablacatering.com/pricing",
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
      url: "https://www.tablacatering.com/pricing",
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
];

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headersList = await headers(); // ✅ Correct
  const path = headersList.get("x-original-uri") || "/";

  const matchedSchema = schemas.find((schema) => schema.url === path);

  const canonicalUrl = `https://www.tablacatering.com${path}`;

  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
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
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1434023414642911&ev=PageView&noscript=1"
            alt="Fb pixel"
          />
        </noscript>

        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-5GXKZ9NX');
            `,
          }}
        />

        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-JHW6867LNN"
        />
        {/* <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-JHW6867LNN');
          `}
        </Script> */}
        <Script
          id="google-analytics"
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

        <link rel="canonical" href={canonicalUrl} />

        {matchedSchema && matchedSchema.local_schema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(matchedSchema.local_schema),
            }}
          />
        )}

        {matchedSchema && matchedSchema.organization_schema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(matchedSchema.organization_schema),
            }}
          />
        )}

        {matchedSchema && matchedSchema.faq_schema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(matchedSchema.faq_schema),
            }}
          />
        )}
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

        <Script
          id="userway-widget"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
            (function(d){
              var s = d.createElement("script");
              s.setAttribute("data-account", "nJ3tnHyRSu");
              s.setAttribute("src", "https://cdn.userway.org/widget.js");
              (d.body || d.head).appendChild(s);
            })(document);
          `,
          }}
        />
        <noscript>
          Please ensure Javascript is enabled for purposes of{" "}
          <a href="https://userway.org">website accessibility</a>
        </noscript>

        <PostHogProvider>{children}</PostHogProvider>
      </body>
    </html>
  );
}
