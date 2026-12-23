import Link from "@/components/SiteLink";
import { PageData } from "@/components/PageData";
import { SITE_CONFIG as site } from "@/data/site";

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

const legalLinks = [
  ["Privacy Policy", "/privacy-policy"],
  ["Terms of Use", "/terms"],
  ["Medical Disclaimer", "/medical-disclaimer"],
] as const;

export function LegalPage({
  path,
  label,
  title,
  updated,
  intro,
  sections,
}: {
  path: "/privacy-policy" | "/terms" | "/medical-disclaimer";
  label: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageData path={path} />
      <section className="legal-doc-band">
        <div className="wrap block-space">
          <div className="kicker">{label}</div>
          <h1>{title}</h1>
          <p className="legal-doc-meta">
            Last updated: {updated} · {site.brandName} ({site.parentDivision})
          </p>
          <p className="legal-doc-intro">{intro}</p>

          <nav className="legal-doc-nav" aria-label="Legal pages">
            {legalLinks.map(([name, href]) => (
              <Link
                key={href}
                href={href}
                aria-current={href === path ? "page" : undefined}
              >
                {name}
              </Link>
            ))}
          </nav>

          <div className="legal-doc-body">
            {sections.map((section) => (
              <section key={section.id} id={section.id}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
                {section.bullets && (
                  <ul>
                    {section.bullets.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <section id="contact-details" className="legal-doc-contact">
              <h2>Contact for legal or privacy enquiries</h2>
              <p>
                <strong>
                  {site.brandName} · {site.parentDivision}
                </strong>
                <br />
                {site.offices[0].addressLine1}, {site.offices[0].addressLine2}
                <br />
                Email: <a href={`mailto:${site.email}`}>{site.email}</a>
                <br />
                Phone: <a href={site.phoneHref}>{site.phoneDisplay}</a>
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
