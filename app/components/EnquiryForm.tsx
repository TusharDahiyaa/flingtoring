"use client";

import { ChangeEvent, FormEvent, useState } from "react";

type EnquiryPayload = {
  name: string;
  email: string;
  phone: string;
  weddingDate: string;
  weddingLocation: string;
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
  message: "",
};

export function EnquiryForm({
  title = "Check If Your Wedding Date Is Available",
  description = "Share your plans and we will get back to you within 24 hours.",
  buttonText = "Check Availability",
}: EnquiryFormProps) {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState<FormStatus>({
    type: "idle",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value } as EnquiryPayload));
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

      setStatus({ type: "success", message: data.message });
      setFormData(initialForm);
    } catch (error: unknown) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Unable to submit your enquiry.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="form-wrap">
      <h2 className="section-title text-3xl md:text-4xl">
        {title}
      </h2>
      <p className="section-subtitle mb-5">
        {description}
      </p>
      <form onSubmit={handleSubmit} className="form-grid">
        <input
          className="form-field"
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          className="form-field"
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          className="form-field"
          type="tel"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />
        <input
          className="form-field"
          type="date"
          name="weddingDate"
          value={formData.weddingDate}
          onChange={handleChange}
          required
        />
        <input
          className="form-field full"
          type="text"
          name="weddingLocation"
          placeholder="Wedding Location"
          value={formData.weddingLocation}
          onChange={handleChange}
          required
        />
        <textarea
          className="full"
          name="message"
          placeholder="Tell us about your day, style, and timeline."
          value={formData.message}
          onChange={handleChange}
          required
        />
        <div className="full">
          <button type="submit" className="btn btn-primary" disabled={isLoading}>
            {isLoading ? "Sending..." : buttonText}
          </button>
          {status.type !== "idle" ? (
            <p className={`status ${status.type}`}>{status.message}</p>
          ) : null}
        </div>
      </form>
    </div>
  );
}
