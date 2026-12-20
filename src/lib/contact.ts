export interface ContactEnv {
  RESEND_API_KEY?: string;
  CONTACT_FROM_EMAIL?: string;
  CONTACT_TO_EMAIL?: string;
}
import { SITE_CONFIG } from "../data/site";

interface ContactPayload {
  name?: string;
  phone?: string;
  email?: string;
  organization?: string;
  inquiryType?: string;
  product?: string;
  message?: string;
}

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function handleContact(request: Request, env: ContactEnv) {
  try {
    if (!request.headers.get("content-type")?.includes("application/json"))
      return Response.json({ error: "Expected JSON." }, { status: 415 });
    const raw = await request.text();
    if (raw.length > 12000)
      return Response.json({ error: "Message too long." }, { status: 413 });
    const body = JSON.parse(raw) as ContactPayload;

    const name = (body.name ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const email = (body.email ?? "").trim();
    const organization = (body.organization ?? "").trim();
    const inquiryType = (body.inquiryType ?? "General Inquiry").trim();
    const product = (body.product ?? "").trim();
    const message = (body.message ?? "").trim();

    if (name.length < 2) {
      return Response.json(
        { error: "Please enter your full name." },
        { status: 400 },
      );
    }

    if (!/^[+\d\s()-]{8,18}$/.test(phone)) {
      return Response.json(
        { error: "Please enter a valid contact phone number." },
        { status: 400 },
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    if (message.length < 5) {
      return Response.json(
        { error: "Please enter a short message or inquiry requirement." },
        { status: 400 },
      );
    }

    const resendApiKey = env.RESEND_API_KEY;
    const fromEmail =
      env.CONTACT_FROM_EMAIL || "SKG Pharma Website <onboarding@resend.dev>";
    const toEmail = env.CONTACT_TO_EMAIL || SITE_CONFIG.email;

    if (resendApiKey) {
      const htmlBody = `
        <h2>New SKG Pharma Website Inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Organization / Pharmacy:</strong> ${escapeHtml(organization || "N/A")}</p>
        <p><strong>Inquiry Type:</strong> ${escapeHtml(inquiryType)}</p>
        <p><strong>Product of Interest:</strong> ${escapeHtml(product || "General Portfolio")}</p>
        <p><strong>Message:</strong><br/>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>
      `;

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[SKG Pharma Inquiry] ${inquiryType} — ${name}`,
          html: htmlBody,
        }),
      });

      if (!resendRes.ok) {
        console.error("Email delivery failed", resendRes.status);
        return Response.json(
          {
            error:
              "Unable to dispatch email right now. Please contact us on WhatsApp or phone.",
          },
          { status: 502 },
        );
      }

      return Response.json({
        ok: true,
        delivered: true,
        message: "Thank you! Your inquiry has been sent to our desk.",
      });
    }

    return Response.json(
      {
        error:
          "Email delivery is unavailable. Your enquiry was not sent. Please use WhatsApp or call +91 8881867000.",
      },
      { status: 503 },
    );
  } catch {
    return Response.json(
      { error: "Invalid request payload." },
      { status: 400 },
    );
  }
}
