import Link from "@/components/SiteLink";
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
            <Link href="/hi/pack-guide">
              Medicine pack guide (Hindi)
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
          <span>© SKG Pharma · A division of Pharma India®</span>
          <nav className="legal-links" aria-label="Legal">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms of Use</Link>
            <Link href="/medical-disclaimer">Medical Disclaimer</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
