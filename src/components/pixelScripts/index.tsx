"use client";

import { useEffect } from "react";

export default function PixelScripts() {
  useEffect(() => {
    if (typeof window !== "undefined" && window.fbq) {
      window.fbq("init", "1434023414642911");
      window.fbq("track", "PageView");
    }
  }, []);

  return null;
}
