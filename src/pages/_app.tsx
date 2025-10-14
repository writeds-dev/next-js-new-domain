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

// Fix 1: PostHog initialization runs once outside the component.
if (typeof window !== "undefined" && window.location.hostname.includes("tablacatering.com")) {
  setTimeout(() => {
    posthog.init("phc_UO3EGu4jbmLbD6swRLS02ZwpKPI1WOejnWTvTCLvaft", {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
      person_profiles: "identified_only",
      disable_session_recording: true,
      loaded: (posthogInstance) => {
        if (process.env.NODE_ENV === "development") {
          posthogInstance.debug();
        }
        setTimeout(() => {
          posthogInstance.startSessionRecording();
        }, 5000);
      },
    });
  }, 3000); // Delay the PostHog initialization
}

const PixelTracker = dynamic(() => import("../shared/pixel"), { ssr: false });

export default function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const existing = localStorage.getItem("initial_url");
      if (!existing && window.location.href.includes("utm_")) {
        localStorage.setItem("initial_url", window.location.href);
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !posthog || typeof posthog.capture !== "function") return;

    const handleRouteChange = () => posthog.capture("$pageview");
    Router.events.on("routeChangeComplete", handleRouteChange);

    return () => {
      Router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const loadTawkScript = setTimeout(() => {
      const s1 = document.createElement("script");
      s1.async = true;
      s1.src = "https://embed.tawk.to/6822578c8605b9190bc08ce7/1ir32bv91";
      s1.charset = "UTF-8";
      s1.setAttribute("crossorigin", "*");

      s1.onload = () => {
        console.log("Tawk script loaded successfully.");

        const checkWidgetVisibility = () => {
          const bannerElement = document.querySelector("#home");
          if (bannerElement) {
            const rect = bannerElement.getBoundingClientRect();
            const bannerBottom = window.scrollY + rect.top + rect.height;
            const isHomePage =
              router.pathname === "/special-offer-catering" ||
              router.pathname === "/special-offer-indian-wedding-catering" ||
              router.pathname === "/";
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

        window.addEventListener("scroll", checkWidgetVisibility, { passive: true });
        window.addEventListener("resize", checkWidgetVisibility, { passive: true });

        checkWidgetVisibility();
      };

      document.body.appendChild(s1);
    }, 5000); // Delay Tawk script by 5 seconds after page load

    return () => {
      clearTimeout(loadTawkScript);
    };
  }, [router.pathname]);

  return (
    <PostHogProvider client={posthog}>
      <>
        <Head>
          <meta name="viewport" content="width=device-width, initial-scale=1" />
        </Head>

        {/* Userway Widget: strategy="lazyOnload" (Best for accessibility widget) */}
        <Script
          id="userway-widget"
          strategy="lazyOnload"
          src="https://cdn.userway.org/widget.js"
          data-account="nJ3tnHyRSu"
          onLoad={() => {
            console.log("Userway widget loaded");
          }}
        />

        <noscript>
          Please ensure Javascript is enabled for purposes of{' '}
          <Link href="https://userway.org">website accessibility</Link>
        </noscript>

        {/* Google Analytics: strategy="afterInteractive" (Best for analytics) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-JHW6867LNN"
          strategy="afterInteractive"
          onLoad={() => {
            console.log("Google Tag Manager loaded");
          }}
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-JHW6867LNN');
          `}
        </Script>

        {/* Facebook Pixel: strategy="lazyOnload" (Best for conversion tracking) */}
        <Script id="facebook-pixel" strategy="lazyOnload">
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

        <noscript>
          <Image
            height="1"
            width="1"
            style={{ display: "none" }}
            alt="Fb pixel"
            src="https://www.facebook.com/tr?id=1434023414642911&ev=PageView&noscript=1"
            loading="lazy"
          />
        </noscript>

        <PixelTracker />

        <Component {...pageProps} />
      </>
    </PostHogProvider>
  );
}
