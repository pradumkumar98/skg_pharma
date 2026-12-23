import { PageData } from "@/components/PageData";
import { pageMetadata } from "@/lib/seo";
import { Editorial, Story, Steps, Partner } from "@/components/Editorial";
import Link from "@/components/SiteLink";
export const metadata = pageMetadata("/partnerships");
export default function Partnerships() {
  return (
    <>
      <PageData path="/partnerships" />
      <Editorial
        label="Partnerships"
        title="Bring SKG Pharma to your district"
        image="dispatch.webp"
      >
        <p>
          Every district has its own mix of independent chemists, clinics and
          institutions. We start by asking where you work, who you supply and
          which products your customers ask for.
        </p>
        <p>
          Whether you run a pharmacy or manage a distribution network, our team
          can help you put together a supply enquiry.
        </p>
        <Link className="more" href="/contact-us?topic=partner#inquiry">
          Introduce your business →
        </Link>
      </Editorial>
      <Story
        label="Planning your range"
        title="Start with the needs of your customers"
        image="counter.webp"
        href="/products"
        link="Open the catalogue"
      >
        <p>
          For a first discussion, a short list of priority products is enough.
          If you know the brand, include the full name and the pack size. If you
          work from an institutional list, include the formulation and quantity.
        </p>
        <p>
          For repeat requirements, let us know how often you replenish stock.
          That helps us understand the difference between a single order and a
          regular supply request.
        </p>
      </Story>
      <Steps
        label="Getting started"
        title="From introduction to supply enquiry"
        items={[
          [
            "Tell us about your territory",
            "Include your business name, town, district and the kinds of outlets you supply.",
          ],
          [
            "Identify the range",
            "Share the products, forms and pack sizes you are interested in, along with expected quantities.",
          ],
          [
            "Discuss the details",
            "Ask our team about availability, relevant trade documents, pricing and delivery arrangements for your location.",
          ],
        ]}
      />
      <Partner />
    </>
  );
}
