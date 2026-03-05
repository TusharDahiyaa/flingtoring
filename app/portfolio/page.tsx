import Link from "next/link";
import { PageHero } from "../components/PageHero";
import { portfolioCategories } from "../lib/siteData";

export const metadata = {
  title: "Portfolio",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        title="Wedding Portfolio"
        description="Explore Indian and South Asian wedding galleries across Mehendi, Sangeet, Baraat, ceremony rituals, and reception celebrations."
        primaryHref="/contact"
        primaryLabel="Check Date Availability"
        secondaryHref="/services"
        secondaryLabel="View Services"
        image="https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1200&q=80"
      />

      <section className="section section-tight">
        <div className="container">
          {portfolioCategories.map((category) => (
            <article key={category.title} className="mb-9">
              <h2 className="section-title text-3xl md:text-4xl">
                {category.title}
              </h2>
              <div className="grid-3">
                {category.images.map((image) => (
                  <figure key={image.src} className="photo-card m-0">
                    <img src={image.src} alt={image.caption} loading="lazy" />
                    <figcaption className="photo-caption">
                      {image.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </article>
          ))}

          <div className="cta-band">
            <h3 className="section-title text-3xl md:text-4xl">
              Love this style?
            </h3>
            <p className="section-subtitle">
              Tell us about your venue and date to receive availability details.
            </p>
            <div className="mt-4">
              <Link href="/contact" className="btn btn-primary">
                Check Availability
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
