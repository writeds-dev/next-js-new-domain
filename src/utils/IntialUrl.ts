
export const captureInitialUrl = (): void => {
  if (typeof window === "undefined") return;

  try {
    const STORAGE_KEY = "initial_url";
    const TIMESTAMP_KEY = "initial_url_timestamp";
    const EXPIRY_HOURS = 24;
    const existingUrl = localStorage.getItem(STORAGE_KEY);
    const timestamp = localStorage.getItem(TIMESTAMP_KEY);

    if (existingUrl && timestamp) {
      const storedTime = parseInt(timestamp, 10);
      const currentTime = Date.now();
      const hoursPassed = (currentTime - storedTime) / (1000 * 60 * 60);
      if (hoursPassed < EXPIRY_HOURS) {
        return;
      }
    }
    const fullUrl = window.location.href;
    localStorage.setItem(STORAGE_KEY, fullUrl);
    localStorage.setItem(TIMESTAMP_KEY, Date.now().toString());

    console.log("Initial URL captured:", fullUrl);
  } catch (error) {
    console.error("Error capturing initial URL:", error);
  }
};
export const getInitialUrl = (): string => {
  if (typeof window === "undefined") return "URL_NOT_AVAILABLE";

  try {
    const storedUrl = localStorage.getItem("initial_url");
    return storedUrl || window.location.href;
  } catch (error) {
    console.error("Error retrieving initial URL:", error);
    return window.location.href;
  }
};
export const getUtmParameters = (): Record<string, string> => {
  if (typeof window === "undefined") return {};

  try {
    const initialUrl = getInitialUrl();
    const url = new URL(initialUrl);
    const utmParams: Record<string, string> = {};
    const utmKeys = [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
    ];

    utmKeys.forEach((key) => {
      const value = url.searchParams.get(key);
      if (value) {
        utmParams[key] = value;
      }
    });

    return utmParams;
  } catch (error) {
    console.error("Error extracting UTM parameters:", error);
    return {};
  }
};

/**
 * Clear the stored initial URL
 * Useful after form submission or when starting a new session
 */
export const clearInitialUrl = (): void => {
  if (typeof window === "undefined") return;

  try {
    localStorage.removeItem("initial_url");
    localStorage.removeItem("initial_url_timestamp");
  } catch (error) {
    console.error("Error clearing initial URL:", error);
  }
};



export const isInitialUrlExpired = (): boolean => {
  if (typeof window === "undefined") return true;

  try {
    const timestamp = localStorage.getItem("initial_url_timestamp");
    if (!timestamp) return true;

    const storedTime = parseInt(timestamp, 10);
    const currentTime = Date.now();
    const hoursPassed = (currentTime - storedTime) / (1000 * 60 * 60);

    return hoursPassed >= 24; // Expired after 24 hours
  } catch (error) {
    return true;
  }
};