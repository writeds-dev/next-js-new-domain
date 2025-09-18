import { NextRequest, NextResponse } from 'next/server';

export function GET(request: NextRequest) {

    const host = request.headers.get('host') || '';

    const baseUrl = `https://${host}`;

    const urls = [
        "/",
        '/services/wedding-catering-service',
        '/services/private-event-catering',
        '/services/corporate-event-catering',
        '/services/convention-events-catering',
        '/services/tray-order-menu',
        '/services/restaurant-buyout',
        '/ballroom-venue-orlando',
        '/wedding-party-favours',
        '/catering-packages',
        '/blogs',
        '/contactus',
    ];

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${urls
            .map(
                (url) => `
    <url>
      <loc>${baseUrl}${url}</loc>
      <lastmod>${new Date().toISOString()}</lastmod>
      <changefreq>weekly</changefreq>
      <priority>1</priority>
    </url>
  `
            )
            .join('')}
</urlset>`;

    return new NextResponse(sitemap, {
        headers: {
            'Content-Type': 'application/xml',
        },
    });
}
