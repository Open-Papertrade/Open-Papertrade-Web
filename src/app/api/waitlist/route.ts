import { NextResponse } from "next/server";
import { findPlan, planRows } from "@/lib/plans";

export const runtime = "nodejs";
// Small route, no static caching (each submission must run server-side).
export const dynamic = "force-dynamic";

interface Payload {
  full_name?: string;
  email?: string;
  phone?: string;
  role?: string;
  reason?: string;
  plan?: string;
  support?: boolean;
  leave_empty?: string; // hidden from people; bots fill every field
}

type Field = "plan" | "full_name" | "email" | "phone" | "role" | "reason";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?\d[\d\s()-]{6,18}$/;

/** An error response; `field` tells the form which input to mark. */
function bad(msg: string, status = 400, field?: Field) {
  return NextResponse.json({ error: msg, field }, { status });
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return bad("Invalid JSON body.");
  }

  // A filled hidden field means a bot: answer like a success, send nothing.
  if (text(body.leave_empty)) {
    console.log("[waitlist] dropped a submission that filled the hidden field");
    return NextResponse.json({ ok: true });
  }

  const full_name = text(body.full_name);
  const email = text(body.email);
  const phone = text(body.phone);
  const role = text(body.role);
  const reason = text(body.reason);
  const plan = findPlan(body.plan);
  // The add-on only exists on plans that offer it; the price comes from
  // lib/plans, never from the browser.
  const support = body.support === true && Boolean(plan?.supportAddon);

  if (!plan) return bad("Choose a plan.", 400, "plan");
  if (!full_name) return bad("Full name is required.", 400, "full_name");
  if (!email) return bad("Email is required.", 400, "email");
  if (!EMAIL_RE.test(email)) return bad("That doesn't look like a valid email.", 400, "email");
  if (phone && !PHONE_RE.test(phone)) {
    return bad("That phone number doesn't look right. Use digits, and + for the country code.", 400, "phone");
  }
  if (full_name.length > 200) return bad("Name is too long.", 400, "full_name");
  if (role.length > 60) return bad("Role is too long.", 400, "role");
  if (reason.length > 500) return bad("Message is too long.", 400, "reason");

  const rows = planRows(plan, support);

  const RESEND_KEY = process.env.RESEND_API_KEY;
  const TO_EMAIL = process.env.WAITLIST_TO_EMAIL;
  const FROM_EMAIL = process.env.WAITLIST_FROM_EMAIL || "Open Papertrade <onboarding@resend.dev>";

  // If email delivery isn't configured, log to server console and succeed anyway.
  // This lets you develop the UI locally without setting up Resend.
  if (!RESEND_KEY || !TO_EMAIL) {
    console.log("[waitlist] submission (email not configured):", {
      full_name, email, phone, role, reason,
      plan: rows.map(([label, value]) => `${label}: ${value}`),
      at: new Date().toISOString(),
    });
    return NextResponse.json({
      ok: true,
      delivered: false,
      note: "Server received the submission but email delivery is not configured.",
    });
  }

  const subject = `[Open Papertrade] ${plan.name}${support ? " + support" : ""}: ${full_name}`;
  const receivedAt = new Date().toISOString();

  const textBody = [
    "New waitlist signup",
    "-------------------",
    `Name:   ${full_name}`,
    `Email:  ${email}`,
    ...(phone ? [`Phone:  ${phone}`] : []),
    ...(role ? [`Role:   ${role}`] : []),
    "",
    "Plan",
    ...rows.map(([label, value]) => `  ${label}: ${value}`),
    ...(reason ? ["", "Interested in:", reason] : []),
    "",
    `Received at: ${receivedAt}`,
  ].join("\n");

  const row = (label: string, value: string) =>
    `<tr><td style="padding: 8px 0; color: #666; width: 140px; vertical-align: top;">${escapeHtml(label)}</td><td style="padding: 8px 0;">${value}</td></tr>`;

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; color: #1a1a1d;">
      <h2 style="margin: 0 0 4px; font-size: 20px; color: #FF5C00;">New waitlist signup</h2>
      <p style="margin: 0 0 20px; color: #666;">${escapeHtml(plan.name)}${support ? " with maintenance &amp; customer support" : ""}</p>
      <table style="width: 100%; border-collapse: collapse;">
        ${row("Name", `<strong>${escapeHtml(full_name)}</strong>`)}
        ${row("Email", `<a href="mailto:${escapeHtml(email)}" style="color: #FF5C00;">${escapeHtml(email)}</a>`)}
        ${phone ? row("Phone", `<a href="tel:${escapeHtml(phone.replace(/[^\d+]/g, ""))}" style="color: #FF5C00;">${escapeHtml(phone)}</a>`) : ""}
        ${role ? row("Role", escapeHtml(role)) : ""}
        ${rows.map(([label, value]) => row(label, escapeHtml(value))).join("")}
        ${reason ? row("Interested in", `<span style="line-height: 1.5;">${escapeHtml(reason)}</span>`) : ""}
      </table>
      <hr style="margin: 24px 0; border: none; border-top: 1px solid #eee;"/>
      <p style="font-size: 12px; color: #999;">Received ${receivedAt}</p>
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
        text: textBody,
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
