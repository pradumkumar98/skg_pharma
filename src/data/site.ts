export const SITE_CONFIG = {
  brandName: "SKG PHARMA",
  parentDivision: "A Division of Pharma India®",
  homepagePoster: "banner-options/brand-community-blue.webp",
  tagline: "Quality-Assured Pharmaceutical & Herbal Formulations",
  subTagline:
    "Delivering trusted, batch-verified medicines and wellness solutions across India through ethical sourcing and disciplined distribution.",
  website: "skgpharma.in",
  email: "skgpharma51@gmail.com",
  phoneDisplay: "+91-8881867000",
  phoneHref: "tel:+918881867000",
  whatsappNumber: "919236085559",
  whatsappDefaultMessage:
    "Hello SKG Pharma team, I have a question about an SKG Pharma product.",
  businessHours: "Monday – Saturday, 10:00 AM – 6:30 PM",
  certifications: {
    iso: "ISO 9001:2015 Certified Company",
    drugLicenses: ["UP7120B000810", "UP7121B000809"],
    fssai: "22718814000142",
    gst: "09BPEPK7146F1ZS",
  },
  offices: [
    {
      label: "Head Office",
      addressLine1: "Radha Nagar Crossroad, Gajipur Road SH-71",
      addressLine2: "Fatehpur - 212601, Uttar Pradesh, India",
    },
    {
      label: "Administrative Office",
      addressLine1: "169-Karishma, Plot No. 27, IP Extension",
      addressLine2: "Delhi - 110092, India",
    },
  ],
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const msg = encodeURIComponent(customMessage || SITE_CONFIG.whatsappDefaultMessage);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${msg}`;
}
