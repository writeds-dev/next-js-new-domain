import type { AppProps } from "next/app";
import Head from "next/head";
import { useEffect } from "react";
import dynamic from "next/dynamic";
import Script from "next/script";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { initPostHog, trackPageView } from "../utils/posthog";

const PixelTracker = dynamic(() => import("../shared/pixel"), { ssr: false });

export default function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const timer = setTimeout(() => {
      initPostHog();
    }, 3000); // 3 second delay

    return () => clearTimeout(timer);
  }, []);

  // Track route changes
  useEffect(() => {
    const handleRouteChange = (url: string) => {
      trackPageView(url);
    };

    router.events.on("routeChangeComplete", handleRouteChange);
    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router.events]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const existing = localStorage.getItem("initial_url");
      if (!existing && window.location.href.includes("utm_")) {
        localStorage.setItem("initial_url", window.location.href);
      }
    }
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
    }, 5000);

    return () => clearTimeout(loadTawkScript);
  }, [router.pathname]);

  // Load Google Analytics on interaction or timeout
  useEffect(() => {
    if (typeof window === "undefined") return;

    let gaLoaded = false;

    const loadGA = () => {
      if (gaLoaded) return;
      gaLoaded = true;

      const script = document.createElement("script");
      script.src = "https://www.googletagmanager.com/gtag/js?id=G-JHW6867LNN";
      script.async = true;
      document.head.appendChild(script);

      window.dataLayer = window.dataLayer || [];
      function gtag(...args: any[]) {
        window.dataLayer.push(args);
      }
      gtag("js", new Date());
      gtag("config", "G-JHW6867LNN");
    };

    const interactions = ["mousedown", "touchstart", "keydown", "scroll"];
    const handleInteraction = () => {
      loadGA();
      interactions.forEach((event) => {
        document.removeEventListener(event, handleInteraction);
      });
    };

    interactions.forEach((event) => {
      document.addEventListener(event, handleInteraction, { once: true, passive: true });
    });

    const timeout = setTimeout(loadGA, 3000);

    return () => {
      clearTimeout(timeout);
      interactions.forEach((event) => {
        document.removeEventListener(event, handleInteraction);
      });
    };
  }, []);

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        
        {/* DNS Prefetch for external domains */}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://connect.facebook.net" />
        <link rel="dns-prefetch" href="https://cdn.userway.org" />
        <link rel="dns-prefetch" href="https://embed.tawk.to" />
        <link rel="dns-prefetch" href="https://us.i.posthog.com" />
        
        {/* Preconnect to critical domains */}
        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://connect.facebook.net" crossOrigin="anonymous" />
      </Head>

      {/* Userway Widget */}
      <Script
        id="userway-widget"
        strategy="lazyOnload"
        src="https://cdn.userway.org/widget.js"
        data-account="nJ3tnHyRSu"
      />

      <noscript>
        Please ensure Javascript is enabled for purposes of{" "}
        <Link href="https://userway.org">website accessibility</Link>
      </noscript>

      {/* Facebook Pixel */}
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
  );
}
declare global {
  interface Window {
    dataLayer: any[];
    Tawk_API: any;
  }
}