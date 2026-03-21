import { EnquiryForm } from "../components/EnquiryForm";
import { PageHero } from "../components/PageHero";
import { contactDetails } from "../lib/siteData";

export const metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Check If Your Wedding Date Is Available"
        description="Complete the enquiry form and we will confirm availability, package options, and next steps."
        primaryHref="#lead-form"
        primaryLabel="Check Availability"
        secondaryHref="/portfolio"
        secondaryLabel="View Wedding Gallery"
        image="https://images.unsplash.com/photo-1542042161784-26ab9e041e89?auto=format&fit=crop&w=1200&q=80"
      />

      <section className="section section-tight" id="lead-form">
        <div className="container grid-2">
          <EnquiryForm />
          <article className="card">
            <h3>Contact Details</h3>
            <p>
              <strong>Phone:</strong> {contactDetails.phone}
            </p>
            <p>
              <strong>Email:</strong> {contactDetails.email}
            </p>
            <p>
              <strong>Instagram:</strong>{" "}
              <a
                href={contactDetails.instagram}
                target="_blank"
                rel="noreferrer"
              >
                @flingtoring
              </a>
            </p>
            <p>
              <strong>Studio:</strong> {contactDetails.studio}
            </p>
            <p className="small">
              We cover Indian and South Asian weddings across Sydney, the Blue
              Mountains, Hunter Valley, and destination locations on request.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
