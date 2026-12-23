import Image from "next/image";
import Link from "@/components/SiteLink";
import {
  ArrowDown,
  ArrowRight,
  BriefcaseBusiness,
  ClipboardList,
  Handshake,
  Mail,
  Store,
} from "lucide-react";
import { PageData } from "@/components/PageData";
import { SITE_CONFIG } from "@/data/site";
import { pageMetadata, pages } from "@/lib/seo";
import styles from "./careers.module.css";

export const metadata = pageMetadata("/careers");

const teams = [
  {
    name: "Pharmaceutical Sales",
    icon: Handshake,
    description:
      "Build relationships with pharmacy and distribution partners, understand local demand and follow up on supply enquiries.",
  },
  {
    name: "Pharmacy Operations",
    icon: Store,
    description:
      "Help pharmacy teams identify the right product presentations and find clear pack and formulation information.",
  },
  {
    name: "Business Support",
    icon: ClipboardList,
    description:
      "Keep product records, partner enquiries and day-to-day supply coordination organised.",
  },
];

export default function Careers() {
  const email = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent("Career enquiry at SKG Pharma")}`;
  const [, , image] = pages["/careers"];

  return (
    <>
      <PageData path="/careers" />
      <section className={styles.hero} aria-labelledby="careers-title">
        <div className={`wrap ${styles.heroGrid}`}>
          <div className={styles.intro}>
            <p className="kicker">Careers at SKG Pharma</p>
            <h1 id="careers-title">Build your career in healthcare.</h1>
            <p className={styles.lead}>
              Work with the people who help pharmacies, clinics and stockists
              across India find product information and coordinate supply.
            </p>
            <Link className="action" href="#opportunities">
              Explore career opportunities <ArrowDown size={18} aria-hidden="true" />
            </Link>
          </div>
          <Image
            className={styles.photo}
            src={`/images/${image}`}
            alt=""
            width={1448}
            height={1086}
            sizes="(max-width: 800px) 90vw, 46vw"
            preload
          />
        </div>
      </section>

      <section className={`wrap ${styles.teams}`} aria-labelledby="teams-title">
        <h2 id="teams-title">Where you could work</h2>
        <div className={styles.teamGrid}>
          {teams.map(({ name, icon: Icon, description }) => (
            <article key={name} className={styles.team}>
              <Icon size={25} strokeWidth={1.65} aria-hidden="true" />
              <h3>{name}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="opportunities"
        className={`wrap ${styles.opportunities}`}
        aria-labelledby="opportunities-title"
      >
        <div className={styles.openings}>
          <BriefcaseBusiness size={24} strokeWidth={1.65} aria-hidden="true" />
          <h2 id="opportunities-title">Current openings</h2>
          <p>Vacancies will be posted here as they become available.</p>
        </div>
        <div className={styles.enquiry}>
          <h3>Interested in future opportunities?</h3>
          <p>
            Share your preferred role, city, qualifications and experience.
            You can attach your CV when sending an email.
          </p>
          <div className={styles.enquiryActions}>
            <Link className="action" href="/contact-us?topic=career#inquiry">
              Send a career enquiry <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href={email}>
              <Mail size={18} aria-hidden="true" /> Email your CV
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
