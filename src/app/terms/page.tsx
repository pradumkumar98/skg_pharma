import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/terms");

const sections: LegalSection[] = [
  {
    id: "acceptance",
    heading: "1. Acceptance of terms",
    paragraphs: [
      "By accessing or using this website, you agree to these Terms of Use and our Medical Disclaimer. If you do not agree, please discontinue use of the website.",
    ],
  },
  {
    id: "informational-purpose",
    heading: "2. Informational catalogue only",
    paragraphs: [
      "This website provides general information about SKG Pharma, our product range, packaging details, quality checks and business enquiry channels. It does not operate as an online pharmacy, e-commerce store or direct-to-patient dispensing service.",
      "Availability, pack sizes, formulations and printed artwork may change over time. Always verify details against the physical product pack delivered to you.",
    ],
  },
  {
    id: "intellectual-property",
    heading: "3. Intellectual property",
    paragraphs: [
      "All brand names, logos, pack photography, text, layout and graphic materials published on this website belong to SKG Pharma / Pharma India® or their respective owners, unless otherwise stated. You may not copy, republish, modify or use these materials for commercial purposes without prior written permission.",
    ],
  },
  {
    id: "business-enquiries",
    heading: "4. Distribution and trade enquiries",
    paragraphs: [
      "Submitting a partnership, supply or career enquiry through this website does not create a binding contract, agency, employment relationship or distribution appointment. All commercial arrangements are subject to separate written verification and applicable drug licensing requirements in India.",
    ],
  },
  {
    id: "external-links",
    heading: "5. External links",
    paragraphs: [
      "Product and support pages may link to external educational, medical or government resources (such as official Pharmacovigilance Programme of India documents). These links are provided for convenience; SKG Pharma is not responsible for the content or availability of third-party websites.",
    ],
  },
  {
    id: "limitation-of-liability",
    heading: "6. Limitation of liability",
    paragraphs: [
      "While we aim to keep website content accurate and current, the site is provided on an 'as is' basis without warranties of completeness or uninterrupted availability. To the extent permitted by law, SKG Pharma shall not be liable for any direct or indirect loss arising from reliance on website information without consulting a qualified healthcare professional or verifying the physical pack.",
    ],
  },
  {
    id: "governing-law",
    heading: "7. Governing law and jurisdiction",
    paragraphs: [
      "These Terms of Use are governed by the laws of India. Any dispute arising out of the use of this website shall be subject to the exclusive jurisdiction of the competent courts in Uttar Pradesh, India.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      path="/terms"
      label="Terms of use"
      title="Terms of Use"
      updated="December 2026"
      intro="These Terms of Use describe the conditions under which you may access SKG Pharma’s website, product catalogue and enquiry channels."
      sections={sections}
    />
  );
}
