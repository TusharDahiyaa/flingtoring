import Link from "next/link";
import { PageHero } from "../components/PageHero";

export const metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="A Studio Team Built for Indian Wedding Stories"
        description="Fling To Ring Weddings is a Sydney photography studio with multiple photographers covering Indian and South Asian celebrations with care and consistency."
        secondaryHref="/portfolio"
        secondaryLabel="View Portfolio"
        image="https://images.unsplash.com/photo-1513279922550-250c2129b13a?auto=format&fit=crop&w=1200&q=80"
      />

      <section className="section section-tight">
        <div className="container grid-2">
          <article className="card">
            <h3>Studio Introduction</h3>
            <p>
              Fling To Ring Weddings is led by a core creative team and
              supported by experienced associate photographers. This allows us
              to cover large families, parallel events, and multi-day timelines
              without missing key moments.
            </p>
          </article>
          <article className="card">
            <h3>Philosophy</h3>
            <p>
              Storytelling photography is about preserving what your day felt
              like, not just what it looked like. We focus on natural
              interactions, emotional candids, and respectful documentation of
              cultural traditions.
            </p>
          </article>
          <article className="card">
            <h3>Experience</h3>
            <p>
              With extensive experience across Hindu, Sikh, Muslim, South
              Indian, and fusion weddings in Sydney, our team plans around real
              ceremony flow, family dynamics, and venue logistics.
            </p>
          </article>
          <article className="card">
            <h3>Personal Approach</h3>
            <p>
              Couples get clear direction for portraits and complete freedom
              during rituals and candid moments. The result is a gallery that
              feels elegant, emotional, and true to your families.
            </p>
          </article>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container cta-band">
          <h2 className="section-title">Ready to check your wedding date?</h2>
          <p className="section-subtitle">
            Let us confirm availability and send package recommendations for your
            celebration.
          </p>
          <div className="mt-4">
            <Link href="/contact" className="btn btn-primary">
              Check Your Wedding Date
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
