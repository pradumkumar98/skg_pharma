import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

export const origin = new URL(
  process.env.SITE_URL || "https://" + SITE_CONFIG.website,
).origin;
export function absolute(path: string) {
  return new URL(path, origin).href;
}

export const pages = {
  "/": [
    "SKG Pharma | Medicines, Herbal Products & Nutrition",
    "Explore SKG Pharma medicines, herbal products and supplements. Learn about our quality checks, read pack information and contact our team.",
    "family.webp",
  ],
  "/products": [
    "Product catalogue",
    "Browse SKG Pharma tablets, syrups, capsules, injections and herbal products. Compare pack photos, ingredient information and pack sizes.",
    "pack-support.webp",
  ],
  "/about-us": [
    "About us",
    "Learn how SKG Pharma, a division of Pharma India, works with families, pharmacies, clinics and distribution partners across India.",
    "office.jpg",
  ],
  "/quality": [
    "Medicine quality and batch checks",
    "See how SKG Pharma checks product names, batches, expiry dates and packaging. Learn how to report damaged seals or label concerns.",
    "quality-warehouse.jpg",
  ],
  "/contact-us": [
    "Contact and office locations",
    "Reach SKG Pharma by phone, WhatsApp or email. Find office addresses, business hours and support for product, clinic and trade enquiries.",
    "counter.webp",
  ],
  "/board": [
    "Leadership and partners",
    "Meet Santosh Kumar Gupta, Abhilash Kumar Gupta and Anuj Gupta, the partners behind SKG Pharma’s operations and business development.",
    "office.jpg",
  ],
  "/partnerships": [
    "Distribution partnerships",
    "Explore SKG Pharma distribution partnerships for pharmacies, stockists and institutions. Learn what to include in a supply or territory enquiry.",
    "dispatch.webp",
  ],
} as const;

export function metadataFor(
  path: string,
  title: string,
  description: string,
  image: string,
): Metadata {
  const url = absolute(path);
  const fullTitle = path === "/" ? title : title + " | SKG Pharma";
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "SKG Pharma",
      locale: "en_IN",
      title: fullTitle,
      description,
      url,
      images: [absolute(image)],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [absolute(image)],
    },
  };
}
export function pageMetadata(path: keyof typeof pages) {
  const [title, description, image] = pages[path];
  return metadataFor(path, title, description, "/images/" + image);
}
