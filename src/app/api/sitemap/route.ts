import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

function getItemsArray(payload: any): any[] {
  if (Array.isArray(payload?.data?.rows)) return payload.data.rows;
  if (Array.isArray(payload?.data?.docs)) return payload.data.docs;
  if (Array.isArray(payload?.data?.items)) return payload.data.items;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.rows)) return payload.rows;
  if (Array.isArray(payload)) return payload;
  return [];
}

function pickSlug(item: any): string | null {
  const candidates = [
    item?.slug,
    item?.seoSlug,
    item?.seo?.slug,
    item?.urlSlug,
    item?.handle,
    item?.slugUrl,
    item?.permalink,
    item?.activity?.slug,
    item?.data?.slug,
    item?.meta?.slug,
    item?.slug?.current,
  ];

  const first = candidates.find(
    (v) => typeof v === "string" && v.trim().length > 0
  );
  return first ? first.trim() : null;
}

function pickLastMod(item: any): string | null {
  const candidates = [
    item?.updatedAt,
    item?.modifiedAt,
    item?.updated_at,
    item?.modified_at,
    item?.publishedAt,
    item?.createdAt,
    item?.activity?.updatedAt,
  ].filter(Boolean);

  if (!candidates.length) return null;
  const d = new Date(candidates[0]);
  return isNaN(d.getTime()) ? null : d.toISOString();
}

export async function GET(request: NextRequest) {
  const host = request.headers.get("host") || "";
  const scheme = request.headers.get("x-forwarded-proto") || "https";
  const baseUrl = `${scheme}://${host}`;

  // Static URLs
  const staticUrls: { path: string; lastmod?: string }[] = [
    { path: "/" },
    { path: "/services/wedding-catering-service" },
    { path: "/services/private-event-catering" },
    { path: "/services/corporate-event-catering" },
    { path: "/services/convention-events-catering" },
    { path: "/services/tray-order-menu" },
    { path: "/services/restaurant-buyout" },
    { path: "/ballroom-venue-orlando" },
    { path: "/wedding-party-favours" },
    { path: "/catering-packages" },
    { path: "/blogs" },
    { path: "/contactus" },
    { path: "/locations" },
    { path: "/locations/catering-services-miami" },
    { path: "/locations/catering-services-orlando" },
    { path: "/locations/catering-services-jacksonville" },
    { path: "/locations/catering-services-winter-park" },
    { path: "/locations/catering-services-tampa" },
    { path: "/locations/catering-gainesville" },
    { path: "/locations/full-service-catering-west-palm-beach" },
    { path: "/locations/catering-services-the-colony" },
    { path: "/locations/catering-services-schaumburg" },
    { path: "/locations/catering-services-richmond" },
    { path: "/special-offer-indian-food-catering" },
    { path: "/special-offer-orlando" },
    { path: "/special-offer-tray-order-catering-eden-prairie" },
  ];

  // Fetch blogs
  let blogItems: any[] = [];
  try {
    const resp = await axios.get(
      "https://api.tablacuisine.com/api/website/activity?pagination=true&type=BLOG&page=1&limit=5000&website=TABLACATERING",
      { timeout: 15000 }
    );
    blogItems = getItemsArray(resp?.data);
  } catch (err) {
    console.error("Error fetching blogs for sitemap:", err);
  }

  const blogEntries: { path: string; lastmod?: string }[] = [];
  for (const item of blogItems) {
    const slug = pickSlug(item);
    if (!slug) continue;

    const safeSlug = encodeURIComponent(slug);
    const path = `/blogs/${safeSlug}`;
    const lastmod = pickLastMod(item) || undefined;

    blogEntries.push({ path, lastmod });
  }
  const map = new Map<string, string | undefined>();
  for (const e of [...staticUrls, ...blogEntries]) {
    map.set(e.path, e.lastmod);
  }

  const nowIso = new Date().toISOString();
  const allPaths = Array.from(map.entries());

  const xmlBody = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPaths
  .map(([path, lastmod]) => {
    const lm = lastmod || nowIso;
    return `  <url>
    <loc>${baseUrl}${path}</loc>
    <lastmod>${lm}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`;
  })
  .join("\n")}
</urlset>`.trim();

  if (xmlBody.includes("/undefined")) {
    console.error("Sitemap safety check failed: '/undefined' found in output.");
    return new NextResponse("Sitemap construction error", { status: 500 });
  }

  return new NextResponse(xmlBody, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
