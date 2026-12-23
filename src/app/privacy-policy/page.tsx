import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/privacy-policy");

const sections: LegalSection[] = [
  {
    id: "information-collected",
    heading: "1. Information we collect",
    paragraphs: [
      "This website is primarily an informational catalogue for SKG Pharma products. We do not require account registration, login or online payments.",
      "When you submit an enquiry through our contact form, email or WhatsApp, we may receive:",
    ],
    bullets: [
      "Your full name, phone number and email address.",
      "Your organization, clinic or pharmacy name (if provided).",
      "The inquiry type, product of interest and message content you choose to share.",
    ],
  },
  {
    id: "how-we-use",
    heading: "2. How we use your information",
    paragraphs: [
      "We use the details you submit only to respond to your product, quality, career or trade enquiry, to follow up on packaging concerns, and to maintain basic business correspondence.",
      "We do not sell, rent or trade your personal contact details to third-party marketers.",
    ],
  },
  {
    id: "email-processing",
    heading: "3. Third-party services and delivery",
    paragraphs: [
      "Contact form submissions are sent securely to our business inbox using Resend (an email delivery service) over encrypted HTTPS connections. Our website is hosted on Cloudflare infrastructure, which may process standard technical request data (such as IP address, browser type and timestamps) for security, performance and reliability.",
      "If you choose to message us on WhatsApp or open external reference links, your use of those platforms is governed by their respective privacy policies.",
    ],
  },
  {
    id: "data-retention",
    heading: "4. Data retention and security",
    paragraphs: [
      "We do not maintain a public user database on this website. Enquiries received via email are retained in our business inbox only for as long as needed to respond, resolve follow-ups, or comply with applicable Indian business and regulatory recordkeeping obligations.",
      "Please avoid sending sensitive personal medical records, diagnostic reports or payment card details through the general website contact form.",
    ],
  },
  {
    id: "your-rights",
    heading: "5. Your choices and requests",
    paragraphs: [
      "You may contact us at any time to request access to, correction of, or deletion of personal contact details you previously sent us via the website enquiry form, subject to any legal or regulatory retention obligations.",
    ],
  },
  {
    id: "updates",
    heading: "6. Changes to this policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time to reflect website improvements or regulatory changes. The updated version will be published on this page with a revised date.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      path="/privacy-policy"
      label="Privacy policy"
      title="Privacy Policy"
      updated="December 2026"
      intro="This Privacy Policy explains how SKG Pharma handles the limited information you share when browsing our website or contacting our team."
      sections={sections}
    />
  );
}
