import Image from "next/image";
import Link from "next/link";
import { EnquiryForm } from "./components/EnquiryForm";
import { PageHero } from "./components/PageHero";
import {
  contactDetails,
  featuredPhotos,
  services,
  siteStats,
  testimonials,
} from "./lib/siteData";

export default function HomePage() {
  return (
    <>
      <PageHero
        eyebrow="Sydney Wedding Photography"
        title="From the First Fling to the Wedding Ring"
        description="A Sydney-based studio capturing weddings with natural light, honest emotion, and a relaxed approach. No stiff posing, no missed moments."
        primaryHref="/contact"
        primaryLabel="Check Date Availability"
        secondaryHref="/portfolio"
        secondaryLabel="View Wedding Gallery"
        image="https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1200&q=80"
        imageAlt="Bride and groom walking together outside after their ceremony"
      />

      {/* Stats strip */}
      <div className="stats-strip" aria-label="Studio at a glance">
        <div className="container">
          <dl className="stats-grid">
            {siteStats.map((stat) => (
              <div key={stat.label} className="stat-item">
                <dt className="stat-number">{stat.number}</dt>
                <dd className="stat-label">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Featured photos */}
      <section className="section" aria-labelledby="featured-heading">
        <div className="container">
          <span className="eyebrow">Portfolio highlights</span>
          <h2 id="featured-heading" className="section-title">
            A Glimpse of Real Moments
          </h2>
          <p className="section-subtitle">
            Every couple is different. These are some of our favourite frames
            from recent Sydney weddings.
          </p>

          <div className="grid-3" style={{ marginTop: "2.5rem" }}>
            {featuredPhotos.map((photo) => (
              <article key={photo.src} className="photo-card">
                <Image
                  src={photo.src}
                  alt=""
                  width={600}
                  height={400}
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  style={{ width: "100%", height: "260px", objectFit: "cover" }}
                />
              </article>
            ))}
          </div>

          <div style={{ marginTop: "2rem" }}>
            <Link href="/portfolio" className="btn btn-secondary">
              Browse Full Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* About + Services */}
      <section
        className="section section-tight"
        aria-labelledby="about-heading"
      >
        <div className="container grid-2">
          <article className="card">
            <div className="divider" aria-hidden="true" />
            <h2 id="about-heading">About the Studio</h2>
            <p>
              We are a Surry Hills-based wedding photography studio with a team
              of lead and associate photographers who have covered 400 weddings
              across Sydney and NSW over 12 years.
            </p>
            <p>
              Our approach is relaxed and unobtrusive. We photograph what is
              actually happening, not what we have staged for the camera.
            </p>
            <Link href="/about" className="btn btn-secondary mt-auto">
              Meet the Team
            </Link>
          </article>

          <article className="card">
            <div className="divider" aria-hidden="true" />
            <h2>What We Offer</h2>
            <p>
              From intimate elopements to large receptions, our packages are
              built around your day, not a generic template.
            </p>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: "0 0 1.25rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
              }}
            >
              {services.map((service) => (
                <li
                  key={service.title}
                  style={{
                    fontSize: "0.9rem",
                    color: "var(--muted)",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.5rem",
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      color: "var(--brand-1)",
                      flexShrink: 0,
                      marginTop: "2px",
                    }}
                  >
                    ✦
                  </span>
                  {service.title}
                </li>
              ))}
            </ul>
            <Link href="/services" className="btn btn-secondary mt-auto">
              Explore Services
            </Link>
          </article>
        </div>
      </section>

      {/* Testimonials */}
      <section
        className="section section-tight"
        aria-labelledby="testimonials-heading"
      >
        <div className="container">
          <span className="eyebrow">Kind words</span>
          <h2 id="testimonials-heading" className="section-title">
            From Our Couples
          </h2>

          <div className="grid-3" style={{ marginTop: "2rem" }}>
            {testimonials.slice(0, 3).map((item) => (
              <article key={item.author} className="card">
                <span className="quote-mark" aria-hidden="true">
                  "
                </span>
                <blockquote>
                  <p className="quote">{item.quote}</p>
                  <footer>
                    <cite className="meta">{item.author}</cite>
                  </footer>
                </blockquote>
              </article>
            ))}
          </div>

          <div style={{ marginTop: "1.75rem" }}>
            <Link href="/testimonials" className="btn btn-secondary">
              Read All Reviews
            </Link>
          </div>
        </div>
      </section>

      {/* Enquiry form */}
      <section
        className="section section-tight"
        id="enquire"
        aria-labelledby="enquiry-heading"
      >
        <div className="container">
          <EnquiryForm />
        </div>
      </section>

      {/* Instagram + Contact */}
      <section
        className="section section-tight"
        aria-labelledby="connect-heading"
      >
        <div className="container grid-2">
          <article className="card">
            <div className="divider" aria-hidden="true" />
            <h2 id="connect-heading">Follow Along on Instagram</h2>
            <p>
              Recent weddings, behind-the-scenes moments, and portrait
              inspiration from across Sydney.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "0.75rem",
                margin: "0.25rem 0 1.5rem",
              }}
              aria-label="Instagram photo preview"
            >
              {featuredPhotos.slice(0, 4).map((photo) => (
                <div
                  key={`insta-${photo.src}`}
                  style={{
                    overflow: "hidden",
                    borderRadius: "var(--radius-sm)",
                    aspectRatio: "1 / 1",
                  }}
                >
                  <Image
                    src={photo.src}
                    alt=""
                    width={200}
                    height={200}
                    loading="lazy"
                    sizes="100px"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
              ))}
            </div>
            <a
              href={contactDetails.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary mt-auto"
              aria-label="Visit Fling To Ring on Instagram"
            >
              Visit @flingtoring
            </a>
          </article>

          <article className="cta-band" aria-label="Contact information">
            <span className="eyebrow">Get in touch</span>
            <h2
              className="section-title"
              style={{ fontSize: "clamp(1.75rem, 3vw + 0.5rem, 2.5rem)" }}
            >
              Let's talk about your day.
            </h2>
            <p className="small" style={{ marginBottom: "0.25rem" }}>
              <a
                href={`tel:${contactDetails.phone.replace(/\s/g, "")}`}
                style={{ fontWeight: 500 }}
              >
                {contactDetails.phone}
              </a>
            </p>
            <p className="small" style={{ marginBottom: "0.25rem" }}>
              <a
                href={`mailto:${contactDetails.email}`}
                style={{ fontWeight: 500 }}
              >
                {contactDetails.email}
              </a>
            </p>
            <p className="small" style={{ marginBottom: "1.5rem" }}>
              {contactDetails.studio}
            </p>
            <Link
              href="/contact"
              className="btn btn-primary"
              style={{ alignSelf: "flex-start" }}
            >
              Check Availability
            </Link>
          </article>
        </div>
      </section>
    </>
  );
}
