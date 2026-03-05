import Link from "next/link";
import { PageHero } from "../components/PageHero";
import { testimonials } from "../lib/siteData";

export const metadata = {
  title: "Testimonials",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        title="What Couples Say"
        description="Real feedback from couples who trusted our studio team to document Indian wedding celebrations."
        primaryHref="/contact"
        primaryLabel="Check Date Availability"
        secondaryHref="/portfolio"
        secondaryLabel="See Their Photos"
        image="https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80"
      />

      <section className="section section-tight">
        <div className="container grid-2">
          {testimonials.map((item) => (
            <article className="card" key={item.author}>
              <p className="quote">"{item.quote}"</p>
              <p className="meta">{item.author}</p>
            </article>
          ))}
        </div>

        <div className="container mt-6">
          <div className="cta-band">
            <h3 className="section-title text-3xl md:text-4xl">
              Ready for timeless images?
            </h3>
            <p className="section-subtitle">
              Enquire now to reserve your wedding date in Sydney or beyond.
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
