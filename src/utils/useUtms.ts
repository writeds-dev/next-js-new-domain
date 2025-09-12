// utils/useUTMs.ts
import { useEffect, useState } from "react";

export type UTM = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  utm_id?: string;
  utm_source_platform?: string;
  gclid?: string;
  fbclid?: string;
  msclkid?: string;
  referer?: string;
  landingPage?: string;
};

const UTM_KEYS = [
  "utm_source","utm_medium","utm_campaign","utm_term","utm_content",
  "utm_id","utm_source_platform","gclid","fbclid","msclkid",
] as const;

function parseUTMsFromURL(): Partial<UTM> {
  if (typeof window === "undefined") return {};
  const url = new URL(window.location.href);
  const out: Partial<UTM> = {};
  UTM_KEYS.forEach(k => {
    const v = url.searchParams.get(k);
    if (v) (out as any)[k] = v;
  });
  (out as any).landingPage = `${url.origin}${url.pathname}`;
  (out as any).referer = document.referrer || undefined;
  return out;
}

const LS_FIRST = "tabla_utms_first";
const LS_LAST = "tabla_utms_last";

export function useUTMs() {
  const [utms, setUtms] = useState<Partial<UTM>>({});

  useEffect(() => {
    if (typeof window === "undefined") return;

    const current = parseUTMsFromURL();
    const hasAny = Object.keys(current).some(k => (current as any)[k]);

    // read stored values
    const firstStored = localStorage.getItem(LS_FIRST);
    const lastStored  = localStorage.getItem(LS_LAST);
    const first = firstStored ? (JSON.parse(firstStored) as Partial<UTM>) : undefined;
    const last  = lastStored  ? (JSON.parse(lastStored)  as Partial<UTM>) : undefined;

    // set first-touch once
    if (!first && hasAny) localStorage.setItem(LS_FIRST, JSON.stringify(current));
    // always update last-touch if params present
    if (hasAny) localStorage.setItem(LS_LAST, JSON.stringify(current));

    // prefer last if present, else first, else {}
    const chosen =
      (hasAny && current) || last || first || {};
    setUtms(chosen);
  }, []); // run on first render of the page

  return utms;
}
