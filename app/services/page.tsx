import Link from "next/link";
import { PageHero } from "../components/PageHero";
import { services } from "../lib/siteData";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Wedding photography services from Fling To Ring Weddings in Sydney. Full-day coverage, engagement shoots, elopements, and fine-art albums.",
};

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  "Full-Day Wedding Coverage": (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="22" height="20" rx="2" />
      <path d="M3 11h22M9 3v4M19 3v4" />
      <circle cx="9" cy="17" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="14" cy="17" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="19" cy="17" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  ),
  "Engagement Shoot": (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 5C10.7 5 8 7.7 8 11c0 5 6 12 6 12s6-7 6-12c0-3.3-2.7-6-6-6z" />
      <circle cx="14" cy="11" r="2.5" />
    </svg>
  ),
  "Elopements and Micro-Weddings": (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 3l2.5 5.5 6 .8-4.3 4.2 1 6L14 16.8l-5.2 2.7 1-6L5.5 9.3l6-.8z" />
      <path d="M10 22h8M14 19v4" />
    </svg>
  ),
  "Fine-Art Albums and Prints": (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="4" width="14" height="20" rx="1.5" />
      <path d="M18 7h3a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 21 25H9" />
      <path d="M8 10h6M8 14h6M8 18h4" />
    </svg>
  ),
};

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Enquire and check availability",
    description:
      "Fill in our short enquiry form with your wedding date and venue. We confirm availability and respond within 24 hours.",
  },
  {
    step: "02",
    title: "Planning consultation",
    description:
      "We schedule a call to walk through your timeline, venue layout, and the moments that matter most to you.",
  },
  {
    step: "03",
    title: "We photograph your day",
    description:
      "Our team arrives early, stays relaxed, and documents everything as it happens from preparations to the last song.",
  },
  {
    step: "04",
    title: "Gallery delivered",
    description:
      "Sneak peek images within 48 hours. Full edited gallery delivered within 4 to 6 weeks, ready to share and print.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Do"
        title="Wedding Photography Services"
        description="A straightforward set of services built around your day. From a short elopement to a full-weekend wedding, we have coverage that fits."
        primaryHref="/contact"
        primaryLabel="Check Date Availability"
        secondaryHref="/pricing"
        secondaryLabel="View Packages"
        image="https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1200&q=80"
        imageAlt="Bride and groom photographed at the entrance to their ceremony venue"
      />

      {/* Services grid */}
      <section
        className="section section-tight"
        aria-labelledby="services-heading"
      >
        <div className="container">
          <span className="eyebrow">Our services</span>
          <h2 id="services-heading" className="section-title">
            Coverage for Every Wedding
          </h2>
          <p className="section-subtitle" style={{ marginBottom: "2.5rem" }}>
            Whether you need one photographer for a short ceremony or two
            photographers across a full weekend, we have a package that fits.
          </p>

          <div className="grid-2">
            {services.map((service) => (
              <article key={service.title} className="card">
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "var(--radius-sm)",
                    background: "linear-gradient(135deg, #fff0eb, #ffd6e4)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--brand-1)",
                    marginBottom: "1.25rem",
                    flexShrink: 0,
                  }}
                >
                  {SERVICE_ICONS[service.title]}
                </div>
                <h3 style={{ fontSize: "1.4rem" }}>{service.title}</h3>
                <p>{service.description}</p>
                <Link href="/contact" className="btn btn-secondary mt-auto">
                  Request Details
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        className="section section-tight"
        aria-labelledby="process-heading"
      >
        <div className="container">
          <span className="eyebrow">The process</span>
          <h2 id="process-heading" className="section-title">
            How It Works
          </h2>
          <p className="section-subtitle" style={{ marginBottom: "2.5rem" }}>
            From your first enquiry to your finished gallery, we keep the
            process simple and the communication clear.
          </p>

          <div className="grid-2">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="card"
                style={{
                  flexDirection: "row",
                  gap: "1.25rem",
                  alignItems: "flex-start",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "2rem",
                    fontWeight: 300,
                    color: "var(--brand-1)",
                    opacity: 0.5,
                    lineHeight: 1,
                    flexShrink: 0,
                    minWidth: "2.5rem",
                  }}
                  aria-hidden="true"
                >
                  {item.step}
                </span>
                <div>
                  <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>
                    {item.title}
                  </h3>
                  <p style={{ marginBottom: 0 }}>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="section section-tight"
        aria-label="Book a consultation"
      >
        <div className="container">
          <div className="cta-band">
            <span className="eyebrow">Ready to begin?</span>
            <h2
              className="section-title"
              style={{ fontSize: "clamp(1.75rem, 3vw + 0.5rem, 2.5rem)" }}
            >
              Let us photograph your day.
            </h2>
            <p className="section-subtitle" style={{ marginBottom: "1.5rem" }}>
              Check your wedding date and we will put together the right
              coverage plan for your event.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <Link href="/contact" className="btn btn-primary">
                Check Date Availability
              </Link>
              <Link href="/pricing" className="btn btn-secondary">
                View Packages
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
