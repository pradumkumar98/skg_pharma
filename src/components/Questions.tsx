import { SITE_CONFIG as site } from "@/data/site";
import { StructuredData } from "./StructuredData";
const questions = [
  [
    "What does SKG Pharma do?",
    "SKG Pharma is a division of Pharma India that markets and distributes allopathic medicines, herbal formulations and nutritional supplements in India.",
  ],
  [
    "Where can I check the ingredients in my product?",
    "Open the product catalogue, select the full name printed on your pack and look under Composition. Check the current label for the complete ingredient list and strengths.",
  ],
  [
    "How do I report a packaging problem?",
    `Email ${site.email} with the product name, batch number, expiry date and a photo of the affected pack. Leave out personal medical details.`,
  ],
  [
    "When can I contact SKG Pharma?",
    `Call ${site.phoneDisplay} during office hours, ${site.businessHours} (India time). You can also email ${site.email}.`,
  ],
];
export function Questions() {
  return (
    <section className="wash">
      <div className="wrap block-space">
        <StructuredData
          data={{
            "@type": "FAQPage",
            mainEntity: questions.map(([name, text]) => ({
              "@type": "Question",
              name,
              acceptedAnswer: { "@type": "Answer", text },
            })),
          }}
        />
        <div className="kicker">SKG Pharma</div>
        <h2>Frequently asked questions</h2>
        <div className="addresses">
          {questions.map(([q, a]) => (
            <div key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
