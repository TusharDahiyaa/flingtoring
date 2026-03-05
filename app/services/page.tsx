import Link from "next/link";
import { PageHero } from "../components/PageHero";
import { services } from "../lib/siteData";

export const metadata = {
  title: "Services",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Wedding Photography Services"
        description="Studio-led photography services tailored for Indian wedding timelines, multi-event coverage, and large family celebrations."
        primaryHref="/contact"
        primaryLabel="Check Date Availability"
        secondaryHref="/pricing"
        secondaryLabel="View Packages"
        image="https://images.unsplash.com/photo-1513279922550-250c2129b13a?auto=format&fit=crop&w=1200&q=80"
      />

      <section className="section section-tight">
        <div className="container grid-2">
          {services.map((service) => (
            <article key={service.title} className="card">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link href="/contact" className="btn btn-secondary mt-auto">
                Request Package Details
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
