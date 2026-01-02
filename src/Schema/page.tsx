
"use client"; 
import { usePathname } from "next/navigation";
export default function SchemaScript({ schemas }: { schemas: any[] }) {
  const pathname = usePathname();
  const matchedSchema = schemas.find((schema) => schema.url === pathname);
  if (!matchedSchema) return null;
  return (
    <>
      {/* Local/Catering Schema */}
      {matchedSchema.local_schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(matchedSchema.local_schema),
          }}
        />
      )}
      {/* Organization Schema */}
      {matchedSchema.organization_schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(matchedSchema.organization_schema),
          }}
        />
      )}

      {/* FAQ Schema */}
      {matchedSchema.faq_schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(matchedSchema.faq_schema),
          }}
        />
      )}

      {/* Website Schema */}
      {matchedSchema.website_schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(matchedSchema.website_schema),
          }}
        />
      )}
    </>
  );
}

// added this file for matching the url with location schemas so that it will get the schemas for location pages
// tabla locations schema is working -now  - dev 