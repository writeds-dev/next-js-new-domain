import "@/app/globals.scss"; // Global styles
import { PostHogProvider } from "../components/PostHogProvider";
import Script from "next/script";
import Image from "next/image";
import PixelScripts from "@/components/pixelScripts";
import { headers } from 'next/headers'; // ✅ Server-only function

export default  async function Layout({ children }: { children: React.ReactNode }) {
    
  const headersList = await headers(); // ✅ Correct
  const host = headersList.get('host'); // e.g., blog.example.com

  const subdomain = host?.split('.')[0]; // adjust as needed

  console.log(subdomain, "This is dubdomain ...");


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
