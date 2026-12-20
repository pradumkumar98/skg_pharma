import { PageData } from "@/components/PageData";
import { pageMetadata } from "@/lib/seo";
import { Editorial, Partner, Story, Steps } from "@/components/Editorial";
import { SITE_CONFIG as site } from "@/data/site";
const cert = site.certifications;
export const metadata = pageMetadata("/quality");
export default function Quality() {
  return (
    <>
      <PageData path="/quality" />
      <Editorial
        label="Quality assurance"
        title="How we check each shipment"
        image="quality-warehouse"
      >
        <p>
          We check product names, batch numbers and expiry dates against the
          accompanying records. Before dispatch, our team inspects cartons and
          seals for visible damage.
        </p>
        <p>
          For questions about a delivery, share the product name, batch number
          and a clear photo of the pack with our team.
        </p>
        <a className="more" href={"mailto:" + site.email}>
          Report a packaging concern →
        </a>
      </Editorial>
      <Story
        label="Traceability"
        title="What a batch number tells us"
        image="dispatch.webp"
        href="/contact-us"
        link="Get in touch"
      >
        <p>
          Two cartons can share a brand name and pack size but come from
          different batches. The batch number lets us distinguish between them
          when a partner asks about a delivery.
        </p>
        <p>
          Pairing that number with the invoice and date helps our team identify
          the shipment, even when a pharmacy has received several orders for the
          same product.
        </p>
      </Story>
      <div id="report">
        <Steps
          label="Reporting a concern"
          title="Help us identify the pack"
          items={[
            [
              "Identify the product",
              "Note the complete brand name, pack size, batch number and expiry date printed on the label.",
            ],
            [
              "Document the issue",
              "Photograph the outer carton, seal and affected area. Include the date and invoice reference without patient details.",
            ],
            [
              "Contact our team",
              "Email the photographs with your contact details and a description of what you noticed.",
              "Email SKG Pharma",
              "mailto:" + site.email,
            ],
          ]}
        />
      </div>
      <section className="wrap block-space">
        <div className="kicker">Company information</div>
        <h2>Certification and registrations</h2>
        <div className="addresses">
          {[
            ["Quality management", cert.iso],
            ["Drug licences", cert.drugLicenses.join(" / ")],
            ["FSSAI", cert.fssai],
            ["GSTIN", cert.gst],
          ].map(([k, v]) => (
            <div key={k}>
              <h3>{k}</h3>
              <p>{v}</p>
            </div>
          ))}
        </div>
      </section>
      <Partner />
    </>
  );
}
