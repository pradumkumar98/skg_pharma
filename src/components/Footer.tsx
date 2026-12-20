import Link from "next/link";
import { navigation, resources } from "@/data/ranges";
import { SITE_CONFIG as site } from "@/data/site";
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <h2>SKG Pharma</h2>
            {site.parentDivision}
            <p>
              {site.offices[0].addressLine1}
              <br />
              {site.offices[0].addressLine2}
            </p>
          </div>
          <div>
            <strong>Company</strong>
            {navigation.map(([n, u]) => (
              <Link key={n} href={u}>
                {n}
              </Link>
            ))}
          </div>
          <div>
            <strong>Quick links</strong>
            <Link lang="hi" href="/hi/pack-guide">
              दवा का लेबल कैसे पढ़ें?
            </Link>
            {resources.map(([n, q]) => (
              <Link key={q} href={q}>
                {n}
              </Link>
            ))}
          </div>
          <div>
            <strong>Contact us</strong>
            <a href={site.phoneHref}>{site.phoneDisplay}</a>
            <a href={"mailto:" + site.email}>{site.email}</a>
            <p>{site.businessHours}</p>
          </div>
        </div>
        <div className="legal">
          © SKG Pharma · A division of Pharma India®{" "}
          <span>
            Product information is for reference only. Consult a qualified
            healthcare professional for medical advice.
          </span>
        </div>
      </div>
    </footer>
  );
}
