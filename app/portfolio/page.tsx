import Image from "next/image";
import Link from "next/link";
import { PageHero } from "../components/PageHero";
import { portfolioCategories } from "../lib/siteData";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Browse wedding galleries from Fling To Ring Weddings. Ceremonies, couple portraits, bridal preparations, and reception celebrations across Sydney.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Wedding Gallery"
        title="Stories Told in Every Frame"
        description="Browse our wedding galleries by event type. Every image is from a real wedding, photographed as it happened."
        primaryHref="/contact"
        primaryLabel="Check Date Availability"
        secondaryHref="/services"
        secondaryLabel="View Services"
        image="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=80"
        imageAlt="Couple sharing a soft golden-hour portrait in the venue gardens after their ceremony"
      />

      <section
        className="section section-tight"
        aria-labelledby="portfolio-heading"
      >
        <div className="container">
          <span className="eyebrow">Our work</span>
          <h2 id="portfolio-heading" className="section-title">
            Browse by Event
          </h2>
          <p className="section-subtitle" style={{ marginBottom: "3rem" }}>
            From bridal preparations to the last dance at the reception, we
            document every part of your day with care.
          </p>

          {portfolioCategories.map((category, categoryIndex) => (
            <article
              key={category.title}
              style={{ marginBottom: "4rem" }}
              aria-labelledby={`category-${categoryIndex}`}
            >
              <div className="divider" aria-hidden="true" />
              <h3
                id={`category-${categoryIndex}`}
                className="section-title"
                style={{
                  fontSize: "clamp(1.6rem, 2.5vw + 0.5rem, 2.25rem)",
                  marginBottom: "1.5rem",
                }}
              >
                {category.title}
              </h3>
              <div className="grid-3">
                {category.images.map((img) => (
                  <figure
                    key={img.src}
                    className="photo-card"
                    style={{ margin: 0 }}
                  >
                    <Image
                      src={img.src}
                      alt=""
                      width={700}
                      height={467}
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      style={{
                        width: "100%",
                        height: "260px",
                        objectFit: "cover",
                      }}
                    />
                  </figure>
                ))}
              </div>
            </article>
          ))}

          <div className="cta-band">
            <span className="eyebrow">Work with us</span>
            <h2
              className="section-title"
              style={{ fontSize: "clamp(1.75rem, 3vw + 0.5rem, 2.5rem)" }}
            >
              Like what you see?
            </h2>
            <p className="section-subtitle" style={{ marginBottom: "1.5rem" }}>
              Tell us your wedding date and venue and we will confirm
              availability within 24 hours.
            </p>
            <Link href="/contact" className="btn btn-primary">
              Check Availability
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
