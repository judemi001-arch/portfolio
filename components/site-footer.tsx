import Link from "next/link";
import type { Settings } from "@/lib/settings";
import { FooterMascot } from "@/components/mascots";

function link(href: string) {
  return href.startsWith("#") ? `/${href}` : href;
}

export function SiteFooter({ site }: { site: Settings }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <p className="footer__brand">{site.name}</p>
            <p className="footer__tagline">{site.tagline}</p>
            {site.socials.length > 0 ? (
              <ul className="footer__socials">
                {site.socials.map((social) => (
                  <li key={`${social.label}-${social.href}`}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {social.label}
                      <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="footer__cols">
            <div className="footer__col">
              <h4>Studio</h4>
              <ul>
                {site.nav.map((item) => (
                  <li key={`${item.label}-${item.href}`}>
                    <a href={link(item.href)}>{item.label}</a>
                  </li>
                ))}
                <li>
                  <a href={link("#engagements")}>Ways to work</a>
                </li>
                <li>
                  <a href={link("#faq")}>Questions</a>
                </li>
                <li>
                  <Link href="/words">Add your words</Link>
                </li>
              </ul>
            </div>
            <div className="footer__col">
              <h4>Contact</h4>
              <ul>
                <li>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
                <li>
                  <Link href="/privacy">Privacy</Link>
                </li>
                {site.phone ? (
                  <li>
                    <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>
                      {site.phone}
                    </a>
                  </li>
                ) : null}
                <li>
                  <Link href="/start">Start a project</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {site.name}. All rights reserved.</p>
          <div className="footer__mascot" aria-hidden="true">
            <FooterMascot />
          </div>
          <p className="mono">{site.location}</p>
        </div>
      </div>
    </footer>
  );
}
