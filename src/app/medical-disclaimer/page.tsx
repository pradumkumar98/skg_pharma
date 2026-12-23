import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/medical-disclaimer");

const sections: LegalSection[] = [
  {
    id: "no-medical-advice",
    heading: "1. Not medical advice",
    paragraphs: [
      "All product descriptions, ingredient summaries, pack guides and FAQs on this website are provided strictly for general informational and reference purposes. Nothing on this website is intended to be a substitute for professional medical advice, diagnosis or treatment.",
    ],
  },
  {
    id: "consult-professional",
    heading: "2. Consult a qualified healthcare professional",
    paragraphs: [
      "Always seek the advice of a registered medical practitioner, physician or licensed pharmacist before starting, stopping or changing any medicine, supplement or herbal product — especially if you are pregnant, breastfeeding, have a chronic health condition, or are taking other medications.",
      "Do not delay or disregard professional medical advice because of information you have read on this website.",
    ],
  },
  {
    id: "pack-verification",
    heading: "3. Check the physical pack before use",
    paragraphs: [
      "Formulation details, dosage instructions, warnings, batch numbers and expiry dates printed on the physical product carton, strip or bottle always take precedence over summaries shown online.",
    ],
    bullets: [
      "Verify the product name, strength and expiry date (EXP) before use.",
      "Do not use a product if the seal appears damaged, tampered with or illegible.",
      "Store medicines and supplements according to the directions printed on the pack and away from children.",
    ],
  },
  {
    id: "emergencies-side-effects",
    heading: "4. Emergencies and suspected side effects",
    paragraphs: [
      "If you experience a medical emergency, contact local emergency services or visit the nearest hospital immediately. Website enquiry channels and email are not monitored for emergency medical assistance.",
      "In India, suspected adverse reactions or side effects may also be reported directly to the Pharmacovigilance Programme of India (PvPI) at 1800 180 3024, run by the Indian Pharmacopoeia Commission.",
    ],
  },
  {
    id: "herbal-supplements",
    heading: "5. Nutraceuticals and herbal formulations",
    paragraphs: [
      "Dietary supplements, vitamins and herbal wellness products listed in our catalogue are intended to support general well-being and are not intended to diagnose, treat, cure or prevent any disease unless expressly approved and labelled under applicable Indian regulations.",
    ],
  },
];

export default function MedicalDisclaimerPage() {
  return (
    <LegalPage
      path="/medical-disclaimer"
      label="Medical disclaimer"
      title="Medical Disclaimer"
      updated="December 2026"
      intro="Please read this notice carefully before relying on any product, ingredient or pack information published on the SKG Pharma website."
      sections={sections}
    />
  );
}
