import Link from "next/link";
import { contactDetails, navLinks } from "../lib/siteData";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>

      <div className="container">
        <div className="footer-grid">
          {/* Brand col */}
          <div>
            <Link
              href="/"
              aria-label="Fling To Ring Weddings home"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.65rem",
                textDecoration: "none",
                marginBottom: "1rem",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/flingtoringlogo.webp"
                alt=""
                style={{
                  height: "38px",
                  width: "auto",
                  objectFit: "contain",
                  display: "block",
                  borderRadius: "12px",
                }}
              />
              <span className="brand">Fling To Ring Weddings</span>
            </Link>
            <p className="footer-brand-desc">
              Sydney wedding photography with a natural, unposed approach.
              Honest emotion, beautiful light, and a team that makes your day
              feel easy.
            </p>

            <a
              href={contactDetails.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow us on Instagram"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                marginTop: "1.25rem",
                fontSize: "0.8rem",
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "var(--brand-1)",
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4.5" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r="1"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
              Instagram
            </a>
          </div>

          {/* Explore col */}
          <nav aria-label="Footer navigation">
            <p className="footer-heading">Explore</p>
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="footer-link">
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Contact col */}
          <div>
            <p className="footer-heading">Contact</p>
            <a
              href={`tel:${contactDetails.phone.replace(/\s/g, "")}`}
              className="footer-link"
            >
              {contactDetails.phone}
            </a>
            <a href={`mailto:${contactDetails.email}`} className="footer-link">
              {contactDetails.email}
            </a>
            <address style={{ fontStyle: "normal" }}>
              <p className="footer-link" style={{ cursor: "default" }}>
                {contactDetails.studio}
              </p>
            </address>
            <Link
              href="/contact"
              className="btn btn-primary"
              style={{ marginTop: "1.25rem", fontSize: "0.8rem" }}
            >
              Check Availability
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {year} Fling To Ring Weddings. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <Link
              href="/privacy"
              className="footer-copy"
              style={{
                textDecoration: "underline",
                textUnderlineOffset: "3px",
              }}
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="footer-copy"
              style={{
                textDecoration: "underline",
                textUnderlineOffset: "3px",
              }}
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
