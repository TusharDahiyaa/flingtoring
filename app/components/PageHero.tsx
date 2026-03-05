import Link from "next/link";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  image?: string;
};

export function PageHero({
  eyebrow = "Sydney Wedding Photographer",
  title,
  description,
  primaryHref = "/contact",
  primaryLabel = "Check Availability",
  secondaryHref,
  secondaryLabel,
  image,
}: PageHeroProps) {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="hero-title">{title}</h1>
          <p className="hero-copy">{description}</p>
          <div className="hero-actions">
            <Link href={primaryHref} className="btn btn-primary">
              {primaryLabel}
            </Link>
            {secondaryHref && secondaryLabel ? (
              <Link href={secondaryHref} className="btn btn-secondary">
                {secondaryLabel}
              </Link>
            ) : null}
          </div>
        </div>
        <div
          className="hero-image"
        >
          <img
            src={
              image ||
              "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80"
            }
            alt="Wedding photography showcase"
          />
        </div>
      </div>
    </section>
  );
}
