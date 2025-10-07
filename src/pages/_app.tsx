import type { AppProps } from "next/app";
import Head from "next/head";
import { useEffect } from "react";
import dynamic from "next/dynamic";
import Script from "next/script";
import Image from "next/image";
import { Router } from "next/router";
import posthog from "posthog-js";
import { PostHogProvider } from "posthog-js/react";
import Link from "next/link";
import { useRouter } from "next/router";

const PixelTracker = dynamic(() => import("../shared/pixel"), { ssr: false });

export default function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();  // Use the router hook to get the current route

  useEffect(() => {
    if (typeof window !== "undefined") {
      // Dynamically load the Tawk.to script
      const s1 = document.createElement("script");
      s1.async = true;
      s1.src = "https://embed.tawk.to/6822578c8605b9190bc08ce7/1ir32bv91";
      s1.charset = "UTF-8";
      s1.setAttribute("crossorigin", "*");

      // Event listener to check once the script is fully loaded
      s1.onload = () => {
        console.log("Tawk script loaded successfully.");

        // Function to check if Tawk widget should be hidden or shown based on scroll position
        const checkWidgetVisibility = () => {
          const bannerElement = document.querySelector("#home");

          if (bannerElement) {
            const rect = bannerElement.getBoundingClientRect();
            const bannerBottom = window.scrollY + rect.top + rect.height;
            const isHomePage = router.pathname === "/special-offer-catering" || router.pathname === "/special-offer-indian-wedding-catering" || router.pathname === "/";
            if (isHomePage) {
              if (typeof window.Tawk_API !== "undefined" && window.Tawk_API) {
                if (window.scrollY + 1 < bannerBottom) {
                  window.Tawk_API.hideWidget(); 
                } else {
                  window.Tawk_API.showWidget(); 
                }
              }
            }
          }
        };

        // Run the visibility check on scroll and resize events
        window.addEventListener("scroll", checkWidgetVisibility, { passive: true });
        window.addEventListener("resize", checkWidgetVisibility, { passive: true });

        checkWidgetVisibility();
        return () => {
          window.removeEventListener("scroll", checkWidgetVisibility);
          window.removeEventListener("resize", checkWidgetVisibility);
        };
      };
      document.body.appendChild(s1);
    }
  }, [router.pathname]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (window.location.hostname.includes("tablacatering.com")) {
      posthog.init("phc_UO3EGu4jbmLbD6swRLS02ZwpKPI1WOejnWTvTCLvaft", {
        api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
        person_profiles: "identified_only", 
        loaded: (posthogInstance) => {
          if (process.env.NODE_ENV === "development") {
            posthogInstance.debug();
          }
        },
      });

      const handleRouteChange = () => posthog?.capture("$pageview");
      Router.events.on("routeChangeComplete", handleRouteChange);
      return () => {
        Router.events.off("routeChangeComplete", handleRouteChange);
      };
    }
  }, []);

  // List of pages where Userway widget should be hidden
  const hiddenPages = ['/special-offer-indian-wedding-catering', '/special-offer-catering', '/'];

  // Do not render the Userway widget script on the pages listed in hiddenPages
  if (hiddenPages.includes(router.pathname)) {
    return (
      <PostHogProvider client={posthog}>
        <Head>
          <meta name="viewport" content="width=device-width, initial-scale=1" />
        </Head>

        <noscript>
          Please ensure Javascript is enabled for purposes of{' '}
          <Link href="https://userway.org">website accessibility</Link>
        </noscript>

        {/* Facebook Pixel Script */}
        <Script id="facebook-pixel" strategy="afterInteractive">
          {`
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
          `}
        </Script>

        {/* Google Analytics Script */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-JHW6867LNN"
        />
        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-JHW6867LNN');
          `}
        </Script>

        <noscript>
          <Image
            height="1"
            width="1"
            style={{ display: "none" }}
            alt="Fb pixel"
            src="https://www.facebook.com/tr?id=1434023414642911&ev=PageView&noscript=1"
          />
        </noscript>

        <PixelTracker />
        <Component {...pageProps} />
      </PostHogProvider>
    );
  }

  return (
    <PostHogProvider client={posthog}>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Userway Widget Script */}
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
        <Link href="https://userway.org">website accessibility</Link>
      </noscript>

      {/* Facebook Pixel Script */}
      <Script id="facebook-pixel" strategy="afterInteractive">
        {`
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
        `}
      </Script>

      {/* Google Analytics Script */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-JHW6867LNN"
      />
      <Script id="google-analytics">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-JHW6867LNN');
        `}
      </Script>

      <noscript>
        <Image
          height="1"
          width="1"
          style={{ display: "none" }}
          alt="Fb pixel"
          src="https://www.facebook.com/tr?id=1434023414642911&ev=PageView&noscript=1"
        />
      </noscript>

      <PixelTracker />
      <Component {...pageProps} />
    </PostHogProvider>
  );
}
