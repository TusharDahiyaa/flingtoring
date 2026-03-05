import Link from "next/link";
import { contactDetails, navLinks } from "../lib/siteData";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <h3 className="brand">Fling To Ring Weddings</h3>
          <p className="small">
            Sydney wedding photography focused on authentic emotions, elegant
            storytelling, and timeless keepsakes.
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          {navLinks.map((link) => (
            <p key={link.href} className="small">
              <Link href={link.href}>{link.label}</Link>
            </p>
          ))}
        </div>
        <div>
          <h4>Contact</h4>
          <p className="small">{contactDetails.phone}</p>
          <p className="small">{contactDetails.email}</p>
          <p className="small">{contactDetails.studio}</p>
        </div>
      </div>
    </footer>
  );
}
