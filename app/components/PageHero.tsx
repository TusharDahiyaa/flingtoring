import Link from "next/link";
import Image from "next/image";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
  image: string;
  imageAlt?: string;
};

export function PageHero({
  eyebrow = "Sydney Wedding Photography",
  title,
  description,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  image,
  imageAlt = "Beautiful wedding photography moment",
}: PageHeroProps) {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        {/* Text side */}
        <div>
          {eyebrow && (
            <span className="eyebrow animate-fade-up" aria-hidden="true">
              {eyebrow}
            </span>
          )}

          <h1
            id="hero-heading"
            className="hero-title animate-fade-up animate-fade-up-d1"
          >
            {/* Italicise the first phrase for editorial effect */}
            {title.includes(" to ") ? (
              <>
                <em>{title.split(" to ")[0]} to</em>{" "}
                {title.split(" to ").slice(1).join(" to ")}
              </>
            ) : (
              title
            )}
          </h1>

          <p className="hero-copy animate-fade-up animate-fade-up-d2">
            {description}
          </p>

          <div className="hero-actions animate-fade-up animate-fade-up-d3">
            <Link href={primaryHref} className="btn btn-primary">
              {primaryLabel}
            </Link>
            <Link href={secondaryHref} className="btn btn-secondary">
              {secondaryLabel}
            </Link>
          </div>
        </div>

        {/* Image side */}
        <div className="hero-image animate-fade-up animate-fade-up-d2">
          <Image
            src={image}
            alt={imageAlt}
            width={800}
            height={560}
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            style={{ width: "100%", height: "auto", objectFit: "cover" }}
          />
        </div>
      </div>
    </section>
  );
}
