import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

const configured = new URL(
  process.env.SITE_URL || "https://" + SITE_CONFIG.website,
);
// Old Cloudflare build settings may still contain the previous domain.
export const origin = /^(www\.)?skgpharma\.co\.in$/.test(configured.hostname)
  ? "https://" + SITE_CONFIG.website
  : configured.origin;
export function absolute(path: string) {
  return new URL(path, origin).href;
}

export const pages = {
  "/": [
    "SKG Pharma | Medicines, Herbal Products & Nutrition",
    "Explore SKG Pharma medicines, herbal products and supplements. Learn about our quality checks, read pack information and contact our team.",
    SITE_CONFIG.homepagePoster,
  ],
  "/patient-support": [
    "Patient support and medicine safety",
    "Read an SKG Pharma pack, ask a product question, report packaging concerns or find India’s official channel for reporting suspected side effects.",
    "pack-support.webp",
  ],
  "/hi/pack-guide": [
    "दवा का लेबल कैसे पढ़ें? बैच नंबर, सामग्री और EXP",
    "दवा के डिब्बे, बोतल और स्ट्रिप पर नाम, सामग्री, बैच नंबर और एक्सपायरी की तारीख कहाँ देखें? SKG Pharma की सरल हिन्दी गाइड पढ़ें।",
    "pack-support.webp",
  ],
  "/products": [
    "Product catalogue | Medicines and supplements",
    "Browse SKG Pharma tablets, syrups, capsules, injections and herbal products. Compare pack photos, ingredient information and pack sizes.",
    "pack-support.webp",
  ],
  "/about-us": [
    "About our pharmaceutical business in India",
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
    "Leadership and business partners",
    "Meet Santosh Kumar Gupta, Abhilash Kumar Gupta and Anuj Singh, the partners behind SKG Pharma’s operations and business development.",
    "office.jpg",
  ],
  "/partnerships": [
    "Distribution partnerships",
    "Explore SKG Pharma distribution partnerships for pharmacies, stockists and institutions. Learn what to include in a supply or territory enquiry.",
    "dispatch.webp",
  ],
  "/careers": [
    "Careers and job enquiries",
    "Contact SKG Pharma about careers in pharmaceutical sales, pharmacy operations and business support. Share your experience or send your CV by email.",
    "careers-team.webp",
  ],
  "/privacy-policy": [
    "Privacy policy",
    "How SKG Pharma collects, uses and protects information shared through our website contact form, email or WhatsApp enquiries.",
    "office.jpg",
  ],
  "/terms": [
    "Terms of use",
    "Terms governing use of the SKG Pharma website, product information, intellectual property and business or trade enquiries.",
    "office.jpg",
  ],
  "/medical-disclaimer": [
    "Medical disclaimer",
    "Important notice explaining that SKG Pharma website content is for reference only and does not replace advice from a qualified healthcare professional.",
    "pack-support.webp",
  ],
} as const;

export function metadataFor(
  path: string,
  title: string,
  description: string,
  image: string,
): Metadata {
  const url = absolute(path);
  const preview =
    path === "/"
      ? {
          url: absolute(image),
          alt: "A healthcare professional speaking with a family",
          width: 1672,
          height: 941,
        }
      : { url: absolute(image), alt: title };
  const fullTitle = path === "/" ? title : title + " | SKG Pharma";
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "SKG Pharma",
      locale: path.startsWith("/hi/") ? "hi_IN" : "en_IN",
      title: fullTitle,
      description,
      url,
      images: [preview],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [preview],
    },
  };
}
export function pageMetadata(path: keyof typeof pages) {
  const [title, description, image] = pages[path];
  return metadataFor(path, title, description, "/images/" + image);
}
