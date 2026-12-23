import Image from "next/image";
import Link from "@/components/SiteLink";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG as site } from "@/data/site";
type Content = {
  label: string;
  title: string;
  image: string;
  children: React.ReactNode;
};
export function Editorial({ label, title, image, children }: Content) {
  return (
    <section className="wash">
      <div className="wrap block-space split">
        <div>
          <div className="kicker">{label}</div>
          <h1>{title}</h1>
          {children}
        </div>
        <Image
          src={"/images/" + (image.includes(".") ? image : image + ".jpg")}
          alt=""
          width={1200}
          height={900}
          sizes="(max-width:960px) 90vw,45vw"
          preload
        />
      </div>
    </section>
  );
}
export function Story({
  label,
  title,
  image,
  children,
  href,
  link,
  reverse,
}: Content & { href: string; link: string; reverse?: boolean }) {
  return (
    <section
      className={"wrap block-space split spread" + (reverse ? " reverse" : "")}
    >
      <div className="scene">
        <Image
          src={"/images/" + image}
          fill
          alt=""
          sizes="(max-width:960px) 90vw,45vw"
        />
      </div>
      <div>
        <div className="kicker">{label}</div>
        <h2>{title}</h2>
        {children}
        <Link className="more" href={href}>
          {link}
          <ArrowRight size={20} />
        </Link>
      </div>
    </section>
  );
}
export function Steps({
  label,
  title,
  items,
}: {
  label: string;
  title: string;
  items: [string, string, string?, string?][];
}) {
  return (
    <section className="wash">
      <div className="wrap block-space">
        <div className="kicker">{label}</div>
        <h2>{title}</h2>
        <div className="tiles">
          {items.map(([name, text, link, url], i) => (
            <article key={name}>
              <span className="step">0{i + 1}</span>
              <h3>{name}</h3>
              <p>{text}</p>
              {url && (
                <Link className="more" href={url}>
                  {link} <ArrowRight size={18} />
                </Link>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Offices() {
  return (
    <section id="offices" className="wrap block-space">
      <div className="kicker">Visit SKG Pharma</div>
      <h2>Our offices</h2>
      <div className="addresses">
        {site.offices.map((o) => (
          <div key={o.label}>
            <h3>{o.label}</h3>
            <p>
              {o.addressLine1}
              <br />
              {o.addressLine2}
            </p>
            <a
              className="more"
              href={
                "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent(o.addressLine1 + ", " + o.addressLine2)
              }
            >
              View address on Google Maps ↗
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
export function Partner() {
  return (
    <section className="partner">
      <div className="wrap row">
        <div>
          <h2>Talk to SKG Pharma</h2>
          <p>
            Ask us about a product, a packaging concern or supply for your
            pharmacy or clinic.
          </p>
        </div>
        <Link className="action orange" href="/contact-us#inquiry">
          Contact our team <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
