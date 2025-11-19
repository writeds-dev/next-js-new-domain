"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Script from "next/script";
import Image from "next/image";
import posthog from "posthog-js";
import { PostHogProvider } from "posthog-js/react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const PixelTracker = dynamic(() => import("../../shared/pixel"), { ssr: false });

export default function AppGlobalProviders({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [isHomeFound, setIsHomeFound] = useState(false);
  useEffect(() => {
    const existing = localStorage.getItem("initial_url");
    if (!existing && typeof window !== "undefined") {
      if (window.location.href.includes("utm_")) {
        localStorage.setItem("initial_url", window.location.href);
      }
    }
  }, []);
  useEffect(() => {
    if (typeof window !== "undefined") {
      const section = document.querySelector("#home");
      setIsHomeFound(!!section);
    }
  }, [router]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://embed.tawk.to/6822578c8605b9190bc08ce7/1ir32bv91";
    script.charset = "UTF-8";
    script.setAttribute("crossorigin", "*");

    script.onload = () => {
      console.log("Tawk loaded");

      const checkVisibility = () => {
        const bannerElement = document.querySelector("#home");
        const path = window.location.pathname;

        const isHomePage =
          path === "/" ||
          path === "/special-offer-catering" ||
          path === "/special-offer-indian-wedding-catering";

        if (!isHomePage) {
          window.Tawk_API?.showWidget();
          return;
        }

        if (bannerElement && window.Tawk_API) {
          const rect = bannerElement.getBoundingClientRect();
          const bannerBottom = rect.top + rect.height;

          if (window.scrollY + 1 < bannerBottom) {
            window.Tawk_API.hideWidget();
          } else {
            window.Tawk_API.showWidget();
          }
        }
      };

      window.addEventListener("scroll", checkVisibility, { passive: true });
      window.addEventListener("resize", checkVisibility, { passive: true });

      checkVisibility();
    };

    document.body.appendChild(script);
  }, [router]);
  const hideTracking = isHomeFound;

  return (
    <PostHogProvider client={posthog}>
      <>
        {/* USERWAY */}
        <Script id="userway-widget" strategy="afterInteractive">
          {`
            (function(d){
              var s = d.createElement("script");
              s.setAttribute("data-account", "nJ3tnHyRSu");
              s.src = "https://cdn.userway.org/widget.js";
              (d.body || d.head).appendChild(s);
            })(document);
          `}
        </Script>

        <noscript>
          Please enable JavaScript for{" "}
          <Link href="https://userway.org">website accessibility</Link>.
        </noscript>

        {/* TRACKING SCRIPTS HIDDEN IF #home EXISTS */}
        {!hideTracking && (
          <>
            {/* FB PIXEL */}
            <Script id="fb-pixel" strategy="afterInteractive">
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
                alt="fb"
                style={{ display: "none" }}
                src="https://www.facebook.com/tr?id=1434023414642911&ev=PageView&noscript=1"
              />
            </noscript>

            {/* GOOGLE ANALYTICS */}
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
          </>
        )}

        <PixelTracker />
        {children}
      </>
    </PostHogProvider>
  );
}
