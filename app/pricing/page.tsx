import Link from "next/link";
import { PageHero } from "../components/PageHero";
import { packages } from "../lib/siteData";

export const metadata = {
  title: "Pricing",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        title="Wedding Packages"
        description="Realistic studio packages for Indian weddings in Sydney, from intimate ceremonies to large multi-day celebrations."
        primaryHref="/contact"
        primaryLabel="Check Availability"
        secondaryHref="/services"
        secondaryLabel="Compare Services"
        image="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80"
      />

      <section className="section section-tight">
        <div className="container grid-3">
          {packages.map((pkg) => (
            <article key={pkg.name} className="card">
              <h3>{pkg.name}</h3>
              <div className="space-y-4">
                <p className="mb-0!">
                  <strong>Coverage:</strong> {pkg.coverage}
                </p>
                <p className="mb-0!">
                  <strong>Investment:</strong> {pkg.priceFrom}
                </p>

                <div>
                  <p className="mb-2! font-semibold text-[#4d3e36]">
                    Events Included
                  </p>
                  <ul className="list min-h-24">
                    {pkg.events.map((eventName) => (
                      <li key={eventName}>{eventName}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="mb-2! font-semibold text-[#4d3e36]">
                    Deliverables
                  </p>
                  <ul className="list min-h-40">
                    {pkg.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="mb-2! font-semibold text-[#4d3e36]">
                    Optional Add-ons
                  </p>
                  <ul className="list min-h-24">
                    {pkg.addons.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-auto pt-6">
                <Link href="/contact" className="btn btn-primary">
                  Check Availability
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
