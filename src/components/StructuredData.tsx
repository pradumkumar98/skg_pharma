import { absolute } from "@/lib/seo";
import { SITE_CONFIG as site } from "@/data/site";
import { PRODUCTS, type Product } from "@/data/products";

export function StructuredData({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...data,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
const company = absolute("/#organization");
export function CompanyData() {
  return (
    <StructuredData
      data={{
        "@graph": [
          {
            "@type": "Organization",
            "@id": company,
            name: "SKG Pharma",
            url: absolute("/"),
            logo: absolute("/images/skg-pharma-logo.png"),
            parentOrganization: {
              "@type": "Organization",
              name: "Pharma India",
            },
            areaServed: "IN",
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "customer service",
              telephone: site.phoneHref.slice(4),
              email: site.email,
              url: absolute("/contact-us"),
              hoursAvailable: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                ],
                opens: "10:00",
                closes: "18:30",
              },
            },

            email: site.email,
            telephone: site.phoneHref.slice(4),
            address: site.offices.map((o) => ({
              "@type": "PostalAddress",
              streetAddress: o.addressLine1,
              addressLocality: o.addressLine2.split(" - ")[0],
              postalCode: o.addressLine2.match(/\d{6}/)?.[0],
              addressCountry: "IN",
            })),
          },
          {
            "@type": "WebSite",
            "@id": absolute("/#website"),
            url: absolute("/"),
            name: "SKG Pharma",
            publisher: { "@id": company },
            inLanguage: ["en-IN", "hi-IN"],
          },
        ],
      }}
    />
  );
}
export function CatalogueData() {
  return (
    <StructuredData
      data={{
        "@type": "ItemList",
        "@id": absolute("/products#catalogue"),
        name: "SKG Pharma product catalogue",
        itemListElement: PRODUCTS.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: p.name,
          url: absolute("/products/" + p.slug),
        })),
      }}
    />
  );
}
export function ProductData({ product: p }: { product: Product }) {
  const url = absolute("/products/" + p.slug);
  return (
    <StructuredData
      data={{
        "@graph": [
          {
            "@type": "WebPage",
            "@id": url + "#webpage",
            url,
            name: p.name,
            description: p.subtitle,
            isPartOf: { "@id": absolute("/#website") },
            publisher: { "@id": company },
            mainEntity: { "@id": url + "#product" },
            breadcrumb: { "@id": url + "#breadcrumb" },
            inLanguage: "en-IN",
          },
          {
            "@type": "Product",
            "@id": url + "#product",
            url,
            name: p.name,
            description: p.subtitle,
            image: absolute(p.image),
            category: p.category,
            brand: { "@type": "Brand", name: "SKG Pharma" },
            additionalProperty: {
              "@type": "PropertyValue",
              name: "Pack size",
              value: p.packing,
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": url + "#breadcrumb",
            itemListElement: [
              ["Home", absolute("/")],
              ["Products", absolute("/products")],
              [p.name, url],
            ].map(([name, item], i) => ({
              "@type": "ListItem",
              position: i + 1,
              name,
              item,
            })),
          },
        ],
      }}
    />
  );
}
