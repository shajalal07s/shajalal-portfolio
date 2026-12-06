import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  company?: unknown;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const clean = (value: unknown) =>
  typeof value === "string" ? value.trim() : "";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { message: "Invalid request. Please try again." },
      { status: 400 }
    );
  }

  const name = clean(payload.name);
  const email = clean(payload.email);
  const subject = clean(payload.subject);
  const message = clean(payload.message);
  const company = clean(payload.company);

  // Honeypot: silently accept bot submissions without sending anything.
  if (company) {
    return NextResponse.json({
      message: "Thank you for reaching out. Your message has been received.",
    });
  }

  if (!name || !email || !subject || !message) {
    return NextResponse.json(
      { message: "Please complete all required fields." },
      { status: 400 }
    );
  }

  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { message: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (
    name.length > 120 ||
    email.length > 180 ||
    subject.length > 180 ||
    message.length > 5000
  ) {
    return NextResponse.json(
      { message: "One or more fields are too long." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;
  const from =
    process.env.CONTACT_FROM_EMAIL ||
    "Shajalal Portfolio <onboarding@resend.dev>";

  if (!apiKey || !to) {
    console.error(
      "Contact form is missing RESEND_API_KEY or CONTACT_EMAIL environment variables."
    );
    return NextResponse.json(
      {
        message:
          "The contact form is not configured yet. Please use the GitHub or LinkedIn links to get in touch.",
      },
      { status: 503 }
    );
  }

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111;">
      <h2 style="margin: 0 0 16px;">New portfolio enquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
      <hr style="border: none; border-top: 1px solid #ddd; margin: 18px 0;" />
      <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
    </div>
  `;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        html,
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error("Resend API error:", response.status, errorBody);
      return NextResponse.json(
        {
          message:
            "Your message could not be sent right now. Please try again or use the social links.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      message: "Thank you for reaching out. Your message has been sent.",
    });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      {
        message:
          "Your message could not be sent right now. Please try again or use the social links.",
      },
      { status: 500 }
    );
  }
}
