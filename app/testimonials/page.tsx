import Link from "next/link";
import { PageHero } from "../components/PageHero";
import { testimonials } from "../lib/siteData";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Read reviews from couples who trusted Fling To Ring Weddings with their Sydney wedding photography.",
};

const STARS = (
  <div
    style={{ display: "flex", gap: "2px", marginBottom: "0.75rem" }}
    aria-label="5 out of 5 stars"
  >
    {Array.from({ length: 5 }).map((_, i) => (
      <svg
        key={i}
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="var(--brand-3)"
        aria-hidden="true"
      >
        <path d="M7 1l1.5 3.5 3.5.5-2.5 2.5.5 3.5L7 9.5 4 11l.5-3.5L2 5l3.5-.5z" />
      </svg>
    ))}
  </div>
);

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Client Reviews"
        title="What Our Couples Say"
        description="Real words from couples who trusted our team to photograph their wedding day across Sydney and regional NSW."
        primaryHref="/contact"
        primaryLabel="Check Date Availability"
        secondaryHref="/portfolio"
        secondaryLabel="See Their Photos"
        image="https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1200&q=80"
        imageAlt="Wedding guests raising glasses and cheering during speeches at an evening reception"
      />

      <section
        className="section section-tight"
        aria-labelledby="reviews-heading"
      >
        <div className="container">
          <span className="eyebrow">Genuine reviews</span>
          <h2 id="reviews-heading" className="section-title">
            Trusted by Couples Across Sydney
          </h2>
          <p className="section-subtitle" style={{ marginBottom: "2.5rem" }}>
            We hold a 4.9-star average across Google and direct client reviews.
            Here is a selection from recent couples.
          </p>

          <div className="grid-2">
            {testimonials.map((item) => (
              <article key={item.author} className="card">
                {STARS}
                <span className="quote-mark" aria-hidden="true">
                  "
                </span>
                <blockquote>
                  <p className="quote">{item.quote}</p>
                  <footer style={{ marginTop: "1rem" }}>
                    <cite className="meta">{item.author}</cite>
                  </footer>
                </blockquote>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section section-tight"
        aria-label="Enquire about your wedding"
      >
        <div className="container">
          <div className="cta-band">
            <span className="eyebrow">Your turn</span>
            <h2
              className="section-title"
              style={{ fontSize: "clamp(1.75rem, 3vw + 0.5rem, 2.5rem)" }}
            >
              Ready for photos you will keep forever?
            </h2>
            <p className="section-subtitle" style={{ marginBottom: "1.5rem" }}>
              Check your wedding date and we will confirm availability within 24
              hours.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <Link href="/contact" className="btn btn-primary">
                Check Availability
              </Link>
              <Link href="/portfolio" className="btn btn-secondary">
                Browse the Gallery
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
