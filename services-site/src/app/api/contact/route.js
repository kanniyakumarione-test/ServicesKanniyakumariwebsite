import { NextResponse } from "next/server";

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const phone = String(body?.phone ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const service = String(body?.service ?? "Website Development").trim();
    const budget = String(body?.budget ?? "Need guidance").trim();
    const message = String(body?.message ?? "").trim();

    if (!name || (!phone && !email) || !message) {
      return NextResponse.json(
        { ok: false, error: "Please provide your name, phone or email, and project details." },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    if (!resendApiKey) {
      return NextResponse.json(
        {
          ok: false,
          error: "Email delivery is not configured yet. Please use WhatsApp or email softgenzservices@gmail.com.",
        },
        { status: 503 }
      );
    }

    const referenceId = `SGZ-${Date.now().toString(36).toUpperCase()}`;
    const toEmail = process.env.CONTACT_TO_EMAIL || "softgenzservices@gmail.com";
    const fromEmail = process.env.CONTACT_FROM_EMAIL || "SOFTGENZ <onboarding@resend.dev>";
    const submittedAt = new Date().toISOString();

    const textBody = [
      `New Project Inquiry (${referenceId})`,
      `Name: ${name}`,
      `Phone: ${phone || "Not provided"}`,
      `Email: ${email || "Not provided"}`,
      `Service: ${service}`,
      `Budget: ${budget}`,
      `Submitted: ${submittedAt}`,
      "",
      "Message:",
      message,
    ].join("\n");

    const htmlBody = `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#0a0a0a;color:#f3f4f6;border-radius:12px;border:1px solid #262626;">
        <h2 style="color:#f59e0b;margin:0 0 8px;">New Project Inquiry</h2>
        <p style="color:#9ca3af;font-size:13px;margin:0 0 20px;">Reference ID: <strong>${escapeHtml(referenceId)}</strong></p>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr><td style="padding:8px 0;color:#9ca3af;width:120px;">Name</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(name)}</td></tr>
          <tr><td style="padding:8px 0;color:#9ca3af;">Phone</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(phone || "Not provided")}</td></tr>
          <tr><td style="padding:8px 0;color:#9ca3af;">Email</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(email || "Not provided")}</td></tr>
          <tr><td style="padding:8px 0;color:#9ca3af;">Service</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(service)}</td></tr>
          <tr><td style="padding:8px 0;color:#9ca3af;">Budget</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(budget)}</td></tr>
        </table>
        <div style="margin-top:20px;padding:16px;background:#141414;border-radius:8px;border:1px solid #262626;">
          <p style="color:#9ca3af;font-size:12px;margin:0 0 8px;text-transform:uppercase;letter-spacing:1px;">Project Details</p>
          <p style="color:#e5e7eb;margin:0;white-space:pre-wrap;line-height:1.5;">${escapeHtml(message)}</p>
        </div>
      </div>
    `;

    const resendPayload = {
      from: fromEmail,
      to: [toEmail],
      subject: `New Project Inquiry [${referenceId}] — ${name} (${service})`,
      text: textBody,
      html: htmlBody,
      ...(email ? { reply_to: email } : {}),
    };

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(resendPayload),
      signal: AbortSignal.timeout(8000),
    });

    if (!resendRes.ok) {
      const errText = await resendRes.text().catch(() => "");
      console.error("Resend API error:", resendRes.status, errText);
      return NextResponse.json(
        { ok: false, error: "Could not send email right now. Please try WhatsApp or email softgenzservices@gmail.com." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      referenceId,
      message: "Inquiry received. Our engineering team will respond within 1 business day.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process your request right now. Please try again." },
      { status: 500 }
    );
  }
}
