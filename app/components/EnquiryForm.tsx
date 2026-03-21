"use client";

import { ChangeEvent, FormEvent, useId, useState } from "react";

type EnquiryPayload = {
  name: string;
  email: string;
  phone: string;
  weddingDate: string;
  weddingLocation: string;
  package: string;
  guestCount: string;
  message: string;
};

type FormStatus = {
  type: "idle" | "success" | "error";
  message: string;
};

type EnquiryFormProps = {
  title?: string;
  description?: string;
  buttonText?: string;
};

const initialForm: EnquiryPayload = {
  name: "",
  email: "",
  phone: "",
  weddingDate: "",
  weddingLocation: "",
  package: "",
  guestCount: "",
  message: "",
};

const PACKAGES = [
  "Intimate Ceremony",
  "Signature Indian Wedding",
  "Grand Multi-Day Celebration",
  "Not sure yet, help me decide",
];

export function EnquiryForm({
  title = "Check If Your Wedding Date Is Available",
  description = "Tell us about your plans and we'll get back to you within 24 hours.",
  buttonText = "Check Availability",
}: EnquiryFormProps) {
  const uid = useId();
  const id = (field: string) => `${uid}-${field}`;

  const [formData, setFormData] = useState<EnquiryPayload>(initialForm);
  const [status, setStatus] = useState<FormStatus>({
    type: "idle",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to submit your enquiry.");
      }

      setStatus({
        type: "success",
        message:
          data.message ||
          "Thank you! We'll be in touch within 24 hours to confirm availability.",
      });
      setFormData(initialForm);
    } catch (error: unknown) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try calling us or emailing directly.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="form-wrap">
      <div className="divider" aria-hidden="true" />

      <h2
        className="section-title"
        style={{ fontSize: "clamp(1.75rem, 3vw + 0.5rem, 2.5rem)" }}
      >
        {title}
      </h2>
      <p className="section-subtitle" style={{ marginBottom: "2rem" }}>
        {description}
      </p>

      <form
        onSubmit={handleSubmit}
        className="form-grid"
        noValidate
        aria-label="Wedding enquiry form"
      >
        {/* Name */}
        <div className="form-group">
          <label htmlFor={id("name")} className="form-label">
            Your name <span aria-hidden="true">*</span>
          </label>
          <input
            id={id("name")}
            className="form-field"
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Priya & Rohan"
            value={formData.name}
            onChange={handleChange}
            required
            aria-required="true"
          />
        </div>

        {/* Email */}
        <div className="form-group">
          <label htmlFor={id("email")} className="form-label">
            Email address <span aria-hidden="true">*</span>
          </label>
          <input
            id={id("email")}
            className="form-field"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="hello@yourname.com"
            value={formData.email}
            onChange={handleChange}
            required
            aria-required="true"
          />
        </div>

        {/* Phone */}
        <div className="form-group">
          <label htmlFor={id("phone")} className="form-label">
            Phone number <span aria-hidden="true">*</span>
          </label>
          <input
            id={id("phone")}
            className="form-field"
            type="tel"
            name="phone"
            autoComplete="tel"
            placeholder="+61 4 __ __ __ __"
            value={formData.phone}
            onChange={handleChange}
            required
            aria-required="true"
          />
        </div>

        {/* Wedding date */}
        <div className="form-group">
          <label htmlFor={id("weddingDate")} className="form-label">
            Wedding date <span aria-hidden="true">*</span>
          </label>
          <input
            id={id("weddingDate")}
            className="form-field"
            type="date"
            name="weddingDate"
            value={formData.weddingDate}
            onChange={handleChange}
            required
            aria-required="true"
          />
        </div>

        {/* Location */}
        <div className="form-group full">
          <label htmlFor={id("weddingLocation")} className="form-label">
            Wedding venue / suburb <span aria-hidden="true">*</span>
          </label>
          <input
            id={id("weddingLocation")}
            className="form-field"
            type="text"
            name="weddingLocation"
            placeholder="e.g. Doltone House, Jones Bay Wharf, Sydney"
            value={formData.weddingLocation}
            onChange={handleChange}
            required
            aria-required="true"
          />
        </div>

        {/* Package */}
        <div className="form-group">
          <label htmlFor={id("package")} className="form-label">
            Package of interest
          </label>
          <select
            id={id("package")}
            className="form-field"
            name="package"
            value={formData.package}
            onChange={handleChange}
            style={{ cursor: "pointer" }}
          >
            <option value="">Select a package</option>
            {PACKAGES.map((pkg) => (
              <option key={pkg} value={pkg}>
                {pkg}
              </option>
            ))}
          </select>
        </div>

        {/* Guest count */}
        <div className="form-group">
          <label htmlFor={id("guestCount")} className="form-label">
            Approximate guest count
          </label>
          <input
            id={id("guestCount")}
            className="form-field"
            type="number"
            name="guestCount"
            placeholder="e.g. 250"
            min={1}
            max={2000}
            value={formData.guestCount}
            onChange={handleChange}
          />
        </div>

        {/* Message */}
        <div className="form-group full">
          <label htmlFor={id("message")} className="form-label">
            Tell us about your celebration <span aria-hidden="true">*</span>
          </label>
          <textarea
            id={id("message")}
            name="message"
            placeholder="Share your wedding style, events you need covered, any questions you have, and anything that matters to you."
            value={formData.message}
            onChange={handleChange}
            required
            aria-required="true"
          />
        </div>

        {/* Submit */}
        <div
          className="full"
          style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
        >
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isLoading}
            aria-busy={isLoading}
            style={{ alignSelf: "flex-start" }}
          >
            {isLoading ? (
              <>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                  style={{ animation: "spin 0.8s linear infinite" }}
                >
                  <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                  <path d="M12 2a10 10 0 0 1 10 10" />
                </svg>
                Sending…
              </>
            ) : (
              buttonText
            )}
          </button>

          {status.type !== "idle" && (
            <p
              className={`status ${status.type}`}
              role="status"
              aria-live="polite"
            >
              {status.type === "success" ? "✓ " : "✕ "}
              {status.message}
            </p>
          )}

          <p className="small" style={{ marginTop: "0.25rem" }}>
            We reply within 24 hours. Your information is kept private.
          </p>
        </div>
      </form>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
