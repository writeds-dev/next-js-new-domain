import "@/app/globals.scss"; // Global styles
import { PostHogProvider } from "../components/PostHogProvider";
import Script from "next/script";
import Image from "next/image";
import PixelScripts from "@/components/pixelScripts";
import { headers } from 'next/headers'; // ✅ Server-only function


const schemas = [
  {
    "url": "/services/catering-service-for-conventions",
    "local_schema": {
      "@context": "https://schema.org", "@type": "Restaurant", "name": "Catering Services for Corporate Events & Lunches | Tabla Catering", "image": "https://res.cloudinary.com/dv1bullaf/v1748121913/logo_akrz1z.webp", "@id": "https://www.tablacatering.com/services/corporate-catering-service/#restaurant", "url": "https://www.tablacatering.com/services/corporate-catering-service/", "telephone": "+1-407-726-4020", "servesCuisine": ["Indian", "Thai", "Indo-Chinese"], "address": { "@type": "PostalAddress", "streetAddress": "5829 Grand National Dr, Ballroom Building", "addressLocality": "Orlando", "addressRegion": "FL", "postalCode": "32819", "addressCountry": "US" }, "sameAs": ["https://www.facebook.com/tablaindiancatering", "https://www.instagram.com/tablaindiancatering/"]
    }
  }
]


export default async function Layout({ children }: { children: React.ReactNode }) {

  const headersList = await headers(); // ✅ Correct
  const path = headersList.get('x-original-uri') || '/';

  console.log(path, "This is path ... dubdomain ...");

  const matchedSchema = schemas.find(schema => schema.url === path);

  console.log(matchedSchema, "This is schema . . . ");

  return (
    <html lang="en">

      <head>
        {/* Meta Pixel Base Code */}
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


        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-JHW6867LNN"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-JHW6867LNN');
          `}
        </Script>

        {matchedSchema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(matchedSchema.local_schema),
            }}
          />
        )}


      </head>

      <body>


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
          Please ensure Javascript is enabled for purposes of{' '}
          <a href="https://userway.org">website accessibility</a>
        </noscript>

        <PostHogProvider>
          {children}
        </PostHogProvider>
      </body>
    </html>
  );
}
