import { PageData } from "@/components/PageData";
import { pageMetadata } from "@/lib/seo";
import { Offices, Steps } from "@/components/Editorial";
import { Suspense } from "react";
import { ContactFormClient } from "@/components/ContactFormClient";
import { SITE_CONFIG as site, buildWhatsAppUrl } from "@/data/site";
export const metadata = pageMetadata("/contact-us");
export default function Contact() {
  return (
    <>
      <PageData path="/contact-us" />
      <section className="wash">
        <div className="wrap block-space split contact">
          <div>
            <div className="kicker">Product and trade support</div>
            <h1>Contact SKG Pharma</h1>
            <p>
              Have a question about a pack? Tell us its full name and what you’d
              like to check. For clinic or pharmacy enquiries, include your
              organisation and city. Please leave out prescriptions and personal
              medical details.
            </p>
            <a className="more" href={site.phoneHref}>
              {site.phoneDisplay}
            </a>
            <br />
            <a className="more" href={"mailto:" + site.email}>
              {site.email}
            </a>
            <p>{site.businessHours}</p>
            <a className="action" href={buildWhatsAppUrl()}>
              Chat on WhatsApp ↗
            </a>
          </div>
          <div id="inquiry">
            <h2>How can we help?</h2>
            <Suspense fallback="Loading form…">
              <ContactFormClient />
            </Suspense>
          </div>
        </div>
      </section>
      <Offices />
      <Steps
        label="Before you write"
        title="What to include in your message"
        items={[
          [
            "Product information",
            "Include the full product name and pack size. If you need a composition sheet, specify the formulation.",
            "Browse products",
            "/products",
          ],
          [
            "Distribution",
            "Tell us which districts you cover, your business type and the products you want to discuss.",
            "Partnership details",
            "/partnerships",
          ],
          [
            "Quality concerns",
            "Keep the pack and invoice handy. Send a clear photo of the batch and expiry information by email.",
            "Reporting guidance",
            "/quality#report",
          ],
        ]}
      />
    </>
  );
}
