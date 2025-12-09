// Lightweight PostHog implementation without React wrapper
// This reduces bundle size significantly

let posthogInstance: any = null;
let isInitializing = false;
let isInitialized = false;

export const initPostHog = async (): Promise<any> => {
  if (typeof window === "undefined") return null;
  
  // Check if already initialized
  if (isInitialized && posthogInstance) return posthogInstance;
  
  // Prevent multiple simultaneous initializations
  if (isInitializing) {
    return new Promise((resolve) => {
      const checkInit = setInterval(() => {
        if (isInitialized && posthogInstance) {
          clearInterval(checkInit);
          resolve(posthogInstance);
        }
      }, 100);
    });
  }

  // Check domain
  if (!window?.location?.hostname?.includes("tablacatering.com")) {
    return null;
  }

  isInitializing = true;

  try {
    // Dynamic import - only load when needed
    const { default: posthog } = await import("posthog-js");

    posthog.init("phc_UO3EGu4jbmLbD6swRLS02ZwpKPI1WOejnWTvTCLvaft", {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
      person_profiles: "identified_only",
      capture_pageview: false, // Manual control
      capture_pageleave: true,
      autocapture: false, // Disable to reduce overhead
      disable_session_recording: true, // Enable later if needed
      loaded: (instance) => {
        if (process.env.NODE_ENV === "development") {
          instance.debug();
        }
        // Enable session recording after delay
        setTimeout(() => {
          instance.startSessionRecording();
        }, 5000);
      },
    });

    posthogInstance = posthog;
    isInitialized = true;
    return posthog;
  } catch (error) {
    console.error("PostHog initialization failed:", error);
    return null;
  } finally {
    isInitializing = false;
  }
};

export const trackPageView = async (url?: string) => {
  const posthog = await initPostHog();
  if (!posthog || typeof posthog.capture !== "function") return;

  const currentUrl = url || window?.location?.href;
  posthog.capture("$pageview", {
    $current_url: currentUrl,
    $pathname: window?.location?.pathname,
  });
};

export const trackEvent = async (eventName: string, properties?: Record<string, any>) => {
  const posthog = await initPostHog();
  if (!posthog || typeof posthog.capture !== "function") return;

  posthog.capture(eventName, properties);
};

export const identifyUser = async (userId: string, properties?: Record<string, any>) => {
  const posthog = await initPostHog();
  if (!posthog || typeof posthog.identify !== "function") return;

  posthog.identify(userId, properties);
};

export const resetUser = async () => {
  const posthog = await initPostHog();
  if (!posthog || typeof posthog.reset !== "function") return;

  posthog.reset();
};