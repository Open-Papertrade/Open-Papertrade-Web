import { NextResponse } from "next/server";

export const runtime = "nodejs";
// Small route, no static caching (each submission must run server-side).
export const dynamic = "force-dynamic";

interface Payload {
  full_name?: string;
  email?: string;
  role?: string;
  reason?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function bad(msg: string, status = 400) {
  return NextResponse.json({ error: msg }, { status });
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return bad("Invalid JSON body.");
  }

  const full_name = (body.full_name ?? "").trim();
  const email = (body.email ?? "").trim();
  const role = (body.role ?? "").trim();
  const reason = (body.reason ?? "").trim();

  if (!full_name) return bad("Full name is required.");
  if (!email) return bad("Email is required.");
  if (!EMAIL_RE.test(email)) return bad("That doesn't look like a valid email.");
  if (full_name.length > 200) return bad("Name is too long.");
  if (reason.length > 500) return bad("Message is too long.");

  const RESEND_KEY = process.env.RESEND_API_KEY;
  const TO_EMAIL = process.env.WAITLIST_TO_EMAIL;
  const FROM_EMAIL = process.env.WAITLIST_FROM_EMAIL || "Open Papertrade <onboarding@resend.dev>";

  // If email delivery isn't configured, log to server console and succeed anyway.
  // This lets you develop the UI locally without setting up Resend.
  if (!RESEND_KEY || !TO_EMAIL) {
    console.log("[waitlist] submission (email not configured):", {
      full_name, email, role, reason, at: new Date().toISOString(),
    });
    return NextResponse.json({
      ok: true,
      delivered: false,
      note: "Server received the submission but email delivery is not configured.",
    });
  }

  const subject = `[Open Papertrade] Waitlist signup: ${full_name}`;
  const text = [
    `New waitlist signup`,
    `-------------------`,
    `Name:   ${full_name}`,
    `Email:  ${email}`,
    role ? `Role:   ${role}` : "",
    reason ? `\nInterested in:\n${reason}` : "",
    ``,
    `Received at: ${new Date().toISOString()}`,
  ].filter(Boolean).join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; color: #1a1a1d;">
      <h2 style="margin: 0 0 20px; font-size: 20px; color: #FF5C00;">New waitlist signup</h2>
      <table style="width: 100%; border-collapse: collapse;">
        <tr><td style="padding: 8px 0; color: #666; width: 100px;">Name</td>
            <td style="padding: 8px 0; font-weight: 600;">${escapeHtml(full_name)}</td></tr>
        <tr><td style="padding: 8px 0; color: #666;">Email</td>
            <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #FF5C00;">${escapeHtml(email)}</a></td></tr>
        ${role ? `<tr><td style="padding: 8px 0; color: #666;">Role</td><td style="padding: 8px 0;">${escapeHtml(role)}</td></tr>` : ""}
        ${reason ? `<tr><td style="padding: 8px 0; color: #666; vertical-align: top;">Interested in</td><td style="padding: 8px 0; line-height: 1.5;">${escapeHtml(reason)}</td></tr>` : ""}
      </table>
      <hr style="margin: 24px 0; border: none; border-top: 1px solid #eee;"/>
      <p style="font-size: 12px; color: #999;">Received ${new Date().toISOString()}</p>
    </div>
  `;

  try {
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [TO_EMAIL],
        reply_to: email,
        subject,
        text,
        html,
      }),
    });

    if (!resendRes.ok) {
      const errData = await resendRes.json().catch(() => ({}));
      console.error("[waitlist] Resend error:", resendRes.status, errData);
      return bad("Couldn't send the signup email. Please try again.", 502);
    }

    return NextResponse.json({ ok: true, delivered: true });
  } catch (err) {
    console.error("[waitlist] Network error contacting Resend:", err);
    return bad("Couldn't reach the email service. Please try again.", 502);
  }
}
