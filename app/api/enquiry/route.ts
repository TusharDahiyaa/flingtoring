import nodemailer from "nodemailer";

const requiredFields = [
  "name",
  "email",
  "phone",
  "weddingDate",
  "weddingLocation",
  "message",
 ] as const;

type EnquiryPayload = Record<(typeof requiredFields)[number], string>;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<EnquiryPayload>;

    for (const field of requiredFields) {
      if (!body[field] || String(body[field]).trim().length === 0) {
        return Response.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    const {
      SMTP_HOST,
      SMTP_PORT,
      SMTP_USER,
      SMTP_PASS,
      ENQUIRY_TO_EMAIL,
      ENQUIRY_FROM_EMAIL,
    } = process.env;

    if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !ENQUIRY_TO_EMAIL) {
      return Response.json(
        {
          error:
            "Email service is not configured. Add SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, and ENQUIRY_TO_EMAIL.",
        },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: Number(SMTP_PORT) === 465,
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    });

    const payload = body as EnquiryPayload;
    const subject = `New Wedding Enquiry - ${payload.name} - ${payload.weddingDate}`;
    const text = [
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Phone: ${payload.phone}`,
      `Wedding Date: ${payload.weddingDate}`,
      `Wedding Location: ${payload.weddingLocation}`,
      "",
      "Message:",
      payload.message,
    ].join("\n");

    await transporter.sendMail({
      from: ENQUIRY_FROM_EMAIL || SMTP_USER,
      to: ENQUIRY_TO_EMAIL,
      replyTo: payload.email,
      subject,
      text,
      html: `
        <h2>New Wedding Enquiry</h2>
        <p><strong>Name:</strong> ${payload.name}</p>
        <p><strong>Email:</strong> ${payload.email}</p>
        <p><strong>Phone:</strong> ${payload.phone}</p>
        <p><strong>Wedding Date:</strong> ${payload.weddingDate}</p>
        <p><strong>Wedding Location:</strong> ${payload.weddingLocation}</p>
        <p><strong>Message:</strong></p>
        <p>${String(payload.message).replace(/\n/g, "<br />")}</p>
      `,
    });

    return Response.json({
      message: "Thanks for your enquiry. We will reply within 24 hours.",
    });
  } catch {
    return Response.json(
      {
        error: "Unable to send your enquiry right now. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}
