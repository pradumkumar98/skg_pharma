import { PageData } from "@/components/PageData";
import { pageMetadata } from "@/lib/seo";
import { Questions } from "@/components/Questions";
export const metadata = pageMetadata("/");
import { existsSync } from "node:fs";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HeroMedia } from "@/components/HeroMedia";
import { Showcase } from "@/components/Showcase";
import { Story } from "@/components/Editorial";

export default function Home() {
  return (
    <>
      <PageData path="/" />
      <HeroMedia video={existsSync("public/hero_video.mp4")} />
      <Showcase />
      <section className="deep assurance">
        <div className="wrap block-space split">
          <div>
            <div className="kicker">Medicine quality</div>
            <h2>Inside our quality checks</h2>
            <p>
              When a shipment arrives, our team compares the product and batch
              details with the accompanying records. Before it leaves, we check
              the packs again.
            </p>
            <dl>
              {[
                [
                  "Product and batch",
                  "We match the name and batch number on the carton to the supply records.",
                ],
                [
                  "Expiry date",
                  "We check the date printed on the pack against the batch details.",
                ],
                [
                  "Packaging and seals",
                  "We inspect cartons and seals for visible damage before dispatch.",
                ],
              ].map(([title, copy]) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{copy}</dd>
                </div>
              ))}
            </dl>
            <Link href="/quality" className="action">
              Our quality process <ArrowRight size={18} />
            </Link>
          </div>
          <div className="inspection">
            <Image
              src="/images/quality-warehouse.jpg"
              alt="A pharmaceutical specialist inspecting a sealed carton"
              fill
              sizes="(max-width:960px) 90vw,45vw"
            />
          </div>
        </div>
      </section>
      <Story
        label="About SKG Pharma"
        title="The people behind SKG Pharma"
        image="office.jpg"
        href="/about-us"
        link="More about SKG Pharma"
      >
        <p>
          SKG Pharma, a division of Pharma India®, markets and distributes
          medicines across India. Our portfolio spans allopathic medicines,
          Ayurvedic formulations and nutritional supplements.
        </p>
        <p>
          Our partners bring experience in pharmaceutical marketing, pharmacy
          operations and business development. Together, they work with
          stockists on local supply, help clinics with product documentation and
          answer questions from families about the packs they receive.
        </p>
        <Link href="/board" className="more team-link">
          Meet our partners <ArrowUpRight size={18} />
        </Link>
      </Story>
      <section className="wash" id="pack-guide">
        <div className="wrap block-space">
          <div className="kicker">Get in touch</div>
          <h2>How can we help?</h2>
          <div className="audiences">
            {[
              [
                "Patients & families",
                "Read a pack label, ask about a product or report a concern.",
                "Patient support",
                "/patient-support",
                "pack-support.webp",
              ],
              [
                "Pharmacies & distributors",
                "Discuss local availability, stock requirements and distribution partnerships.",
                "Explore partnerships",
                "/partnerships",
                "dispatch.webp",
              ],
              [
                "Clinics & institutions",
                "Request product documentation or discuss supply for your clinic.",
                "Contact our team",
                "/contact-us?topic=clinic#inquiry",
                "counter.webp",
              ],
            ].map(([title, copy, action, url, photo]) => (
              <Link key={url} href={url}>
                <Image
                  src={"/images/" + photo}
                  width={640}
                  height={420}
                  alt=""
                  sizes="(max-width:760px) 90vw,30vw"
                />
                <h3>{title}</h3>
                <p>{copy}</p>
                <span>
                  {action}
                  <ArrowUpRight size={18} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Questions />
    </>
  );
}
