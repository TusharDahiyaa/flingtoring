import Link from "next/link";
import { EnquiryForm } from "./components/EnquiryForm";
import { PageHero } from "./components/PageHero";
import {
  contactDetails,
  featuredPhotos,
  services,
  testimonials,
} from "./lib/siteData";

export default function HomePage() {
  return (
    <>
      <PageHero
        title="From the First Fling to the Wedding Ring"
        description="Beautiful wedding photography that captures every moment of your love story."
        primaryHref="/contact"
        primaryLabel="Check Date Availability"
        secondaryHref="/portfolio"
        secondaryLabel="View Wedding Gallery"
        image="https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1200&q=80"
      />

      <section className="section">
        <div className="container">
          <h2 className="section-title">Featured Wedding Photos</h2>
          <p className="section-subtitle">
            A glimpse of authentic moments, joyful celebrations, and timeless
            portraits.
          </p>
          <div className="grid-3 mt-6">
            {featuredPhotos.map((photo) => (
              <article key={photo.src} className="photo-card">
                <img src={photo.src} alt={photo.caption} loading="lazy" />
                <p className="photo-caption">{photo.caption}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container grid-2">
          <article className="card">
            <h3>About the Studio Team</h3>
            <p>
              We are a Sydney-based wedding photography studio with a team of
              lead and associate photographers. We specialize in Indian
              weddings, capturing every ritual, family moment, and celebration
              with consistent style across multiple events.
            </p>
            <Link href="/about" className="btn btn-secondary mt-auto">
              Learn More
            </Link>
          </article>
          <article className="card">
            <h3>Services Overview</h3>
            <p>
              From intimate functions to multi-day celebrations, our packages
              are designed for real Indian wedding timelines.
            </p>
            <div className="small mb-4">
              {services.map((service) => (
                <div key={service.title}>- {service.title}</div>
              ))}
            </div>
            <Link href="/services" className="btn btn-secondary mt-auto">
              Explore Services
            </Link>
          </article>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <h2 className="section-title">Kind Words from Couples</h2>
          <div className="grid-3 mt-5">
            {testimonials.slice(0, 3).map((item) => (
              <article key={item.author} className="card">
                <p className="quote">"{item.quote}"</p>
                <p className="meta">{item.author}</p>
              </article>
            ))}
          </div>
          <div className="mt-4">
            <Link href="/testimonials" className="btn btn-secondary">
              Read More Testimonials
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-tight" id="enquire">
        <div className="container">
          <EnquiryForm />
        </div>
      </section>

      <section className="section section-tight">
        <div className="container grid-2">
          <article className="card">
            <h3>Instagram Preview</h3>
            <p>
              Follow recent weddings, behind-the-scenes moments, and portrait
              inspiration.
            </p>
            <div className="grid grid-cols-2 gap-2">
              {featuredPhotos.slice(0, 4).map((photo) => (
                <img
                  key={`insta-${photo.src}`}
                  src={photo.src}
                  alt="Instagram preview"
                  className="h-28 w-full rounded-xl object-cover"
                  loading="lazy"
                />
              ))}
            </div>
            <a
              href={contactDetails.instagram}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary mt-auto"
            >
              Visit Instagram
            </a>
          </article>
          <article className="cta-band">
            <h3 className="section-title text-3xl md:text-4xl">
              Contact Information
            </h3>
            <p className="small">Phone: {contactDetails.phone}</p>
            <p className="small">Email: {contactDetails.email}</p>
            <p className="small">Studio: {contactDetails.studio}</p>
            <Link href="/contact" className="btn btn-primary mt-3">
              Check Availability
            </Link>
          </article>
        </div>
      </section>
    </>
  );
}
