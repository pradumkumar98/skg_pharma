import { PageData } from "@/components/PageData";
import { pageMetadata } from "@/lib/seo";
import {
  Editorial,
  Story,
  Steps,
  Partner,
  Offices,
} from "@/components/Editorial";
import Link from "@/components/SiteLink";
export const metadata = pageMetadata("/about-us");
export default function About() {
  return (
    <>
      <PageData path="/about-us" />
      <Editorial
        label="A division of Pharma India®"
        title="About SKG Pharma"
        image="office"
      >
        <p>
          SKG Pharma markets and distributes medicines, herbal formulations and
          nutritional supplements across India. Our website helps people find
          information about a pack at home and helps healthcare teams with
          product and supply questions.
        </p>
        <p>
          Our partners bring together experience in pharmaceutical marketing,
          pharmacy training and business development. That mix shapes the way we
          work with chemists, clinics and distributors.
        </p>
        <Link className="more" href="/board">
          Meet our leadership →
        </Link>
      </Editorial>
      <Story
        label="Our purpose"
        title="Helping families understand what’s on the label"
        image="counter.webp"
        href="/patient-support#pack-guide"
        link="Read our pack guide"
      >
        <p>
          At home, a familiar brand name can appear on more than one pack. Our
          guide explains where to look for the full product name, ingredients,
          batch and expiry details in English and Hindi.
        </p>
        <p>
          Our role is to support the work behind that conversation. We help
          trade partners identify the correct presentation, check supply options
          in their area and follow up when they need more information.
        </p>
      </Story>
      <Steps
        label="Our portfolio"
        title="What we supply"
        items={[
          [
            "Allopathic medicines",
            "Our range includes tablets, oral liquids and injections. Product pages list the available presentations and pack information.",
          ],
          [
            "Herbal formulations",
            "Our herbal portfolio includes syrups, capsules and traditional powders, with different pack formats for pharmacy shelves.",
          ],
          [
            "Nutritional supplements",
            "Our nutraceutical range includes multivitamin and mineral formulations in liquid and softgel presentations.",
          ],
        ]}
      />
      <Offices />
      <Partner />
    </>
  );
}
