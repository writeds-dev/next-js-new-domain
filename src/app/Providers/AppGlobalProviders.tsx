"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { PostHogProvider } from "posthog-js/react";
import { useRouter } from "next/navigation";

const PixelTracker = dynamic(() => import("../../shared/pixel"), { ssr: false });

export default function AppGlobalProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [posthog, setPosthog] = useState<any>(null);

  useEffect(() => {
    async function loadPosthog() {
      if (typeof window === "undefined") return;
      if (posthog) return;

      const mod = await import("posthog-js");
      const ph = mod.default;

     ph.init("phc_UO3EGu4jbmLbD6swRLS02ZwpKPI1WOejnWTvTCLvaft", {
  api_host: "https://us.i.posthog.com",
  capture_pageview: true,
  person_profiles: "identified_only",
  session_recording: {
    maskAllInputs: true,
  },
});
      (window as any).posthog = ph;
      setPosthog(ph); 
    }
    loadPosthog();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const existing = localStorage.getItem("initial_url");
    if (!existing && window?.location?.href?.includes("utm_")) {
      localStorage.setItem("initial_url", window?.location?.href);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://embed.tawk.to/6822578c8605b9190bc08ce7/1ir32bv91";
    script.charset = "UTF-8";
    script.setAttribute("crossorigin", "*");

    script.onload = () => {
      const checkVisibility = () => {
        const banner = document.querySelector("#home");
        const path = window?.location?.pathname;

        const homePages = [
          "/",
          "/special-offer-catering",
          "/special-offer-indian-wedding-catering",
          "/special-offer-indian-food-catering",
        ];

        const isHomePage = homePages.includes(path);

        if (!isHomePage) {
          window.Tawk_API?.showWidget();
          return;
        }

        if (!banner || !window.Tawk_API) return;

        const rect = banner.getBoundingClientRect();
        const bannerBottom = rect.top + rect.height;

        const scrolledPastBanner = window.scrollY >= bannerBottom;

        if (scrolledPastBanner) {
          window.Tawk_API.showWidget();
        } else {
          window.Tawk_API.hideWidget();
        }
      };

      window.addEventListener("scroll", checkVisibility, { passive: true });
      window.addEventListener("resize", checkVisibility, { passive: true });
      checkVisibility();
    };

    document.body.appendChild(script);
  }, [router]);

  return (
    <>
      <PixelTracker />
      {posthog ? (
        <PostHogProvider client={posthog}>{children}</PostHogProvider>
      ) : (
        children
      )}
    </>
  );
}