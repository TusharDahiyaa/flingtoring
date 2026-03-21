import Image from "next/image";
import Link from "next/link";
import { PageHero } from "../components/PageHero";
import { siteStats } from "../lib/siteData";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Fling To Ring Weddings is a Sydney wedding photography studio. Learn about our team, philosophy, and relaxed approach to capturing your wedding day.",
};

const VALUES = [
  {
    title: "Storytelling over staging",
    description:
      "We photograph what is actually happening. The in-between moments, the candid reactions, and the quiet pauses are often more meaningful than any posed shot.",
  },
  {
    title: "Light before location",
    description:
      "We scout every venue before your wedding day. Knowing where the light falls at 4pm means your portraits will always be in the best possible conditions.",
  },
  {
    title: "Consistent quality across the team",
    description:
      "Every photographer we hire is trained to the same standard and briefed on your specific timeline. You get the same quality whether we send one photographer or three.",
  },
  {
    title: "Clear communication",
    description:
      "We send a detailed timeline plan before every event, confirm logistics with your venue, and keep you informed from booking to gallery delivery.",
  },
];

const TEAM = [
  {
    name: "James Hartley",
    role: "Lead Photographer and Studio Director",
    bio: "James has photographed over 250 weddings across Sydney and regional NSW. He leads all full-day and multi-day coverage and specialises in natural light portraiture.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Sarah Mitchell",
    role: "Lead Photographer, Portraits and Preparations",
    bio: "Sarah covers bridal preparations, ceremony detail work, and family formals. She brings a calm, confident presence to every event she works.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Daniel Park",
    role: "Associate Photographer, Drone and Reception",
    bio: "Daniel covers drone aerials, grand entrances, and reception events. He holds a CASA Remote Pilot Licence and works across all package tiers.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the Studio"
        title="A Sydney Studio Built for Real Weddings"
        description="Fling To Ring Weddings is a Surry Hills-based studio with a small team of lead and associate photographers. We cover weddings with a relaxed, unposed approach and consistent style across every event."
        primaryHref="/contact"
        primaryLabel="Check Date Availability"
        secondaryHref="/portfolio"
        secondaryLabel="View Portfolio"
        image="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80"
        imageAlt="Bride and groom walking together after their outdoor ceremony"
      />

      {/* Stats */}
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

      {/* Studio story */}
      <section
        className="section section-tight"
        aria-labelledby="story-heading"
      >
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "3rem",
              alignItems: "center",
            }}
            className="about-story-grid"
          >
            <div>
              <span className="eyebrow">Our story</span>
              <h2 id="story-heading" className="section-title">
                12 Years, 400 Weddings, One Approach
              </h2>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                }}
              >
                <p style={{ color: "var(--muted)", lineHeight: 1.75 }}>
                  Fling To Ring Weddings was founded in Sydney in 2012 by lead
                  photographer James Hartley. After years of second-shooting for
                  other studios, James wanted to build a team with a shared
                  philosophy: photograph the day honestly, without interrupting
                  it.
                </p>
                <p style={{ color: "var(--muted)", lineHeight: 1.75 }}>
                  Over the past 12 years, we have grown into a studio of four
                  working photographers, covering weddings from intimate garden
                  ceremonies to large receptions across Sydney, the Blue
                  Mountains, the Hunter Valley, and the South Coast.
                </p>
                <p style={{ color: "var(--muted)", lineHeight: 1.75 }}>
                  Every photographer on our team has been personally trained by
                  James and is briefed in detail before every event. The result
                  is a consistent gallery that tells your whole day, not just
                  the highlights.
                </p>
              </div>
            </div>

            <div
              style={{
                overflow: "hidden",
                borderRadius: "var(--radius-lg)",
                border: "1px solid var(--line)",
                boxShadow: "var(--shadow-lg)",
              }}
            >
              <Image
                src="https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=80"
                alt="Newlyweds walking hand in hand down a garden path after their ceremony"
                width={900}
                height={600}
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section
        className="section section-tight"
        aria-labelledby="values-heading"
      >
        <div className="container">
          <span className="eyebrow">What we believe</span>
          <h2 id="values-heading" className="section-title">
            Our Approach to Every Wedding
          </h2>
          <p className="section-subtitle" style={{ marginBottom: "2.5rem" }}>
            Four principles that guide how we work, with every couple, at every
            venue.
          </p>

          <div className="grid-2">
            {VALUES.map((value, i) => (
              <article key={value.title} className="card">
                <div
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "2.5rem",
                    fontWeight: 300,
                    color: "var(--brand-1)",
                    opacity: 0.3,
                    lineHeight: 1,
                    marginBottom: "0.75rem",
                  }}
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 style={{ fontSize: "1.25rem" }}>{value.title}</h3>
                <p style={{ marginBottom: 0 }}>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section section-tight" aria-labelledby="team-heading">
        <div className="container">
          <span className="eyebrow">The team</span>
          <h2 id="team-heading" className="section-title">
            The People Behind Your Gallery
          </h2>
          <p className="section-subtitle" style={{ marginBottom: "2.5rem" }}>
            Our lead and associate photographers are personally selected,
            individually trained, and briefed on your wedding before every
            event.
          </p>

          <div className="grid-3">
            {TEAM.map((member) => (
              <article
                key={member.name}
                className="card"
                style={{ padding: 0, overflow: "hidden" }}
              >
                <div style={{ overflow: "hidden" }}>
                  <Image
                    src={member.image}
                    alt={`Portrait of ${member.name}, ${member.role}`}
                    width={400}
                    height={320}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    style={{
                      width: "100%",
                      height: "260px",
                      objectFit: "cover",
                    }}
                  />
                </div>
                <div style={{ padding: "1.5rem" }}>
                  <div className="divider" aria-hidden="true" />
                  <h3 style={{ fontSize: "1.25rem", marginBottom: "0.25rem" }}>
                    {member.name}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "var(--brand-1)",
                      marginBottom: "0.75rem",
                    }}
                  >
                    {member.role}
                  </p>
                  <p style={{ fontSize: "0.9rem", marginBottom: 0 }}>
                    {member.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="section section-tight"
        aria-label="Book your wedding date"
      >
        <div className="container">
          <div className="cta-band">
            <span className="eyebrow">Ready to begin?</span>
            <h2
              className="section-title"
              style={{ fontSize: "clamp(1.75rem, 3vw + 0.5rem, 2.5rem)" }}
            >
              Ready to check your wedding date?
            </h2>
            <p className="section-subtitle" style={{ marginBottom: "1.5rem" }}>
              Tell us your date and we will confirm availability and recommend
              the right package for your day.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <Link href="/contact" className="btn btn-primary">
                Check Your Wedding Date
              </Link>
              <Link href="/services" className="btn btn-secondary">
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (min-width: 768px) {
          .about-story-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </>
  );
}
