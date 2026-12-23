import Link from "@/components/SiteLink";
import { ArrowUpRight } from "lucide-react";
import { Editorial } from "@/components/Editorial";
import { PackGuide } from "@/components/PackGuide";
import { PageData } from "@/components/PageData";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("/patient-support");
export default function PatientSupport() {
  return (
    <>
      <PageData path="/patient-support" />
      <Editorial
        label="Patient support"
        title="Questions about a medicine?"
        image="pack-support.webp"
      >
        <p>
          Our team can help you identify an SKG Pharma pack or follow up on a
          packaging issue. For questions about your treatment, speak with your
          doctor or pharmacist.
        </p>
        <div className="pathways">
          {[
            ["Read a medicine label", "#pack-guide"],
            ["Ask about an SKG product", "/contact-us#inquiry"],
            ["Report a damaged pack", "/quality#report"],
            ["Report a suspected side effect", "#safety"],
          ].map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
              <ArrowUpRight size={19} />
            </Link>
          ))}
        </div>
      </Editorial>
      <PackGuide />
      <section className="deep" id="safety">
        <div className="wrap block-space split">
          <div>
            <div className="kicker">Medicine safety</div>
            <h2>How can I report a suspected side effect?</h2>
            <p>
              In India, patients and caregivers can report a suspected reaction
              directly to the Pharmacovigilance Programme of India (PvPI). The
              Indian Pharmacopoeia Commission runs this national reporting
              programme.
            </p>
            <a className="action" href="tel:18001803024">
              Call PvPI at 1800 180 3024 <ArrowUpRight size={18} />
            </a>
          </div>
          <div>
            <h3>What information helps?</h3>
            <p>
              Keep the pack nearby. Note the product name, what happened and
              when it started. Share the details directly with the reporting
              programme.
            </p>
            <p>
              For urgent medical help, contact local emergency services. The
              reporting helpline records concerns and cannot provide emergency
              treatment.
            </p>
            <a
              className="more"
              href="https://ipc.gov.in/images/PvPI_Profile_-_19.9.2025.pdf#page=27"
            >
              Official PvPI reporting guide (PDF) ↗
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
