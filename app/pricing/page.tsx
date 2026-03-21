import Link from "next/link";
import { PageHero } from "../components/PageHero";
import { packages } from "../lib/siteData";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Wedding photography packages for Sydney weddings. Short ceremonies, full wedding days, and weekend packages with transparent pricing.",
};

const CHECK_ICON = (
  <svg
    width="15"
    height="15"
    viewBox="0 0 15 15"
    fill="none"
    aria-hidden="true"
    style={{ flexShrink: 0, marginTop: "2px", color: "var(--brand-1)" }}
  >
    <circle cx="7.5" cy="7.5" r="7" stroke="currentColor" strokeWidth="1.2" />
    <path
      d="M4.5 7.5l2 2 4-4"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Wedding Packages"
        title="Photography Packages for Every Wedding"
        description="Straightforward studio packages built around real wedding timelines. No hidden fees, no confusing add-on tiers. Just honest pricing for honest photography."
        primaryHref="/contact"
        primaryLabel="Check Availability"
        secondaryHref="/services"
        secondaryLabel="Compare Services"
        image="https://images.unsplash.com/photo-1472653525502-fc569e405a74?auto=format&fit=crop&w=1200&q=80"
        imageAlt="Couple sharing their first dance surrounded by guests at a warmly lit reception"
      />

      <section
        className="section section-tight"
        aria-labelledby="packages-heading"
      >
        <div className="container">
          <span className="eyebrow">Investment</span>
          <h2 id="packages-heading" className="section-title">
            Choose Your Package
          </h2>
          <p className="section-subtitle" style={{ marginBottom: "2.5rem" }}>
            All packages include a pre-wedding planning consultation, a private
            online gallery, and high-resolution edited images. Custom quotes
            available for regional and destination weddings.
          </p>

          <div className="grid-3" style={{ alignItems: "start" }}>
            {packages.map((pkg) => (
              <article
                key={pkg.name}
                className="card"
                style={
                  pkg.highlight
                    ? {
                        borderColor: "var(--brand-1)",
                        boxShadow: "0 0 0 2px var(--brand-1), var(--shadow-lg)",
                        position: "relative",
                      }
                    : {}
                }
              >
                {pkg.highlight && (
                  <div
                    style={{
                      position: "absolute",
                      top: "-13px",
                      left: "1.75rem",
                      background:
                        "linear-gradient(118deg, var(--brand-1), var(--brand-2))",
                      color: "#fff",
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      padding: "0.3rem 0.85rem",
                      borderRadius: "999px",
                    }}
                    aria-label="Most popular package"
                  >
                    Most Popular
                  </div>
                )}

                <div className="divider" aria-hidden="true" />
                <h3 style={{ fontSize: "1.5rem" }}>{pkg.name}</h3>

                <p
                  className="small"
                  style={{ marginBottom: "0.25rem", color: "var(--muted)" }}
                >
                  {pkg.coverage}
                </p>

                <p
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.6rem",
                    fontWeight: 500,
                    color: "var(--brand-1)",
                    marginBottom: "1.5rem",
                    lineHeight: 1.2,
                  }}
                >
                  {pkg.priceFrom}
                </p>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1.5rem",
                    flex: 1,
                  }}
                >
                  <div>
                    <p
                      style={{
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "var(--muted)",
                        marginBottom: "0.6rem",
                      }}
                    >
                      Events Covered
                    </p>
                    <ul
                      style={{
                        listStyle: "none",
                        padding: 0,
                        margin: 0,
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.4rem",
                      }}
                    >
                      {pkg.events.map((eventName) => (
                        <li
                          key={eventName}
                          style={{
                            display: "flex",
                            gap: "0.5rem",
                            alignItems: "flex-start",
                            fontSize: "0.9rem",
                            color: "var(--ink-soft)",
                          }}
                        >
                          {CHECK_ICON}
                          {eventName}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p
                      style={{
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "var(--muted)",
                        marginBottom: "0.6rem",
                      }}
                    >
                      What Is Included
                    </p>
                    <ul
                      style={{
                        listStyle: "none",
                        padding: 0,
                        margin: 0,
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.4rem",
                      }}
                    >
                      {pkg.deliverables.map((item) => (
                        <li
                          key={item}
                          style={{
                            display: "flex",
                            gap: "0.5rem",
                            alignItems: "flex-start",
                            fontSize: "0.9rem",
                            color: "var(--ink-soft)",
                          }}
                        >
                          {CHECK_ICON}
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p
                      style={{
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "var(--muted)",
                        marginBottom: "0.6rem",
                      }}
                    >
                      Optional Add-ons
                    </p>
                    <ul
                      style={{
                        listStyle: "none",
                        padding: 0,
                        margin: 0,
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.4rem",
                      }}
                    >
                      {pkg.addons.map((item) => (
                        <li
                          key={item}
                          style={{
                            display: "flex",
                            gap: "0.5rem",
                            alignItems: "flex-start",
                            fontSize: "0.9rem",
                            color: "var(--muted)",
                          }}
                        >
                          <span
                            aria-hidden="true"
                            style={{ color: "var(--brand-3)", flexShrink: 0 }}
                          >
                            +
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div style={{ marginTop: "2rem" }}>
                  <Link
                    href="/contact"
                    className={`btn ${pkg.highlight ? "btn-primary" : "btn-secondary"}`}
                    style={{ width: "100%", justifyContent: "center" }}
                  >
                    Enquire About This Package
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div
            className="card"
            style={{
              marginTop: "2rem",
              flexDirection: "row",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1.5rem",
              background: "linear-gradient(135deg, #fff7f2, #fff0f5)",
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.4rem",
                  fontWeight: 400,
                  color: "var(--ink)",
                  marginBottom: "0.4rem",
                }}
              >
                Not sure which package suits your day?
              </p>
              <p className="small">
                Tell us about your venue, guest count, and timeline and we will
                recommend the right coverage.
              </p>
            </div>
            <Link
              href="/contact"
              className="btn btn-primary"
              style={{ flexShrink: 0 }}
            >
              Get a Custom Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
